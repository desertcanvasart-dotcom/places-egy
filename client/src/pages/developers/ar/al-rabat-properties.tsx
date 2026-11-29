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

const PROJECTS = getProjectsByDeveloper("al-rabat-properties");

const FACT_BULLETS = [
  "تأسست عام 1980 على يد د. محمد غلوش، بخبرة تتجاوز أربعة عقود في تطوير المشروعات التجارية ومتعددة الاستخدامات",
  "رائدة سلسلة B Complexes الشهيرة في التجمع الخامس (B255 وB289 وB290 وB303 وB424)، المطورة بالتحالف مع مجموعة Ezz Fahmy",
  "مشغّل سلسلة Medical Park، أكبر شبكة مجمعات طبية في مصر، بأكثر من 500 طبيب وأكثر من 250 عيادة وأكثر من 18 مركزًا طبيًا",
  "حضور تجاري نشط على كل المحاور الرئيسية في التجمع الخامس: شارع التسعين الجنوبي، وشارع التسعين الشمالي، وشارع 70، ومحور محمد نجيب، ومحور السادات، والرحاب",
  "حضور دولي بمشروعات في مصر ودبي بالإمارات العربية المتحدة",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "KVRD", logo: "/images/kvrd-logo.png", slug: "kvrd" },
  { name: "PRE Developments", logo: "/images/Pre-developments-logo.png", slug: "pre-developments" },
  { name: "The Ark Developments", logo: "/images/the-ark-developments-logo.png", slug: "the-ark-developments" },
  { name: "Arabella", logo: "/images/arabella-developments.png", slug: "arabella" },
  { name: "The Waterway", logo: "/images/waterway.png", slug: "the-waterway" },
];

const alRabatOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Al Rabat Properties Development",
  alternateName: "الرباط للعقارات",
  url: "https://places-egy.com/ar/developers/al-rabat-properties",
  logo: "https://places-egy.com/images/alrabat-properties.png",
  founder: {
    "@type": "Person",
    name: "Dr. Mohamed Ghaloush",
  },
  foundingDate: "1980",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "الرباط للعقارات من أقدم المطورين المتخصصين في المشروعات التجارية في مصر، تعمل منذ عام 1980، وتقف وراء سلسلة B Complexes الشهيرة في التجمع الخامس وسلسلة Medical Park ووجهات رئيسية منها The Yard وSway وSleek وBy 9.",
  inLanguage: "ar",
};

const typeLabelAr = (type: ProjectType) => subtypeAr(type) || PROJECT_TYPE_LABELS[type];

export default function AlRabatPropertiesPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "الرباط للعقارات: المشروعات والمكاتب الإدارية | PLACES",
    description: "الرباط للعقارات مطور تجاري متخصص منذ 1980: محلات تجارية ومكاتب إدارية وعيادات في سلسلة B Complexes وMedical Park وThe Yard وSway وSleek بالتجمع الخامس.",
    url: "https://places-egy.com/ar/developers/al-rabat-properties",
    image: "https://places-egy.com/images/alrabat-properties.png",
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "الرباط للعقارات", url: "/ar/developers/al-rabat-properties" },
        ])}
      />
      <SchemaMarkup schema={alRabatOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/AlRabat-Properties-B255.webp"
            alt="ستريب مول B255 من الرباط للعقارات في التجمع الخامس"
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
            <span className="text-white">الرباط للعقارات</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            الرباط للعقارات: المشروعات الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            الرباط للعقارات من أقدم المطورين المتخصصين في المشروعات التجارية في مصر، إذ تعمل منذ عام 1980، وتقف وراء سلسلة B Complexes الشهيرة في التجمع الخامس، وسلسلة Medical Park، ووجهات رئيسية منها The Yard وSway وSleek وBy 9.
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
              أربعة عقود من التطوير التجاري المتخصص في التجمع الخامس ودبي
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
              تُعد الرباط للعقارات من أعرق المطورين العقاريين المتخصصين في مصر، وقد تأسست عام{" "}
              <strong className="text-primary font-semibold">1980</strong>
              {" "}على يد{" "}
              <span className="text-accent font-medium">د. محمد غلوش</span>
              ، وتعمل اليوم كمجموعة أعمال متكاملة في مصر والإمارات. وانطلاقًا من فلسفة{" "}
              <em className="text-primary font-semibold not-italic">&quot;الازدهار والاحترافية وإعطاء الأولوية للمجتمعات&quot;</em>
              ، ركزت الرباط على مدار أكثر من أربعة عقود على المشروعات التجارية والطبية ومتعددة الاستخدامات دون غيرها، لتتميز عن المطورين السكنيين بتخصص عميق في الستريب مولات والمجمعات الطبية والمباني الإدارية. وتمتد محفظة الشركة بين{" "}
              <strong className="text-primary font-semibold">التجمع الخامس</strong>
              {" "}و
              <strong className="text-primary font-semibold">دبي</strong>، ويقع مقرها الإداري في{" "}
              <span className="text-accent font-medium">B303 Complex</span>
              {" "}على شارع التسعين الجنوبي، ومكتب المبيعات والتأجير في{" "}
              <span className="text-accent font-medium">The Yard</span>
              {" "}على محور السادات.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              تنتظم المحفظة التجارية للرباط حول سلسلتين رئيسيتين تحملان علامتها، إلى جانب مجموعة من الوجهات المستقلة. تُعد{" "}
              <span className="text-accent font-medium">سلسلة B Complexes</span>
              ، المطورة بالتحالف مع{" "}
              <strong className="text-primary font-semibold">مجموعة Ezz Fahmy</strong>
              ، من أشهر علامات الستريب مول في التجمع الخامس، ويحمل كل مشروع فيها رقم قطعة الأرض المقام عليها، وتنتشر مشروعاتها على{" "}
              <strong className="text-primary font-semibold">شارع التسعين الشمالي</strong>،{" "}
              و<strong className="text-primary font-semibold">شارع التسعين الجنوبي</strong>،{" "}
              و<strong className="text-primary font-semibold">شارع 70</strong>
              . أما{" "}
              <span className="text-accent font-medium">سلسلة Medical Park</span>
              {" "}فهي أكبر شبكة مجمعات طبية متخصصة في مصر، وتضم مجتمعة أكثر من{" "}
              <strong className="text-primary font-semibold">500 طبيب</strong>،{" "}
              و<strong className="text-primary font-semibold">أكثر من 250 عيادة</strong>،{" "}
              و<strong className="text-primary font-semibold">أكثر من 18 مركزًا طبيًا</strong>
              {" "}في التجمع الخامس. وإلى جانب هاتين السلسلتين، توسّع الوجهات المستقلة للرباط،{" "}
              <span className="text-accent font-medium">The Yard</span>،{" "}
              و<span className="text-accent font-medium">Sway</span>،{" "}
              و<span className="text-accent font-medium">Sleek</span>،{" "}
              و<span className="text-accent font-medium">By 9</span>
              ، حضور الشركة على كل المحاور التجارية الرئيسية في التجمع الخامس، ومنها محور السادات ومحور محمد نجيب وشارع التسعين الجنوبي والرحاب، ما يمنح الرباط واحدة من أكثف المحافظ التجارية المتخصصة بين مطوري التجمع الخامس.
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
              مشروعات الرباط للعقارات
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
                  {type === "All" ? "الكل" : typeLabelAr(type)}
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
      <DeveloperInventory slug="al-rabat-properties" />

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
              تبحث عن محل تجاري أو مكتب أو عيادة في أحد مشروعات الرباط للعقارات؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات الرباط يناسب احتياجات شركتك.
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
