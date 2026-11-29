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

const PROJECTS = getProjectsByDeveloper("inma-developments");

const FACT_BULLETS = [
  "تأسست عام 2015 كذراع عقارية لمجموعة Genena Group، المجموعة المصرية التي طورت Genena Mall، أحد أوائل المراكز التجارية المنظمة في مصر",
  "يقع مقرها في Trivium Business Complex التابع لها على شارع التسعين الشمالي في التجمع الخامس",
  "تضم علامة Trivium ثلاثة مجمعات تجارية في التجمع الخامس (Trivium Business Complex وTrivium Square) والشيخ زايد (Trivium Zayed)",
  "يمتد Trivium Business Complex على مساحة 8,500 م² بوحدات تبدأ من 37 م²، مصممة للمكاتب والعيادات والمحلات التجارية والمطاعم والمقاهي وقاعات المؤتمرات",
  "مدعومة بمحفظة استثمارات Genena Group الأوسع في العقارات التجارية وتصنيع الأغذية والمشروبات",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Catalyst Developments", logo: "/images/catalyst-logo.png", slug: "catalyst" },
  { name: "Al Rabat Properties", logo: "/images/alrabat-properties.png", slug: "al-rabat-properties" },
  { name: "KVRD", logo: "/images/kvrd-logo.png", slug: "kvrd" },
  { name: "Town Writers", logo: "/images/town-writers-logo.png", slug: "town-writers" },
  { name: "PRE Developments", logo: "/images/Pre-developments-logo.png", slug: "pre-developments" },
];

const inmaOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Inma Developments",
  alternateName: "إنماء",
  url: "https://places-egy.com/ar/developers/inma-developments",
  logo: "https://places-egy.com/images/inma-developments.png",
  inLanguage: "ar",
  parentOrganization: {
    "@type": "Organization",
    name: "Genena Group",
  },
  foundingDate: "2015",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "New Cairo",
  },
  description:
    "إنماء هي الذراع العقارية لمجموعة Genena Group، المجموعة المصرية التي طورت Genena Mall، أحد أوائل المراكز التجارية في مصر، وتطور سلسلة Trivium من المجمعات الإدارية والتجارية على محور شارع التسعين الشمالي في التجمع الخامس.",
};

export default function InmaPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات إنماء (Inma Developments) ومكاتبها الإدارية | PLACES",
    description: "إنماء، الذراع العقارية لمجموعة Genena Group، تطور مجمعات Trivium الإدارية والتجارية على شارع التسعين الشمالي في التجمع الخامس، بمكاتب وعيادات تبدأ من 37 م².",
    url: "https://places-egy.com/ar/developers/inma-developments",
    image: inmaOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "إنماء", url: "/ar/developers/inma-developments" },
        ])}
      />
      <SchemaMarkup schema={inmaOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/Trivium-Business-Complex.jpg"
            alt="Trivium Business Complex من إنماء على شارع التسعين الشمالي في التجمع الخامس"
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
            <span className="text-white">إنماء</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مشروعات إنماء (Inma Developments) الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            إنماء هي الذراع العقارية لمجموعة Genena Group، المجموعة المصرية التي طورت Genena Mall، أحد أوائل المراكز التجارية في مصر، وتطور سلسلة Trivium من المجمعات الإدارية والتجارية على محور شارع التسعين الشمالي في التجمع الخامس.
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
              الذراع العقارية للمجموعة التي طورت Genena Mall، رائدة العقارات التجارية في مصر منذ السبعينيات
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
              تأسست إنماء عام{" "}
              <strong className="text-primary font-semibold">2015</strong>
              {" "}كذراع للتطوير العقاري لمجموعة{" "}
              <span className="text-accent font-medium">Genena Group</span>
              {" "}(المعروفة أيضًا باسم Genena Investment)، المجموعة المصرية الشهيرة بتطوير{" "}
              <span className="text-accent font-medium">Genena Mall</span>
              {" "}في مدينة نصر، أحد أوائل المراكز التجارية المنظمة في مصر، وهو مشروع أسهم بشكل جوهري في تشكيل المشهد الحديث لعقارات التجزئة والعقارات التجارية في البلاد. وإلى جانب العقارات، تمتلك Genena Group استثمارات متنوعة في قطاعات عدة منها إنتاج الأغذية والمشروبات، ما منح الشركة الأم عقودًا من الخبرة التشغيلية في إدارة العقارات التجارية والعلاقات مع المستأجرين وعقارات التجزئة. وقد أُنشئت إنماء بتكليف استراتيجي واضح: توسيع محفظة Genena من العقارات التجارية والإدارية وعقارات التجزئة وتطويرها تحت علامة مطور مستقلة، مع تطبيق المبادئ والثقافة نفسها والنهج الذي يضع المستأجر أولًا، وهو ما جعل Genena Mall المرجع للعقارات التجارية المنظمة في القاهرة لعقود. ويقع مقر الشركة في{" "}
              <span className="text-accent font-medium">Trivium Business Complex</span>
              {" "}التابع لها على شارع التسعين الشمالي في التجمع الخامس.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              ترتكز المحفظة التجارية لإنماء على علامة{" "}
              <span className="text-accent font-medium">Trivium</span>، وهي سلسلة مميزة من المجمعات الإدارية والتجارية صُممت للجمع بين العمل والتسوق ونمط الحياة في بيئة واحدة متكاملة. وتضم سلسلة Trivium ثلاثة مشروعات:{" "}
              <span className="text-accent font-medium">Trivium Business Complex</span>، المجمع الرئيسي لإنماء بمساحة{" "}
              <strong className="text-primary font-semibold">8,500 م²</strong>
              {" "}في موقع استراتيجي بين شارع التسعين الجنوبي وشارع التسعين الشمالي، ويضم مكاتب إدارية وعيادات طبية ومحلات تجارية وقاعات اجتماعات بوحدات تبدأ من{" "}
              <strong className="text-primary font-semibold">37 م²</strong>؛{" "}
              <span className="text-accent font-medium">Trivium Square</span>، المجمع التجاري والإداري الأكبر لإنماء في التجمع الخامس على شارع التسعين الشمالي بواجهة تطل على محور محمد نجيب، وقد صُمم للجمع بين شريط تجاري وبيئة إدارية مختارة بعناية؛{" "}
              و<span className="text-accent font-medium">Trivium Zayed</span>، امتداد العلامة في غرب القاهرة بالحي الثاني في الشيخ زايد. وتجعل مشروعات Trivium الثلاثة إنماء من المطورين التجاريين المتخصصين القلائل الذين يعملون في الوقت نفسه على محور شارع التسعين الشمالي في شرق القاهرة وفي سوق الشيخ زايد في غرب القاهرة.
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
              مشروعات إنماء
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
      <DeveloperInventory slug="inma-developments" />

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
              تبحث عن مكتب إداري أو وحدة تجارية أو عيادة في Trivium Square أو Trivium Complex؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات إنماء يناسب احتياجات شركتك.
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
