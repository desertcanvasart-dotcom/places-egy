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
      "اعثر على مكاتب ووحدات تجارية تحقق دخلًا إيجاريًا ثابتًا في مصر: نتحقق من طلب المستأجرين ونحسب العائد الصافي ونراجع عقد الإيجار قبل أن تشتري.",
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
    title: "لماذا PLACES | متخصصون في المكاتب الإدارية في مصر",
    description:
      "تعرّف على فريق PLACES ومهمته: شريكك المتخصص في المكاتب الإدارية في مصر، بيعًا وإيجارًا واستشارة، في التجمع الخامس والشيخ زايد و6 أكتوبر ووسط البلد وشيراتون والمعادي.",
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
