import { Link } from "wouter";
import { useState, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DeveloperInventory } from "@/components/developers/DeveloperInventory";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, ChevronRight, MapPin, CheckCircle2 } from "lucide-react";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { breadcrumbSchema } from "@/lib/schema";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { getProjectsByDeveloper, PROJECT_TYPE_LABELS, type ProjectType } from "@/lib/projects";
import { localHref } from "@/lib/i18n";
import { developerNameAr } from "@/lib/developers-ar";
import { projectLocationAr, subtypeAr } from "@/lib/listing-text-ar";

const PROJECTS = getProjectsByDeveloper("amer-group");

const FACT_BULLETS = [
  "تأسست عام 1985 على يد رئيس مجلس الإدارة والرئيس التنفيذي منصور عامر، وهي من أكبر المجموعات الخاصة في مصر في مجالي العقارات والضيافة",
  "حضور إداري وتجاري في التجمع الخامس من خلال مشروع Top 90 على شارع التسعين الجنوبي",
  "جزء من محفظة أوسع للمجموعة تضم علامات منتجعات Porto ومولات تجارية وسلاسل فنادق ومطاعم في أنحاء مصر",
  "أكثر من 12,000 فرصة عمل في مختلف أنشطة المجموعة",
  "خبرة ممتدة لعقود في إدارة العقارات التجارية من خلال تشغيل المولات والوجهات متعددة الاستخدامات",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "MARAKEZ", logo: "/images/Marakez _logo.png", slug: "marakez" },
  { name: "LMD", logo: "/images/LMD-developments.png", slug: "lmd" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
];

const amerGroupOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Amer Group",
  alternateName: "عامر جروب",
  url: "https://places-egy.com/ar/developers/amer-group",
  logo: "https://places-egy.com/images/amer-group-logo.png",
  inLanguage: "ar",
  founder: {
    "@type": "Person",
    name: "Mansour Amer",
  },
  foundingDate: "1985",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "عامر جروب من أكبر المجموعات الخاصة في مصر في مجالي العقارات والضيافة، تأسست عام 1985 ولها أكثر من 40 عامًا في تطوير الوجهات متعددة الاستخدامات في أنحاء مصر، ويُعد Top 90 على شارع التسعين الجنوبي عنوانها الإداري والتجاري الأبرز في التجمع الخامس.",
};

const FAQ = [
  {
    q: "بماذا تشتهر عامر جروب في مصر؟",
    a: "عامر جروب من أكبر المجموعات الخاصة في مصر في مجالي العقارات والضيافة، وتأسست عام 1985. وتشتهر المجموعة بعلامة منتجعات Porto في الساحل الشمالي والبحر الأحمر ودلتا النيل، ولها حضور تجاري وإداري في التجمع الخامس من خلال مشروع Top 90 على شارع التسعين الجنوبي.",
  },
  {
    q: "أين يقع مشروع عامر جروب التجاري في التجمع الخامس؟",
    a: "المبنى الإداري والتجاري لعامر جروب في التجمع الخامس هو Top 90، ويقع على شارع التسعين الجنوبي. ويُعد شارع التسعين الجنوبي من أنشط المحاور التجارية في التجمع الخامس، إذ يضم كبرى البنوك ومقرات الشركات والوجهات التجارية.",
  },
  {
    q: "هل يمكنني شراء أو استئجار مكتب في أحد مشروعات عامر جروب بالتجمع الخامس؟",
    a: "نعم. يضم Top 90 على شارع التسعين الجنوبي في التجمع الخامس مكاتب إدارية ووحدات تجارية متاحة للبيع والإيجار. ويمكن لـ PLACES أن توفر لك المساحات المتاحة حاليًا والأسعار، وأن تقدم لك المشورة حول مدى ملاءمة المشروع لاحتياجات شركتك.",
  },
  {
    q: "هل عامر جروب مطور موثوق في مصر؟",
    a: "تعمل عامر جروب في السوق العقارية المصرية منذ عام 1985، ولها محفظة من المشروعات المُسلّمة تشمل كمبوندات سكنية ومنتجعات سياحية ومولات تجارية ومباني تجارية. ويجعلها سجلها الطويل وتنوع أنشطتها من أعرق أسماء المطورين في مصر.",
  },
  {
    q: "ما أنواع الوحدات المتاحة في Top 90 بالتجمع الخامس؟",
    a: "يضم Top 90 على شارع التسعين الجنوبي مكاتب إدارية ومساحات تجارية. ويقع المبنى على أحد أكثر شوارع الأعمال حركة في التجمع الخامس، ما يجعله مناسبًا لمقرات الشركات والخدمات المهنية والأنشطة التجارية التي تبحث عن عنوان في التجمع الخامس.",
  },
];

export default function AmerGroupPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات عامر جروب (Amer Group) ومكاتبها الإدارية | PLACES",
    description: "عامر جروب في التجمع الخامس: مكاتب إدارية ووحدات تجارية للبيع والإيجار في Top 90 على شارع التسعين الجنوبي. تعرّف على المشروع والمساحات المتاحة مع PLACES.",
    url: "https://places-egy.com/ar/developers/amer-group",
    image: amerGroupOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "عامر جروب", url: "/ar/developers/amer-group" },
        ])}
      />
      <SchemaMarkup schema={amerGroupOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/top-90-mall.jpeg"
            alt="مبنى Top 90 الإداري والتجاري من عامر جروب على شارع التسعين الجنوبي في التجمع الخامس"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <nav className="flex items-center gap-1.5 text-sm text-white/70">
            <Link href={localHref("/", "ar")} className="hover:text-white transition-colors">الرئيسية</Link>
            <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
            <Link href={localHref("/developers", "ar")} className="hover:text-white transition-colors">المطورون</Link>
            <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
            <span className="text-white">عامر جروب</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            العقارات الإدارية والتجارية لعامر جروب في التجمع الخامس
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            من أكبر المطورين في مصر وأعرقهم، بخبرة تتجاوز 40 عامًا في تطوير الوجهات متعددة الاستخدامات في أنحاء مصر، ويُعد Top 90 على شارع التسعين الجنوبي عنوانها الإداري والتجاري الأبرز في التجمع الخامس.
          </p>
          <a href="#projects">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white font-bold px-8 h-12 text-base shadow-xl shadow-accent/30 transition-all hover:scale-105"
            >
              تصفح الوحدات المتاحة <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
            </Button>
          </a>
        </div>
      </section>

      {/* About */}
      <section className="py-8">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              عن المطور
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mt-2 leading-snug max-w-4xl">
              أربعة عقود من بناء أبرز الوجهات في مصر
            </h2>
          </div>

          <div className="bg-secondary/50 rounded-2xl border-s-4 border-accent p-6 md:p-8 mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              نظرة سريعة
            </span>
            <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3 mt-4">
              {FACT_BULLETS.map((fact, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-sm md:text-base text-primary/90">{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              تأسست عامر جروب عام{" "}
              <strong className="text-primary font-semibold">1985</strong>
              {" "}على يد{" "}
              <span className="text-accent font-medium">منصور عامر</span>
              ، وهي من أكبر المجموعات الخاصة في مصر في مجالي العقارات والضيافة، بمحفظة تشمل كمبوندات سكنية ومنتجعات سياحية ومولات تجارية وعلامات فندقية وسلاسل مطاعم في أنحاء البلاد. ورغم أن عامر جروب تشتهر أكثر بعلامة منتجعات{" "}
              <span className="text-accent font-medium">Porto</span>
              {" "}الممتدة من الساحل الشمالي إلى البحر الأحمر، فإن للمجموعة حضورًا كبيرًا لا يحظى غالبًا بالاهتمام الكافي في سوق العقارات التجارية والإدارية بالقاهرة. ويضعها وجودها على{" "}
              <strong className="text-primary font-semibold">شارع التسعين الجنوبي</strong>
              {" "}في التجمع الخامس من خلال{" "}
              <span className="text-accent font-medium">Top 90</span>
              {" "}في قلب أحد أنشط المحاور التجارية والإدارية في المدينة.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              يقع شارع التسعين الجنوبي ضمن المحور التجاري الرئيسي في{" "}
              <strong className="text-primary font-semibold">التجمع الخامس</strong>
              ، وتحيط به كبرى المؤسسات المالية ومقرات الشركات، ويضم واحدة من أعلى كثافات المعروض من المكاتب الإدارية في القاهرة الكبرى. وبالنسبة للشركات والمستثمرين الذين يدرسون خيارات المكاتب في التجمع الخامس، فإن وجود عامر جروب على هذا الشارع يعكس قوة الموقع واستقرار الأصل على المدى الطويل. وإلى جانب Top 90، وفرت محفظة عامر جروب الأوسع{" "}
              <strong className="text-primary font-semibold">أكثر من 12,000 فرصة عمل</strong>
              {" "}عبر أنشطة تشمل منتجعات Porto والمولات التجارية وسلاسل الفنادق والمطاعم، ما منح الشركة خبرة ممتدة لعقود في إدارة العقارات التجارية تنعكس على طريقة تشغيلها لأصولها الإدارية والتجارية في التجمع الخامس.
            </p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-8 scroll-mt-24 bg-secondary/40">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              المشروعات
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mt-2">
              مشروعات عامر جروب
            </h2>
          </div>

          {/* Filter — hidden when only one project type is available */}
          {projectTypes.length > 2 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {projectTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`text-sm font-medium px-4 py-2 rounded-full transition-colors ${
                    filter === type
                      ? "bg-primary text-white"
                      : "bg-white text-primary border border-border/60 hover:border-primary"
                  }`}
                >
                  {type === "All" ? "الكل" : subtypeAr(type) || PROJECT_TYPE_LABELS[type]}
                </button>
              ))}
            </div>
          )}

          {/* Project Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project, i) => (
              <Link
                key={i}
                href={localHref(`/listings?developer=${project.developer}`, "ar")}
                className="group relative h-80 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 block"
              >
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-black/10" />
                <div className="relative z-10 h-full flex flex-col justify-between p-6">
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-white bg-accent px-2.5 py-1 rounded-full shadow-sm">
                      {subtypeAr(project.type) || PROJECT_TYPE_LABELS[project.type]}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-bold text-white mb-1.5">
                      {project.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-sm text-white/80">
                      <MapPin className="w-3.5 h-3.5 text-accent" />
                      {projectLocationAr(project.location)}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <p className="text-muted-foreground text-center py-8">
              لا توجد مشروعات تطابق هذا الاختيار.
            </p>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              الأسئلة الشائعة
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mt-2">
              أسئلة متكررة
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {FAQ.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-border/40 py-1">
                <AccordionTrigger className="text-base font-medium text-primary hover:text-accent hover:no-underline text-start">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Live units + FAQs */}
      <DeveloperInventory slug="amer-group" />

      {/* Related Developers */}
      <section className="py-8">
        <div className="container mx-auto px-6 md:px-10">
          <h2 className="text-xl md:text-2xl font-serif font-bold text-primary mb-8 text-center md:text-start">
            تعرّف على مطورين آخرين
          </h2>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-10 gap-y-6">
            {RELATED.map((dev) => {
              const nameAr = dev.slug ? developerNameAr(dev.slug, dev.name) : dev.name;
              return (
                <a
                  key={dev.name}
                  href={dev.slug ? localHref(`/developers/${dev.slug}`, "ar") : localHref(`/listings?developer=${encodeURIComponent(dev.name)}`, "ar")}
                  aria-label={`عرض ${nameAr}`}
                  className="group flex items-center justify-center h-14 md:h-16 transition-transform hover:scale-105"
                >
                  <img
                    src={dev.logo}
                    alt={`شعار ${nameAr}`}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-40 object-contain"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enquire CTA */}
      <section className="py-8">
        <div className="container mx-auto px-6 md:px-10">
          <div className="bg-primary rounded-3xl p-12 md:p-20 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              اكتشف المساحات المتاحة
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-white mt-3 mb-4">
              تبحث عن مكتب أو مساحة تجارية في أحد مشروعات عامر جروب؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع مستشار من PLACES عن المساحات المتاحة والأسعار، ومدى ملاءمة Top 90 على شارع التسعين الجنوبي لاحتياجات شركتك.
            </p>
            <Link href={localHref("/contact", "ar")}>
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white px-6 md:px-10 h-12 md:h-14 text-base md:text-lg font-medium shadow-lg shadow-accent/30 transition-all hover:scale-105"
              >
                استفسر الآن <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
