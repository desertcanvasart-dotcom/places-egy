// Page <title> for listing pages, English and Arabic (4 Dec).
//
// Why: titles used to be cut to 60 characters by dropping the trailing
// " | project | size | finishing" parts, i.e. exactly the parts that tell units
// apart. ~200 listings ended up with the same title ("Office for Rent in Fifth
// Settlement | PLACES") and Google treated them as duplicates of each other
// ("Duplicate, Google chose different canonical than user").
//
// Rules:
//  1. Keep the search words: Office / مكتب إداري, for Rent / للإيجار, the area.
//  2. Always name the project and the size: they are what makes a unit unique.
//  3. Variety comes from real facts (Office, Furnished Office, Admin Building,
//     Income Property; for Rent / for Sale), not from swapped synonyms.
//  4. A team-typed title is kept as typed when it fits and names the project
//     (or when there is no project field to build from).
//  5. At most 60 characters. Drop " | PLACES" first, then the area, never the project.
//  6. When two different units still share a title (decided on the server,
//     which sees every listing): add the finishing, then the floor, then, for
//     units with different prices, the listing number. Same title + same price
//     = the same unit listed twice; that is for the listings team to remove.
//
// The H1 on the page keeps the name the team typed.
import { cleanListingTitle, placeName } from "./listing-text";
import { areaAr, furnishingAr, projectNameAr } from "./listing-text-ar";

export type TitleLang = "en" | "ar";

export interface ListingPageTitleInput {
  id: number;
  title?: string | null;
  title_ar?: string | null;
  transaction_type?: string | null;
  project?: string | null;
  location?: string | null;
  area_sqm?: number | string | null;
  furnishing?: string | null;
  floor?: number | string | null;
  price?: number | string | null;
}

const MAX = 60;
const BRAND = " | PLACES";
const fits = (s: string) => s.length <= MAX;
const num = (x: number) => Number(x).toLocaleString("en-US");

const FINISH_EN: Record<string, string> = {
  "core-shell": "Core & Shell",
  "semi-finished": "Semi-Finished",
  finished: "Finished",
  "fully-finished": "Fully Finished",
  furnished: "Furnished",
  serviced: "Serviced",
};

function floorEn(f: number): string {
  const s = f % 100 >= 11 && f % 100 <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[f % 10] ?? "th";
  return `${f}${s} Floor`;
}

/** Floor 0 / empty means "not entered" in the admin, so it is never shown. */
function floorOf(l: ListingPageTitleInput): number | null {
  const f = Number(l.floor);
  return Number.isFinite(f) && f >= 1 ? f : null;
}

// Words that only describe a unit or an area, never name a building on their own.
const GENERIC_WORDS = new Set(
  ("office offices space workspace finished fully furnished core shell white box semi flexi turnkey condition " +
    "configuration duplex sqm m² floor floors for rent sale lease available direct directly large large-scale " +
    "commercial prime premium corporate executive standalone admin administrative after months month two three " +
    "without ac acs custom customizable customised customized finish roof ground unit units new cairo fifth 5th settlement sheikh zayed maadi 6th october " +
    "downtown egypt a an the and in on at of with & - ready modern spacious luxury").split(" "),
);
// Words that are part of a building name but not enough alone ("Building", "Mall").
const PLACE_WORDS = new Set("building mall plaza hub park tower towers walk square boulevard complex center centre business district street".split(" "));
const AREA_NAMES = /^(new cairo|fifth settlement|5th settlement|sheikh zayed|maadi|6th october|downtown cairo|downtown|sheraton|industrial zone)$/i;

/**
 * Some buildings have no project or developer, so the team leaves the project
 * field empty (or "New Cairo") and names the building in the listing title
 * instead: "Office for Rent in Kayan Plaza – 750 SQM | Core & Shell". This finds
 * that name so the page title can use it. Returns "" when the title names none.
 */
export function placeFromListingTitle(title: string | null | undefined): string {
  const t = cleanListingTitle(title ?? "");
  const cands: string[] = [];
  const inMatch = t.match(/\b(?:in|at)\s+([A-Z0-9][^|–:,]{1,40}?)\s*(?:[|–:,]|\s-\s|-new cairo|$)/i);
  if (inMatch) cands.push(inMatch[1]);
  const lead = t.match(/^([A-Z][A-Za-z0-9&' ]{2,40}?)\s+for\s+(?:rent|sale|lease)\b/i);
  if (lead) cands.push(lead[1].replace(/^(new cairo|fifth settlement)\s+/i, ""));
  cands.push(...t.split(/\s*[|–]\s*/));
  for (const raw of cands) {
    const c = raw
      .replace(/\s*-\s*new cairo\s*$/i, "")
      .replace(/^(directly\s+)?on\s+/i, "")
      .replace(/\s+(building\s+)?for\s+(rent|sale|lease)\b.*$/i, (m) => (/^\s+building/i.test(m) ? " Building" : ""))
      .trim();
    if (!c || c.split(/\s+/).length > 4 || c.split(/\s*,\s*/).every((part) => AREA_NAMES.test(part))) continue;
    if (/\b(sqm|m²|floors?)\b|\d{1,3},\d{3}|^\d+$/i.test(c)) continue;
    // Needs at least one word that is neither a description nor a generic place word.
    const words = c.toLowerCase().split(/\s+/);
    if (!words.some((w) => !GENERIC_WORDS.has(w) && !PLACE_WORDS.has(w))) continue;
    return placeName(c);
  }
  return "";
}

function facts(l: ListingPageTitleInput) {
  const area = placeName(l.location);
  let project = placeName(l.project);
  if (project.toLowerCase() === area.toLowerCase()) project = "";
  // No project in the admin: use the building/project the team named in the title.
  if (!project) project = placeFromListingTitle(l.title);
  const income = (l.transaction_type ?? "").toLowerCase() === "income-property";
  const building = /\bbuilding\s+for\s+(rent|sale|lease)\b/i.test(l.title ?? "");
  const furnished = l.furnishing === "furnished";
  const rent = (l.transaction_type ?? "").toLowerCase() === "rent";
  const size = Number(l.area_sqm) > 0 ? Number(l.area_sqm) : 0;
  return { area, project, income, building, furnished, rent, size };
}

/** First candidate that fits, or null. */
const first = (cands: Array<string | false | "">): string | null =>
  (cands.filter(Boolean) as string[]).find(fits) ?? null;

function builtEn(l: ListingPageTitleInput, extra = ""): string | null {
  const f = facts(l);
  const kind = f.income ? "Income Property" : f.building ? "Admin Building" : f.furnished ? "Furnished Office" : "Office";
  const tx = f.rent ? " for Rent" : " for Sale";
  const size = f.size ? ` – ${num(f.size)} m²` : "";
  const x = extra ? ` – ${extra}` : "";
  if (f.project) {
    return first([
      f.area && `${kind}${tx} in ${f.project}, ${f.area}${size}${x}${BRAND}`,
      f.area && `${kind}${tx} in ${f.project}, ${f.area}${size}${x}`,
      `${kind}${tx} in ${f.project}${size}${x}${BRAND}`,
      `${kind}${tx} in ${f.project}${size}${x}`,
      !extra && `${kind}${tx} in ${f.project}`,
    ]);
  }
  return first([
    f.area && `${kind}${tx} in ${f.area}${size}${x}${BRAND}`,
    f.area && `${kind}${tx} in ${f.area}${size}${x}`,
    `${kind}${tx}${size}${x}`,
  ]);
}

function builtAr(l: ListingPageTitleInput, extra = ""): string | null {
  const f = facts(l);
  const kind = f.income ? "عقار مدر للدخل" : f.building ? "مبنى إداري" : f.furnished ? "مكتب إداري مفروش" : "مكتب إداري";
  const tx = f.rent ? " للإيجار" : " للبيع";
  const size = f.size ? ` – ${num(f.size)} م²` : "";
  const x = extra ? ` – ${extra}` : "";
  const area = areaAr(f.area);
  const project = f.project ? projectNameAr(f.project) : "";
  if (project) {
    return first([
      area && `${kind}${tx} في ${project}، ${area}${size}${x}${BRAND}`,
      area && `${kind}${tx} في ${project}، ${area}${size}${x}`,
      `${kind}${tx} في ${project}${size}${x}${BRAND}`,
      `${kind}${tx} في ${project}${size}${x}`,
      !extra && `${kind}${tx} في ${project}`,
    ]);
  }
  return first([
    area && `${kind}${tx} في ${area}${size}${x}${BRAND}`,
    area && `${kind}${tx} في ${area}${size}${x}`,
    `${kind}${tx}${size}${x}`,
  ]);
}

/** The team-typed title, cleaned (no colons), with the brand: used when it fits and says enough. */
function ownTitle(l: ListingPageTitleInput, lang: TitleLang): string | null {
  const raw = lang === "ar" ? l.title_ar : l.title;
  const t = cleanListingTitle(raw ?? "").replace(/\s*[:：]\s*/g, " – ");
  if (!t) return null;
  const f = facts(l);
  const project = lang === "ar" && f.project ? projectNameAr(f.project) : f.project;
  const namesProject = project ? t.toLowerCase().includes(project.toLowerCase()) || t.toLowerCase().includes(f.project.toLowerCase()) : true;
  if (!namesProject) return null;
  return [`${t}${BRAND}`, t].find(fits) ?? null;
}

/** Last resort when nothing fits: cut at a word. */
function cut(s: string): string {
  if (fits(s)) return s;
  const c = s.slice(0, MAX);
  const sp = c.lastIndexOf(" ");
  return (sp > MAX * 0.5 ? c.slice(0, sp) : c).replace(/[\s،,|–-]+$/, "");
}

/** Title for one listing, without knowledge of other listings (the page uses this on in-site navigation). */
export function listingPageTitleFor(l: ListingPageTitleInput, lang: TitleLang): string {
  const built = lang === "ar" ? builtAr(l) : builtEn(l);
  return ownTitle(l, lang) ?? built ?? cut(lang === "ar" ? cleanListingTitle(l.title_ar ?? "") : cleanListingTitle(l.title ?? ""));
}

/**
 * Titles for every listing at once, so that different units never share one.
 * Used by the server (it sees the whole inventory); the page then reads the
 * server's title from the HTML.
 */
export function uniqueListingPageTitles(rows: ListingPageTitleInput[], lang: TitleLang): Map<number, string> {
  const titles = new Map<number, string>(rows.map((l) => [l.id, listingPageTitleFor(l, lang)]));
  const build = (l: ListingPageTitleInput, extra: string) => (lang === "ar" ? builtAr(l, extra) : builtEn(l, extra));
  const clashing = (): ListingPageTitleInput[][] => {
    const groups = new Map<string, ListingPageTitleInput[]>();
    for (const l of rows) {
      const t = titles.get(l.id)!;
      groups.set(t, (groups.get(t) ?? []).concat(l));
    }
    return Array.from(groups.values()).filter((g) => g.length > 1);
  };
  const tieBreakers: Array<(l: ListingPageTitleInput) => string> = [
    (l) => (lang === "ar" ? furnishingAr(l.furnishing) : FINISH_EN[l.furnishing ?? ""] ?? ""),
    (l) => {
      const f = floorOf(l);
      return f === null ? "" : lang === "ar" ? `الدور ${f}` : floorEn(f);
    },
  ];
  for (const extraOf of tieBreakers) {
    for (const group of clashing()) {
      // Only worth adding if it actually tells the group apart.
      if (new Set(group.map(extraOf)).size < 2) continue;
      for (const l of group) {
        const extra = extraOf(l);
        const t = extra ? build(l, extra) : null;
        if (t) titles.set(l.id, t);
      }
    }
  }
  // Different units (different prices) that still share a title: add the listing number.
  for (const group of clashing()) {
    if (new Set(group.map((l) => Number(l.price) || 0)).size < 2) continue;
    for (const l of group) {
      const ref = lang === "ar" ? `رقم ${l.id}` : `Ref. ${l.id}`;
      titles.set(l.id, build(l, ref) ?? cut(`${titles.get(l.id)!.replace(BRAND, "")} – ${ref}`));
    }
  }
  return titles;
}
