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

const PROJECTS = getProjectsByDeveloper("raslan-group");

const FACT_BULLETS = [
  "مجموعة قابضة مصرية تضم أنشطة التطوير العقاري والمقاولات والضيافة ومعالجة المياه في مصر والشرق الأوسط",
  "مشروعان تجاريان من نوع ستريب مول في التجمع الخامس: The Corner و Square One",
  "يقع The Corner على محور السادات أمام بوابة 6 بالرحاب، في التجمع الأول",
  "يقع Square One في حي النرجس، وهو المول الوحيد المخصص لخدمة هذا الحي، بالقرب من الطريق الدائري وطريق السويس",
  "يوفر Square One وحدات إدارية وعيادات طبية ومساحات تجارية، مع جراج يتسع لأكثر من 224 سيارة",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Al Rabat Properties", logo: "/images/alrabat-properties.png", slug: "al-rabat-properties" },
  { name: "KVRD", logo: "/images/kvrd-logo.png", slug: "kvrd" },
  { name: "Catalyst Developments", logo: "/images/catalyst-logo.png", slug: "catalyst" },
  { name: "Afaaq Developments", logo: "/images/Afaaq-developments-logo.png", slug: "afaaq" },
  { name: "Larz Developments", logo: "/images/larz-developments-logo.png", slug: "larz" },
];

const raslanGroupOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Raslan Group",
  alternateName: "رسلان جروب",
  url: "https://places-egy.com/ar/developers/raslan-group",
  logo: "https://places-egy.com/images/raslan-group-logo.png",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "رسلان جروب مجموعة رائدة في التطوير العقاري والمقاولات والاستثمار تعمل في مصر والشرق الأوسط، ولها مشروعان تجاريان من نوع ستريب مول في التجمع الخامس: The Corner على محور السادات و Square One على الطريق الدائري.",
  inLanguage: "ar",
};

export default function RaslanGroupPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات رسلان جروب (Raslan Group) ومكاتبها الإدارية | PLACES",
    description: "رسلان جروب ومشروعاها التجاريان في التجمع الخامس: The Corner على محور السادات و Square One في النرجس بوحدات إدارية وعيادات ومحلات. استشر PLACES في المتاح.",
    url: "https://places-egy.com/ar/developers/raslan-group",
    image: "https://places-egy.com/images/raslan-group-logo.png",
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "رسلان جروب", url: "/ar/developers/raslan-group" },
        ])}
      />
      <SchemaMarkup schema={raslanGroupOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/square-one.webp"
            alt="رسلان جروب: مشروع Square One التجاري في التجمع الخامس"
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
            <span className="text-white">رسلان جروب</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-4xl">
            مشروعات رسلان جروب (Raslan Group) الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            مجموعة رائدة في التطوير العقاري والمقاولات والاستثمار تعمل في مصر والشرق الأوسط، ولها مشروعان تجاريان من نوع ستريب مول في التجمع الخامس: The Corner على محور السادات و Square One على الطريق الدائري.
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
              مجموعة قابضة مصرية متنوعة الأنشطة بحضور مركّز في العقارات التجارية بالتجمع الخامس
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
              <span className="text-accent font-medium">رسلان جروب</span>
              {" "}شركة قابضة مصرية ذات محفظة متنوعة تشمل التطوير العقاري والمقاولات والضيافة والبنية التحتية، ومنها{" "}
              <span className="text-accent font-medium">Raslan Real Estate Development</span> التي تمتلك عقارات سكنية ومباني إدارية ومدارس؛ و{" "}
              <span className="text-accent font-medium">Santoriny for Constructions</span>، وهو فندق خمس نجوم في الغردقة؛ و{" "}
              <span className="text-accent font-medium">AQUA</span>، الشركة العربية لمعالجة المياه. وفي مجال العقارات، تُعد مجموعة شركات رسلان شركة رائدة في التطوير العقاري والاستثمار لها مشروعات في مصر والشرق الأوسط، وتقدم تصميمات مميزة في مجالات التطوير العقاري والبنية التحتية وإعادة التأهيل، إلى جانب التصميم ومعالجة المياه. وتتمحور محفظة المجموعة من العقارات التجارية في التجمع الخامس حول مشروعين من نوع ستريب مول هما{" "}
              <span className="text-accent font-medium">The Corner</span>
              {" "}و{" "}
              <span className="text-accent font-medium">Square One</span>،
              {" "}وكلاهما موجّه لخدمة المجتمعات التجارية والسكنية المتنامية في شرق القاهرة.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              يقع{" "}
              <span className="text-accent font-medium">The Corner</span>
              {" "}على{" "}
              <strong className="text-primary font-semibold">محور السادات</strong>، مباشرة أمام بوابة 6 بالرحاب، وهو من أنشط المحاور التجارية على مستوى الأحياء في التجمع الأول. ويعمل المشروع كستريب مول يلبي الاحتياجات اليومية للكثافة السكنية على امتداد محور السادات، ويقدم وحدات تجارية ووحدات للمطاعم والمقاهي ووحدات خدمية في موقع عالي الظهور وسهل الوصول. أما{" "}
              <span className="text-accent font-medium">Square One</span>
              {" "}فهو مجمع إداري وتجاري وطبي كبير يقع في{" "}
              <strong className="text-primary font-semibold">حي النرجس</strong>
              {" "}بالتجمع الخامس، وهو المول الوحيد الذي يخدم هذا الحي تحديدًا، ويجمع بين وحدات المكاتب الإدارية والعيادات الطبية والمساحات التجارية في مشروع واحد متكامل. ويتمتع Square One بموقع استراتيجي بالقرب من{" "}
              <strong className="text-primary font-semibold">الطريق الدائري</strong>
              {" "}و{" "}
              <strong className="text-primary font-semibold">طريق السويس</strong>، على بعد دقائق من محكمة القاهرة الجديدة، وتحيط به بعض من أبرز المجمعات السكنية في التجمع الخامس. ويغطي المشروعان معًا نطاقين مختلفين من العملاء، ليقدما خيارات متكاملة لمشغلي المحلات التجارية وشركات الخدمات والمستثمرين التجاريين الذين يقيّمون العقارات التجارية على مستوى الأحياء في شرق القاهرة.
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
              مشروعات رسلان جروب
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
      <DeveloperInventory slug="raslan-group" />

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
              هل تبحث عن مساحة تجارية أو إدارية في أحد مشروعات رسلان جروب؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة حاليًا في The Corner على محور السادات أو Square One بالقرب من الطريق الدائري، ومدى ملاءمة أي منهما لمتطلبات عملك أو استثمارك.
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
