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

const PROJECTS = getProjectsByDeveloper("the-ark-developments");

const FACT_BULLETS = [
  "تأسست كتحالف بين أربع مجموعات أعمال مصرية: مجموعة Al-Organi ومجموعة Al-Safi ومجموعة أرابيلا ومجموعة Abdel-Maksoud",
  "المشروع الرئيسي The Ark Business District يمتد على مساحة نحو 89 فدانًا ويضم 11 مبنى بمسطحات مبنية 250,000 م² على شارع التسعين الجنوبي في التجمع الخامس",
  "واجهة مباشرة بطول 830 مترًا على شارع التسعين الجنوبي عند تقاطعه مع محور محمد نجيب، أحد أنشط المحاور التجارية في التجمع الخامس",
  "فريق عمل دولي: Savills (إدارة العقار)، وHKS (المخطط العام)، وSWA (تنسيق المواقع)، وCCC (التنفيذ)، وInnovation Design Studio (التصميم المعماري)",
  "أشكال مكتبية متنوعة تشمل مكاتب لوفت ودوبلكس وسكاي وبريدج وتراس ومباني إدارية مستقلة، إلى جانب المحلات التجارية والمطاعم والمقاهي والعيادات وفندقين",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "LMD", logo: "/images/LMD-developments.png", slug: "lmd" },
  { name: "The Waterway", logo: "/images/waterway.png", slug: "the-waterway" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
];

const arkDevelopmentsOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "The Ark Developments",
  alternateName: ["People of Ark", "ذا آرك"],
  url: "https://places-egy.com/ar/developers/the-ark-developments",
  logo: "https://places-egy.com/images/the-ark-developments-logo.png",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "ذا آرك (The Ark Developments) مطور عقاري مقره التجمع الخامس، تأسس كتحالف بين أربع مجموعات أعمال مصرية راسخة. مشروعه الرئيسي The Ark Business District وجهة تجارية متكاملة على مساحة نحو 89 فدانًا على شارع التسعين الجنوبي.",
  inLanguage: "ar",
};

const typeLabelAr = (type: ProjectType) => subtypeAr(type) || PROJECT_TYPE_LABELS[type];

export default function TheArkDevelopmentsPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "ذا آرك (The Ark Developments): المشروعات والمكاتب الإدارية | PLACES",
    description: "ذا آرك مطور The Ark Business District على شارع التسعين الجنوبي بالتجمع الخامس: مكاتب إدارية بأشكال متنوعة ومساحات تجارية وعيادات في 11 مبنى على مساحة نحو 89 فدانًا.",
    url: "https://places-egy.com/ar/developers/the-ark-developments",
    image: "https://places-egy.com/images/the-ark-developments-logo.png",
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "ذا آرك", url: "/ar/developers/the-ark-developments" },
        ])}
      />
      <SchemaMarkup schema={arkDevelopmentsOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/the-ark-developments-=projects.jpeg"
            alt="ذا آرك: مشروع The Ark Business District"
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
            <span className="text-white">ذا آرك</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            ذا آرك (The Ark Developments): المشروعات الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            ذا آرك مطور عقاري يركز على التجمع الخامس، ويقف وراء The Ark Business District، الوجهة التجارية المتكاملة على مساحة نحو 89 فدانًا على شارع التسعين الجنوبي، بدعم من تحالف يضم أربع مجموعات أعمال مصرية راسخة.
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
              مطور يدعمه تحالف من كبرى المجموعات، يبني واحدة من أكبر مناطق الأعمال متعددة الاستخدامات في التجمع الخامس على شارع التسعين الجنوبي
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
              ذا آرك (The Ark Developments)، المعروف في السوق أيضًا باسم{" "}
              <span className="text-accent font-medium">&quot;People of Ark&quot;</span>
              ، مطور عقاري مقره التجمع الخامس، تأسس كتحالف استراتيجي بين أربع مجموعات أعمال مصرية راسخة:{" "}
              <strong className="text-primary font-semibold">مجموعة Al-Organi</strong>،{" "}
              و<strong className="text-primary font-semibold">مجموعة Al-Safi</strong>،{" "}
              و<strong className="text-primary font-semibold">مجموعة أرابيلا</strong>،{" "}
              و<strong className="text-primary font-semibold">مجموعة Abdel-Maksoud</strong>. تجمع المجموعات المؤسسة عقودًا من الخبرة المشتركة في المقاولات والتكنولوجيا والأدوية والضيافة والسيارات وتجارة التجزئة والعقارات، ما يمنح ذا آرك عمقًا ودعمًا ماليًا غير معتادين لشركة حديثة نسبيًا في سوق العقارات التجارية في مصر. ويرأس مجلس إدارة الشركة هشام عز العرب، ويتولى منصب الرئيس التنفيذي أسامة أبو علم.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              المشروع الرئيسي لشركة ذا آرك هو{" "}
              <span className="text-accent font-medium">The Ark Business District</span>
              ، وجهة تجارية متكاملة على مساحة{" "}
              <strong className="text-primary font-semibold">نحو 89 فدانًا</strong>
              {" "}على شارع التسعين الجنوبي عند تقاطعه مع محور محمد نجيب، بـ
              <strong className="text-primary font-semibold">واجهة مباشرة بطول 830 مترًا</strong>
              {" "}على أحد أهم المحاور التجارية في التجمع الخامس. يضم المشروع{" "}
              <strong className="text-primary font-semibold">11 مبنى</strong>
              {" "}بمسطحات مبنية تبلغ نحو{" "}
              <strong className="text-primary font-semibold">250,000 م²</strong>
              ، مع تخصيص 70% من إجمالي الأرض للمساحات المفتوحة والساحات وحديقة مركزية مساحتها 16,000 م². صمم المشروع Innovation Design Studio، ووضعت HKS المخطط العام، وتولت SWA تنسيق المواقع، وCCC التنفيذ، و
              <span className="text-accent font-medium">Savills</span>
              {" "}إدارة العقار.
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
              مشروعات ذا آرك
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
      <DeveloperInventory slug="the-ark-developments" />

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
              تبحث عن مكتب في The Ark Business District؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات ذا آرك يناسب احتياجات شركتك.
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
