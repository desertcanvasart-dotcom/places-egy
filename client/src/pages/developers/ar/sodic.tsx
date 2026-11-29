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

const PROJECTS = getProjectsByDeveloper("sodic");

const FACT_BULLETS = [
  "مطور مصري مدرج في البورصة المصرية تأسس عام 1996، بسجل تسليم مثبت يمتد لأكثر من 30 عامًا في غرب القاهرة وشرقها",
  "91% من المشروعات سُلّمت قبل موعدها المحدد، وهو من أقوى سجلات الالتزام بمواعيد التسليم في مصر",
  "مشروعات تجارية في الشيخ زايد والتجمع الخامس تشمل بيزنس بارك ومجمعات مكاتب إدارية ووجهات متعددة الاستخدامات",
  "EDNC في التجمع الخامس: مجمع إداري وتجاري بمساحة 85,000 م²، منها 40,000 م² مساحة مكاتب متميزة قابلة للتأجير مباشرة على شارع التسعين",
  "The Polygon Business Park في SODIC West: من تصميم مكتب Wilkinson-Eyre البريطاني، ويضم 11 مبنى إداريًا من الفئة A من بينها المقر الرئيسي لسوديك",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "LMD", logo: "/images/LMD-developments.png", slug: "lmd" },
  { name: "Majid Al Futtaim", logo: "/images/majid-al-futtaim.png", slug: "majid-al-futtaim" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
  { name: "Marakez", logo: "/images/Marakez _logo.png", slug: "marakez" },
];

const sodicOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SODIC",
  alternateName: ["Sixth of October Development and Investment Company", "سوديك"],
  url: "https://places-egy.com/ar/developers/sodic",
  logo: "https://places-egy.com/images/SODIC_Logo.png",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  foundingDate: "1996",
  inLanguage: "ar",
  description:
    "سوديك من أعرق المطورين العقاريين في مصر، وتقدم منذ عام 1996 وجهات تجارية من الفئة A ومشروعات بيزنس بارك في الشيخ زايد والتجمع الخامس.",
};

export default function SodicPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات سوديك (SODIC) ومكاتبها الإدارية | PLACES",
    description: "مشروعات سوديك الإدارية والتجارية في الشيخ زايد والتجمع الخامس: بيزنس بارك ومجمعات مكاتب إدارية من الفئة A ووجهات متعددة الاستخدامات منذ عام 1996.",
    url: "https://places-egy.com/ar/developers/sodic",
    image: "https://places-egy.com/images/SODIC_Logo.png",
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "سوديك", url: "/ar/developers/sodic" },
        ])}
      />
      <SchemaMarkup schema={sodicOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/EDNC.jpg"
            alt="مشروعات سوديك في الشيخ زايد والتجمع الخامس"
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
            <span className="text-white">سوديك</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مشروعات سوديك (SODIC) الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            سوديك من أعرق المطورين العقاريين في مصر، وتقدم منذ أكثر من ثلاثة عقود وجهات تجارية من الفئة A ومشروعات بيزنس بارك في الشيخ زايد والتجمع الخامس.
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
              ثلاثة عقود من بناء أكثر العناوين التجارية موثوقية في مصر، في الشيخ زايد والتجمع الخامس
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
              سوديك، أو{" "}
              <span className="text-accent font-medium">شركة السادس من أكتوبر للتنمية والاستثمار</span>
              ، من أعرق المطورين العقاريين في مصر. تأسست عام{" "}
              <strong className="text-primary font-semibold">1996</strong>
              {" "}بالاستحواذ على{" "}
              <strong className="text-primary font-semibold">10 ملايين م²</strong>
              {" "}في{" "}
              <strong className="text-primary font-semibold">الشيخ زايد</strong>، وأمضت ثلاثة عقود في تطوير مجتمعات متعددة الاستخدامات في الشيخ زايد والتجمع الخامس والساحل الشمالي، يسكنها اليوم أكثر من{" "}
              <strong className="text-primary font-semibold">30,000 نسمة</strong>. والشركة مدرجة في{" "}
              <span className="text-accent font-medium">البورصة المصرية</span>
              {" "}وتدعمها الشركة القابضة{" "}
              <span className="text-accent font-medium">ADQ</span>
              {" "}في أبوظبي، ما يجعلها من أكثر المطورين ملاءة ومصداقية مالية في السوق المصرية.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              تعمل محفظة سوديك التجارية بمستوى قلّما يضاهيه مطورون آخرون في مصر؛ إذ تُصمَّم مشروعات البيزنس بارك والمجمعات الإدارية بالتعاون مع مكاتب معمارية عالمية، من بينها{" "}
              <span className="text-accent font-medium">Wilkinson-Eyre</span>، المكتب الذي صمم{" "}
              <strong className="text-primary font-semibold">The Polygon Business Park</strong>
              {" "}في{" "}
              <strong className="text-primary font-semibold">SODIC West</strong>
              ، وتُنفَّذ وفق مواصفات{" "}
              <strong className="text-primary font-semibold">الفئة A</strong>
              . وفي الشيخ زايد والتجمع الخامس تقدم سوديك مجمعات مكاتب كبرى ومراكز أعمال متعددة الاستخدامات ووجهات تجارية مستقلة، ما يجعلها من أشمل المطورين التجاريين في أنشط محورين في القاهرة الكبرى.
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
              مشروعات سوديك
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
      <DeveloperInventory slug="sodic" />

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
              تبحث عن مساحة في أحد مشروعات سوديك؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات سوديك يناسب احتياجات شركتك.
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
