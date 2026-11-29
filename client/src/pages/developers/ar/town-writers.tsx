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

const PROJECTS = getProjectsByDeveloper("town-writers");

const FACT_BULLETS = [
  "تأسست عام 2017 باسم Eight Developments التابعة لـ ARO Holding، وتغير اسمها إلى تاون رايترز عام 2023 بعد تحالف مع LXIAS",
  "بقيادة المؤسس ورئيس مجلس الإدارة المهندس عمر السعداوي، والرئيس التنفيذي محمد عبد الفتاح",
  "أكثر من 50 مشروعًا في التجمع الخامس والعاصمة الإدارية الجديدة والجونة والشيخ زايد",
  "مشروعان تجاريان رئيسيان على شارع التسعين الشمالي في التجمع الخامس: Revolve Mall (ستريب مول) وQuadro (مبنى إداري)",
  "استثمارات إنشائية مجمعة بقيمة 1.8 مليار ج.م مخصصة لعامي 2025-2026، مع وصول نسبة الإنجاز الإنشائي في Revolve Mall إلى 88%",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Al Rabat Properties", logo: "/images/alrabat-properties.png", slug: "al-rabat-properties" },
  { name: "KVRD", logo: "/images/kvrd-logo.png", slug: "kvrd" },
  { name: "Catalyst Developments", logo: "/images/catalyst-logo.png", slug: "catalyst" },
  { name: "PRE Developments", logo: "/images/Pre-developments-logo.png", slug: "pre-developments" },
  { name: "Afaaq Developments", logo: "/images/Afaaq-developments-logo.png", slug: "afaaq" },
];

const townWritersOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Town Writers Developments",
  alternateName: ["Eight Developments", "تاون رايترز"],
  url: "https://places-egy.com/ar/developers/town-writers",
  logo: "https://places-egy.com/images/town-writers-logo.png",
  inLanguage: "ar",
  parentOrganization: {
    "@type": "Organization",
    name: "ARO Holding",
  },
  founder: {
    "@type": "Person",
    name: "Engineer Omar El Saadawy",
  },
  foundingDate: "2017",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "New Cairo",
  },
  description:
    "تاون رايترز للتطوير العقاري، Eight Developments سابقًا، مطور عقاري يقوم على فكرة الحكاية في كل مشروع، ويقف وراء Revolve Mall وQuadro على شارع التسعين الشمالي في التجمع الخامس، بمحفظة تضم أكثر من 50 مشروعًا تجاريًا وسكنيًا في التجمع الخامس والعاصمة الإدارية الجديدة.",
};

export default function TownWritersPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "تاون رايترز (Town Writers): المشروعات والمكاتب الإدارية | PLACES",
    description: "تاون رايترز، Eight Developments سابقًا، تطور مبنى Quadro الإداري وRevolve Mall على شارع التسعين الشمالي في التجمع الخامس، ضمن محفظة تتجاوز 50 مشروعًا في مصر.",
    url: "https://places-egy.com/ar/developers/town-writers",
    image: townWritersOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "تاون رايترز", url: "/ar/developers/town-writers" },
        ])}
      />
      <SchemaMarkup schema={townWritersOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/Quadro  (1).jpeg"
            alt="Quadro، المبنى الإداري من تاون رايترز على شارع التسعين الشمالي في التجمع الخامس"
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
            <span className="text-white">تاون رايترز</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            تاون رايترز (Town Writers): المشروعات الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            تاون رايترز للتطوير العقاري، Eight Developments سابقًا، مطور عقاري يقوم على فكرة الحكاية في كل مشروع، ويقف وراء Revolve Mall وQuadro على شارع التسعين الشمالي في التجمع الخامس، بمحفظة تضم أكثر من 50 مشروعًا تجاريًا وسكنيًا في التجمع الخامس والعاصمة الإدارية الجديدة.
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
              مطور مصري يقوم على فكرة الحكاية وراء أكثر من 50 مشروعًا تجاريًا وسكنيًا في التجمع الخامس والعاصمة الإدارية الجديدة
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
              تاون رايترز للتطوير العقاري من أنشط المطورين العقاريين في الفئة المتوسطة في مصر، وقد تأسست عام{" "}
              <strong className="text-primary font-semibold">2017</strong>
              {" "}باسم{" "}
              <span className="text-accent font-medium">Eight Developments</span>
              {" "}تحت مظلة{" "}
              <span className="text-accent font-medium">ARO Holding</span>، وهي مجموعة مصرية متنوعة الأنشطة، ثم تغير اسمها إلى تاون رايترز في أواخر عام{" "}
              <strong className="text-primary font-semibold">2023</strong>
              {" "}بعد تحالف استراتيجي مع{" "}
              <span className="text-accent font-medium">LXIAS</span>
              {" "}إيذانًا بمرحلة جديدة في مسيرة الشركة التجارية. ويرأس مجلس إدارة الشركة مؤسسها{" "}
              <span className="text-accent font-medium">المهندس عمر السعداوي</span>
              {" "}ويشغل{" "}
              <span className="text-accent font-medium">محمد عبد الفتاح</span>
              {" "}منصب الرئيس التنفيذي، ويقع مقرها في{" "}
              <span className="text-accent font-medium">Cloudnine Mall</span>
              {" "}على محور محمد نجيب في التجمع الخامس. وقد بنت تاون رايترز حضورها حول هوية تحريرية مميزة لعلامتها:{" "}
              <em className="text-primary font-semibold not-italic">"لا نصنع مساحات فحسب، بل نصنع حكايات حياة"</em>، انطلاقًا من فكرة أن كل مشروع يروي قصة لمستأجريه وسكانه. وخصصت الشركة أكثر من{" "}
              <strong className="text-primary font-semibold">1.8 مليار ج.م</strong>
              {" "}كاستثمارات إنشائية مجمعة بين عامي 2025 و2026، وأطلقت على عام 2025 اسم{" "}
              <strong className="text-primary font-semibold">"عام الإنشاء"</strong>
              {" "}لتسريع التسليم في مختلف مشروعاتها.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              تضم محفظة تاون رايترز أكثر من{" "}
              <strong className="text-primary font-semibold">50 مشروعًا</strong>
              {" "}في{" "}
              <strong className="text-primary font-semibold">التجمع الخامس</strong>
              {" "}و<strong className="text-primary font-semibold">العاصمة الإدارية الجديدة</strong>
              {" "}و<strong className="text-primary font-semibold">الجونة</strong>
              {" "}و<strong className="text-primary font-semibold">الشيخ زايد</strong>، مع تركيز مقصود على الوجهات التجارية ومتعددة الاستخدامات إلى جانب مشروعات سكنية مختارة. وفي التجمع الخامس، يرتكز الحضور التجاري للشركة على{" "}
              <strong className="text-primary font-semibold">شارع التسعين الشمالي</strong>
              {" "}بمشروعين رئيسيين:{" "}
              <span className="text-accent font-medium">Revolve Mall</span>، ستريب مول بلغت{" "}
              <strong className="text-primary font-semibold">نسبة الإنجاز الإنشائي فيه 88%</strong>
              {" "}في 2025، ومصمم لوحدات تجارية وإدارية ذات كثافة زوار عالية بالقرب من محور الجامعة الأمريكية، و<span className="text-accent font-medium">Quadro</span>، مشروع المبنى الإداري للشركة على المحور نفسه.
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
              مشروعات تاون رايترز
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
      <DeveloperInventory slug="town-writers" />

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
              تبحث عن مكتب إداري أو وحدة تجارية في Quadro أو Revolve؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات تاون رايترز يناسب احتياجات شركتك.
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
