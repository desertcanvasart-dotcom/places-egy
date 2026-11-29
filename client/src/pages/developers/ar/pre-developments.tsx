import { Link } from "wouter";
import { useState, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DeveloperInventory } from "@/components/developers/DeveloperInventory";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight, MapPin, CheckCircle2 } from "lucide-react";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { breadcrumbSchema } from "@/lib/schema";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { getProjectsByDeveloper, PROJECT_TYPE_LABELS, type ProjectType } from "@/lib/projects";
import { localHref } from "@/lib/i18n";
import { developerNameAr } from "@/lib/developers-ar";
import { projectLocationAr, subtypeAr } from "@/lib/listing-text-ar";

const PROJECTS = getProjectsByDeveloper("pre-developments");

const FACT_BULLETS = [
  "الذراع العقارية لمجموعة Pioneers Holding Group، تأسست عام 2017 برئاسة وليد زكي، رئيس مجلس الإدارة والرئيس التنفيذي",
  "محفظة أراضٍ بمساحة 12 مليون م² في القاهرة والساحل الشمالي والعين السخنة والإسكندرية ومرسى علم، وأكثر من 8,500 وحدة مُسلَّمة حتى الآن",
  "ثلاثة مشروعات تجارية رئيسية في التجمع الخامس: Point 90 (محور الجامعة الأمريكية)، وZAG (شارع التسعين الجنوبي)، وThe Big Business District (الطريق الدائري)",
  "يتميز ZAG بواجهة بطول 1 كم على شارع التسعين الجنوبي، ويضم 15 مبنى (أرضي + 5 أدوار) باستثمارات 9 مليارات ج.م",
  "صممت The Big Business District شركة Zaha Hadid Architects، بمشاركة استشاريين دوليين هم Savills وColdwell Banker وACE Moharram-Bakhoum",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "LMD", logo: "/images/LMD-developments.png", slug: "lmd" },
  { name: "The Waterway", logo: "/images/waterway.png", slug: "the-waterway" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
];

const preDevelopmentsOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PRE Developments",
  alternateName: "Pioneers Real Estate",
  url: "https://places-egy.com/ar/developers/pre-developments",
  logo: "https://places-egy.com/images/Pre-developments-logo.png",
  parentOrganization: {
    "@type": "Organization",
    name: "Pioneers Holding Group",
    address: {
      "@type": "PostalAddress",
      addressCountry: "EG",
      addressLocality: "Cairo",
    },
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "PRE Developments (Pioneers Real Estate) هي الذراع العقارية لمجموعة Pioneers Holding Group، ومن أنشط مطوري المشروعات متعددة الاستخدامات في مصر، بمحفظة أراضٍ تبلغ 12 مليون م² وثلاث وجهات تجارية رئيسية في التجمع الخامس: Point 90 وZAG وThe Big Business District.",
  inLanguage: "ar",
};

const typeLabelAr = (type: ProjectType) => subtypeAr(type) || PROJECT_TYPE_LABELS[type];

export default function PreDevelopmentsPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "PRE Developments: المشروعات والمكاتب الإدارية في مصر | PLACES",
    description: "PRE Developments مطور Point 90 وZAG وThe Big Business District في التجمع الخامس: مكاتب إدارية ومحلات تجارية وعيادات في بيزنس بارك ومولات على أهم المحاور.",
    url: "https://places-egy.com/ar/developers/pre-developments",
    image: "https://places-egy.com/images/Pre-developments-logo.png",
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "PRE Developments", url: "/ar/developers/pre-developments" },
        ])}
      />
      <SchemaMarkup schema={preDevelopmentsOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/pre-developments-project.jpeg"
            alt="PRE Developments: محفظة المشروعات التجارية في التجمع الخامس"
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
            <span className="text-white">PRE Developments</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            PRE Developments: المشروعات الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            PRE Developments، أي Pioneers Real Estate، من أنشط مطوري المشروعات متعددة الاستخدامات في مصر، بمحفظة أراضٍ تبلغ 12 مليون م² وثلاث وجهات تجارية رئيسية في التجمع الخامس: Point 90 وZAG وThe Big Business District.
          </p>
          <a href="#projects">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white font-bold px-8 h-12 text-base shadow-xl shadow-accent/30 transition-all hover:scale-105"
            >
              تصفح المشروعات <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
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
              مطور تدعمه Pioneers Holding، يبني أكبر محفظة تجارية متعددة الاستخدامات في التجمع الخامس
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
              <span className="text-accent font-medium">PRE Developments</span>
              ، اختصارًا لـ Pioneers Real Estate، هي ذراع التطوير العقاري لـ{" "}
              <strong className="text-primary font-semibold">Pioneers Holding Group</strong>
              ، وهي مجموعة استثمار مالي مصرية ذات استثمارات متنوعة في العقارات والمقاولات وأسواق المال. تأسست عام 2017 بقيادة رئيس مجلس الإدارة والرئيس التنفيذي{" "}
              <strong className="text-primary font-semibold">وليد زكي</strong>
              ، وتدير PRE Group محفظة أراضٍ تتجاوز{" "}
              <strong className="text-primary font-semibold">12 مليون م²</strong>
              {" "}في القاهرة والساحل الشمالي والعين السخنة والإسكندرية ومرسى علم، مع تسليم أكثر من{" "}
              <strong className="text-primary font-semibold">8,500 وحدة سكنية</strong>
              {" "}في أكثر من 16 مشروعًا حتى الآن.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              تمتد البصمة التجارية لـ PRE في التجمع الخامس عبر ثلاثة من أهم محاور المدينة. يقع{" "}
              <span className="text-accent font-medium">Point 90 Mall</span>
              {" "}مباشرة أمام الجامعة الأمريكية بالقاهرة (AUC)، وهو وجهة متعددة الاستخدامات ذات حركة زوار كثيفة تضم محلات تجارية ومطاعم ومقاهي ومكاتب وعيادات وسينما.{" "}
              ويشغل{" "}
              <span className="text-accent font-medium">ZAG New Cairo</span>
              {" "}واجهة بطول كيلومتر واحد على شارع التسعين الجنوبي، ويضم 15 مبنى (أرضي + 5 أدوار) على مساحة{" "}
              <strong className="text-primary font-semibold">108,000 م²</strong>
              {" "}باستثمارات 9 مليارات ج.م.{" "}
              أما{" "}
              <span className="text-accent font-medium">The Big Business District</span>
              {" "}على الطريق الدائري فهو أكبر مشروعات PRE: بيزنس بارك على مساحة نحو 41 فدانًا من تصميم{" "}
              <strong className="text-primary font-semibold">Zaha Hadid Architects</strong>
              ، ويُقدَّم كمدينة أعمال ذكية عند البوابة بين شرق القاهرة وغربها.
            </p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-8 scroll-mt-24 bg-secondary/40">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              محفظة المشروعات
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mt-2">
              مشروعات PRE Developments
            </h2>
          </div>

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
                  {type === "All" ? "الكل" : typeLabelAr(type)}
                </button>
              ))}
            </div>
          )}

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
                      {typeLabelAr(project.type)}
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
              لا توجد مشروعات تطابق هذا التصنيف.
            </p>
          )}
        </div>
      </section>

      {/* Live units + FAQs */}
      <DeveloperInventory slug="pre-developments" />

      {/* Related Developers */}
      <section className="py-8">
        <div className="container mx-auto px-6 md:px-10">
          <h2 className="text-xl md:text-2xl font-serif font-bold text-primary mb-8 text-center md:text-start">
            استكشف مطورين آخرين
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
              ابحث عن مساحتك
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-white mt-3 mb-4">
              تبحث عن مكتب أو محل تجاري في أحد مشروعات PRE Developments؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات PRE يناسب احتياجات شركتك.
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
