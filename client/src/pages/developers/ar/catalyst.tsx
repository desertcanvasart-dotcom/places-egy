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
import { getProjectsByDeveloper, PROJECT_TYPE_LABELS, type Project } from "@/lib/projects";
import { localHref } from "@/lib/i18n";
import { developerNameAr } from "@/lib/developers-ar";
import { projectLocationAr, subtypeAr } from "@/lib/listing-text-ar";

const PROJECTS = getProjectsByDeveloper("catalyst");

// `tag` overrides the displayed badge label when present (e.g. "Medical Hub"
// for clinic-format buildings whose underlying type is business-building).
const TAG_AR: Record<string, string> = { "Medical Hub": "مركز طبي" };
const displayLabel = (p: Project) =>
  p.tag ? TAG_AR[p.tag] ?? p.tag : subtypeAr(p.type) || PROJECT_TYPE_LABELS[p.type];

const FACT_BULLETS = [
  "تأسست عام 2016 على يد فريق يتمتع بخبرة مجمعة تتجاوز 20 عامًا في السوق العقارية المصرية",
  "أول مطور في مصر متخصص حصريًا في العقارات غير السكنية: التجاري والإداري والرعاية الصحية والعيادات",
  "حضور تجاري نشط على شارع التسعين الشمالي وشارع التسعين الجنوبي، أهم المحاور الاستراتيجية في التجمع الخامس",
  "مراكز طبية متخصصة، O Zone في النرجس وElegantry Mall بالقرب من المحكمة، صُممت خصيصًا للعيادات ومراكز التشخيص ومقدمي الرعاية الصحية",
  "تمتد المحفظة خارج التجمع الخامس إلى هليوبوليس الجديدة، بمشروعات منها Cairo Capital Center وMidway وTivoli Towers",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Al Rabat Properties", logo: "/images/alrabat-properties.png", slug: "al-rabat-properties" },
  { name: "KVRD", logo: "/images/kvrd-logo.png", slug: "kvrd" },
  { name: "PRE Developments", logo: "/images/Pre-developments-logo.png", slug: "pre-developments" },
  { name: "The Ark Developments", logo: "/images/the-ark-developments-logo.png", slug: "the-ark-developments" },
  { name: "The Waterway", logo: "/images/waterway.png", slug: "the-waterway" },
];

const catalystOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Catalyst Developments",
  alternateName: "كاتاليست",
  url: "https://places-egy.com/ar/developers/catalyst",
  logo: "https://places-egy.com/images/catalyst-logo.png",
  inLanguage: "ar",
  foundingDate: "2016",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "كاتاليست للتطوير العقاري هي أول مطور عقاري متخصص في العقارات التجارية في مصر، وتركز حصريًا على المشروعات التجارية والإدارية والطبية في التجمع الخامس، بمحفظة من مراكز الأعمال والوجهات الطبية على كل محاوره الرئيسية.",
};

export default function CatalystPageAr() {
  // Filter values are display labels (so "Medical Hub" tags get their own
  // bucket alongside underlying types).
  const [filter, setFilter] = useState<string>("All");

  const filterOptions = useMemo<string[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map(displayLabel)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => displayLabel(p) === filter);

  useDocumentMeta({
    title: "مشروعات كاتاليست (Catalyst) ومكاتبها الإدارية | PLACES",
    description: "كاتاليست أول مطور في مصر متخصص في العقارات غير السكنية، بمبانٍ إدارية ومراكز طبية على شارع التسعين الشمالي والجنوبي في التجمع الخامس، منها Business Plus وO Zone.",
    url: "https://places-egy.com/ar/developers/catalyst",
    image: catalystOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "كاتاليست", url: "/ar/developers/catalyst" },
        ])}
      />
      <SchemaMarkup schema={catalystOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/catalyst-community-development.jpeg"
            alt="مراكز الأعمال والمراكز الطبية من كاتاليست في التجمع الخامس"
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
            <span className="text-white">كاتاليست</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مشروعات كاتاليست (Catalyst Developments) الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            كاتاليست للتطوير العقاري هي أول مطور عقاري متخصص في العقارات التجارية في مصر، وتركز حصريًا على المشروعات التجارية والإدارية والطبية في التجمع الخامس، بمحفظة من مراكز الأعمال والوجهات الطبية على كل محاوره الرئيسية.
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
              أول مطور في مصر متخصص حصريًا في العقارات غير السكنية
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
              كاتاليست للتطوير العقاري شركة عقارية مصرية تأسست عام{" "}
              <strong className="text-primary font-semibold">2016</strong>
              {" "}على يد فريق من المتخصصين يتمتع بخبرة مجمعة تزيد على{" "}
              <strong className="text-primary font-semibold">20 عامًا</strong>
              {" "}في السوق العقارية المصرية. وتقدم الشركة نفسها باعتبارها أول مطور عقاري متخصص في مصر يركز حصريًا على{" "}
              <span className="text-accent font-medium">المشروعات التجارية</span>،{" "}
              <span className="text-accent font-medium">المباني الإدارية</span>،{" "}
              <span className="text-accent font-medium">المناطق الطبية</span>
              {" "}و<span className="text-accent font-medium">العيادات</span>، مبتعدة بوضوح عن السوق السكنية التي تهيمن على محافظ معظم المطورين في مصر. ويمثل هذا التخصص الميزة الأساسية للشركة: فبتركيز خبرتها على العقارات غير السكنية، تقدم كاتاليست مشروعات تجارية وطبية مصممة خصيصًا وفق المتطلبات التشغيلية والتنظيمية ومتطلبات مزيج المستأجرين لعملاء قطاعي الأعمال والرعاية الصحية، بدلًا من مكونات تجارية تُضاف لاحقًا إلى مخططات عامة سكنية.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              تغطي محفظة كاتاليست في التجمع الخامس أنشط محاوره التجارية وفق استراتيجية تقسيم واضحة. فمراكز الأعمال التابعة للشركة،{" "}
              <span className="text-accent font-medium">Business Plus</span>
              {" "}على شارع التسعين الشمالي في مواجهة الطريق المؤدي إلى الرحاب مباشرة، و<span className="text-accent font-medium">North Plus</span>
              {" "}على شارع التسعين الشمالي أمام The Waterway مباشرة، و<span className="text-accent font-medium">Treble C</span>
              {" "}على شارع التسعين الجنوبي، تمنح كاتاليست حضورًا متزامنًا على جانبي{" "}
              <strong className="text-primary font-semibold">محور شارع التسعين</strong>، أهم محور تجاري استراتيجي في التجمع الخامس. أما المراكز الطبية المتخصصة،{" "}
              <span className="text-accent font-medium">O Zone</span>
              {" "}في النرجس و<span className="text-accent font-medium">Elegantry Mall</span>
              {" "}بالقرب من المحكمة، فتضع كاتاليست ضمن عدد قليل من المطورين في مصر الذين يبنون مناطق طبية مخصصة بدلًا من طوابق تجمع بين العيادات والمحلات التجارية، ببنية تحتية مصممة خصيصًا للعيادات ومراكز التشخيص ومقدمي الرعاية الصحية. وإلى جانب المشروعات المعروضة في هذه الصفحة، نفذت كاتاليست أيضًا{" "}
              <span className="text-accent font-medium">Cairo Capital Center</span>
              {" "}على شارع التسعين، و<span className="text-accent font-medium">Midway</span>
              {" "}في هليوبوليس الجديدة، و<span className="text-accent font-medium">Tivoli Towers</span>، وكمبوندي{" "}
              <span className="text-accent font-medium">New Korba</span>
              {" "}و<span className="text-accent font-medium">Korba Heights</span>، ما يجعلها من أكثر المطورين المتخصصين في العقارات التجارية والطبية إنتاجًا في شرق القاهرة.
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
              مشروعات كاتاليست
            </h2>
          </div>

          {/* Filter — hidden when only one project type is available */}
          {filterOptions.length > 2 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {filterOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setFilter(opt)}
                  className={`text-sm font-medium px-4 py-2 rounded-full transition-colors ${
                    filter === opt
                      ? "bg-primary text-white"
                      : "bg-white text-primary border border-border/60 hover:border-primary"
                  }`}
                >
                  {opt === "All" ? "الكل" : opt}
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
                      {displayLabel(project)}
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
      <DeveloperInventory slug="catalyst" />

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
              تبحث عن مكتب إداري أو وحدة تجارية أو عيادة في أحد مشروعات كاتاليست؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات كاتاليست يناسب احتياجات شركتك.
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
