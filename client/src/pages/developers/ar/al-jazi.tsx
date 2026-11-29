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

const PROJECTS = getProjectsByDeveloper("al-jazi");

const FACT_BULLETS = [
  "الذراع المصرية لمجموعة Al Faisal Holding القطرية، المصنفة في المركز 9 ضمن أكبر 10 شركات عائلية عربية في قائمة Forbes Middle East لعام 2022",
  "تدير الشركة الأم Seldar Misr فندق Four Seasons Cairo وHilton Alexandria وHilton Hurghada وThe First Mall",
  "الشريك الحصري لـ Marriott International في مصر، ومطور JW Marriott Residences وMarriott Residences وMoxy Hotel",
  "المشروع الرئيسي مجتمع ضمن مخطط عام متكامل على مساحة 266,500 م² على محور محمد نجيب، على بعد دقيقة واحدة من شارع التسعين الشمالي",
  "رائدة أول مبانٍ سكنية وتجارية حاصلة على شهادة LEED الفضية في مصر، مع شركاء دوليين منهم Hill International وSchneider وKONE وYBA Architects",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "MARAKEZ", logo: "/images/Marakez _logo.png", slug: "marakez" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
  { name: "LMD", logo: "/images/LMD-developments.png", slug: "lmd" },
];

const alJaziOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Al Jazi Developments",
  alternateName: "الجازي للتطوير",
  url: "https://places-egy.com/ar/developers/al-jazi",
  logo: "https://places-egy.com/images/aljazi-logo.png",
  inLanguage: "ar",
  parentOrganization: {
    "@type": "Organization",
    name: "Al Faisal Holding",
  },
  foundingDate: "2007",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "الجازي للتطوير هي الذراع المصرية لمجموعة Al Faisal Holding القطرية، التي تدير 38 فندقًا حول العالم وتُعد من أكبر مجموعات الشركات العائلية في الشرق الأوسط، وتطور أول مجتمع متعدد الاستخدامات يحمل علامة Marriott في التجمع الخامس على محور محمد نجيب.",
};

export default function AlJaziPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات الجازي للتطوير (Al Jazi) ومكاتبها الإدارية | PLACES",
    description: "الجازي للتطوير تقدم مكاتب إدارية ومحلات في Chess Field على محور محمد نجيب بالتجمع الخامس، ضمن مجتمع يضم JW Marriott Residences وMoxy Hotel ومولًا تجاريًا.",
    url: "https://places-egy.com/ar/developers/al-jazi",
    image: alJaziOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "الجازي للتطوير", url: "/ar/developers/al-jazi" },
        ])}
      />
      <SchemaMarkup schema={alJaziOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/chess-field.jpeg"
            alt="بيزنس بارك Chess Field من الجازي للتطوير في التجمع الخامس"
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
            <span className="text-white">الجازي للتطوير</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مشروعات الجازي للتطوير (Al Jazi Developments) الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            الجازي للتطوير هي الذراع المصرية لمجموعة Al Faisal Holding القطرية، التي تدير 38 فندقًا حول العالم وتُعد من أكبر مجموعات الشركات العائلية في الشرق الأوسط، وتطور أول مجتمع متعدد الاستخدامات يحمل علامة Marriott في التجمع الخامس على محور محمد نجيب.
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
              مطور فاخر بدعم قطري وراء المشروعات السكنية الحصرية التي تحمل علامة Marriott في مصر ومجتمع الأعمال Chess Field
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
              الجازي للتطوير هي الذراع العقارية المصرية لمجموعة <span className="text-accent font-medium">Al Faisal Holding</span>، وهي مجموعة قطرية صُنفت في المركز <strong className="text-primary font-semibold">9</strong> ضمن أكبر 10 شركات عائلية عربية في تصنيف Forbes Middle East لعام <strong className="text-primary font-semibold">2022</strong>، وتعمل في مصر من خلال الشركة الأم <span className="text-accent font-medium">Seldar Misr</span> وذراعها للضيافة <span className="text-accent font-medium">Al Rayyan Tourism Investment Company (ARTIC)</span> التي تدير <strong className="text-primary font-semibold">38 فندقًا حول العالم</strong>. وتأسست الجازي عام <strong className="text-primary font-semibold">2007</strong>، وتقدم نفسها كرائدة في التطوير السكني ومتعدد الاستخدامات الذي يحمل علامات تجارية عالمية في مصر، عبر تعاون حصري مع <span className="text-accent font-medium">Marriott International</span> أثمر عن أول <span className="text-accent font-medium">JW Marriott Residences</span> و<span className="text-accent font-medium">Marriott Residences</span> و<span className="text-accent font-medium">Moxy Hotel by Marriott</span> في البلاد. كما تدير الشركة الأم Seldar Misr بعضًا من أشهر أصول الضيافة في مصر، ومنها <span className="text-accent font-medium">Four Seasons Hotel Cairo at the First Residence</span> و<span className="text-accent font-medium">The First Mall</span> و<span className="text-accent font-medium">Hilton Alexandria Corniche</span> و<span className="text-accent font-medium">Hilton Hurghada Plaza</span> و<span className="text-accent font-medium">Hurghada City Center Mall</span>، ما يمنح الجازي عمقًا لا مثيل له في تشغيل أصول الضيافة الفاخرة والعقارات التجارية.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              المشروع الرئيسي للجازي في مصر مجتمع ضمن مخطط عام متكامل على مساحة <strong className="text-primary font-semibold">266,500 م²</strong> على <strong className="text-primary font-semibold">محور محمد نجيب</strong> في التجمع الخامس، على بعد <strong className="text-primary font-semibold">دقيقة واحدة</strong> من شارع التسعين الشمالي وأقل من <strong className="text-primary font-semibold">20 دقيقة</strong> من العاصمة الإدارية الجديدة. ويجمع المجتمع خمسة مكونات متكاملة في عنوان فاخر واحد: <span className="text-accent font-medium">JW Marriott Residences</span> و<span className="text-accent font-medium">Marriott Residences</span> و<span className="text-accent font-medium">Moxy Hotel by Marriott</span> و<span className="text-accent font-medium">Al Jazi First Mall</span> و<span className="text-accent font-medium">Chess Field</span>، المكون التجاري والبيزنس بارك في المشروع. ويمتد Chess Field على <strong className="text-primary font-semibold">45,011 م²</strong> ويضم <strong className="text-primary font-semibold">12 مبنى</strong> من المساحات المكتبية والمطاعم والمقاهي والمحلات التجارية على ممشى تجاري للمشاة يربط المكونات السكنية والفندقية على طرفيه. وباعتباره من أوائل المشروعات التجارية في مصر الحاصلة على شهادة <strong className="text-primary font-semibold">LEED الفضية</strong>، من تصميم <span className="text-accent font-medium">المهندس رائف فهمي</span> وتنفيذ <span className="text-accent font-medium">Redcon</span> واستشارات <span className="text-accent font-medium">Al Wadi</span> و<span className="text-accent font-medium">Rewad</span>، يقدم Chess Field نفسه كعنوان إداري متميز للشركات التي تبحث عن القرب من المساكن التي تحمل علامة Marriott، وخدمات بمستوى الفنادق، ومكانة أنشط المحاور التجارية في التجمع الخامس.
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
              مشروعات الجازي للتطوير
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
      <DeveloperInventory slug="al-jazi" />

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
              تبحث عن مكتب إداري أو محل في Chess Field من الجازي؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات الجازي للتطوير يناسب احتياجات شركتك.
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
