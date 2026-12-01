// Blog images live on the WordPress host (cms.places-egy.com/wp-content/uploads/…),
// but cms.places-egy.com/robots.txt is "Disallow: /" on purpose (keeps the
// old WordPress copies out of Google). That also stopped Google from fetching
// every blog image: featured images, og:image, Article schema images and the
// pictures inside posts.
//
// Fix: serve those files from places-egy.com/wp-img/<path> (this proxy) and
// rewrite every uploads URL the site hands out (server-rendered blog pages and
// the /api/blog/* JSON the browser uses) to that address.
import type { Express, Request, Response } from "express";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import type { ReadableStream as NodeReadableStream } from "node:stream/web";

const CMS_UPLOADS = "https://cms.places-egy.com/wp-content/uploads/";
const SITE_UPLOADS = "https://places-egy.com/wp-img/";
// http or https, with or without "www.", as WordPress may emit either.
const UPLOADS_RE = /https?:\/\/(?:www\.)?cms\.places-egy\.com\/wp-content\/uploads\//g;

const IMAGE_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
  svg: "image/svg+xml",
};

/** Points every WordPress uploads URL in a string at places-egy.com/wp-img/. */
export function siteImageUrls(text: string): string {
  return text.replace(UPLOADS_RE, SITE_UPLOADS);
}

/** Same, for a single URL that may be null. */
export function siteImageUrl(url: string | null | undefined): string | null {
  return url ? siteImageUrls(url) : null;
}

/** Same, for any JSON value (WordPress API responses). */
export function siteImageUrlsInJson<T>(data: T): T {
  const json = JSON.stringify(data);
  if (!json || !json.includes("cms.places-egy.com/wp-content/uploads/")) return data;
  return JSON.parse(siteImageUrls(json)) as T;
}

export function registerWpImageRoute(app: Express): void {
  // GET /wp-img/2026/10/photo.png → cms.places-egy.com/wp-content/uploads/2026/10/photo.png
  app.get("/wp-img/{*path}", async (req: Request, res: Response) => {
    const raw = req.params.path as unknown;
    const path = Array.isArray(raw) ? raw.join("/") : String(raw ?? "");
    // Only plain upload paths: no traversal, no control characters, no query tricks.
    if (!path || path.includes("..") || /[\x00-\x1f\\?#]/.test(path)) {
      return res.status(400).send("Bad path");
    }
    const ext = path.split(".").pop()?.toLowerCase() ?? "";
    const type = IMAGE_TYPES[ext];
    if (!type) return res.status(400).send("Unsupported extension");

    // Time limit applies to WordPress answering, not to the download: some
    // featured images are ~2 MB PNGs, so the body is streamed through as it
    // arrives instead of being buffered.
    const controller = new AbortController();
    const headerTimer = setTimeout(() => controller.abort(), 15_000);
    // Visitor went away: stop downloading from WordPress too.
    res.on("close", () => controller.abort());
    try {
      const upstream = await fetch(CMS_UPLOADS + path.split("/").map(encodeURIComponent).join("/"), {
        signal: controller.signal,
      });
      clearTimeout(headerTimer);
      if (!upstream.ok || !upstream.body) {
        return res.status(upstream.status === 404 ? 404 : 502).send("Image not available");
      }
      res.setHeader("Content-Type", type);
      const length = upstream.headers.get("content-length");
      if (length) res.setHeader("Content-Length", length);
      // WordPress never reuses an upload's file name, so long caching is safe;
      // 30 days rather than a year in case a file is ever replaced in place.
      res.setHeader("Cache-Control", "public, max-age=2592000");
      res.setHeader("X-Content-Type-Options", "nosniff");
      if (ext === "svg") res.setHeader("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'");
      await pipeline(Readable.fromWeb(upstream.body as unknown as NodeReadableStream<Uint8Array>), res);
    } catch (err) {
      clearTimeout(headerTimer);
      if (controller.signal.aborted && res.writableEnded) return;
      console.warn("[wp-img] fetch failed:", (err as Error)?.message ?? err);
      if (!res.headersSent) return res.status(502).send("Bad gateway");
      res.destroy();
    }
  });
}
