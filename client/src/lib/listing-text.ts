// Shared by the listing page, the build-time listing prerender, and the admin
// save path. Keep free of "@/" imports: scripts and the server import it directly.

// Titles get pasted from WhatsApp (*bold*) or Markdown (# heading).
export function cleanListingTitle(title: string): string {
  return title
    .replace(/^\s*#+\s*/, "")
    .replace(/[*`~]+/g, "")
    .replace(/\s+/g, " ")
    .replace(/^[\s|]+|[\s|]+$/g, "")
    .trim();
}

/**
 * A hand-typed place (district or project) for English pages: every word starts
 * with a capital ("new cairo" → "New Cairo", "south 90th street-new cairo" →
 * "South 90th Street-New Cairo"). Words already capitalised or in capitals
 * ("CFC", "iPark") stay as typed; small joining words stay lowercase
 * ("Mall of Arabia"). Stray "|" separators at the ends are dropped.
 */
const SMALL_WORDS = new Set(["of", "the", "and", "in", "on", "by", "at", "for", "a", "an", "to"]);
export function placeName(name: string | null | undefined): string {
  return (name ?? "")
    .replace(/^[\s|·,-]+|[\s|·,-]+$/g, "")
    .replace(/\s+/g, " ")
    .split(" ")
    .map((word, i) =>
      /[A-Z]/.test(word) ? word : word.replace(/(^|[-/(])([a-z])([^-/(]*)/g, (m, sep: string, first: string, rest: string, offset: number) =>
        i > 0 && offset === 0 && SMALL_WORDS.has(first + rest) ? m : sep + first.toUpperCase() + rest,
      ),
    )
    .join(" ");
}

/** The listing's district for English pages, or "" when it only repeats the area ("new cairo" under New Cairo). */
export function districtName(l: { location?: string | null; location_area?: string | null }): string {
  const d = placeName(l.location_area);
  const norm = (v: string) => v.toLowerCase().replace(/[-_\s]+/g, " ").trim();
  return d && norm(d) !== norm(l.location ?? "") ? d : "";
}

/**
 * <title> for a listing page (29 Nov): no colons and at most 60 characters.
 * Hand-typed listing names that run long drop their trailing " | finishing"
 * part first; if still long, the title is built from the listing's data
 * ("Office for Rent in Mivida Business Park – 1,570 m² | PLACES"). The
 * page's H1 keeps the name the team typed.
 */
export interface ListingTitleData {
  transaction_type?: string | null;
  project?: string | null;
  location?: string | null;
  area_sqm?: number | string | null;
  property_type?: string | null;
  subtype?: string | null;
}
export function listingPageTitle(title: string, l?: ListingTitleData): string {
  const fits = (x: string) => `${x} | PLACES`.length <= 60;
  let t = cleanListingTitle(title).replace(/\s*:\s*/g, " – ");
  while (!fits(t) && t.includes(" | ")) t = t.slice(0, t.lastIndexOf(" | ")).trim();
  if (!fits(t)) t = t.replace(/^Administrative /, "Admin ").replace(/ SQM\b/, " m²");
  if (!fits(t) && l) {
    const building = /building/i.test(`${l.subtype ?? ""} ${title}`);
    const kind = building ? "Admin Building" : "Office";
    const tx = l.transaction_type === "rent" ? "for Rent" : "for Sale";
    const size = Number(l.area_sqm) > 0 ? ` – ${Number(l.area_sqm).toLocaleString("en-US")} m²` : "";
    const places = [l.project, l.location].map((p) => (p ?? "").trim()).filter(Boolean);
    const options = places.flatMap((p) => [`${kind} ${tx} in ${p}${size}`, `${kind} ${tx} in ${p}`]);
    t = options.find(fits) ?? t;
  }
  return `${t} | PLACES`;
}

// "Rented · available from 1 Feb 2027" / "Rented · date to be confirmed".
export function rentedLabel(l: { rental_end?: string | null }): string {
  if (!l.rental_end) return "Rented · date to be confirmed";
  const d = new Date(`${l.rental_end}T00:00:00`);
  const date = d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  return `Rented · available from ${date}`;
}

// Descriptions are markdown; search snippets need plain text of ~155 chars.
export function listingSnippet(markdown: string, max = 155): string {
  const text = markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}(#{1,6}|[-*+]|\d+[.)])\s+/gm, "")
    .replace(/[*_`~>#|]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:–—-]+$/, "") + "…";
}

// "650 m² + 350 m² roof" when the unit has an extra (outdoor/roof/terrace/garden) area,
// else "650 m²". area_sqm is always the unit itself.
export function areaLabel(l: { area_sqm?: number | null; outdoor_area_sqm?: number | null; outdoor_area_type?: string | null }): string {
  const fmt = (n: number) => Number(n).toLocaleString("en-US");
  const word = ["roof", "terrace", "garden"].includes(l.outdoor_area_type ?? "") ? l.outdoor_area_type : "outdoor";
  const main = l.area_sqm ? `${fmt(l.area_sqm)} m²` : "";
  const outdoor = l.outdoor_area_sqm ? `${fmt(l.outdoor_area_sqm)} m² ${word}` : "";
  return [main, outdoor].filter(Boolean).join(" + ");
}
