// Language core for the Arabic site (28 Nov). Shared by the React app, the
// server renderer (server/seo/*) and the build scripts (script/*), so it must
// not use "@/" imports or browser-only APIs.
//
// Rules (seo-plans/5-arabic-website-plan, section 3.2b):
//   - Arabic pages live at "/ar" + the English path (English slugs after /ar/).
//   - A page has an Arabic twin only when it is listed in AR_LIVE: fully
//     Arabic, reviewed and switched on. Until then it gets NO hreflang and no
//     Arabic URL anywhere (sitemaps, switcher, links).
//   - Paired pages carry exactly three alternates, identical on both twins:
//     en → English URL, ar → Arabic URL, x-default → English URL.
//   - The Arabic blog (/ar/blog/*) has its own pairing via WordPress and is not
//     handled here.

import { STORIES_HUB, publishedStories, storyBySlug } from "./customer-stories";

export type Lang = "en" | "ar";

export const SITE_ORIGIN = "https://places-egy.com";

/**
 * English paths whose Arabic twin is live. Add a path here only when the
 * Arabic page is complete (every word Arabic) and has been checked.
 */
export const AR_LIVE: readonly string[] = [
  // 29 Nov: home page /ar (reviewed in the preview).
  "/",
  // 29 Nov: the three deal hubs (reviewed in the preview).
  "/rent",
  "/buy",
  "/income-property",
  // 29 Nov: area pages (reviewed: /ar/rent/new-cairo). Listed in the sitemap
  // only while the English page has enough stock.
  "/rent/new-cairo",
  "/buy/new-cairo",
  "/income-property/new-cairo",
  "/rent/sheikh-zayed",
  "/rent/maadi",
  // 29 Nov: tenant representation service page + contact (reviewed in the preview).
  "/services/tenant-representation",
  "/contact",
  // 29 Nov: services page + the other four service pages (reviewed in the preview).
  "/services",
  "/services/primary-property",
  "/services/property-resale",
  "/services/investment-consultation",
  "/services/income-generating-property",
  // 29 Nov: guides, why PLACES, glossary, market report page and the legal
  // pages. (/saved stays out: it is per visitor and never indexed.)
  "/guides",
  "/guides/office-rental-prices-cairo-2026",
  "/guides/how-to-rent-office-cairo",
  "/guides/buy-vs-rent-office-cairo",
  "/guides/office-size-guide",
  "/guides/office-fit-out-costs-cairo",
  "/guides/how-to-choose-office-broker-egypt",
  "/why-places",
  "/resources/market-report",
  "/privacy-policy",
  "/terms-of-service",
  // 29 Nov (switched on): office types, locations hub + areas, developers hub + 34 developer pages.
  "/admin",
  "/admin/business-park",
  "/admin/business-building",
  "/admin/mixed-use",
  "/locations",
  "/locations/new-cairo",
  "/locations/sheikh-zayed",
  "/locations/6th-october",
  "/locations/maadi",
  "/locations/downtown-cairo",
  "/locations/sheraton",
  "/developers",
  // 29 Nov (switched on): projects directory.
  "/projects",
  // 29 Nov (switched on): listings browse pages + every listing with Arabic text.
  "/listings",
  "/developers/afaaq",
  "/developers/akoya",
  "/developers/al-futtaim",
  "/developers/al-jazi",
  "/developers/al-rabat-properties",
  "/developers/amer-group",
  "/developers/arabella",
  "/developers/catalyst",
  "/developers/el-hazek",
  "/developers/el-sewedy",
  "/developers/emaar",
  "/developers/horizon-egypt",
  "/developers/imkan-misr",
  "/developers/inma-developments",
  "/developers/kvrd",
  "/developers/larz",
  "/developers/lmd",
  "/developers/madinet-masr",
  "/developers/majid-al-futtaim",
  "/developers/marakez",
  "/developers/misr-italia",
  "/developers/modad",
  "/developers/morshedy",
  "/developers/ora",
  "/developers/palm-hills",
  "/developers/pre-developments",
  "/developers/raslan-group",
  "/developers/sky",
  "/developers/sodic",
  "/developers/the-ark-developments",
  "/developers/the-waterway",
  "/developers/town-writers",
  "/developers/upwyde",
  "/developers/wealth",
];

/** "/ar/rent" → "/rent", "/ar" → "/", English paths unchanged. */
export function englishPath(path: string): string {
  if (path === "/ar" || path === "/ar/") return "/";
  return path.startsWith("/ar/") ? path.slice(3) : path;
}

/** "/rent" → "/ar/rent", "/" → "/ar". */
export function arabicPath(enPath: string): string {
  const p = englishPath(enPath);
  return p === "/" ? "/ar" : `/ar${p}`;
}

export function langOfPath(path: string): Lang {
  return path === "/ar" || path.startsWith("/ar/") ? "ar" : "en";
}

/** Does this page (given in either language) have a live Arabic twin? */
// Listing pages (29 Nov): /listings, /listings/page/N and /listings/{id}-{slug}
// all have Arabic twins once "/listings" is in AR_LIVE. (A listing whose Arabic
// text isn't ready yet redirects back to English; the server pairs listing
// pages in hreflang/sitemaps only when the Arabic text exists.)
const LISTING_PAGE = /^\/listings(?:\/page\/\d+|\/\d+(?:-[^/]*)?)?$/;
// Project pages (2 Dec): /projects/{slug} is built in both languages at once,
// so every project page has its Arabic twin while "/projects" is live.
const PROJECT_PAGE = /^\/projects\/[a-z0-9-]+$/;

// Customer Stories (5 Dec): every story is written in both languages, so the
// hub and each published story always have their Arabic twin.
const STORY_PAGE = /^\/customer-stories\/([a-z0-9-]+)$/;
function isLiveStoryPage(p: string): boolean {
  if (p === STORIES_HUB) return publishedStories().length > 0;
  const m = STORY_PAGE.exec(p);
  return !!m && !!storyBySlug(m[1]);
}

export function hasArabicTwin(path: string): boolean {
  const p = englishPath(path.split(/[?#]/)[0].replace(/\/+$/, "") || "/");
  return (
    AR_LIVE.includes(p) ||
    (AR_LIVE.includes("/listings") && LISTING_PAGE.test(p)) ||
    (AR_LIVE.includes("/projects") && PROJECT_PAGE.test(p)) ||
    isLiveStoryPage(p)
  );
}

/** The same page in the other language, or null when there is no twin. */
export function twinPath(path: string): string | null {
  if (!hasArabicTwin(path)) return null;
  return langOfPath(path) === "ar" ? englishPath(path) : arabicPath(path);
}

export type Alternate = { hreflang: "en" | "ar" | "x-default"; url: string };

/** hreflang set for a page (either language). Empty when there is no twin. */
export function alternatesFor(path: string, origin: string = SITE_ORIGIN): Alternate[] {
  if (!hasArabicTwin(path)) return [];
  const en = englishPath(path);
  // Must equal each page's canonical: the home page keeps its trailing slash
  // ("https://places-egy.com/"), every other page has none.
  const enUrl = `${origin}${en}`;
  const arUrl = `${origin}${arabicPath(en)}`;
  return [
    { hreflang: "en", url: enUrl },
    { hreflang: "ar", url: arUrl },
    { hreflang: "x-default", url: enUrl },
  ];
}

/**
 * Link for an area card: the area guide in `lang` when it exists; for Arabic
 * readers the Arabic rent page of that area until the Arabic guide is live;
 * otherwise the English guide.
 */
export function areaPageHref(slug: string, lang: Lang): string {
  const guide = `/locations/${slug}`;
  if (lang !== "ar" || hasArabicTwin(guide)) return localHref(guide, lang);
  if (hasArabicTwin(`/rent/${slug}`)) return arabicPath(`/rent/${slug}`);
  return guide;
}

/**
 * Where a link should point for a reader in `lang`: the Arabic twin when it
 * exists, otherwise the English page (never a missing /ar/ URL).
 */
export function localHref(enPath: string, lang: Lang): string {
  if (lang === "ar" && hasArabicTwin(enPath)) return arabicPath(enPath);
  return enPath;
}
