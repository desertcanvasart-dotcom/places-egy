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

const PROJECTS = getProjectsByDeveloper("palm-hills");

const FACT_BULLETS = [
  "تأسست عام 1997، ومدرجة في البورصة المصرية وبورصة لندن",
  "محفظة تمتد على أكثر من 29 مليون م² وتضم أكثر من 34 مشروعًا في مصر",
  "أعمال في مصر والسعودية والمملكة المتحدة وسنغافورة",
  "ثلاثة مشروعات بيزنس بارك متاحة عبر PLACES: Palmet (التجمع الخامس · الطريق الدائري الأوسطي)، وPalm Hills Business Park (الشيخ زايد)، وOctober Plaza (الشيخ زايد)",
  "يمتد Palmet New Cairo على مساحة نحو 96 فدانًا على الطريق الدائري الأوسطي، ويضم 9 مبانٍ تشمل مكاتب إدارية ووحدات طبية وأدوارًا أرضية تجارية",
  "من أشهر علامات المطورين في مصر في الاستثمار في العقارات التجارية والإدارية",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "MARAKEZ", logo: "/images/Marakez _logo.png", slug: "marakez" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
  { name: "LMD", logo: "/images/LMD-developments.png", slug: "lmd" },
];

const palmHillsOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Palm Hills Developments",
  alternateName: "بالم هيلز",
  url: "https://places-egy.com/ar/developers/palm-hills",
  logo: "https://places-egy.com/images/PalmHills_logo.png",
  founder: {
    "@type": "Person",
    name: "Yassin Mansour",
  },
  foundingDate: "1997",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  inLanguage: "ar",
  description:
    "بالم هيلز المطور العقاري الرائد للمشروعات المتكاملة في مصر منذ عام 1997، وتملك واحدًا من أكبر مخزونات الأراضي في البلاد ومحفظة تتجاوز 29 مليون م² في شرق القاهرة وغربها والإسكندرية والساحل الشمالي.",
};

export default function PalmHillsPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات بالم هيلز (Palm Hills) ومكاتبها الإدارية | PLACES",
    description: "مكاتب إدارية من بالم هيلز في مشروعات بيزنس بارك بالتجمع الخامس والشيخ زايد: Palmet وPalm Hills Business Park وOctober Plaza، متاحة عبر PLACES.",
    url: "https://places-egy.com/ar/developers/palm-hills",
    image: "https://places-egy.com/images/PalmHills_logo.png",
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "بالم هيلز", url: "/ar/developers/palm-hills" },
        ])}
      />
      <SchemaMarkup schema={palmHillsOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/palm-hills-business-park.jpg"
            alt="بالم هيلز: Palm Hills Business Park في الشيخ زايد"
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
            <span className="text-white">بالم هيلز</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-4xl">
            مكاتب إدارية في مشروعات بيزنس بارك من بالم هيلز (Palm Hills)
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            المطور العقاري الرائد للمشروعات المتكاملة في مصر منذ عام 1997، بواحد من أكبر مخزونات الأراضي في البلاد ومحفظة تتجاوز 29 مليون م² في شرق القاهرة وغربها والإسكندرية والساحل الشمالي، إلى جانب ثلاثة مشروعات بيزنس بارك في التجمع الخامس والشيخ زايد متاحة عبر PLACES.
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
              أعرق مطور في مصر، ويقدم الآن عناوين بيزنس بارك في التجمع الخامس والشيخ زايد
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
              <span className="text-accent font-medium">بالم هيلز</span>
              {" "}تأسست عام{" "}
              <strong className="text-primary font-semibold">1997</strong>
              {" "}على يد رجل الأعمال{" "}
              <span className="text-accent font-medium">ياسين منصور</span>
              ، وأصبحت منذ ذلك الحين من أشهر العلامات العقارية في مصر، وهي مدرجة في كل من{" "}
              <strong className="text-primary font-semibold">البورصة المصرية</strong>
              {" "}و
              <strong className="text-primary font-semibold">بورصة لندن</strong>، وتمتد أعمالها خارج مصر إلى{" "}
              <strong className="text-primary font-semibold">السعودية</strong>، و
              <strong className="text-primary font-semibold">المملكة المتحدة</strong>، و
              <strong className="text-primary font-semibold">سنغافورة</strong>. وتركز بالم هيلز أساسًا على المشروعات السكنية والتجارية والسياحية المتكاملة، بمحفظة متنوعة تضم{" "}
              <strong className="text-primary font-semibold">48 مشروعًا</strong>
              {" "}في شرق القاهرة وغربها والإسكندرية والساحل الشمالي والبحر الأحمر.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              وفي مجال العقارات التجارية والإدارية، تضم محفظة بالم هيلز{" "}
              <span className="text-accent font-medium">Palm Hills Business Park</span>، و
              <span className="text-accent font-medium">The Lane Palm Hills</span>، و
              <span className="text-accent font-medium">Palm Hub</span>
              ، إلى جانب{" "}
              <span className="text-accent font-medium">Palmet New Cairo</span>
              {" "}و
              <span className="text-accent font-medium">October Plaza</span>، وهي مشروعات البيزنس بارك التابعة لها في التجمع الخامس والشيخ زايد. وللشركات والمستثمرين الذين يقيّمون مساحات البيزنس بارك في مصر، تمثل بالم هيلز واحدة من أقوى علامات المطورين في السوق، إذ تجمع بين{" "}
              <strong className="text-primary font-semibold">مصداقية الموقع</strong>، و
              <strong className="text-primary font-semibold">سجل التسليم</strong>، و
              <strong className="text-primary font-semibold">جودة الأصول على المدى الطويل</strong>
              {" "}في شرق القاهرة وغربها.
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
              مشروعات بالم هيلز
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
      <DeveloperInventory slug="palm-hills" />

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
              تبحث عن مكتب إداري في أحد مشروعات البيزنس بارك من بالم هيلز؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة حاليًا في Palmet بالتجمع الخامس وفي مشروعات بالم هيلز للبيزنس بارك في الشيخ زايد، وأي مشروع يناسب متطلبات شركتك أو استثمارك.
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
