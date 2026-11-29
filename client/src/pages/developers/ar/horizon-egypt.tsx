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

const PROJECTS = getProjectsByDeveloper("horizon-egypt");

const FACT_BULLETS = [
  "الذراع المصرية لمجموعة Adnan Saffarini Group الإماراتية، بخبرة تتجاوز 60 عامًا في العمارة والتطوير العقاري في الإمارات والعالم العربي",
  "تعمل تحت رعاية الشيخ ماجد بن سعيد النعيمي، ابن أخ حاكم عجمان وزوج ابنته",
  "يمتد مجتمع Saada الرئيسي على مساحة 370,000 م² بواجهة بطول 2 كيلومتر على طريق السويس الجديد في التجمع الخامس",
  "يجمع Saada بين السكني والتجاري وفندقين من فئة الخمس نجوم ومدرسة ونادٍ رياضي ومنشأة طبية ضمن مخطط عام واحد متكامل",
  "على بعد 10 دقائق من مطار القاهرة الدولي، مع وصول مباشر إلى العاصمة الإدارية الجديدة والرحاب ومدينتي",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "MARAKEZ", logo: "/images/Marakez _logo.png", slug: "marakez" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
  { name: "Al Jazi Developments", logo: "/images/aljazi-logo.png", slug: "al-jazi" },
];

const horizonOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Horizon Egypt Developments",
  alternateName: "هورايزون مصر",
  url: "https://places-egy.com/ar/developers/horizon-egypt",
  logo: "https://places-egy.com/images/Horizon-logo.png",
  inLanguage: "ar",
  parentOrganization: {
    "@type": "Organization",
    name: "Adnan Saffarini Group",
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "هورايزون مصر للتطوير العقاري هي الذراع المصرية لمجموعة Adnan Saffarini Group ومقرها الإمارات، وتنقل 60 عامًا من الخبرة الإماراتية في العمارة والتطوير العقاري إلى السوق المصرية من خلال مشروعها الرئيسي Saada على طريق السويس في التجمع الخامس.",
};

export default function HorizonEgyptPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "هورايزون مصر (Horizon Egypt): المشروعات والمكاتب الإدارية | PLACES",
    description: "هورايزون مصر، ذراع مجموعة Adnan Saffarini الإماراتية، تطور مشروع Saada على طريق السويس في التجمع الخامس، ويضم Saada New Cairo Business Park بمكاتب تبدأ من 51 م².",
    url: "https://places-egy.com/ar/developers/horizon-egypt",
    image: horizonOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "هورايزون مصر", url: "/ar/developers/horizon-egypt" },
        ])}
      />
      <SchemaMarkup schema={horizonOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/saada.jpg"
            alt="مجتمع Saada المتكامل من هورايزون مصر على طريق السويس في التجمع الخامس"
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
            <span className="text-white">هورايزون مصر</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            هورايزون مصر (Horizon Egypt): المشروعات الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            هورايزون مصر للتطوير العقاري هي الذراع المصرية لمجموعة Adnan Saffarini Group ومقرها الإمارات، وتنقل 60 عامًا من الخبرة الإماراتية في العمارة والتطوير العقاري إلى السوق المصرية من خلال مشروعها الرئيسي Saada على طريق السويس في التجمع الخامس.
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
              مطور مدعوم من الإمارات ينقل خبرة ستة عقود لمجموعة Adnan Saffarini Group إلى محور طريق السويس في التجمع الخامس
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
              هورايزون مصر للتطوير العقاري هي الذراع المصرية لمجموعة{" "}
              <span className="text-accent font-medium">Adnan Saffarini Group</span>، وهي مجموعة إماراتية للعمارة والتطوير العقاري تمتلك أكثر من{" "}
              <strong className="text-primary font-semibold">60 عامًا</strong>
              {" "}من الخبرة في تصميم وتنفيذ مشروعات بارزة في{" "}
              <strong className="text-primary font-semibold">دبي</strong> وسائر الإمارات والعالم العربي. وتعمل الشركة المصرية تحت رعاية{" "}
              <span className="text-accent font-medium">الشيخ ماجد بن سعيد النعيمي</span>، ابن أخ{" "}
              <strong className="text-primary font-semibold">حاكم عجمان</strong> وزوج ابنته، ما يمنح الشركة صلة مباشرة بإحدى الأسر الحاكمة البارزة في الإمارات. وتتمحور رؤية هورايزون في مصر حول الجمع بين المعايير المعمارية الإماراتية والتراث الثقافي المصري، لإنشاء بيئات عمرانية متعددة الاستخدامات تجمع بين السكني والتجاري والفندقي ومرافق نمط الحياة ضمن عنوان واحد بمخطط عام متكامل.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              المشروع الرئيسي لهورايزون مصر في السوق المصرية هو مجتمع{" "}
              <span className="text-accent font-medium">Saada</span>
              {" "}المتكامل، وهو وجهة متعددة الاستخدامات على مساحة{" "}
              <strong className="text-primary font-semibold">370,000 م²</strong>
              {" "}مباشرة على{" "}
              <strong className="text-primary font-semibold">طريق السويس الجديد</strong>
              {" "}في التجمع الخامس، بواجهة{" "}
              <strong className="text-primary font-semibold">بطول 2 كيلومتر</strong>
              {" "}على أحد أنشط المحاور التجارية في المنطقة. ويقوم المخطط العام لمشروع Saada على منظومة حياة متكاملة تضم كمبوند سكني وشريطًا تجاريًا وإداريًا بطول 2 كم، إلى جانب{" "}
              <strong className="text-primary font-semibold">فندقين من فئة الخمس نجوم</strong>، ومدرسة وكلوب هاوس ونادٍ رياضي ومنشأة طبية، والقلب التجاري للمشروع{" "}
              <span className="text-accent font-medium">Saada New Cairo Business Park</span>. ومع مكاتب تبدأ من{" "}
              <strong className="text-primary font-semibold">51 م²</strong>، يُقدَّم Saada كعنوان أعمال متميز للشركات التي تبحث عن القرب من{" "}
              <strong className="text-primary font-semibold">مطار القاهرة الدولي</strong>
              {" "}(على بعد 10 دقائق)، والعاصمة الإدارية الجديدة ومدينتي والرحاب، ما يجعله من أكثر مشروعات البيزنس بارك تميزًا من حيث الموقع عند ملتقى التجمع الخامس ومحور العاصمة ومناطق النمو السكني في شرق القاهرة.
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
              مشروعات هورايزون مصر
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
      <DeveloperInventory slug="horizon-egypt" />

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
              اعثر على مساحتك
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-white mt-3 mb-4">
              تبحث عن مكتب إداري أو وحدة تجارية في Saada New Cairo؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات هورايزون مصر يناسب احتياجات شركتك.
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
