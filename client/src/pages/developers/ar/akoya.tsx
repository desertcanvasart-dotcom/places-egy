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

const PROJECTS = getProjectsByDeveloper("akoya");

const FACT_BULLETS = [
  "تأسست عام 2008 من اندماج Green Valley وElghad، وهي من المطورين العقاريين النشطين تجاريًا في التجمع الخامس",
  "مشروعان من الستريب مولات في التجمع الخامس: The Ledge (محور الجامعة الأمريكية) وLeven Square (محور محمد نجيب)",
  "يمتد The Ledge على 6,900 م²: محلات ومساحات تجارية في الدور الأرضي، وعيادات طبية في الدور الأول، ومكاتب إدارية في الدور الثاني",
  "يقع The Ledge على بعد 3 دقائق من حرم الجامعة الأمريكية بالقاهرة، وتحيط به Katameya Gardens وKatameya Dunes",
  "وحدات تبدأ من 2,500,000 ج.م مع خطط سداد مرنة",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Al Rabat Properties", logo: "/images/alrabat-properties.png", slug: "al-rabat-properties" },
  { name: "Catalyst Developments", logo: "/images/catalyst-logo.png", slug: "catalyst" },
  { name: "Inma Developments", logo: "/images/inma-developments.png", slug: "inma-developments" },
  { name: "KVRD", logo: "/images/kvrd-logo.png", slug: "kvrd" },
  { name: "Raslan Group", logo: "/images/raslan-group-logo.png", slug: "raslan-group" },
];

const akoyaOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Akoya Developments",
  alternateName: "أكويا",
  url: "https://places-egy.com/ar/developers/akoya",
  logo: "https://places-egy.com/images/Akoya-developments-logo.png",
  inLanguage: "ar",
  foundingDate: "2008",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "أكويا مطور عقاري مصري بارز تأسس عام 2008 من اندماج Green Valley وElghad، ولديه مشروعان من الستريب مولات في أنشط المحاور التجارية بالتجمع الخامس: The Ledge على محور الجامعة الأمريكية وLeven Square على محور محمد نجيب.",
};

export default function AkoyaPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "أكويا (Akoya Developments): المشروعات والمكاتب الإدارية | PLACES",
    description: "مشروعات أكويا في التجمع الخامس: The Ledge قرب الجامعة الأمريكية بمحلات وعيادات ومكاتب إدارية، وLeven Square على محور محمد نجيب، بوحدات من 2,500,000 ج.م.",
    url: "https://places-egy.com/ar/developers/akoya",
    image: akoyaOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "أكويا", url: "/ar/developers/akoya" },
        ])}
      />
      <SchemaMarkup schema={akoyaOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/Akoya-hero-image.jpeg"
            alt="أكويا: مشروعات ستريب مول في التجمع الخامس"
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
            <span className="text-white">أكويا</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-4xl">
            أكويا (Akoya Developments): المشروعات الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            مطور عقاري مصري بارز تأسس عام 2008 من اندماج Green Valley وElghad، ولديه مشروعان من الستريب مولات في أنشط المحاور التجارية بالتجمع الخامس: The Ledge على محور الجامعة الأمريكية وLeven Square على محور محمد نجيب.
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
              عنوانان استراتيجيان من الستريب مولات في التجمع الخامس، قرب الجامعة الأمريكية وعلى محور محمد نجيب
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
              دخلت <span className="text-accent font-medium">أكويا</span> السوق المصري عام <strong className="text-primary font-semibold">2006</strong>، وبنت سمعتها على تسليم الوحدات <strong className="text-primary font-semibold">أثناء الإنشاء</strong> لا قبله، ما يتيح للمشترين والمستثمرين الشراء على أرض الواقع بدلًا من الشراء تحت الإنشاء. وتأسست الشركة رسميًا عام <strong className="text-primary font-semibold">2008</strong> من اندماج <span className="text-accent font-medium">Green Valley</span> و<span className="text-accent font-medium">Elghad</span>. وتقوم محفظتها التجارية في التجمع الخامس على مشروعين من الستريب مولات يخدمان التجمع الخامس والمحاور المحيطة به.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              يقع <span className="text-accent font-medium">The Ledge Mall</span> في قلب التجمع الخامس، على بعد <strong className="text-primary font-semibold">3 دقائق من الجامعة الأمريكية بالقاهرة (AUC)</strong>، ويمتد على <strong className="text-primary font-semibold">6,900 م²</strong> موزعة على ثلاثة أدوار: محلات ومساحات تجارية في الدور الأرضي، وعيادات طبية في الدور الأول، ومكاتب إدارية في الدور الثاني. ويقع المشروع عند مدخل كمبوند أكويا في حي الأندلس، وتحيط به <strong className="text-primary font-semibold">Katameya Gardens</strong> و<strong className="text-primary font-semibold">Katameya Dunes</strong>، وهي من أعلى المناطق السكنية دخلًا في التجمع الخامس. أما <span className="text-accent font-medium">Leven Square</span> فيقع على <strong className="text-primary font-semibold">محور محمد نجيب</strong> في التجمع الخامس، وهو ثاني مشروعات الستريب مول للشركة، ويخدم الطلب التجاري المتزايد على أحد أنشط المحاور الفرعية في المنطقة.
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
              مشروعات أكويا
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
      <DeveloperInventory slug="akoya" />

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
              تبحث عن مساحة تجارية أو طبية أو إدارية في أحد مشروعات أكويا؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة حاليًا في The Ledge قرب الجامعة الأمريكية أو Leven Square على محور محمد نجيب، وأي المشروعين يناسب احتياجات شركتك أو استثمارك.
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
