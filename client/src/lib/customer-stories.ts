// Customer Stories (5 Dec): /customer-stories (hub) and /customer-stories/{slug},
// with Arabic twins under /ar. In the menu under Resources; not in the URL. Plan: seo-plans/8-client-stories-plan-2026-12-05.md.
// Shared by the React pages, the server renderer (server/seo/customer-stories.ts),
// the sitemap and the link cards on other pages, so: no "@/" imports and no
// browser-only APIs.
//
// Rules:
//   - A story appears on the live site only with status "published", which
//     means the client approved the text, their name, logo, quote and numbers.
//   - Until STORIES_MIN_LIVE stories are published, the hub and the story
//     pages are noindex, out of the sitemap, the menu and llms.txt, and no other
//     page links to them (a thin, half-empty section hurts more than it helps).
//   - "draft" stories are visible only in the local dev preview.
//   - House rules: no colons in titles or headings, titles ≤60 characters with
//     the office keyword, "PLACES" in Latin letters in Arabic too, formal
//     Arabic, no listing counts.

export type AreaSlug = "new-cairo" | "sheikh-zayed" | "6th-october" | "downtown-cairo" | "sheraton" | "maadi";

export interface StoryText {
  /** <title>, ≤60 characters, no colon, ends with "| PLACES". */
  title: string;
  /** Meta description, ≤160 characters. */
  description: string;
  /** H1, no colon. */
  h1: string;
  /** One-line result for the hub card and the "at a glance" box. */
  result: string;
  industry: string;
  /** How long it took, e.g. "9 weeks from first call to signing". */
  timeline: string;
  /** Short form for the big numbers band, e.g. "9 weeks". */
  timelineShort?: string;
  situation: string;
  needs: string[];
  search: string;
  deal: string;
  outcome: string;
  quote?: { text: string; name: string; role: string };
}

export interface CustomerStory {
  slug: string;
  status: "draft" | "published";
  /** ISO date the story went live (or will). */
  published: string;
  updated?: string;
  client: { name: string; nameAr?: string; logo?: string; website?: string };
  /** PLACES team member who ran the deal (experience signal). */
  advisor?: string;
  need: "hq" | "expansion" | "regional" | "relocation" | "purchase";
  sizeSqm: number;
  deal: "lease" | "purchase";
  area: AreaSlug;
  /** Exact project name from lib/projects.ts (links + similar offices). */
  project?: string;
  /** Developer slug from lib/enums.ts DEVELOPER_OPTIONS. */
  developer?: string;
  /** Main photo of the finished office (real photos only). */
  image?: string;
  en: StoryText;
  ar: StoryText;
}

/** Hub address (English); Arabic is /ar + this. */
export const STORIES_HUB = "/customer-stories";

/** Published stories needed before the section is indexed and linked. */
export const STORIES_MIN_LIVE = 3;

export const AREA_NAMES: Record<AreaSlug, { en: string; ar: string }> = {
  "new-cairo": { en: "New Cairo", ar: "القاهرة الجديدة" },
  "sheikh-zayed": { en: "Sheikh Zayed", ar: "الشيخ زايد" },
  "6th-october": { en: "6th October", ar: "السادس من أكتوبر" },
  "downtown-cairo": { en: "Downtown Cairo", ar: "وسط القاهرة" },
  sheraton: { en: "Sheraton", ar: "شيراتون" },
  maadi: { en: "Maadi", ar: "المعادي" },
};

export const NEED_LABELS: Record<CustomerStory["need"], { en: string; ar: string }> = {
  hq: { en: "New headquarters", ar: "مقر رئيسي جديد" },
  expansion: { en: "Expansion", ar: "توسع" },
  regional: { en: "Regional office", ar: "مكتب إقليمي" },
  relocation: { en: "Relocation", ar: "نقل المقر" },
  purchase: { en: "Office purchase", ar: "شراء مكتب" },
};

// ── The stories ──────────────────────────────────────────────────────────────
// Add real stories above the sample. Keep the sample as a "draft": it is a
// layout example only and never appears on the live site.
export const CUSTOMER_STORIES: CustomerStory[] = [
  {
    slug: "sample-tech-company-district-5-new-cairo",
    status: "draft",
    published: "2026-12-05",
    client: { name: "Sample Company", nameAr: "شركة نموذجية" },
    advisor: "PLACES advisory team",
    need: "hq",
    sizeSqm: 2350,
    deal: "lease",
    area: "new-cairo",
    project: "District 5",
    developer: "marakez",
    image: "/images/District-5.jpg",
    en: {
      title: "How a Tech Company Found a 2,350 SQM Office | PLACES",
      description:
        "SAMPLE LAYOUT. How PLACES helped a growing tech company compare business parks in New Cairo and lease a 2,350 SQM headquarters in District 5.",
      h1: "How a growing tech company secured a 2,350 SQM headquarters in District 5",
      result: "SAMPLE. Signed below the asking rent with a fit-out period included",
      industry: "Software",
      timeline: "SAMPLE. 10 weeks from first call to signing",
      timelineShort: "10 weeks",
      situation:
        "SAMPLE TEXT, REPLACE WITH THE CLIENT'S STORY. The team had outgrown its office in Nasr City and was hiring fast. The lease was ending within six months, and the company wanted one headquarters in New Cairo, close to where most of its people live.",
      needs: [
        "2,000–2,500 SQM on one or two floors",
        "Finished or semi-finished, ready within four months",
        "Parking for at least 60 cars",
        "A business park with food and services on site",
      ],
      search:
        "SAMPLE. We compared business parks along the Ring Road and South 90 Street, toured six buildings with the leadership team and narrowed the list to three. Two were dropped because the floor plates were too small for one open team floor.",
      deal:
        "SAMPLE. PLACES negotiated the rent below the landlord's asking price, a rent-free fit-out period and a cap on yearly increases, and checked the contract terms with the client's lawyer before signing.",
      outcome: "SAMPLE. The team moved in on schedule and now works from one floor plate with room to grow.",
      quote: {
        text: "SAMPLE QUOTE. PLACES knew every building we asked about and saved us weeks of viewings.",
        name: "Name Surname",
        role: "Head of Operations",
      },
    },
    ar: {
      title: "كيف وجدت شركة تقنية مكتبًا بمساحة 2,350 متر | PLACES",
      description:
        "نموذج للتصميم فقط. كيف ساعدت PLACES شركة تقنية على المقارنة بين مجمعات الأعمال في القاهرة الجديدة واستئجار مقر بمساحة 2,350 مترًا في District 5.",
      h1: "كيف حصلت شركة تقنية على مقر رئيسي بمساحة 2,350 مترًا في District 5",
      result: "نموذج. توقيع العقد بإيجار أقل من المطلوب مع فترة تجهيز",
      industry: "البرمجيات",
      timeline: "نموذج. 10 أسابيع من أول اتصال حتى التوقيع",
      timelineShort: "10 أسابيع",
      situation:
        "نص نموذجي يُستبدل بقصة العميل. كان فريق الشركة قد تجاوز مساحة مكتبه في مدينة نصر مع توظيف سريع، وكان العقد ينتهي خلال ستة أشهر، فأرادت الشركة مقرًا واحدًا في القاهرة الجديدة قريبًا من سكن معظم الموظفين.",
      needs: [
        "من 2,000 إلى 2,500 متر في طابق أو طابقين",
        "تشطيب كامل أو نصف تشطيب، جاهز خلال أربعة أشهر",
        "مواقف لستين سيارة على الأقل",
        "مجمع أعمال به مطاعم وخدمات",
      ],
      search:
        "نموذج. قارنّا بين مجمعات الأعمال على الطريق الدائري وشارع التسعين الجنوبي، وزرنا ستة مبانٍ مع الإدارة، ثم اختصرنا القائمة إلى ثلاثة. استُبعد مبنيان لأن مساحة الطابق لم تكفِ لفريق واحد.",
      deal:
        "نموذج. تفاوضت PLACES على إيجار أقل من السعر المطلوب، وفترة تجهيز بدون إيجار، وحد أقصى للزيادة السنوية، وراجعت بنود العقد مع محامي العميل قبل التوقيع.",
      outcome: "نموذج. انتقل الفريق في الموعد المحدد ويعمل الآن في طابق واحد مع مساحة للتوسع.",
      quote: {
        text: "اقتباس نموذجي. كانت PLACES تعرف كل مبنى سألنا عنه، ووفرت علينا أسابيع من المعاينات.",
        name: "الاسم",
        role: "مدير العمليات",
      },
    },
  },
];

/** Live stories (published), newest first. */
export function publishedStories(includeDrafts = false): CustomerStory[] {
  return CUSTOMER_STORIES.filter((s) => includeDrafts || s.status === "published").sort((a, b) => b.published.localeCompare(a.published));
}

/** Indexed + linked from other pages only once enough stories are live. */
export function storiesLive(includeDrafts = false): boolean {
  // Local preview (includeDrafts) always shows the section so it can be checked.
  return includeDrafts || publishedStories().length >= STORIES_MIN_LIVE;
}

export function storyBySlug(slug: string, includeDrafts = false): CustomerStory | null {
  return publishedStories(includeDrafts).find((s) => s.slug === slug) ?? null;
}

export const storyPath = (s: Pick<CustomerStory, "slug">) => `${STORIES_HUB}/${s.slug}`;

/** Stories for a link card on another page (area, project, developer). Empty until the section is live. */
export function storiesFor(
  filter: { area?: string; project?: string; developer?: string },
  includeDrafts = false,
): CustomerStory[] {
  if (!storiesLive(includeDrafts)) return [];
  const norm = (s?: string | null) => (s ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  return publishedStories(includeDrafts).filter(
    (s) =>
      (!filter.area || s.area === filter.area) &&
      (!filter.project || norm(s.project) === norm(filter.project)) &&
      (!filter.developer || s.developer === filter.developer),
  );
}

/** "2,350 SQM" / "2,350 متر". */
export function sizeLabel(s: CustomerStory, lang: "en" | "ar"): string {
  const n = s.sizeSqm.toLocaleString("en-US");
  return lang === "ar" ? `${n} متر مربع` : `${n} SQM`;
}

export function dealLabel(s: CustomerStory, lang: "en" | "ar"): string {
  if (s.deal === "purchase") return lang === "ar" ? "شراء" : "Purchase";
  return lang === "ar" ? "إيجار" : "Lease";
}

export const HUB_COPY = {
  en: {
    title: "Customer Stories | Office Moves in Cairo | PLACES",
    description:
      "How companies found, negotiated and moved into their offices in Cairo with PLACES. Real client stories with sizes, areas, timelines and results.",
    eyebrow: "Customer Stories",
    h1: "How companies found their offices with PLACES",
    intro:
      "Real moves, told with our clients' approval. Each story shows what the company needed, how we searched and negotiated, and how it ended, with the size, area and timeline.",
    cardCta: "Read the story",
    moreHeading: "More companies we have placed",
  },
  ar: {
    title: "قصص عملاء PLACES في المكاتب الإدارية بالقاهرة",
    description:
      "كيف وجدت الشركات مكاتبها في القاهرة وتفاوضت عليها وانتقلت إليها مع PLACES. قصص حقيقية بالمساحة والمنطقة والمدة والنتيجة.",
    eyebrow: "قصص العملاء",
    h1: "كيف وجدت الشركات مكاتبها مع PLACES",
    intro:
      "انتقالات حقيقية تُنشر بموافقة عملائنا. توضح كل قصة احتياجات الشركة، وكيف بحثنا وتفاوضنا، وكيف انتهت، مع المساحة والمنطقة والمدة.",
    cardCta: "اقرأ القصة",
    moreHeading: "شركات أخرى ساعدناها",
  },
} as const;

/**
 * Article JSON-LD for a story: about = the client, mentions = the project and
 * area. No Review/AggregateRating about PLACES (self-serving, see the plan).
 */
export function storySchema(s: CustomerStory, lang: "en" | "ar", site: string) {
  const t = s[lang];
  const url = `${site}${lang === "ar" ? "/ar" : ""}${storyPath(s)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: t.h1,
    description: t.description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: s.published,
    dateModified: s.updated ?? s.published,
    inLanguage: lang,
    articleSection: lang === "ar" ? "قصص العملاء" : "Customer Stories",
    ...(s.image && { image: { "@type": "ImageObject", url: `${site}${encodeURI(s.image)}` } }),
    author: s.advisor
      ? { "@type": "Person", name: s.advisor, worksFor: { "@id": `${site}/#organization` } }
      : { "@type": "Organization", "@id": `${site}/#organization`, name: "PLACES" },
    publisher: { "@id": `${site}/#organization` },
    about: {
      "@type": "Organization",
      name: s.client.name,
      ...(s.client.website && { url: s.client.website }),
      ...(s.client.logo && { logo: `${site}${encodeURI(s.client.logo)}` }),
    },
    mentions: [
      ...(s.project ? [{ "@type": "Place", name: s.project }] : []),
      { "@type": "Place", name: `${AREA_NAMES[s.area].en}, Cairo, Egypt` },
    ],
  };
}
