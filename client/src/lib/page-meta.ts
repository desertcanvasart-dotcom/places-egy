// Shared by the pages (useDocumentMeta) and script/prerender.ts, so the title
// crawlers see before JS matches what renders after. Keep free of "@/" imports:
// the build script imports this file directly.

import { GUIDES_HUB_AR } from "./guides-ar";

const SITE = "https://places-egy.com";

export interface StaticPageMeta {
  title: string;
  description: string;
  url: string;
}

export const STATIC_PAGE_META = {
  // Hub pages (2 Dec): one wording for the page, the build-time HTML and the
  // server, built around the positioning "PLACES, an office real estate broker".
  "/listings": {
    title: "Office Listings in Egypt — All Available Offices | PLACES",
    description:
      "Offices for rent and sale in New Cairo, Sheikh Zayed, 6th October, Downtown, Sheraton and Maadi, listed by PLACES, an office real estate broker in Egypt.",
    url: `${SITE}/listings`,
  },
  "/developers": {
    title: "Real Estate Developers in Egypt — Office Projects | PLACES",
    description:
      "Office projects by Egypt's leading developers, from Emaar, SODIC and Marakez to Palm Hills and ORA, with the units PLACES has available now.",
    url: `${SITE}/developers`,
  },
  "/guides": {
    title: "Cairo Office Guides — Renting, Buying & Fit-Out | PLACES",
    description:
      "Practical guides to renting, buying, sizing and fitting out an office in Cairo, with real 2026 numbers. Written by PLACES, an office real estate broker.",
    url: `${SITE}/guides`,
  },
  "/faqs": {
    title: "Cairo Office FAQs — Renting, Buying & Investing | PLACES",
    description:
      "Answers to what companies and investors ask about renting, buying and investing in offices in Egypt, from the advisors at PLACES, an office broker.",
    url: `${SITE}/faqs`,
  },
  "/locations": {
    title: "Office Locations in Cairo — Business Districts | PLACES",
    description:
      "Compare Cairo's six office districts, New Cairo, Sheikh Zayed, 6th October, Downtown, Sheraton and Maadi, with projects, prices and advice from PLACES.",
    url: `${SITE}/locations`,
  },
  "/admin": {
    title: "Admin Offices for Rent & Sale in Egypt | PLACES",
    description:
      "Administrative offices for rent and sale in business parks, office buildings and mixed-use projects across Egypt. Find yours with PLACES, an office broker.",
    url: `${SITE}/admin`,
  },
  "/why-places": {
    title: "Why PLACES | Office Real Estate Broker in Egypt",
    description:
      "PLACES is an office real estate broker in Egypt. We help companies and investors rent, buy and resell administrative offices, with honest advice and real data.",
    url: `${SITE}/why-places`,
  },
  "/contact": {
    title: "Contact PLACES | Office Real Estate Broker in Cairo",
    description:
      "Talk to PLACES, an office real estate broker in Cairo. Call, WhatsApp or send your requirements and an advisor gets back to you the same day.",
    url: `${SITE}/contact`,
  },
  "/projects": {
    title: "Office Projects in Cairo — All Developments | PLACES",
    description:
      "Office projects across Cairo: business parks, office buildings and mixed-use developments, with the developer, the location and the offices PLACES has listed.",
    url: `${SITE}/projects`,
  },
  "/blog": {
    title: "Cairo Office Market Blog — Insights & Guides | PLACES",
    description:
      "Articles from PLACES, an office real estate broker in Egypt, on Cairo's office market: rents, developers, buying vs renting and area comparisons.",
    url: `${SITE}/blog`,
  },
  "/services/tenant-representation": {
    title: "Tenant Representation in Cairo | Office Leasing | PLACES",
    description:
      "Tenant representation for companies in Cairo, Egypt. As your tenant rep broker, PLACES finds office space and negotiates your lease. Free for tenants.",
    url: `${SITE}/services/tenant-representation`,
  },
  "/services/primary-property": {
    title: "Primary Property in Egypt — Offices From Developers | PLACES",
    description:
      "Primary property in Egypt: buy offices directly from developers, off-plan or at launch, with the unit, developer and payment plan assessed first.",
    url: `${SITE}/services/primary-property`,
  },
  "/services/property-resale": {
    title: "Property Resale in Egypt — Buy & Sell Offices | PLACES",
    description:
      "Property resale in Egypt: buy or sell an office that has already been transacted, priced on comparable transactions, with the transfer managed.",
    url: `${SITE}/services/property-resale`,
  },
  "/services/investment-consultation": {
    title: "Office Investment Consultation in Egypt | PLACES",
    description:
      "Real estate investment consultation in Egypt: objective, data-driven advice on yield, vacancy and capital growth for commercial and administrative assets.",
    url: `${SITE}/services/investment-consultation`,
  },
  "/services/income-generating-property": {
    title: "Income Property in Egypt — Leased Offices for Sale | PLACES",
    description:
      "Income generating property in Egypt: find and buy units with real tenant demand, realistic net yield and lease terms that protect your rental income.",
    url: `${SITE}/services/income-generating-property`,
  },
  "/glossary": {
    title: "Office Real Estate Glossary — Leasing & Investing | PLACES",
    description:
      "A working glossary of administrative real estate terms — leasing, financing, contracts, unit specs — used by PLACES and Egypt's office market professionals.",
    url: `${SITE}/glossary`,
  },
  "/resources/market-report": {
    title: "Cairo Office Market Report 2026 — Free Download | PLACES",
    description:
      "Pricing trends, supply pipeline, top developers, and yield analysis across Cairo's six most active office districts. Free PDF report from the PLACES advisory team.",
    url: `${SITE}/resources/market-report`,
  },
  "/privacy-policy": {
    title: "Privacy Policy | PLACES",
    description:
      "How PLACES collects, uses, and protects the personal information you share on places-egy.com, including cookies, enquiries, and analytics.",
    url: `${SITE}/privacy-policy`,
  },
  "/terms-of-service": {
    title: "Terms of Service | PLACES",
    description:
      "The terms that govern your use of places-egy.com and PLACES' real estate advisory and brokerage services in Egypt.",
    url: `${SITE}/terms-of-service`,
  },
} satisfies Record<string, StaticPageMeta>;

/**
 * Arabic twins of static pages (29 Nov), keyed by the Arabic path. Used by the
 * pages (useDocumentMeta) and script/prerender.ts (Arabic build-time HTML).
 */
export const AR_PAGE_META: Record<string, StaticPageMeta> = {
  "/ar/services/tenant-representation": {
    title: "وسيط عقاري للشركات في القاهرة | إيجار مكاتب إدارية | PLACES",
    description:
      "PLACES وسيط عقاري يمثل الشركات لا الملاك في إيجار المكاتب الإدارية بالقاهرة: نبحث ونقارن ونتفاوض ونراجع عقد الإيجار. الخدمة مجانية للمستأجرين.",
    url: `${SITE}/ar/services/tenant-representation`,
  },
  "/ar/services": {
    title: "خدمات المكاتب الإدارية | إيجار وشراء واستثمار | PLACES",
    description:
      "خدمات المكاتب الإدارية في مصر: وسيط عقاري للشركات (مجاني للمستأجرين)، والشراء من المطور، وإعادة البيع، والاستشارات الاستثمارية، والعقارات المدرة للدخل.",
    url: `${SITE}/ar/services`,
  },
  "/ar/services/primary-property": {
    title: "شراء مكاتب إدارية من المطور مباشرة في مصر | PLACES",
    description:
      "اشترِ مكتبك الإداري مباشرة من المطور في مصر، تحت الإنشاء أو عند الطرح، بعد تقييم الوحدة والمطور وخطة السداد. وصول مبكر قبل الطرح ومتابعة حتى الاستلام.",
    url: `${SITE}/ar/services/primary-property`,
  },
  "/ar/services/property-resale": {
    title: "إعادة بيع المكاتب الإدارية في مصر | شراء وبيع | PLACES",
    description:
      "اشترِ أو بِع مكتبًا إداريًا إعادة بيع في مصر بتسعير صادق مبني على صفقات مشابهة، مع مشترين جادين ومتابعة نقل الملكية حتى الاستلام.",
    url: `${SITE}/ar/services/property-resale`,
  },
  "/ar/services/investment-consultation": {
    title: "استشارات الاستثمار العقاري في مصر | PLACES",
    description:
      "استشارات استثمار عقاري مبنية على البيانات للأصول التجارية والإدارية في مصر: العائد ومعدلات الشغور ونمو القيمة وسجل المطور، قبل أن تستثمر.",
    url: `${SITE}/ar/services/investment-consultation`,
  },
  "/ar/services/income-generating-property": {
    title: "عقارات مدرة للدخل في مصر | مكاتب بعائد إيجاري | PLACES",
    description:
      "نوفر لك مكاتب ووحدات تجارية تحقق دخلًا إيجاريًا ثابتًا في مصر، ونتحقق من طلب المستأجرين ونحسب العائد الصافي ونراجع عقد الإيجار قبل أن تشتري.",
    url: `${SITE}/ar/services/income-generating-property`,
  },
  "/ar/guides": {
    title: GUIDES_HUB_AR.title,
    description: GUIDES_HUB_AR.description,
    url: `${SITE}/ar/guides`,
  },
  "/ar/admin": {
    title: "مكاتب إدارية للإيجار والبيع في القاهرة | PLACES",
    description:
      "مكاتب إدارية للإيجار والبيع في القاهرة: بيزنس بارك ومبانٍ إدارية ومشروعات متعددة الاستخدامات في التجمع الخامس والشيخ زايد و6 أكتوبر والمعادي.",
    url: `${SITE}/ar/admin`,
  },
  "/ar/admin/business-park": {
    title: "مكاتب إدارية في بيزنس بارك بالقاهرة | إيجار وبيع | PLACES",
    description:
      "مكاتب للإيجار والبيع في مشروعات البيزنس بارك بالقاهرة: مواقف سيارات وأمن ومساحات خضراء وبنية تحتية حديثة في التجمع الخامس والشيخ زايد و6 أكتوبر.",
    url: `${SITE}/ar/admin/business-park`,
  },
  "/ar/admin/business-building": {
    title: "مكاتب في مبانٍ إدارية بالقاهرة | إيجار وبيع | PLACES",
    description:
      "مكاتب للإيجار والبيع في مبانٍ إدارية بالقاهرة، من الأدوار المكتبية حتى المقرات الكاملة، في التجمع الخامس والمعادي ووسط البلد.",
    url: `${SITE}/ar/admin/business-building`,
  },
  "/ar/admin/mixed-use": {
    title: "مكاتب إدارية في مشروعات متعددة الاستخدامات بالقاهرة | PLACES",
    description:
      "مكاتب إدارية للإيجار والبيع داخل مشروعات متعددة الاستخدامات بالقاهرة تجمع المكاتب والمحلات والخدمات في مكان واحد.",
    url: `${SITE}/ar/admin/mixed-use`,
  },
  "/ar/developers": {
    title: "المطورون العقاريون في مصر | مشروعات مكاتب إدارية | PLACES",
    description:
      "مشروعات المكاتب الإدارية والتجارية لأهم المطورين في مصر: سوديك وإعمار مصر وماجد الفطيم وبالم هيلز ومراكز وأورا وغيرهم، مع الوحدات المتاحة الآن.",
    url: `${SITE}/ar/developers`,
  },
  "/ar/projects": {
    title: "مشروعات المكاتب الإدارية في القاهرة | PLACES",
    description:
      "تصفح مشروعات المكاتب الإدارية في القاهرة من بيزنس بارك ومبانٍ إدارية ومشروعات متعددة الاستخدامات، مع المطور والموقع لكل مشروع، من اختيار PLACES.",
    url: `${SITE}/ar/projects`,
  },
  "/ar/locations": {
    title: "مكاتب إدارية في القاهرة حسب المنطقة | PLACES",
    description:
      "مكاتب إدارية للإيجار والبيع في أنشط ست مناطق أعمال في القاهرة: التجمع الخامس والشيخ زايد و6 أكتوبر ووسط البلد وشيراتون والمعادي.",
    url: `${SITE}/ar/locations`,
  },
  "/ar/why-places": {
    title: "لماذا PLACES | وسيط عقاري متخصص في المكاتب الإدارية",
    description:
      "تعرّف على فريق PLACES، وسيط عقاري (بروكر) متخصص في المكاتب الإدارية في مصر، بيعًا وإيجارًا واستشارة في التجمع الخامس والشيخ زايد والمعادي.",
    url: `${SITE}/ar/why-places`,
  },
  "/ar/resources/market-report": {
    title: "تقرير سوق المكاتب في القاهرة 2026 | تحميل مجاني | PLACES",
    description:
      "أسعار المكاتب الإدارية والمعروض القادم وأهم المطورين وتحليل العوائد في أنشط ست مناطق أعمال بالقاهرة. تقرير PDF مجاني من فريق PLACES الاستشاري.",
    url: `${SITE}/ar/resources/market-report`,
  },
  "/ar/saved": {
    title: "مكاتبك المحفوظة | PLACES",
    description: "المكاتب الإدارية التي حفظتها على PLACES: راجعها، وشاركها مع مستشار، أو تصفح المزيد.",
    url: `${SITE}/ar/saved`,
  },
  "/ar/privacy-policy": {
    title: "سياسة الخصوصية | PLACES",
    description: "كيف تجمع PLACES البيانات التي تقدمها عند استخدام موقع places-egy.com وتستخدمها وتحميها.",
    url: `${SITE}/ar/privacy-policy`,
  },
  "/ar/terms-of-service": {
    title: "شروط الاستخدام | PLACES",
    description: "الشروط التي تحكم استخدامك لموقع places-egy.com وخدمات الاستشارات والوساطة العقارية التي تقدمها PLACES في مصر.",
    url: `${SITE}/ar/terms-of-service`,
  },
  "/ar/contact": {
    title: "تواصل مع PLACES | استشارة في إيجار وشراء المكاتب الإدارية",
    description:
      "تواصل مع PLACES لإيجار أو شراء مكتب إداري أو للاستشارة الاستثمارية في مصر: اتصال مباشر أو واتساب أو بريد إلكتروني، ورد في اليوم نفسه.",
    url: `${SITE}/ar/contact`,
  },
};

/**
 * Area guide descriptions (2 Dec), written for search results (≤160
 * characters); the long subtitles on the pages were being cut mid-sentence.
 */
export const LOCATION_META_DESCRIPTION: Record<string, { en: string; ar: string }> = {
  "new-cairo": {
    en: "Offices in New Cairo, Egypt's fastest-growing business hub and home to most business parks. Projects, developers and prices from PLACES, your office broker.",
    ar: "مكاتب إدارية في التجمع الخامس، أسرع مراكز الأعمال نموًا في مصر وموطن أغلب مشروعات البيزنس بارك. المشروعات والمطورون والأسعار من PLACES، وسيطك العقاري للمكاتب.",
  },
  "sheikh-zayed": {
    en: "Offices in Sheikh Zayed, the business corridor of West Cairo on the 26th of July Axis. Projects, developers and prices from PLACES, your office broker.",
    ar: "مكاتب إدارية في الشيخ زايد، ممر الأعمال الأكثر اتصالًا في غرب القاهرة على محور 26 يوليو. المشروعات والمطورون والأسعار من PLACES، وسيطك العقاري للمكاتب.",
  },
  "6th-october": {
    en: "Offices in 6th October, a large planned city west of Cairo with mature infrastructure and lower prices. Projects and prices from PLACES, your office broker.",
    ar: "مكاتب إدارية في 6 أكتوبر، مدينة مخططة كبيرة غرب القاهرة ببنية تحتية مكتملة وأسعار تنافسية. المشروعات والأسعار من PLACES، وسيطك العقاري للمكاتب.",
  },
  "downtown-cairo": {
    en: "Offices in Downtown Cairo, Egypt's original business centre near government offices and the metro. Projects and prices from PLACES, your office broker.",
    ar: "مكاتب إدارية في وسط البلد، مركز الأعمال الأصلي في مصر قرب الجهات الحكومية والمترو. المشروعات والأسعار من PLACES، وسيطك العقاري للمكاتب.",
  },
  maadi: {
    en: "Offices in Maadi, a quiet, well-connected address favoured by multinationals and embassies. Projects, developers and prices from PLACES, your office broker.",
    ar: "مكاتب إدارية في المعادي، عنوان هادئ ومتصل جيدًا تفضله الشركات متعددة الجنسيات والسفارات. المشروعات والمطورون والأسعار من PLACES، وسيطك العقاري للمكاتب.",
  },
  sheraton: {
    en: "Offices in Sheraton, a busy east Cairo corridor between Heliopolis and Nasr City, minutes from the airport. Projects and prices from PLACES, your office broker.",
    ar: "مكاتب إدارية في شيراتون، ممر تجاري نشط شرق القاهرة بين مصر الجديدة ومدينة نصر وقريب من المطار. المشروعات والأسعار من PLACES، وسيطك العقاري للمكاتب.",
  },
};

/** Arabic blog hub (2 Dec): same positioning as the English one. */
export const BLOG_HUB_META_AR = {
  title: "مدونة سوق المكاتب الإدارية في القاهرة | PLACES",
  description:
    "مقالات من PLACES، وسيط عقاري (بروكر) للمكاتب الإدارية في مصر، عن سوق المكاتب في القاهرة: الإيجارات والمطورون والشراء مقابل الإيجار ومقارنة المناطق.",
  url: "https://places-egy.com/ar/blog",
};

/**
 * Share-card photo per page (2 Dec), by English path; Arabic twins use the
 * same photo. Each is the page's own hero photo. Pages not listed keep the
 * brand card (og-image.jpg). Left out on purpose until real photos exist:
 * Maadi, 6th October and Sheraton (their heroes show a villa / a hotel).
 */
export const PAGE_IMAGE: Record<string, string> = {
  "/services": "/images/general-office.jpg",
  "/services/tenant-representation": "/images/leasing.jpg",
  "/services/primary-property": "/images/hero-main.jpg",
  "/services/property-resale": "/images/hero-section.jpg",
  "/services/investment-consultation": "/images/investment-consultation.jpg",
  "/services/income-generating-property": "/images/Allegria-Business-Park.jpg",
  "/admin/business-park": "/images/business-park.jpg",
  "/admin/mixed-use": "/images/mixed-use.jpg",
  "/locations/new-cairo": "/images/new-cairo.jpg",
  "/rent/new-cairo": "/images/new-cairo.jpg",
  "/buy/new-cairo": "/images/new-cairo.jpg",
  "/income-property/new-cairo": "/images/new-cairo.jpg",
  "/locations/sheikh-zayed": "/images/Sheikh-zayed.jpg",
  "/rent/sheikh-zayed": "/images/Sheikh-zayed.jpg",
  "/locations/downtown-cairo": "/images/downtown-cairo.jpg",
};

/** Absolute share-card URL for a page URL (either language), or undefined. */
export function pageImageFor(url: string | null | undefined): string | undefined {
  if (!url) return undefined;
  const path = url.replace(/^https?:\/\/[^/]+/, "").replace(/\/+$/, "") || "/";
  const en = path === "/ar" ? "/" : path.startsWith("/ar/") ? path.slice(3) : path;
  const img = PAGE_IMAGE[en];
  return img ? `${SITE}${encodeURI(img)}` : undefined;
}
