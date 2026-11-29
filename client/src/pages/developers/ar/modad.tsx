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
import { getProjectsByDeveloper, PROJECT_TYPE_LABELS } from "@/lib/projects";
import { localHref } from "@/lib/i18n";
import { developerNameAr } from "@/lib/developers-ar";
import { projectLocationAr, subtypeAr } from "@/lib/listing-text-ar";

const PROJECTS = getProjectsByDeveloper("modad");

const FACT_BULLETS = [
  "مطور مصري تأسس عام 2011، ونفذ أكثر من 490 مشروعًا في أنحاء مصر",
  "نفذ 80% من محفظة فروع البنك الأهلي المصري",
  "من عملائه بنك مصر ووزارة الإسكان المصرية وقطاع الرعاية الصحية",
  "خدمات متكاملة: الإنشاءات، والأعمال الكهروميكانيكية (MEP)، والحلول الذكية، والتشطيبات الراقية",
  "حضوره في التجمع الخامس: Brackets Mall (مشروع متعدد الاستخدامات على شارع التسعين الشمالي)",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "LMD", logo: "/images/LMD-developments.png", slug: "lmd" },
  { name: "Misr Italia", logo: "/images/Misritalia_logoo.png", slug: "misr-italia" },
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "The Waterway", logo: "/images/waterway.png", slug: "the-waterway" },
  { name: "MARAKEZ", logo: "/images/Marakez _logo.png", slug: "marakez" },
];

const modadOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Modad Developments",
  alternateName: "مداد",
  url: "https://places-egy.com/ar/developers/modad",
  logo: "https://places-egy.com/images/modad-developments-logo.png",
  inLanguage: "ar",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  foundingDate: "2011",
  description:
    "مداد مجموعة مصرية للإنشاءات والتطوير العقاري نفذت أكثر من 490 مشروعًا في 27 محافظة، وتتوسع في التطوير التجاري واسع النطاق في التجمع الخامس والعاصمة الإدارية الجديدة.",
};

export default function ModadPageAr() {
  const [filter, setFilter] = useState<"All" | (typeof PROJECTS)[number]["type"]>("All");

  const projectTypes = useMemo(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))] as ("All" | (typeof PROJECTS)[number]["type"])[],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات مداد (Modad Developments) ومكاتبها الإدارية | PLACES",
    description: "مداد في التجمع الخامس: Brackets Mall، مشروع متعدد الاستخدامات على شارع التسعين الشمالي من مجموعة نفذت أكثر من 490 مشروعًا في مصر. تعرّف عليه مع PLACES.",
    url: "https://places-egy.com/ar/developers/modad",
    image: modadOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "مداد", url: "/ar/developers/modad" },
        ])}
      />
      <SchemaMarkup schema={modadOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/Brackets-mall-new-cairo.webp"
            alt="مداد: Brackets Mall في التجمع الخامس"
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
            <span className="text-white">مداد</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مشروعات مداد الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            تنفذ مداد منذ أكثر من عقد مشروعات بنية تحتية من الأكثر ثقة في مصر، في 27 محافظة.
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
              عقد من مشروعات البنية التحتية المنفذة بدقة، والآن توسع في العقارات التجارية
            </h2>
          </div>

          <div className="mb-10">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-4xl">
              مجموعة مصرية للإنشاءات والتطوير العقاري نفذت{" "}
              <strong className="text-primary font-semibold">أكثر من 490 مشروعًا</strong>{" "}
              تشمل المشروعات التجارية والسكنية ومشروعات البنية التحتية في{" "}
              <strong className="text-primary font-semibold">27 محافظة</strong>. ونفذت{" "}
              <strong className="text-primary font-semibold">80% من شبكة فروع البنك الأهلي المصري</strong>
              ، وهو إنجاز يعكس دقتها في تنفيذ المشروعات التجارية. وتوسعت في التطوير التجاري واسع النطاق بمشروعات رئيسية في العاصمة الإدارية الجديدة والتجمع الخامس. وتضمن خدمات مداد المتكاملة (الإنشاءات، والأعمال الكهروميكانيكية، والحلول الذكية، والتشطيبات) تنفيذ المشروع من البداية حتى التسليم.
            </p>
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
              تعمل مداد في مجالات{" "}
              <span className="text-accent font-medium">الإنشاءات</span>
              {" "}و<span className="text-accent font-medium">التطوير العقاري</span>
              {" "}و<span className="text-accent font-medium">حلول المباني الذكية</span>
              ، وتخدم عملاء من القطاعين العام والخاص. وينعكس سجل الشركة في تنفيذ المساحات التجارية بدقة (وأبرزها فروع البنك الأهلي المصري) مباشرة على قدرتها في إدارة المشروعات الكبيرة متعددة الاستخدامات.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              يمثل{" "}
              <strong className="text-primary font-semibold">Brackets</strong>{" "}
              دخول مداد إلى سوق المشروعات التجارية متعددة الاستخدامات الراقية في القاهرة، وهو مشروع في التجمع الخامس على{" "}
              <strong className="text-primary font-semibold">شارع التسعين الشمالي</strong>{" "}
              يجمع بين الدقة التي اكتسبتها مداد من خبرتها في الإنشاءات وطموح التصميم متعدد الاستخدامات واسع النطاق.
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
              مشروعات مداد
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
                href={localHref("/listings?developer=modad", "ar")}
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

      {/* Live units + FAQs */}
      <DeveloperInventory slug="modad" />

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
              تبحث عن مساحة في أحد مشروعات مداد؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع مستشار من PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات مداد يناسب احتياجاتك.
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
