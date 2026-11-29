// Arabic text for the listings browse page (/ar/listings), its filter bar,
// "More filters" sheet and the listings map. Keep free of "@/" imports.
// Professional Modern Standard Arabic; the brand stays "PLACES" in Latin
// letters; Western digits.

/** Counted nouns with Arabic number agreement: 1, 2, 3–10, 11+. */
function counted(n: number, one: string, two: string, few: string, many: string): string {
  if (n === 1) return one;
  if (n === 2) return two;
  if (n >= 3 && n <= 10) return `${n} ${few}`;
  return `${n} ${many}`;
}

/** "وحدة واحدة" / "وحدتان" / "5 وحدات" / "12 وحدة" */
export const unitsAr = (n: number) => counted(n, "وحدة واحدة", "وحدتان", "وحدات", "وحدة");
/** "وحدة واحدة متاحة" / "وحدتان متاحتان" / "5 وحدات متاحة" / "12 وحدة متاحة" */
export const unitsAvailableAr = (n: number) =>
  counted(n, "وحدة واحدة متاحة", "وحدتان متاحتان", "وحدات متاحة", "وحدة متاحة");
/** "مشروع واحد" / "مشروعان" / "5 مشروعات" / "12 مشروعًا" */
export const projectsAr = (n: number) => counted(n, "مشروع واحد", "مشروعان", "مشروعات", "مشروعًا");
/** "مكتب واحد" / "مكتبان" / "5 مكاتب" / "12 مكتبًا" */
export const officesAr = (n: number) => counted(n, "مكتب واحد", "مكتبان", "مكاتب", "مكتبًا");

/** Short Arabic budget amount: "850 ألف ج.م", "1.5 مليون ج.م", "15 ألف دولار". */
export function budgetShortAr(value: number, currency: "EGP" | "USD"): string {
  const unit = currency === "USD" ? "دولار" : "ج.م";
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(value >= 10_000_000 ? 0 : 1)} مليون ${unit}`;
  if (value >= 1_000) return `${Math.round(value / 1_000)} ألف ${unit}`;
  return `${value} ${unit}`;
}

export const LISTINGS_AR = {
  metaTitle: (page: number) =>
    page > 1
      ? `المكاتب الإدارية للإيجار والبيع في مصر — صفحة ${page} | PLACES`
      : "المكاتب الإدارية للإيجار والبيع في مصر | PLACES",
  metaDescription:
    "تصفح المكاتب الإدارية المتاحة للإيجار والبيع في التجمع الخامس، الشيخ زايد، 6 أكتوبر، المعادي، وسط البلد وشيراتون، وقارن المساحات والأسعار مع فريق PLACES.",
  breadcrumbHome: "الرئيسية",
  breadcrumbListings: "المكاتب المتاحة",
  itemListName: "وحدات PLACES المتاحة",

  // Heading (no counts)
  loadingHeading: "مكاتب إدارية في القاهرة",
  dealRent: "مكاتب إدارية للإيجار",
  dealSale: "مكاتب إدارية للبيع",
  dealIncome: "عقارات مدرة للدخل",
  dealAny: "مكاتب إدارية للإيجار والبيع",
  inWord: "في",
  cairo: "القاهرة",
  matching: (q: string) => `نتائج البحث عن «${q}»`,
  clearAll: "مسح الكل",

  // Toolbar
  gridView: "عرض شبكي",
  listView: "عرض قائمة",
  showMap: "إظهار الخريطة",
  hideMap: "إخفاء الخريطة",
  sortAria: "ترتيب الوحدات",
  sortLabel: "الترتيب:",
  sort: {
    newest: "الأحدث أولًا",
    "price-low": "السعر: من الأقل إلى الأعلى",
    "price-high": "السعر: من الأعلى إلى الأقل",
    "area-large": "المساحة: من الأكبر إلى الأصغر",
    "area-small": "المساحة: من الأصغر إلى الأكبر",
  },

  // States
  loadFailed: "تعذر تحميل الوحدات",
  tryLater: "يرجى المحاولة مرة أخرى لاحقًا.",
  emptyTitle: "لا توجد وحدات تطابق معايير البحث",
  emptyText: "جرّب إزالة بعض المعايير لعرض نتائج أكثر، أو تصفح كل الوحدات المتاحة.",
  clearAllFilters: "مسح كل المعايير",
  browseAll: "تصفح كل الوحدات",

  // Pagination
  pagesAria: "صفحات الوحدات",
  previous: "السابق",
  next: "التالي",
} as const;

export const FILTERS_AR = {
  // Filter bar
  searchPlaceholder: "ابحث باسم المشروع أو المنطقة",
  searchAria: "البحث في الوحدات",
  clearSearch: "مسح البحث",
  deal: "نوع المعاملة",
  location: "المنطقة",
  size: "المساحة",
  budget: "الميزانية",
  any: "الكل",
  allLocations: "كل المناطق",
  deals: { Rent: "للإيجار", Sale: "للبيع", "Income Property": "عقار مدر للدخل" },
  upTo: (v: string) => `حتى ${v}`,
  orMore: (v: string) => `${v} فأكثر`,
  sqm: "م²",
  areaHeading: "المساحة (م²)",
  min: "من",
  max: "إلى",
  minAreaAria: "الحد الأدنى للمساحة بالمتر المربع",
  maxAreaAria: "الحد الأقصى للمساحة بالمتر المربع",
  budgetLockedAria: "الميزانية — اختر نوع المعاملة أولًا",
  pickDealFirst: "اختر نوع المعاملة أولًا",
  moreFilters: "تصفية متقدمة",

  // "More filters" sheet
  reset: "إعادة الضبط",
  transaction: "نوع المعاملة",
  subtype: "نوع المشروع",
  handover: "حالة التسليم",
  budgetHint: "اختر نوع المعاملة أعلاه (للبيع أو للإيجار أو عقار مدر للدخل) لتحديد الميزانية.",

  // Budget fields
  budgetCurrencyAria: "عملة الميزانية",
  currency: { EGP: "ج.م", USD: "دولار" },
  currencyName: { EGP: "بالجنيه المصري", USD: "بالدولار" },
  budgetLabel: { rent: "الإيجار الشهري", sale: "السعر الإجمالي" },
  example: (v: string) => `مثال: ${v}`,
  minBudgetAria: (label: string, cur: string) => `الحد الأدنى — ${label} ${cur}`,
  maxBudgetAria: (label: string, cur: string) => `الحد الأقصى — ${label} ${cur}`,
} as const;

export const MAP_AR = {
  priceOnRequest: "السعر عند الطلب",
  from: (amount: string, currency: string) => `يبدأ من ${amount} ${currency}`,
  noMappedTitle: "لا توجد مشروعات على الخريطة",
  noMappedText: "لا تنتمي أي من الوحدات الحالية إلى مشروع له موقع محفوظ. حدد مواقع المشروعات من نموذج الوحدة في لوحة التحكم.",
  closePreview: "إغلاق المعاينة",
  projectsHere: (n: number) => `${projectsAr(n)} في هذا الموقع`,
  project: "المشروع",
  seeThisUnit: "عرض هذه الوحدة",
  seeUnitsIn: (n: number, project: string) => `عرض ${n === 2 ? "الوحدتين" : unitsAr(n)} في ${project}`,
  officesIn: (n: number, project: string) => `${officesAr(n)} في ${project}`,
  officesInProjects: (n: number, projects: number) => `${officesAr(n)} في ${projectsAr(projects)}`,
} as const;
