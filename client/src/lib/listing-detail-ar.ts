// Arabic text for the listing page (/ar/listings/{id}-{slug}, 29 Nov).
// Keep free of "@/" imports, like listing-text-ar.ts. Western digits; the
// brand stays "PLACES"; project and developer names stay as written.

import { arabicListingTitle, areaAr, projectNameAr, txAr } from "./listing-text-ar";
import { cleanListingTitle } from "./listing-text";

export const DETAIL_AR = {
  home: "الرئيسية",
  listings: "المكاتب",
  loading: "جارٍ التحميل",
  bookViewing: "احجز معاينة",
  perMonth: " / شهريًا",
  indoor: "المساحة الداخلية",
  total: "الإجمالي",
  totalWord: " إجمالًا",
  atRate: "بسعر صرف",
  perUsd: "ج.م للدولار",
  perMeter: "للمتر",
  prevImage: "الصورة السابقة",
  nextImage: "الصورة التالية",
  image: (i: number) => `الصورة ${i}`,
  showImage: (i: number) => `عرض الصورة ${i}`,
  aboutUnit: "عن الوحدة",
  unitDetails: "تفاصيل الوحدة",
  labels: {
    project: "المشروع",
    location: "الموقع",
    area: "المنطقة",
    building: "المبنى",
    street: "الشارع",
    propertyType: "نوع العقار",
    subtype: "نوع المشروع",
    developer: "المطور",
    builtUp: "مساحة الوحدة",
    pricePerM2: "سعر المتر",
    maintenanceFees: "رسوم الصيانة",
    maintenance: "الصيانة",
    floor: "الدور",
    parking: "أماكن انتظار السيارات",
    delivery: "موعد الاستلام",
    handover: "حالة التسليم",
  },
  interested: "مهتم بهذه الوحدة؟",
  talkAdvisor: "تحدث مع مستشار من PLACES",
  talkAdvisorLead: "اطلب مزيدًا من التفاصيل، أو حدد موعدًا للمعاينة، أو استفسر عن توفر الوحدة.",
  callUs: "اتصل بنا",
  whatsapp: "واتساب",
  bookCall: "أو احجز مكالمة لمدة 30 دقيقة",
  backToListings: "العودة إلى كل المكاتب",
  notRightFit: "لم تجد الوحدة المناسبة؟",
  similarUnits: "وحدات مشابهة",
  seeAll: (heading: string) => `تصفح ${heading}`,
  viewAllListings: "كل المكاتب المتاحة",
  viewUnit: "عرض الوحدة",
  whatsappMessage: (title: string) => `مرحبًا، أود الاستفسار عن وحدة «${title}» المعروضة على موقع PLACES.`,
} as const;

const n = (x: number | string) => Number(x).toLocaleString("en-US");

/** The listing's Arabic name: the saved Arabic title, else one built from its fields. */
export function arabicTitleOf(l: {
  title_ar?: string | null;
  transaction_type?: string | null;
  property_type?: string | null;
  location?: string | null;
  area_sqm?: number | null;
}): string {
  return cleanListingTitle(l.title_ar ?? "") || arabicListingTitle(l);
}

/**
 * <title> for an Arabic listing page: no colons, at most 60 characters with
 * " | PLACES". Long titles drop their trailing " | …" parts first, then are
 * cut at a word.
 */
export function arabicListingPageTitle(title: string): string {
  const suffix = " | PLACES";
  const fits = (x: string) => `${x}${suffix}`.length <= 60;
  let t = cleanListingTitle(title).replace(/\s*[:：]\s*/g, " – ");
  while (!fits(t) && t.includes(" | ")) t = t.slice(0, t.lastIndexOf(" | ")).trim();
  while (!fits(t) && t.includes(" – ")) t = t.slice(0, t.lastIndexOf(" – ")).trim();
  if (!fits(t)) {
    const max = 60 - suffix.length;
    const cut = t.slice(0, max);
    const space = cut.lastIndexOf(" ");
    t = (space > max * 0.5 ? cut.slice(0, space) : cut).replace(/[\s،,|–-]+$/, "");
  }
  return `${t}${suffix}`;
}

/** Meta description when the listing has no Arabic description yet. */
export function arabicFallbackDescription(l: {
  transaction_type?: string | null;
  property_type?: string | null;
  location?: string | null;
  area_sqm?: number | null;
  project?: string | null;
}): string {
  const kind = (l.property_type ?? "admin") === "commercial" ? "وحدة تجارية" : "مكتب إداري";
  const tx = (l.transaction_type ?? "").toLowerCase() === "income-property" ? "مؤجر للبيع" : txAr(l.transaction_type);
  const where = l.location ? ` في ${areaAr(l.location)}` : "";
  const proj = l.project?.trim() ?? "";
  const projAr = proj ? projectNameAr(proj) : "";
  // A street typed as the project ("north 90") is a place, not a project name.
  const project = !proj ? "" : projAr !== proj ? `، ${projAr}` : `، مشروع ${proj}`;
  const size = l.area_sqm ? `، بمساحة ${n(l.area_sqm)} م²` : "";
  return `${kind} ${tx}${where}${project}${size}. تواصل مع PLACES لمعرفة التفاصيل وحجز معاينة.`.replace(/\s+/g, " ").trim();
}

/** "admin" → "إداري", "commercial" → "تجاري". */
export function propertyTypeAr(v: string | null | undefined): string {
  if (v === "admin") return "إداري";
  if (v === "commercial") return "تجاري";
  return v ?? "";
}

/** "included" → "مشمولة", "not-included" → "غير مشمولة". */
export function maintenanceStatusAr(v: string | null | undefined): string {
  if (v === "included") return "مشمولة";
  if (v === "not-included") return "غير مشمولة";
  return v ?? "";
}

/** The extra area's name with the article: "الروف" / "التراس" / "الحديقة" / "المساحة الخارجية". */
export function extraAreaWordAr(type: string | null | undefined): string {
  return { roof: "الروف", terrace: "التراس", garden: "الحديقة" }[type ?? ""] ?? "المساحة الخارجية";
}

/** Short form, no article: "روف" / "تراس" / "حديقة" / "مساحة خارجية". */
export function extraAreaShortAr(type: string | null | undefined): string {
  return { roof: "روف", terrace: "تراس", garden: "حديقة" }[type ?? ""] ?? "مساحة خارجية";
}

/** Spec label for the extra area: "مساحة الروف" … "المساحة الخارجية". */
export function extraAreaLabelAr(type: string | null | undefined): string {
  const w = { roof: "الروف", terrace: "التراس", garden: "الحديقة" }[type ?? ""];
  return w ? `مساحة ${w}` : "المساحة الخارجية";
}

/** "1.2 مليون ج.م", "850 ألف ج.م": the "≈" hint on USD listings. */
export function formatEgpShortAr(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(value >= 10_000_000 ? 0 : 1)} مليون ج.م`;
  if (value >= 1_000) return `${Math.round(value / 1_000)} ألف ج.م`;
  return `${value} ج.م`;
}

/** "28 نوفمبر" for the exchange-rate date. */
export function rateDateAr(asOf: string | null): string {
  if (!asOf) return "";
  const d = new Date(asOf);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("ar-EG-u-nu-latn", { day: "numeric", month: "long" });
}
