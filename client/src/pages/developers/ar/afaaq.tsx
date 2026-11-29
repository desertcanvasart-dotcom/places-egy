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

const PROJECTS = getProjectsByDeveloper("afaaq");

const FACT_BULLETS = [
  "من الشركات الخاصة الرائدة في التطوير العقاري في مصر، ومقرها مصر الجديدة بالقاهرة، بقيادة د. أسامة العتريبي",
  "تضم علامة Amorada المجتمعية الرئيسية ثلاثة مشروعات متكاملة في التجمع الخامس: Amorada New Cairo وAmorada Park View وAmorada Hub",
  "صمم Amorada Hub مكتب Norm Architects من كوبنهاجن، استوديو التصميم الدنماركي المعروف دوليًا بالعمارة الإسكندنافية البسيطة",
  "موقع استراتيجي على الطريق الدائري الأوسطي في التجمع الخامس، في متناول سكان التجمع الخامس والعاصمة الإدارية الجديدة ومحيطها",
  "سمعة قائمة على تسليم مشروعات سكنية فاخرة وتجارية وإدارية قبل موعدها",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "KVRD", logo: "/images/kvrd-logo.png", slug: "kvrd" },
  { name: "Al Rabat Properties", logo: "/images/alrabat-properties.png", slug: "al-rabat-properties" },
  { name: "PRE Developments", logo: "/images/Pre-developments-logo.png", slug: "pre-developments" },
  { name: "Catalyst Developments", logo: "/images/catalyst-logo.png", slug: "catalyst" },
  { name: "The Ark Developments", logo: "/images/the-ark-developments-logo.png", slug: "the-ark-developments" },
];

const afaaqOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Afaaq Developments",
  alternateName: ["Afaaq for Development and Real Estate Investments", "آفاق للتطوير"],
  url: "https://places-egy.com/ar/developers/afaaq",
  logo: "https://places-egy.com/images/Afaaq-developments-logo.png",
  inLanguage: "ar",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Heliopolis, Cairo",
  },
  description:
    "آفاق للتطوير هي صاحبة علامة Amorada المجتمعية في التجمع الخامس، وهي منظومة من ثلاثة مشروعات تجمع بين مساكن فائقة الفخامة وكمبوندات عائلية وستريب مول Amorada Hub على الطريق الدائري الأوسطي، بالتعاون مع مكتب Norm Architects ومقره كوبنهاجن.",
};

export default function AfaaqPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات آفاق للتطوير (Afaaq) ومكاتبها الإدارية | PLACES",
    description: "آفاق للتطوير هي مطور مجتمع Amorada في التجمع الخامس، ومن مشروعاته Amorada Hub، ستريب مول بمساحة 2,000 م² على الطريق الدائري الأوسطي من تصميم Norm Architects.",
    url: "https://places-egy.com/ar/developers/afaaq",
    image: afaaqOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "آفاق للتطوير", url: "/ar/developers/afaaq" },
        ])}
      />
      <SchemaMarkup schema={afaaqOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/Amorada-Hub.jpg"
            alt="ستريب مول Amorada Hub من آفاق للتطوير في التجمع الخامس"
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
            <span className="text-white">آفاق للتطوير</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مشروعات آفاق للتطوير (Afaaq Developments) التجارية والإدارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            آفاق للتطوير هي صاحبة علامة Amorada المجتمعية في التجمع الخامس، وهي منظومة من ثلاثة مشروعات تجمع بين مساكن فائقة الفخامة وكمبوندات عائلية وستريب مول Amorada Hub على الطريق الدائري الأوسطي، بالتعاون مع مكتب Norm Architects ومقره كوبنهاجن.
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
              المطور وراء Amorada، علامة المجتمعات السكنية ونمط الحياة المختارة بعناية في التجمع الخامس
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
              آفاق للتطوير، المعروفة أيضًا باسم{" "}
              <span className="text-accent font-medium">Afaaq for Development and Real Estate Investments</span>، من الشركات الخاصة الرائدة في التطوير العقاري في مصر، ويقع مقرها في{" "}
              <strong className="text-primary font-semibold">مصر الجديدة بالقاهرة</strong>، وتعمل في السوق المصرية مع تركيز على الفيلات والشقق فائقة الفخامة والمباني التجارية والمجمعات الإدارية. ويتصدر قيادة الشركة{" "}
              <span className="text-accent font-medium">د. أسامة العتريبي</span>، وتقوم على أسس النزاهة والالتزام بمواعيد التسليم ومعايير الجودة الدولية، بالتعاون مع فريق مختار من المهندسين المؤهلين ومكاتب التصميم والاستشاريين. وتتميز آفاق بالتزامها بتسليم المشروعات{" "}
              <strong className="text-primary font-semibold">قبل موعدها</strong>، وهو أمر نادر في السوق العقارية المصرية، وبقرارها الاستراتيجي بتركيز جهودها التطويرية على هوية علامة واحدة متكاملة بدلًا من التشتت بين مشروعات غير مترابطة.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              هذه العلامة هي{" "}
              <span className="text-accent font-medium">Amorada</span>، المنظومة المجتمعية الرئيسية لآفاق في التجمع الخامس، وتقوم على{" "}
              <strong className="text-primary font-semibold">ثلاثة مشروعات متكاملة</strong>
              {" "}تشكل معًا وجهة متكاملة للسكن ونمط الحياة على الطريق الدائري الأوسطي.{" "}
              <span className="text-accent font-medium">Amorada New Cairo</span>
              {" "}هو الكمبوند السكني الأساسي، و<span className="text-accent font-medium">Amorada Park View</span>
              {" "}هو التوسع السكني في المرحلة الثانية، و<span className="text-accent font-medium">Amorada Hub</span>
              {" "}هو المكون التجاري ومكون نمط الحياة في المجتمع، وهو ستريب مول بمساحة{" "}
              <strong className="text-primary font-semibold">2,000 م²</strong>
              {" "}من تصميم مكتب{" "}
              <span className="text-accent font-medium">Norm Architects</span> الشهير ومقره كوبنهاجن، استوديو التصميم الدنماركي المعروف دوليًا بأسلوبه الإسكندنافي البسيط. ويُقدَّم Amorada Hub كوجهة للترفيه والخدمات اليومية ليس لسكان Amorada فقط، بل لسكان التجمع الخامس والعاصمة الإدارية الجديدة ومحيطهما، إذ يضم مطاعم ومقاهي وصيدلية وبنكًا ومساحات تجارية وبيئات مناسبة للعمل عن بُعد، ما يجعله من الستريب مولات القليلة في التجمع الخامس التي طُورت تحت إشراف تصميمي من مكتب معماري معروف دوليًا.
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
              مشروعات آفاق للتطوير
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
      <DeveloperInventory slug="afaaq" />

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
              تبحث عن مساحة لمحل تجاري أو مطعم أو نشاط خدمي في Amorada Hub؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات آفاق للتطوير يناسب احتياجات شركتك.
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
