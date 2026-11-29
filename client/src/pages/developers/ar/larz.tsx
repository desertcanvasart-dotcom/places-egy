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

const PROJECTS = getProjectsByDeveloper("larz");

const FACT_BULLETS = [
  "الذراع العقارية لمجموعة Al-Gawish Group، وهي مجموعة مصرية تعمل في العقارات والطاقة منذ 1982",
  "يقودها رئيس مجلس الإدارة عبد الرحمن الجاويش والرئيس التنفيذي المهندس طارق جاويش، بإجمالي استثمارات للارز يبلغ 57 مليار ج.م",
  "تتولى الشركة الشقيقة GMC Contracting، وهي شركة مقاولات عمرها 43 عامًا، تنفيذ جميع مشروعات لارز، ما يمنحها تحكمًا كاملًا في التسليم",
  "يرتكز ستريب مول KOV على مستأجرين من المطاعم والمقاهي وأسلوب الحياة، منهم Ayadina وBlaze وRaf وMyst وGourmet وKriss ومساحات العمل المشترك edge innovation",
  "محفظة نشطة في المربع الذهبي بالتجمع الخامس (KOV وCove Mall) وفي العاصمة الإدارية الجديدة (Larz Business Hub وMadai وR8 Compound)",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Al Rabat Properties", logo: "/images/alrabat-properties.png", slug: "al-rabat-properties" },
  { name: "KVRD", logo: "/images/kvrd-logo.png", slug: "kvrd" },
  { name: "PRE Developments", logo: "/images/Pre-developments-logo.png", slug: "pre-developments" },
  { name: "Catalyst Developments", logo: "/images/catalyst-logo.png", slug: "catalyst" },
  { name: "Town Writers", logo: "/images/town-writers-logo.png", slug: "town-writers" },
];

const larzOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Larz Developments",
  alternateName: "لارز",
  url: "https://places-egy.com/ar/developers/larz",
  logo: "https://places-egy.com/images/larz-developments-logo.png",
  inLanguage: "ar",
  parentOrganization: {
    "@type": "Organization",
    name: "Al-Gawish Group",
  },
  foundingDate: "1982",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "لارز هي الذراع العقارية لمجموعة Al-Gawish Group، وهي مجموعة مصرية عمرها 40 عامًا، وتضم محفظتها ستريب مول KOV في المربع الذهبي بالتجمع الخامس وCove Mall وLarz Business Hub في العاصمة الإدارية الجديدة.",
};

export default function LarzPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات لارز (Larz Developments) ومكاتبها الإدارية | PLACES",
    description: "لارز تقدم مساحات تجارية وإدارية في ستريب مول KOV بالمربع الذهبي في التجمع الخامس وCove Mall، ومبنى Larz Business Hub الإداري في العاصمة الإدارية الجديدة.",
    url: "https://places-egy.com/ar/developers/larz",
    image: larzOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "لارز", url: "/ar/developers/larz" },
        ])}
      />
      <SchemaMarkup schema={larzOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/KOV (1).jpeg"
            alt="ستريب مول KOV من لارز في المربع الذهبي بالتجمع الخامس"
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
            <span className="text-white">لارز</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مشروعات لارز (Larz Developments) الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            لارز هي الذراع العقارية لمجموعة Al-Gawish Group، وهي مجموعة مصرية عمرها 40 عامًا، وتضم محفظتها ستريب مول KOV في المربع الذهبي بالتجمع الخامس وCove Mall وLarz Business Hub في العاصمة الإدارية الجديدة.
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
              الذراع العقارية لمجموعة Al-Gawish Group، بخبرة مصرية تتجاوز 40 عامًا في المقاولات والطاقة
            </h2>
          </div>

          <div className="bg-secondary/50 rounded-2xl border-s-4 border-accent p-6 md:p-8 mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              لمحة سريعة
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
              لارز هي ذراع التطوير العقاري لمجموعة <span className="text-accent font-medium">Al-Gawish Group</span>، وهي مجموعة مصرية عريقة تعمل في العقارات والطاقة منذ <strong className="text-primary font-semibold">1982</strong>. ويقود الشركة رئيس مجلس الإدارة <span className="text-accent font-medium">عبد الرحمن الجاويش</span> والرئيس التنفيذي <span className="text-accent font-medium">المهندس طارق جاويش</span>، بإجمالي استثمارات للارز يبلغ <strong className="text-primary font-semibold">57 مليار ج.م</strong>، فيما يصل إجمالي استثمارات مجموعة الجاويش إلى <strong className="text-primary font-semibold">2 مليار دولار</strong>. وتستفيد لارز من نموذج أعمال متكامل، إذ تتولى شركتها الشقيقة <span className="text-accent font-medium">GMC Contracting</span>، وهي شركة مقاولات عمرها 43 عامًا تعمل في مصر وعدد من الدول العربية، تنفيذ جميع مشروعات لارز، ما يمنح المطور تحكمًا كاملًا في جودة التسليم ومواعيده. وتموضع الشركة مقصود: فبدلًا من السعي وراء الحضور الأعلى صوتًا في السوق، تركز لارز على مشروعات جيدة التصميم وأسعار واقعية وتسليم موثوق، ما يجعلها مطورًا يحظى بثقة خاصة لدى المستثمرين الخليجيين من الإمارات والسعودية وقطر والكويت الباحثين عن أصول عقارية مستقرة في مصر.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              ترتكز المحفظة التجارية للارز في التجمع الخامس على <span className="text-accent font-medium">KOV</span>، وهو ستريب مول على مساحة <strong className="text-primary font-semibold">4,500 م²</strong> في <strong className="text-primary font-semibold">المربع الذهبي</strong> المرموق بالتجمع الخامس، بالقرب من بعض أكبر الكمبوندات السكنية في القاهرة. ومن تصميم المكتب المعماري المصري المعروف <span className="text-accent font-medium">Hany Saad Innovation</span> وتنفيذ GMC، يضم KOV ثلاثة مبانٍ: مبنى رئيسي للمستأجرين، ومبنى امتداد، والمقر الرئيسي الحديث للارز، ويستضيف مجموعة راسخة من مستأجري المطاعم والمقاهي وأسلوب الحياة، منهم <span className="text-accent font-medium">Ayadina وBlaze وRaf وMyst وGourmet وKriss</span> و<span className="text-accent font-medium">مساحات العمل المشترك edge innovation</span>. وإلى جانب KOV، تضم محفظة لارز الأوسع <span className="text-accent font-medium">Cove Mall</span>، وهو مول على مساحة <strong className="text-primary font-semibold">13,200 م²</strong> في المربع الذهبي افتُتح في نهاية 2024، إلى جانب <span className="text-accent font-medium">Larz Business Hub</span> (برج تجاري وإداري على مساحة 19,500 م² في الحي المالي بالعاصمة الإدارية الجديدة)، و<span className="text-accent font-medium">Cloves Compound</span> (مشروع سكني على مساحة نحو 23 فدانًا في منطقة القرنفل أمام الرحاب)، و<span className="text-accent font-medium">Larz New Capital Compound</span> في R8، و<span className="text-accent font-medium">Madai</span>، وهو مشروع سكني أُطلق مؤخرًا بقيمة <strong className="text-primary font-semibold">17 مليار ج.م</strong> في العاصمة الإدارية الجديدة. وتجعل هذه المشروعات مجتمعةً لارز من أكثر المطورين متوسطي الحجم تنوعًا، بحضور متزامن في الممر التجاري للمربع الذهبي بالتجمع الخامس وفي الأحياء السكنية وأحياء الأعمال بالعاصمة الإدارية الجديدة.
            </p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-8 scroll-mt-24 bg-secondary/40">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              المحفظة
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mt-2">
              مشروعات لارز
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
              لا توجد مشروعات تطابق هذا التصنيف.
            </p>
          )}
        </div>
      </section>

      {/* Live units + FAQs */}
      <DeveloperInventory slug="larz" />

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
              تبحث عن محل أو مساحة مطاعم ومقاهٍ في KOV Mall؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات لارز يناسب احتياجات شركتك.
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
