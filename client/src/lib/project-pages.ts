// Project pages (2 Dec): /projects/{slug} and /ar/projects/{slug}, one page per
// project in PROJECTS that has offices listed with PLACES right now. Shared by
// the React page, the server renderer (server/seo/*) and the sitemap, so it
// must not use "@/" imports or browser-only APIs.
//
// Matching a listing to a project: the listing's free-text `project` field,
// normalised, must equal the project name or one of its known spellings, AND
// the listing's city must match the project's city (so a "Downtown" listing in
// Downtown Cairo is not counted under El Hazek's "Downtown" in New Cairo).

import { PROJECTS, type Project } from "./projects";

/** Listings needed before a project gets its own page (and links to it). */
export const PROJECT_PAGE_MIN_UNITS = 1;

/** Other spellings the listings team uses for a project, by project name. */
const PROJECT_ALIASES: Record<string, string[]> = {
  "Cairo Festival City": ["cfc", "cairo festival city mall", "festival city"],
  "Three Sixty": ["3 sixty", "360", "three 60"],
  "One Ninety": ["one 90", "190", "one ninety mall"],
  "Mivida Business Park": ["mivida bp", "mivida business"],
  "Trivium Square": ["trivium"],
  "U-Venues": ["u venues", "uvenues", "u venue"],
  "District 5": ["d5", "district five", "district 5 marakez"],
  "Waterway 2": ["waterway two"],
  "Waterway 1": ["waterway one"],
};

/** "Park St. West" → "park st west"; "U-Venues" → "u venues". */
export function normProject(s: string | null | undefined): string {
  return (s ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

/** "Park St. West" → "park-st-west". */
export function projectSlug(name: string): string {
  return normProject(name).replace(/ /g, "-");
}

/** City part of a project location: "New Cairo · South 90 Street" → "new cairo". */
function projectCity(p: Project): string {
  const city = normProject(p.location.split("·")[0]);
  // Listings file Nasr City / Heliopolis units under the Sheraton area.
  return city === "nasr city" ? "sheraton" : city;
}

/** Listing `location` values that count as each project city. */
function sameCity(projectCityName: string, listingLocation: string | null | undefined): boolean {
  const loc = normProject(listingLocation);
  if (!loc) return true; // no city on the listing: trust the project name
  if (projectCityName === "sheraton") return loc.includes("sheraton") || loc.includes("nasr") || loc.includes("heliopolis");
  if (projectCityName === "new cairo") return loc.includes("new cairo") || loc.includes("fifth settlement") || loc.includes("tagamo");
  return loc.includes(projectCityName) || projectCityName.includes(loc);
}

const KEY_TO_PROJECT = new Map<string, Project>();
for (const p of PROJECTS) {
  KEY_TO_PROJECT.set(normProject(p.name), p);
  for (const a of PROJECT_ALIASES[p.name] ?? []) KEY_TO_PROJECT.set(normProject(a), p);
}

const SLUG_TO_PROJECT = new Map<string, Project>(PROJECTS.map((p) => [projectSlug(p.name), p]));

export function projectBySlug(slug: string): Project | null {
  return SLUG_TO_PROJECT.get(slug) ?? null;
}

/** The project a listing belongs to, or null. */
export function projectOfListing(l: { project?: string | null; location?: string | null }): Project | null {
  const p = KEY_TO_PROJECT.get(normProject(l.project));
  if (!p) return null;
  return sameCity(projectCity(p), l.location) ? p : null;
}

/** Listings that belong to `project`. */
export function listingsOfProject<T extends { project?: string | null; location?: string | null }>(project: Project, rows: T[]): T[] {
  return rows.filter((r) => projectOfListing(r) === project);
}

/** Project slug → number of listings, for every project that has a page. */
export function projectPageCounts(rows: Array<{ project?: string | null; location?: string | null }>): Map<string, number> {
  const counts = new Map<string, number>();
  for (const r of rows) {
    const p = projectOfListing(r);
    if (p) counts.set(projectSlug(p.name), (counts.get(projectSlug(p.name)) ?? 0) + 1);
  }
  for (const [slug, n] of Array.from(counts)) if (n < PROJECT_PAGE_MIN_UNITS) counts.delete(slug);
  return counts;
}

export function projectPath(project: Project): string {
  return `/projects/${projectSlug(project.name)}`;
}

/** Other projects to suggest: same developer first, then same city and type. */
export function relatedProjects(project: Project, withPages: Set<string>, limit = 6): Project[] {
  const city = projectCity(project);
  const score = (p: Project) => (p.developer === project.developer ? 2 : 0) + (projectCity(p) === city && p.type === project.type ? 1 : 0);
  return PROJECTS.filter((p) => p !== project && withPages.has(projectSlug(p.name)) && score(p) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

type PriceRow = { price?: number | null; area_sqm?: number | null; currency?: string | null; transaction_type?: string | null; price_is_lump_sum?: boolean | null };

/** Typical asking price per m² (EGP, middle half of the units), or null with fewer than 3 priced units. */
export function perSqmRange(rows: PriceRow[], deal: "rent" | "sale"): [number, number] | null {
  const vals = rows
    .filter((r) => (deal === "rent" ? r.transaction_type === "rent" : r.transaction_type === "sale"))
    .filter((r) => (r.currency ?? "EGP").toUpperCase() !== "USD" && Number(r.price) > 0 && Number(r.area_sqm) > 0)
    .map((r) => Number(r.price) / Number(r.area_sqm))
    .sort((a, b) => a - b);
  if (vals.length < 3) return null;
  const q = (f: number) => vals[Math.min(vals.length - 1, Math.max(0, Math.round(f * (vals.length - 1))))];
  const round = (n: number) => (n >= 10000 ? Math.round(n / 1000) * 1000 : Math.round(n / 50) * 50);
  const lo = round(q(0.25));
  const hi = round(q(0.75));
  return lo > 0 && hi > 0 ? [lo, Math.max(lo, hi)] : null;
}

/** Area guide slug for the project's city ("new-cairo"), or null. */
export function projectAreaSlug(project: Project): string | null {
  const city = projectCity(project);
  const map: Record<string, string> = { "new cairo": "new-cairo", "sheikh zayed": "sheikh-zayed", maadi: "maadi", sheraton: "sheraton", "6th october": "6th-october", "downtown cairo": "downtown-cairo" };
  return map[city] ?? null;
}

/** Office-type page for the project, when one exists. */
export function projectTypePath(project: Project): string | null {
  return project.type === "business-park" || project.type === "business-building" || project.type === "mixed-use" ? `/admin/${project.type}` : null;
}
