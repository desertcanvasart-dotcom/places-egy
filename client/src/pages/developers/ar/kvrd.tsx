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

const PROJECTS = getProjectsByDeveloper("kvrd");

const FACT_BULLETS = [
  "الاسم اختصار لـ Knowledge, Vision, Research, Development (المعرفة، الرؤية، البحث، التطوير)، بنهج قائم على البحث تدعمه مؤسسة بحثية داخلية (Research Foundation)",
  "مشروعان تجاريان رئيسيان في التجمع الخامس: Polaris (شارع التسعين الشمالي) وSidewalk (المربع الذهبي)",
  "Polaris أول مشروع تجاري في مصر يضم تقنية الإضاءة التفاعلية للواجهة (pixel mapping) وتقنية \"Magic in the Air\" الغامرة",
  "يُقدَّم Sidewalk كأول ستريب مول متكامل بالكامل في التجمع الخامس، وقد طُوِّر بالشراكة مع OUD",
  "مواقع استراتيجية على مسافة قريبة سيرًا من الجامعة الأمريكية بالقاهرة (AUC) وجامعة المستقبل (FUE) والكلية الكندية الدولية (CIC) والكمبوندات السكنية عالية الكثافة في التجمع الخامس",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "LMD", logo: "/images/LMD-developments.png", slug: "lmd" },
  { name: "The Waterway", logo: "/images/waterway.png", slug: "the-waterway" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
];

const kvrdOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "KVRD",
  alternateName: "Knowledge, Vision, Research, Development",
  url: "https://places-egy.com/ar/developers/kvrd",
  logo: "https://places-egy.com/images/kvrd-logo.png",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "KVRD مطور عقاري مقره التجمع الخامس يجمع بين الاستشارات العقارية والتطوير، ويقف وراء اثنتين من أبرز الوجهات التجارية في التجمع الخامس: Polaris على شارع التسعين الشمالي وSidewalk في المربع الذهبي.",
  inLanguage: "ar",
};

const typeLabelAr = (type: ProjectType) => subtypeAr(type) || PROJECT_TYPE_LABELS[type];

export default function KvrdPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات KVRD ومكاتبها الإدارية | PLACES",
    description: "KVRD مطور Polaris على شارع التسعين الشمالي وSidewalk في المربع الذهبي بالتجمع الخامس: مكاتب ومحلات تجارية ومطاعم في مول متعدد الاستخدامات وستريب مول.",
    url: "https://places-egy.com/ar/developers/kvrd",
    image: "https://places-egy.com/images/kvrd-logo.png",
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "KVRD", url: "/ar/developers/kvrd" },
        ])}
      />
      <SchemaMarkup schema={kvrdOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/polaris.webp"
            alt="Polaris من KVRD: مشروع تجاري في التجمع الخامس"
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
            <span className="text-white">KVRD</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مشروعات KVRD الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            KVRD، اختصارًا لـ Knowledge, Vision, Research, Development، مطور عقاري يعتمد على البحث، ويقف وراء اثنتين من أبرز الوجهات التجارية في التجمع الخامس: Polaris على شارع التسعين الشمالي وSidewalk في المربع الذهبي.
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
              مطور يعتمد على البحث، يبني وجهات تجارية بتجربة غامرة في أنشط محاور التجمع الخامس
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
              <span className="text-accent font-medium">KVRD</span>
              ، وهو اختصار لـ{" "}
              <strong className="text-primary font-semibold">Knowledge, Vision, Research, Development</strong>
              {" "}(المعرفة، الرؤية، البحث، التطوير)، مطور عقاري مقره التجمع الخامس يجمع بين الاستشارات العقارية والتطوير، ويتميز بنهج قائم على البحث تدعمه مؤسسته البحثية الداخلية (Research Foundation). يرتكز نموذج الشركة على فهم احتياجات المجتمع قبل تصميم كل مشروع، ولديها فريق من المتخصصين يدعم المستثمرين في وضع استراتيجياتهم العقارية عبر قطاعات متعددة. ومن مقرها الرئيسي في{" "}
              <strong className="text-primary font-semibold">The Spot Mall بالتجمع الخامس</strong>
              ، بنت KVRD سجلًا من الشراكات مع كبار المطورين والمؤسسات المالية، بالتوازي مع إطلاق مشروعاتها التجارية البارزة في التجمع الخامس تباعًا.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              تتركز محفظة KVRD التجارية في اثنين من أهم محاور المحلات التجارية والمكاتب في التجمع الخامس. يقع{" "}
              <span className="text-accent font-medium">Polaris</span>
              {" "}على شارع التسعين الشمالي بالقرب من الجامعة الأمريكية بالقاهرة (AUC) وجامعة المستقبل (FUE) والكلية الكندية الدولية (CIC)، ويُقدَّم كمول متعدد الاستخدامات يجمع المكاتب والمحلات التجارية والمطاعم والمقاهي والترفيه، وهو أول مشروع تجاري في مصر يقدم{" "}
              <strong className="text-primary font-semibold">تقنية الإضاءة التفاعلية للواجهة (pixel mapping) وتقنية &quot;Magic in the Air&quot; الحسية الغامرة</strong>
              .{" "}
              أما{" "}
              <span className="text-accent font-medium">Sidewalk</span>
              ، الستريب مول الذي طورته KVRD في المربع الذهبي، فيضم نحو{" "}
              <strong className="text-primary font-semibold">6,100 م²</strong>
              {" "}من المحلات التجارية بمسطحات مبنية 19,500 م²، وقد طُوِّر بالشراكة مع Orientals for Urban Development (OUD)، ويُقدَّم كأول مركز تجاري متكامل بالكامل في التجمع الخامس.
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
              مشروعات KVRD
            </h2>
          </div>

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
      <DeveloperInventory slug="kvrd" />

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
              تبحث عن محل تجاري أو مكتب في أحد مشروعات KVRD؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات KVRD يناسب احتياجات شركتك.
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
