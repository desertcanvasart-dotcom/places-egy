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

const PROJECTS = getProjectsByDeveloper("el-hazek");

const FACT_BULLETS = [
  "تأسست عام 1979، بخبرة تتجاوز 46 عامًا في التطوير العقاري والمقاولات والفنادق والسياحة والتطوير الصناعي في أنحاء مصر",
  "ثلاثة مشروعات تجارية في التجمع الخامس: Lake Town (محور بن زايد)، Lakeview Boutique (شارع النصر)، Downtown (شارع التسعين الجنوبي)",
  "يقع Lake Town على محور بن زايد على بعد 15 دقيقة من مطار القاهرة الدولي، ويتكون من أرضي ودورين، ويضم وحدات تجارية ومكاتب إدارية وعيادات طبية وهايبر ماركت وجراجًا يتسع لـ 1,064 سيارة",
  "حاصلة على جائزة \"أفضل مطور عقاري مستدام\" من Egyptian Real Estate Awards، وعضو في المجلس المصري للعمارة الخضراء",
  "تضم محفظتها Baron Tower و Al Jowhara Tower و New Giza Buildings و Maadi Sporting and Yacht Club و Sheraton Sharm Hotel و Downtown Katameya Mall",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Akoya Developments", logo: "/images/Akoya-developments-logo.png", slug: "akoya" },
  { name: "Catalyst Developments", logo: "/images/catalyst-logo.png", slug: "catalyst" },
  { name: "Inma Developments", logo: "/images/inma-developments.png", slug: "inma-developments" },
  { name: "Al Rabat Properties", logo: "/images/alrabat-properties.png", slug: "al-rabat-properties" },
  { name: "Morshedy Group", logo: "/images/morshedy-group.png", slug: "morshedy" },
];

const elHazekOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "El Hazek Group",
  alternateName: "مجموعة الحازق",
  url: "https://places-egy.com/ar/developers/el-hazek",
  logo: "https://places-egy.com/images/El-Hazek-Group.png",
  foundingDate: "1979",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "مجموعة الحازق من أعرق مجموعات التطوير العقاري والمقاولات في مصر، تأسست عام 1979 وتعمل في العقارات السكنية والتجارية والسياحية والصناعية منذ أكثر من 46 عامًا، ولها ثلاثة مشروعات تجارية في التجمع الخامس.",
  inLanguage: "ar",
};

export default function ElHazekPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات مجموعة الحازق (El Hazek) ومكاتبها الإدارية | PLACES",
    description: "مشروعات مجموعة الحازق التجارية في التجمع الخامس: Lake Town و Lakeview Boutique و Downtown، بمكاتب إدارية ومحلات وعيادات طبية. استشر PLACES في المساحات المتاحة.",
    url: "https://places-egy.com/ar/developers/el-hazek",
    image: "https://places-egy.com/images/El-Hazek-Group.png",
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "مجموعة الحازق", url: "/ar/developers/el-hazek" },
        ])}
      />
      <SchemaMarkup schema={elHazekOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/Downtown-Mall.jpeg"
            alt="مجموعة الحازق: مبنى Downtown التجاري على شارع التسعين الجنوبي في التجمع الخامس"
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
            <span className="text-white">مجموعة الحازق</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-4xl">
            مشروعات مجموعة الحازق (El Hazek Group) الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            من أعرق مجموعات التطوير العقاري والمقاولات في مصر، تأسست عام 1979 وتعمل في العقارات السكنية والتجارية والسياحية والصناعية منذ أكثر من 46 عامًا، ولها ثلاثة مشروعات تجارية في التجمع الخامس: Lake Town على محور بن زايد، و Lakeview Boutique على شارع النصر، و Downtown على شارع التسعين الجنوبي.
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
              46 عامًا في السوق العقاري المصري، وثلاثة عناوين تجارية على محاور الأعمال الرئيسية في التجمع الخامس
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
              تأسست{" "}
              <span className="text-accent font-medium">مجموعة الحازق</span>
              {" "}عام{" "}
              <strong className="text-primary font-semibold">1979</strong>،
              {" "}وبنت واحدة من أكثر المحافظ العقارية تنوعًا في مصر، تشمل المجمعات السكنية والمراكز التجارية والفنادق والمشروعات السياحية والمشروعات الصناعية. وتُعرف المجموعة بالتزامها بـ{" "}
              <strong className="text-primary font-semibold">التسليم في المواعيد المحددة</strong>، و{" "}
              <strong className="text-primary font-semibold">التنمية المستدامة</strong>، و{" "}
              <strong className="text-primary font-semibold">جودة البناء</strong>،
              {" "}وقد حصلت على جائزة{" "}
              <span className="text-accent font-medium">"أفضل مطور عقاري مستدام"</span>
              {" "}من Egypt Real Estate Awards، إلى جانب عضويتها في{" "}
              <span className="text-accent font-medium">المجلس المصري للعمارة الخضراء</span>.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              في مجال العقارات التجارية، تغطي محفظة مجموعة الحازق في التجمع الخامس ثلاثة مشروعات مختلفة على{" "}
              <strong className="text-primary font-semibold">محور بن زايد</strong>،{" "}
              <strong className="text-primary font-semibold">شارع النصر</strong>، و{" "}
              <strong className="text-primary font-semibold">شارع التسعين الجنوبي</strong>
              {" "}لتخدم الشركات والمستثمرين الذين يقيّمون فرص المولات متعددة الاستخدامات والبيزنس بارك على أنشط المحاور في المنطقة.{" "}
              <span className="text-accent font-medium">Lake Town</span>
              {" "}يقع على محور بن زايد على بعد 15 دقيقة من مطار القاهرة الدولي، ويضم وحدات تجارية ومكاتب إدارية وعيادات طبية وهايبر ماركت و{" "}
              <strong className="text-primary font-semibold">جراجًا يتسع لـ 1,064 سيارة</strong>.{" "}
              ويكمل{" "}
              <span className="text-accent font-medium">Lakeview Boutique</span>
              {" "}على شارع النصر و{" "}
              <span className="text-accent font-medium">Downtown</span>
              {" "}على شارع التسعين الجنوبي هذه المحفظة. ويشمل سجل مجموعة الحازق الأوسع Baron Tower و Al Jowhara Tower و New Giza Buildings و Maadi Sporting and Yacht Club و Sheraton Sharm Hotel و Downtown Katameya Mall.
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
              مشروعات مجموعة الحازق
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
      <DeveloperInventory slug="el-hazek" />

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
              اكتشف المساحات المتاحة
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-white mt-3 mb-4">
              هل تبحث عن مساحة تجارية أو مكتب في أحد مشروعات مجموعة الحازق بالتجمع الخامس؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة حاليًا في Lake Town و Lakeview Boutique و Downtown، وأي مشروعات مجموعة الحازق يناسب متطلبات عملك أو استثمارك.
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
