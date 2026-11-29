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

const PROJECTS = getProjectsByDeveloper("sky");

const FACT_BULLETS = [
  "تأسست Sky Investments عام 1977، وهي من أعرق التكتلات الاستثمارية العائلية في مصر، وتعمل من خلال 17 شركة بأكثر من 14,000 موظف",
  "ثلاثة مشروعات \u2066Park St.\u2069 في التجمع الخامس والشيخ زايد: Edition (الشويفات · الطريق الدائري)، East (التجمع الخامس · الطريق الدائري)، West (الشيخ زايد · الطريق الدائري)",
  "يمتد Park St. Edition على أرض مساحتها 140,000 م² بمساحة مبنية 560,000 م²، بواجهة رئيسية بطول 1.2 كم على الطريق الدائري في التجمع الخامس",
  "إجمالي استثمارات تتجاوز 100 مليار ج.م في مشروع \u2066Citystars Park St.\u2069، مع السعي للحصول على شهادة LEED للاستدامة",
  "يجمع Park St. West بين المطاعم الراقية والخدمات الطبية والمحلات التجارية في الشيخ زايد، بينما يقدم Park St. East مكاتب فاخرة ومساحات تجارية في التجمع الخامس على الطريق الدائري",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "Palm Hills", logo: "/images/PalmHills_logo.png", slug: "palm-hills" },
  { name: "MARAKEZ", logo: "/images/Marakez _logo.png", slug: "marakez" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
];

const skyOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SKY — Park St.",
  alternateName: ["Sky Investments", "سكاي"],
  url: "https://places-egy.com/ar/developers/sky",
  logo: "https://places-egy.com/images/SKY-Park-st-logo.png",
  foundingDate: "1977",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "Sky Investments تكتل مصري عائلي رائد بخبرة محلية تتجاوز 40 عامًا، يعمل من خلال 17 شركة وأكثر من 14,000 موظف، وهو المطور وراء \u2066Park St.\u2069، إحدى أبرز العلامات المصرية في المشروعات متعددة الاستخدامات من فئة البوتيك.",
  inLanguage: "ar",
};

export default function SkyPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات سكاي (SKY) ومكاتبها الإدارية | PLACES",
    description: "مشروعات سكاي (Sky Investments): Park St. Edition و East و West بمكاتب إدارية ومساحات تجارية على الطريق الدائري في التجمع الخامس والشيخ زايد، مع استشارة PLACES.",
    url: "https://places-egy.com/ar/developers/sky",
    image: "https://places-egy.com/images/SKY-Park-st-logo.png",
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "سكاي", url: "/ar/developers/sky" },
        ])}
      />
      <SchemaMarkup schema={skyOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/SKY-Park-St-edition.webp"
            alt="سكاي: مشروع Park St. Edition الرئيسي على الطريق الدائري في التجمع الخامس"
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
            <span className="text-white">سكاي</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-4xl">
            مشروعات سكاي (<bdi>SKY — Park St.</bdi>) الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            تأسست Sky Investments عام 1977، وهي تكتل مصري عائلي رائد بخبرة محلية تتجاوز 40 عامًا، يعمل من خلال 17 شركة ويوظف أكثر من 14,000 موظف، وهي المطور وراء <bdi>Park St.</bdi>، إحدى أبرز العلامات المصرية في المشروعات متعددة الاستخدامات من فئة البوتيك، بثلاثة مشروعات في التجمع الخامس والشيخ زايد.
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
              أربعة عقود من الاستثمار المصري، وثلاثة عناوين من <bdi>Park St.</bdi> تعيد تعريف العقارات التجارية في القاهرة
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
              تأسست{" "}
              <span className="text-accent font-medium">Sky Investments</span>
              {" "}عام{" "}
              <strong className="text-primary font-semibold">1977</strong>
              {" "}كشركة استثمار خاصة تركز على السوق المصري، ونمت لتصبح تكتلًا عائليًا رائدًا تعمل استثماراته في{" "}
              <strong className="text-primary font-semibold">17 شركة</strong>
              {" "}عبر مجموعة متنوعة من القطاعات. وتركز ذراعها العقارية،{" "}
              <span className="text-accent font-medium">Sky Real Estate</span>، على المشروعات التجارية ومتعددة الاستخدامات تحت علامة{" "}
              <span className="text-accent font-medium"><bdi>Park St.</bdi></span>
              : سلسلة مختارة من الوجهات الموجهة للأعمال تجمع بين المكاتب والمحلات التجارية والمطاعم والمقاهي والمنشآت الطبية في بيئة واحدة متكاملة. وتُعد <bdi>Park St.</bdi> مطورًا حصريًا من فئة البوتيك في مصر، تقدم مشروعات حصرية ومتخصصة وفاخرة للعائلات والشركات والمهنيين في المدن.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              تعمل العلامة عبر ثلاثة عناوين مختلفة في القاهرة:{" "}
              <span className="text-accent font-medium">Park St. Edition</span>
              {" "}في التجمع الخامس، و{" "}
              <span className="text-accent font-medium">Park St. West</span>
              {" "}في الشيخ زايد، و{" "}
              <span className="text-accent font-medium">Park St. East</span>
              {" "}في التجمع الخامس، ويتمتع كل منها بواجهة على الطريق الدائري والطرق السريعة الرئيسية. ويمتد Park St. Edition، المشروع الرئيسي، على{" "}
              <strong className="text-primary font-semibold">140,000 م²</strong>
              {" "}من الأراضي وما يقرب من{" "}
              <strong className="text-primary font-semibold">560,000 م²</strong>
              {" "}من المساحات المبنية، بواجهة رئيسية تمتد{" "}
              <strong className="text-primary font-semibold">1.2 كيلومتر</strong>، ويقع على بعد نحو 20 دقيقة من مطار القاهرة الدولي. وسيقدم المشروع مكاتب تحمل العلامة التجارية بالتعاون مع علامة <bdi>Park St.</bdi> إلى جانب خدمات ضيافة فاخرة تديرها{" "}
              <span className="text-accent font-medium">Fairmont</span>. وبالنسبة للشركات والمستثمرين الذين يقيّمون العقارات التجارية متعددة الاستخدامات، تمثل <bdi>Park St.</bdi> واحدة من أكثر العلامات التجارية في مصر تميزًا في التصميم وارتباطًا استراتيجيًا بشبكة الطرق، بواجهات على الطريق الدائري في شرق القاهرة وغربها.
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
              مشروعات <bdi>Park St.</bdi> من سكاي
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
      <DeveloperInventory slug="sky" />

      {/* Related Developers */}
      <section className="py-8">
        <div className="container mx-auto px-6 md:px-10">
          <h2 className="text-xl md:text-2xl font-serif font-bold text-primary mb-8 text-center md:text-start">
            اكتشف مطورين آخرين
          </h2>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-10 gap-y-6">
            {RELATED.map((dev) => {
              const nameAr = dev.slug ? developerNameAr(dev.slug, dev.name) : dev.name;
              return (
                <a
                  key={dev.name}
                  href={
                    dev.slug
                      ? localHref(`/developers/${dev.slug}`, "ar")
                      : localHref(`/listings?developer=${encodeURIComponent(dev.name)}`, "ar")
                  }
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
              هل تبحث عن مكتب أو مساحة تجارية في أحد مشروعات <bdi>Park St.</bdi>؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة حاليًا في Park St. Edition و Park St. East و Park St. West، وأي مشروع يناسب نموذج عملك أو متطلباتك الاستثمارية.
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
