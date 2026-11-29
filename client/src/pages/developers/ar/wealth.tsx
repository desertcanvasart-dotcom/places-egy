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

const PROJECTS = getProjectsByDeveloper("wealth");

const FACT_BULLETS = [
  "تأسست عام 2002 على يد المهندس أحمد شاكر، مؤسس Arkan Engineering Consulting، بخبرة تتجاوز 22 عامًا في العقارات التجارية في مصر والشرق الأوسط",
  "ثلاثة مشروعات تجارية متعددة الاستخدامات في التجمع الخامس متاحة من خلال PLACES: Elev 8 (التسعين الجنوبي)، At 9 (التسعين الشمالي)، South Gate (التسعين الجنوبي)",
  "يقع Elev 8 على شارع التسعين الجنوبي أمام Concord Plaza وبجوار الجامعة الأمريكية بالقاهرة، بمحلات تجارية تبدأ من 36 م² ومكاتب إدارية تبدأ من 51 م²، وأسعار تبدأ من 8,300,000 ج.م",
  "يقع At 9 على شارع التسعين الشمالي، وهو مبنى ذكي مزود بإنترنت الألياف الضوئية ومساحات عمل مشتركة وقاعات اجتماعات وأنظمة مراقبة أمنية تعمل بالذكاء الاصطناعي",
  "يقع South Gate على شارع التسعين الجنوبي بمساحة 4,700 م² بجوار جامعة المستقبل، وهو مشروع استثماري كبير بوحدات تجارية وإدارية متنوعة",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Upwyde", logo: "/images/upwyde-logo.png", slug: "upwyde" },
  { name: "Inma Developments", logo: "/images/inma-developments.png", slug: "inma-developments" },
  { name: "Catalyst Developments", logo: "/images/catalyst-logo.png", slug: "catalyst" },
  { name: "Afaaq Developments", logo: "/images/Afaaq-developments-logo.png", slug: "afaaq" },
  { name: "Town Writers", logo: "/images/town-writers-logo.png", slug: "town-writers" },
];

const wealthOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Wealth Developments",
  alternateName: "ويلث للتطوير",
  url: "https://places-egy.com/ar/developers/wealth",
  logo: "https://places-egy.com/images/wealth-developments-logo.png",
  founder: {
    "@type": "Person",
    name: "Ahmed Shaker",
  },
  foundingDate: "2002",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "ويلث للتطوير مطور عقاري مصري ذو سمعة راسخة، أسسه المهندس أحمد شاكر عام 2002، مؤسس Arkan Engineering Consulting، بخبرة تتجاوز 22 عامًا في تطوير المشروعات التجارية متعددة الاستخدامات في التجمع الخامس.",
  inLanguage: "ar",
};

export default function WealthPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "ويلث للتطوير (Wealth): المشروعات والمكاتب الإدارية | PLACES",
    description: "مشروعات ويلث للتطوير في التجمع الخامس: Elev 8 و At 9 و South Gate على شارع التسعين، بمكاتب إدارية من 51 م² ومحلات من 36 م². استشر PLACES في الوحدات المتاحة.",
    url: "https://places-egy.com/ar/developers/wealth",
    image: "https://places-egy.com/images/wealth-developments-logo.png",
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "ويلث للتطوير", url: "/ar/developers/wealth" },
        ])}
      />
      <SchemaMarkup schema={wealthOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/wealth-development-projects.webp"
            alt="ويلث للتطوير: مشروعات تجارية متعددة الاستخدامات في التجمع الخامس"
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
            <span className="text-white">ويلث للتطوير</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-4xl">
            ويلث للتطوير (Wealth Developments): المشروعات الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            مطور عقاري مصري ذو سمعة راسخة، أسسه المهندس أحمد شاكر عام 2002، مؤسس Arkan Engineering Consulting، بخبرة تتجاوز 22 عامًا في تطوير المشروعات التجارية متعددة الاستخدامات في التجمع الخامس، وله ثلاثة مشروعات على شارع التسعين الجنوبي وشارع التسعين الشمالي متاحة من خلال PLACES: Elev 8 و At 9 و South Gate.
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
              ثلاثة عناوين تجارية على أنشط محاور الأعمال في التجمع الخامس: التسعين الجنوبي والتسعين الشمالي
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
              <span className="text-accent font-medium">ويلث للتطوير</span>
              {" "}عام{" "}
              <strong className="text-primary font-semibold">2002</strong>
              {" "}على يد{" "}
              <span className="text-accent font-medium">المهندس أحمد شاكر</span>، مؤسس{" "}
              <span className="text-accent font-medium">Arkan Engineering Consulting</span>
              {" "}وعدد من شركات المقاولات الأخرى في مصر والشرق الأوسط. وقد بنت الشركة سمعتها على{" "}
              <strong className="text-primary font-semibold">اختيار المواقع المتميزة</strong>، و{" "}
              <strong className="text-primary font-semibold">معايير البناء العالمية</strong>، و{" "}
              <strong className="text-primary font-semibold">خطط السداد المرنة</strong>، و{" "}
              <strong className="text-primary font-semibold">التسليم في المواعيد المحددة</strong>،
              {" "}بالشراكة مع Arkan Consulting في جميع مشروعاتها الكبرى.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              في سوق العقارات التجارية بالتجمع الخامس، قدمت ويلث ثلاثة مشروعات متعددة الاستخدامات على أكثر الشوارع تنافسية في المنطقة.{" "}
              <span className="text-accent font-medium">Elev 8</span>
              {" "}يقع على{" "}
              <strong className="text-primary font-semibold">شارع التسعين الجنوبي</strong>
              {" "}في مواجهة Concord Plaza Mall مباشرة وبجوار الجامعة الأمريكية بالقاهرة، بمساحة{" "}
              <strong className="text-primary font-semibold">4,350 م²</strong>
              {" "}ويضم محلات تجارية تبدأ من 36 م² ومكاتب تبدأ من 51 م²، بواجهتين على شارع التسعين الجنوبي وشارع السبعين الجنوبي.{" "}
              <span className="text-accent font-medium">At 9</span>
              {" "}يقع على{" "}
              <strong className="text-primary font-semibold">شارع التسعين الشمالي</strong>
              ، وهو مركز ذكي متعدد الاستخدامات بطراز معماري أوروبي، مزود بإنترنت الألياف الضوئية ونظام إدارة ذكي للمبنى ومساحات عمل مشتركة وقاعات اجتماعات. أما{" "}
              <span className="text-accent font-medium">South Gate</span>
              {" "}على شارع التسعين الجنوبي بجوار جامعة المستقبل، فهو مشروع استثماري بمساحة{" "}
              <strong className="text-primary font-semibold">4,700 م²</strong>
              {" "}يضم وحدات تجارية وإدارية متنوعة.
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
              مشروعات ويلث للتطوير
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
      <DeveloperInventory slug="wealth" />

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
              هل تبحث عن مساحة تجارية أو مكتب في أحد مشروعات ويلث للتطوير بالتجمع الخامس؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة حاليًا في Elev 8 و At 9 و South Gate، وأي مشروعات ويلث للتطوير يناسب نموذج عملك أو متطلباتك الاستثمارية على شارع التسعين الجنوبي أو الشمالي.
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
