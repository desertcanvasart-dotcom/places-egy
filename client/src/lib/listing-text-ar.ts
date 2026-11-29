// Arabic wording for listing facts (Arabic site, 28 Nov). Used by the Arabic
// listing card now, and by Arabic listing pages + the admin auto-title later.
// Keep free of "@/" imports: the server and build scripts import it too.
// Brand names and project names stay as written; Western digits.

/** Arabic names for the six PLACES areas, keyed by slug and by display name. */
export const AREA_AR: Record<string, string> = {
  "new-cairo": "التجمع الخامس",
  "sheikh-zayed": "الشيخ زايد",
  maadi: "المعادي",
  "downtown-cairo": "وسط البلد",
  "6th-october": "6 أكتوبر",
  sheraton: "شيراتون",
  "New Cairo": "التجمع الخامس",
  "Sheikh Zayed": "الشيخ زايد",
  Maadi: "المعادي",
  "Downtown Cairo": "وسط البلد",
  "6th October": "6 أكتوبر",
  Sheraton: "شيراتون",
};

export const areaAr = (nameOrSlug: string | null | undefined): string =>
  (nameOrSlug && AREA_AR[nameOrSlug.trim()]) || (nameOrSlug ?? "");

/** Arabic for the streets, axes and sub-areas used in project locations. */
const PLACE_PART_AR: Record<string, string> = {
  "South 90 Street": "شارع التسعين الجنوبي",
  "North 90 Street": "شارع التسعين الشمالي",
  "70 Street": "شارع 70",
  "AUC Axis": "محور الجامعة الأمريكية",
  "Al Rehab": "الرحاب",
  "Al Sadat Axis": "محور السادات",
  "Bin Zayed Axis": "محور بن زايد",
  "Cairo-Sokhna Highway": "طريق القاهرة السخنة",
  "El Mahkama": "المحكمة",
  "El Narges": "النرجس",
  "El Nasr Street": "شارع النصر",
  "El Shorouk": "الشروق",
  "Gamal Abdelnasser Axis": "محور جمال عبد الناصر",
  "Golden Square": "المربع الذهبي",
  "Maadi Ring Road": "الطريق الدائري بالمعادي",
  "Maadi – on the Ring Road": "المعادي على الطريق الدائري",
  "Middle Ring Road": "الطريق الدائري الأوسطي",
  "Mohamed Naguib Axis": "محور محمد نجيب",
  "Nasr City": "مدينة نصر",
  "New Heliopolis": "هليوبوليس الجديدة",
  "Ring Road": "الطريق الدائري",
  "Shofiat": "الشويفات",
  "Smart Village East": "القرية الذكية الشرقية",
  "Suez Road": "طريق السويس",
  // Variants typed in listing districts (29 Nov audit).
  "Fifth Settlement": "التجمع الخامس",
  "5th Settlement": "التجمع الخامس",
  "Sokhna Road": "طريق السخنة",
  "North 90th Street": "شارع التسعين الشمالي",
  "North 90th": "شارع التسعين الشمالي",
  "North 90": "شارع التسعين الشمالي",
  north90: "شارع التسعين الشمالي",
  "South 90th Street": "شارع التسعين الجنوبي",
  "South 90th": "شارع التسعين الجنوبي",
  "South 90": "شارع التسعين الجنوبي",
  "South Teseen": "شارع التسعين الجنوبي",
  "South 90th Street-New Cairo": "شارع التسعين الجنوبي، التجمع الخامس",
  "Directly on South 90th": "على شارع التسعين الجنوبي مباشرة",
  "Ben Zayed Axis": "محور بن زايد",
  "El Rehab": "الرحاب",
  "Banking District, New Cairo": "الحي المالي، التجمع الخامس",
};

/** "New Cairo · South 90 Street" → "التجمع الخامس · شارع التسعين الجنوبي" (unknown parts stay as written). */
// Case-insensitive lookup: listing districts are typed by hand ("new cairo", "NEW CAIRO").
const PART_AR_LOWER = new Map(
  Object.entries({ ...PLACE_PART_AR, ...AREA_AR }).map(([k, v]) => [k.toLowerCase(), v]),
);

/** Also accepts "|" separators (listing districts are often "New Cairo | 90 Street"). */
export const projectLocationAr = (location: string): string =>
  location
    .split(/[·|]/)
    .map((part) => part.trim().replace(/\s+/g, " "))
    .filter(Boolean)
    .map((p) => AREA_AR[p] ?? PLACE_PART_AR[p] ?? PART_AR_LOWER.get(p.toLowerCase()) ?? p)
    .join(" · ");

// ── Mixed Arabic + Latin text on screen (30 Nov) ─────────────────────────────
// In right-to-left text a Latin name followed by a number becomes one
// left-to-right chunk: "في The Ark – 8,000 م²" showed as "في 8,000 – The Ark م²".
// Wrapping each Latin run in an isolate (U+2068 … U+2069) keeps it in place;
// spaced phone numbers get a left-to-right isolate (U+2066) so "+20 10 63618217"
// doesn't come out as "63618217 10 20+". Display only: never in <title>,
// meta tags or structured data.
const LATIN_TOKEN = "(?=[A-Za-z0-9.&'’-]*[A-Za-z])[A-Za-z0-9][A-Za-z0-9.&'’-]*";
const LATIN_RUN = new RegExp(`(?<![A-Za-z0-9])${LATIN_TOKEN}(?:[ \\t]+(?:\\d+[ \\t]+)*${LATIN_TOKEN})*`, "g");
const SPACED_PHONE = /(?:\+\d|\b0\d)[\d ]{7,}\d/g;

/** Isolate Latin runs and spaced phone numbers inside Arabic text. */
export function arabicBidi(text: string): string {
  return text
    .replace(SPACED_PHONE, (m) => (/\s/.test(m) ? `⁦${m}⁩` : m))
    .replace(LATIN_RUN, (m) => `⁨${m}⁩`);
}

/** Same, for Markdown: link targets, bare URLs and inline code stay untouched. */
export function arabicBidiMarkdown(markdown: string): string {
  return markdown
    .split(/(\]\([^)]*\)|https?:\/\/\S+|`[^`]*`|<[^>]+>)/)
    .map((part, i) => (i % 2 ? part : arabicBidi(part)))
    .join("");
}

/**
 * A listing's "project" field, for Arabic pages: a street or area typed there
 * ("north 90", "North 90th Street") reads in Arabic; a real project name
 * ("Mivida Business Park") stays as written.
 */
export const projectNameAr = (name: string): string => {
  const ar = projectLocationAr(name);
  return /[؀-ۿ]/.test(ar) ? ar : name;
};

const FURNISHING_AR: Record<string, string> = {
  "core-shell": "كور آند شل",
  finished: "متشطب",
  "semi-finished": "نصف تشطيب",
  "fully-finished": "تشطيب كامل",
  furnished: "مفروش",
  serviced: "مجهز بالخدمات",
};

const SUBTYPE_AR: Record<string, string> = {
  "business-park": "بيزنس بارك",
  "business-building": "مبنى إداري",
  "mixed-use": "مشروع متعدد الاستخدامات",
  "mega-mall": "مول تجاري",
  "strip-mall": "ستريب مول",
  "drive-through": "درايف ثرو",
};

export const furnishingAr = (v: string | null | undefined) => (v ? FURNISHING_AR[v] ?? "" : "");
export const subtypeAr = (v: string | null | undefined) => (v ? SUBTYPE_AR[v] ?? "" : "");

const n = (x: number) => Number(x).toLocaleString("en-US");

/** "للإيجار" / "للبيع" / "عقار مدر للدخل" */
export function txAr(tx: string | null | undefined): string {
  const t = (tx ?? "").toLowerCase();
  if (t === "rent") return "للإيجار";
  if (t === "sale") return "للبيع";
  if (t === "income-property") return "عقار مدر للدخل";
  return "";
}

/** "ج.م" / "دولار" */
export const currencyAr = (c: string | null | undefined) => ((c ?? "EGP").toUpperCase() === "USD" ? "دولار" : "ج.م");

/** "650 م²" or "650 م² + 350 م² روف" */
export function areaLabelAr(l: { area_sqm?: number | null; outdoor_area_sqm?: number | null; outdoor_area_type?: string | null }): string {
  const word = { roof: "روف", terrace: "تراس", garden: "حديقة" }[l.outdoor_area_type ?? ""] ?? "مساحة خارجية";
  const main = l.area_sqm ? `${n(l.area_sqm)} م²` : "";
  const outdoor = l.outdoor_area_sqm ? `${n(l.outdoor_area_sqm)} م² ${word}` : "";
  return [main, outdoor].filter(Boolean).join(" + ");
}

/** "مؤجر · متاح من 1 فبراير 2027" / "مؤجر · الموعد يُحدد لاحقًا" */
export function rentedLabelAr(l: { rental_end?: string | null }): string {
  if (!l.rental_end) return "مؤجر · الموعد يُحدد لاحقًا";
  const d = new Date(`${l.rental_end}T00:00:00`);
  const date = d.toLocaleDateString("ar-EG-u-nu-latn", { day: "numeric", month: "long", year: "numeric" });
  return `مؤجر · متاح من ${date}`;
}

/**
 * Arabic listing title built from the listing's own fields, e.g.
 * "مكتب إداري للإيجار في التجمع الخامس | 205 م²". Consistent and keyword-rich,
 * with nothing to translate (plan section 3.7).
 */
export function arabicListingTitle(l: {
  transaction_type?: string | null;
  property_type?: string | null;
  location?: string | null;
  area_sqm?: number | null;
}): string {
  const kind = (l.property_type ?? "admin") === "commercial" ? "وحدة تجارية" : "مكتب إداري";
  const tx = (l.transaction_type ?? "").toLowerCase() === "income-property" ? "مؤجر للبيع" : txAr(l.transaction_type);
  const where = l.location ? ` في ${areaAr(l.location)}` : "";
  const size = l.area_sqm ? ` | ${n(l.area_sqm)} م²` : "";
  return `${kind} ${tx}${where}${size}`.replace(/\s+/g, " ").trim();
}
