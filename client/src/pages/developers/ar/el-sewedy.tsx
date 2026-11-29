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

const PROJECTS = getProjectsByDeveloper("el-sewedy");

const FACT_BULLETS = [
  "الذراع العقارية لمجموعة El Sewedy Industries التي تأسست عام 1938، وهي شركة شقيقة لـ Elsewedy Electric، بتاريخ تشغيلي يتجاوز 80 عامًا",
  "يرأسها رئيس مجلس الإدارة صادق السويدي، وتعمل تحت قيادة أحمد السويدي (الرئيس التنفيذي للعمليات بالمجموعة والرئيس التنفيذي لـ Elsewedy Electric)",
  "تُنفَّذ الأعمال العقارية من خلال Abraj for Urban Development، الشركة التابعة المتخصصة في التطوير العقاري داخل المجموعة",
  "يضم المشروع الرئيسي U-Venues مساحة قابلة للتأجير تبلغ 20,000 م² للمحلات التجارية و15,000 م² للمكاتب الإدارية عند مدخل التجمع الخامس",
  "تضم قائمة المستأجرين \u2066%Arabica\u2069 و La Serre و Be-Indie و Gourmet و Brass Monkey و Zia Amelia و Pandora، ما يجعله من أكثر الوجهات التجارية انتقاءً في التجمع الخامس",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "MARAKEZ", logo: "/images/Marakez _logo.png", slug: "marakez" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
  { name: "Larz Developments", logo: "/images/larz-developments-logo.png", slug: "larz" },
  { name: "Catalyst Developments", logo: "/images/catalyst-logo.png", slug: "catalyst" },
  { name: "Al Jazi Developments", logo: "/images/aljazi-logo.png", slug: "al-jazi" },
];

const elSewedyOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "El Sewedy Developments",
  alternateName: "السويدي للتطوير",
  url: "https://places-egy.com/ar/developers/el-sewedy",
  logo: "https://places-egy.com/images/elsewedy-developments-logo.png",
  parentOrganization: {
    "@type": "Organization",
    name: "El Sewedy Industries Group",
  },
  foundingDate: "1938",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "السويدي للتطوير هي الذراع العقارية لمجموعة El Sewedy Industries، الشركة الشقيقة لـ Elsewedy Electric والعاملة منذ عام 1938، وتدخل سوق العقارات التجارية بمشروع U-Venues، وجهة متعددة الاستخدامات بمساحة 35,000 م² عند مدخل التجمع الخامس.",
  inLanguage: "ar",
};

export default function ElSewedyPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "السويدي للتطوير (El Sewedy): المشروعات والمكاتب الإدارية | PLACES",
    description: "مشروع U-Venues من السويدي للتطوير عند مدخل التجمع الخامس: 15,000 م² مكاتب إدارية و20,000 م² مساحات تجارية. تعرّف على المساحات المتاحة مع مستشاري PLACES.",
    url: "https://places-egy.com/ar/developers/el-sewedy",
    image: "https://places-egy.com/images/elsewedy-developments-logo.png",
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "السويدي للتطوير", url: "/ar/developers/el-sewedy" },
        ])}
      />
      <SchemaMarkup schema={elSewedyOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/el-sewedy-projects.jpeg"
            alt="مشروع U-Venues متعدد الاستخدامات من السويدي للتطوير عند مدخل التجمع الخامس"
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
            <span className="text-white">السويدي للتطوير</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            السويدي للتطوير (El Sewedy Developments): المشروعات الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            السويدي للتطوير هي الذراع العقارية لمجموعة El Sewedy Industries، الشركة الشقيقة لـ Elsewedy Electric والعاملة منذ عام 1938، وتدخل سوق العقارات التجارية بمشروع U-Venues، وجهة متعددة الاستخدامات بمساحة 35,000 م² عند مدخل التجمع الخامس.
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
              الذراع العقارية لواحدة من أقدم المجموعات الصناعية في مصر، التي تأسست عام 1938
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
              السويدي للتطوير هي ذراع التطوير العقاري لمجموعة{" "}
              <span className="text-accent font-medium">El Sewedy Industries Group</span>، الشركة الشقيقة لشركة{" "}
              <span className="text-accent font-medium">Elsewedy Electric</span>
              {" "}المدرجة في البورصة المصرية، وإحدى أقدم المجموعات الصناعية في مصر، إذ تأسست عام{" "}
              <strong className="text-primary font-semibold">1938</strong>
              {" "}وتمتد أعمالها في أنحاء الشرق الأوسط عبر عدد من القطاعات التنافسية. ويرأس المجموعة رئيس مجلس الإدارة{" "}
              <span className="text-accent font-medium">صادق السويدي</span>
              {" "}وتعمل تحت القيادة الأوسع لـ{" "}
              <span className="text-accent font-medium">أحمد السويدي</span>،
              {" "}الرئيس التنفيذي للعمليات بالمجموعة والرئيس التنفيذي لـ Elsewedy Electric، لتنقل إلى مشروعاتها العقارية عقودًا من الحجم المؤسسي والخبرة التصنيعية وتكامل سلاسل الإمداد الصناعية، من خلال شركتها التابعة للتطوير العقاري{" "}
              <span className="text-accent font-medium">Abraj for Urban Development</span>. وبتاريخ تشغيلي يتجاوز{" "}
              <strong className="text-primary font-semibold">80 عامًا</strong>،
              {" "}يأتي دخول El Sewedy Industries إلى العقارات التجارية كخطوة تنويع استراتيجية تدعمها واحدة من أعرق التكتلات الصناعية في مصر، ما يمنح السويدي للتطوير ملاءة مالية وشهرة استثنائيتين بالنسبة لمطور لم يسلّم حتى الآن سوى مشروع واحد.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              المشروع الأول للسويدي للتطوير، ومشروعها الرئيسي حاليًا، هو{" "}
              <span className="text-accent font-medium">U-Venues New Cairo</span>، وهو مشروع متكامل متعدد الاستخدامات عند مدخل التجمع الخامس في منطقة District 5، ويمكن الوصول إليه مباشرة من{" "}
              <strong className="text-primary font-semibold">طريق القاهرة السخنة</strong>. وقد صُمم كأول مشروع عقاري تجاري للشركة، مع خطط معلنة لمزيد من التوسع ("الأول من مشروعات كثيرة قادمة")، ويضم U-Venues مساحة قابلة للتأجير تبلغ{" "}
              <strong className="text-primary font-semibold">20,000 م²</strong>
              {" "}للمحلات التجارية و{" "}
              <strong className="text-primary font-semibold">15,000 م²</strong>
              {" "}للمكاتب الإدارية، تجمع بين متاجر مختارة بعناية ومطاعم ومقاهٍ ومكاتب إدارية من الفئة A في وجهة واحدة. ويضع الموقع الاستراتيجي المشروع على بعد{" "}
              <strong className="text-primary font-semibold">20 دقيقة بالسيارة</strong>
              {" "}من أي نقطة في القاهرة، كما تضم قائمة المستأجرين بالفعل مجموعة من العلامات العالمية وعلامات أسلوب الحياة البارزة، منها{" "}
              <span className="text-accent font-medium"><bdi>%Arabica</bdi></span>،{" "}
              <span className="text-accent font-medium">La Serre</span>،{" "}
              <span className="text-accent font-medium">Be-Indie</span>،{" "}
              <span className="text-accent font-medium">Gourmet</span>،{" "}
              <span className="text-accent font-medium">Brass Monkey</span>،{" "}
              <span className="text-accent font-medium">Zia Amelia</span>، و{" "}
              <span className="text-accent font-medium">Pandora</span>،
              {" "}ما يرسّخ مكانة U-Venues كواحدة من أكثر الوجهات التجارية انتقاءً في التجمع الخامس، ومنصة تبني مصداقية خطط السويدي للتطوير العقارية المستقبلية.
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
              مشروعات السويدي للتطوير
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
      <DeveloperInventory slug="el-sewedy" />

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
              اعثر على مساحتك
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-white mt-3 mb-4">
              هل تبحث عن محل تجاري أو مساحة للمطاعم والمقاهي أو مكتب إداري في U-Venues؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروعات السويدي للتطوير يناسب احتياجات عملك.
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
