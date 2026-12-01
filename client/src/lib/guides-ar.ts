// Arabic metadata for the guides (29 Nov): title (= H1), meta description,
// hub excerpt, image alt and "you'll learn" points, keyed by the English slug.
// Dates, images and reading time come from lib/guides.ts. No "@/" imports:
// script/prerender.ts imports this file.
// Titles lead with the Arabic searches from Ahrefs (EG): أسعار إيجار المكاتب،
// كيف تستأجر مكتبًا، شراء مكتب أم إيجاره، مساحة المكتب، تكلفة تشطيب مكتب.

export type GuideAr = {
  title: string;
  description: string;
  excerpt: string;
  imageAlt: string;
  learn: string[];
};

export const GUIDES_AR: Record<string, GuideAr> = {
  "office-rental-prices-cairo-2026": {
    title: "أسعار إيجار المكاتب في القاهرة 2026 حسب المنطقة",
    description:
      "كم يكلف إيجار مكتب إداري في القاهرة في 2026؟ سعر المتر حسب المنطقة: التجمع الخامس والشيخ زايد و6 أكتوبر ووسط البلد وشيراتون والمعادي، ببيانات حقيقية من السوق.",
    excerpt:
      "ما ستدفعه فعلًا للمتر في كل منطقة أعمال رئيسية بالقاهرة، بأسعار 2026 المطلوبة من المكاتب المجهزة حتى مساحات الكور آند شل.",
    imageAlt: "مبانٍ إدارية في Mivida Business Park بالتجمع الخامس",
    learn: ["إيجار المتر في مناطق الأعمال الست", "كيف تُسعَّر المكاتب في القاهرة فعلًا", "ما تفعله قبل أن تبدأ المعاينات"],
  },
  "how-to-rent-office-cairo": {
    title: "كيف تستأجر مكتبًا في القاهرة؟ الدليل الكامل 2026",
    description:
      "دليل خطوة بخطوة لإيجار مكتب إداري في القاهرة: من تحديد احتياجك واختيار المنطقة إلى التفاوض على شروط عقد الإيجار والتوقيع. من PLACES، المتخصصة في المكاتب الإدارية في مصر.",
    excerpt:
      "الخطوات السبع بالضبط، من تحديد المساحة التي تحتاجها حتى توقيع العقد، مع نقاط التفاوض التي يغفلها معظم المستأجرين.",
    imageAlt: "عقد إيجار مكتب جاهز للتوقيع",
    learn: ["الخطوات السبع من الطلب حتى توقيع العقد", "4 شروط في العقد تستحق التفاوض", "الأخطاء الأكثر تكلفة على المستأجرين"],
  },
  "buy-vs-rent-office-cairo": {
    title: "هل تشتري مكتبًا أم تستأجره في القاهرة؟",
    description:
      "هل تشتري شركتك مكتبها في القاهرة أم تستأجره؟ مقارنة مالية واستراتيجية بأرقام 2026، وحساب نقطة التعادل، والحالات التي يربح فيها كل خيار.",
    excerpt:
      "حساب نقطة التعادل على 5 سنوات بأرقام القاهرة في 2026، والحالات الأربع التي يربح فيها التملك بوضوح، والثلاث التي يكون فيها الإيجار هو الخيار الواضح.",
    imageAlt: "برج إداري زجاجي",
    learn: ["نقطة التعادل على 5 سنوات بأرقام 2026", "متى يربح الشراء ومتى يربح الإيجار", "الخيار المختلط الذي تغفله شركات كثيرة"],
  },
  "office-size-guide": {
    title: "ما مساحة المكتب التي تحتاجها شركتك؟ (م² لكل موظف)",
    description:
      "حاسبة مساحة المكتب 2026: كم مترًا مربعًا تحتاجه شركتك فعلًا حسب عدد الموظفين والعمل الهجين وطبيعة الأدوار، مع جدول مساحات عملي.",
    excerpt:
      "المعادلات المعتادة تعطي إجابة خاطئة للمكاتب في مصر. هذا جدول المساحات الذي تستخدمه PLACES مع عملائها، حسب نوع الدور وغرف الاجتماعات ونسبة العمل الهجين.",
    imageAlt: "مكتب خاص صغير بمكتبي عمل",
    learn: ["معادلة المتر المربع لكل موظف", "مساحة الاجتماعات والخدمات والممرات", "مثال محسوب لمكتب يضم 30 موظفًا"],
  },
  "office-fit-out-costs-cairo": {
    title: "تكلفة تشطيب مكتب إداري في القاهرة (ميزانية 2026)",
    description:
      "التكلفة الفعلية لتشطيب مكتب إداري في القاهرة في 2026: من الكور آند شل حتى المكتب المفروش بالكامل، بميزانية مفصلة حسب البند (القواطع والتكييف وتقنية المعلومات والأثاث) وأسعار المقاولين.",
    excerpt:
      "ميزانية التشطيب لعام 2026 بندًا بندًا، من القواطع حتى شبكات الاتصال، مع أربعة بنود يقلل معظم أصحاب الشركات الصغيرة والمتوسطة من تقديرها.",
    imageAlt: "مكتب مفتوح مشطب بقواطع زجاجية",
    learn: ["التكلفة لثلاثة مستويات تشطيب", "الميزانية المفصلة حسب البند", "المدة الحقيقية للتشطيب"],
  },
  "how-to-choose-office-broker-egypt": {
    title: "كيف تختار شركة بروكر عقارات للمكاتب في مصر",
    description:
      "كيف تختار وسيطًا عقاريًا (بروكر) لمكتب شركتك في مصر: ماذا يفعل، ومن يدفع العمولة، و8 أسئلة تطرحها قبل التعاقد، وعلامات التحذير.",
    excerpt:
      "ماذا يفعل وسيط المكاتب فعلًا، ومن يدفع العمولة في مصر (غالبًا ليس أنت)، و8 أسئلة تطرحها، والعلامات التي تعني أن تبحث عن غيره.",
    imageAlt: "مستشار وعميل يراجعان أرقامًا على مكتب",
    learn: ["من يدفع عمولة الوسيط في مصر", "8 أسئلة قبل التعاقد مع وسيط", "علامات التحذير التي تجعلك تبتعد"],
  },
};

/**
 * The guides the Arabic area pages point to in their "before you sign / buy"
 * box (29 Nov): the FAQ section has no Arabic version, the guides do.
 */
export function beforeGuidesAr(deal: string): Array<{ path: string; label: string }> {
  const slugs =
    deal === "rent"
      ? ["how-to-rent-office-cairo", "office-rental-prices-cairo-2026", "office-size-guide", "office-fit-out-costs-cairo"]
      : ["buy-vs-rent-office-cairo", "office-rental-prices-cairo-2026", "office-fit-out-costs-cairo"];
  return slugs.map((s) => ({ path: `/guides/${s}`, label: GUIDES_AR[s].title }));
}

/** Arabic labels for the guide categories. */
export const GUIDE_CATEGORY_AR: Record<string, string> = {
  Renting: "الإيجار",
  Buying: "الشراء",
  Planning: "التخطيط",
  Costs: "التكاليف",
  Market: "السوق",
};

/** Guides hub + layout chrome. */
/** "N minutes read" in Arabic: 3–10 take the plural (دقائق), 1–2 and 11+ the singular (دقيقة). */
export function arMinutesRead(m: number): string {
  return `${m} ${m >= 3 && m <= 10 ? "دقائق" : "دقيقة"} قراءة`;
}

export const GUIDES_HUB_AR = {
  title: "أدلة المكاتب الإدارية في القاهرة | الإيجار والشراء | PLACES",
  description:
    "أدلة عملية من PLACES لاستئجار مكتب أو شراءه في القاهرة: أسعار الإيجار حسب المنطقة، وخطوات الإيجار، والمساحة المناسبة، وتكلفة التشطيب، والمقارنة بين الشراء والإيجار.",
  h1: "أدلة المكاتب الإدارية في القاهرة",
  intro:
    "كل ما تحتاج معرفته قبل أن تستأجر مكتبًا أو تشتريه في القاهرة: الأسعار والخطوات والمساحة والتشطيب، بأرقام حقيقية من السوق.",
  home: "الرئيسية",
  guides: "الأدلة",
  readTime: (m: number) => arMinutesRead(m),
  read: "اقرأ الدليل",
  updated: "آخر تحديث",
  youllLearn: "ستتعرف على",
  contents: "المحتويات",
  next: "الدليل التالي",
  allGuides: "كل الأدلة",
  allGuidesFull: "كل أدلة PLACES",
  ctaTitle: "تحتاج إلى مساعدة في إيجاد مكتبك؟",
  ctaText: "أخبرنا بالمساحة والمنطقة والميزانية وموعد الانتقال، وسنعود إليك بقائمة مختصرة.",
  ctaButton: "تحدث مع مستشار",
};
