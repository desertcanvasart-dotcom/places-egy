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

const PROJECTS = getProjectsByDeveloper("madinet-masr");

const FACT_BULLETS = [
  "تعمل منذ عام 1959، وتأسست باسم مدينة نصر للإسكان والتعمير، الشركة التي أسهمت في تطوير حي مدينة نصر",
  "غيّرت علامتها التجارية إلى مدينة مصر عام 2023، في إشارة إلى رؤية استراتيجية أوسع قائمة على الابتكار والمجتمعات متعددة الاستخدامات والتنمية العمرانية طويلة المدى",
  "مشروعها الأبرز Taj City على مساحة 3.7 مليون م² على طريق السويس والطريق الدائري، أمام مطار القاهرة الدولي مباشرة",
  "Tajed، أول مشروع تجاري للشركة في التجمع الخامس، بمساحة قابلة للتأجير تبلغ 30,000 م² ووصول مباشر إلى الطريق الدائري وطريق القاهرة السويس",
  "Carrefour (التي تديرها ماجد الفطيم) من أوائل المستأجرين الرئيسيين في Tajed وأحد أهم عوامل جذب الزوار للمشروع",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "MARAKEZ", logo: "/images/Marakez _logo.png", slug: "marakez" },
  { name: "LMD", logo: "/images/LMD-developments.png", slug: "lmd" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
];

const madinetMasrOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Madinet Masr",
  alternateName: ["Madinet Nasr for Housing & Development", "مدينة مصر"],
  url: "https://places-egy.com/ar/developers/madinet-masr",
  logo: "https://places-egy.com/images/Madinest-masr-logo.png",
  inLanguage: "ar",
  foundingDate: "1959",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "مدينة مصر من أعرق المطورين العقاريين في مصر، بخبرة تتجاوز 65 عامًا في تطوير مجتمعات متكاملة واسعة النطاق، وهي المطور وراء Tajed، أول منطقة تجارية متكاملة بالكامل في التجمع الخامس على الطريق الدائري.",
};

export default function MadinetMasrPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات مدينة مصر (Madinet Masr) ومكاتبها الإدارية | PLACES",
    description: "مدينة مصر في التجمع الخامس: مساحات تجارية في Tajed ومشروع Kinda بيزنس بارك على الطريق الدائري. تعرّف على المشروعات الإدارية والتجارية للشركة مع PLACES.",
    url: "https://places-egy.com/ar/developers/madinet-masr",
    image: madinetMasrOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "مدينة مصر", url: "/ar/developers/madinet-masr" },
        ])}
      />
      <SchemaMarkup schema={madinetMasrOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/tajed.jpeg"
            alt="منطقة Tajed التجارية من مدينة مصر على الطريق الدائري في التجمع الخامس"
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
            <span className="text-white">مدينة مصر</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مشروعات مدينة مصر الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            من أعرق المطورين العقاريين في مصر، بخبرة تتجاوز 65 عامًا في تطوير مجتمعات متكاملة واسعة النطاق، وهي المطور وراء Tajed، أول منطقة تجارية متكاملة بالكامل في التجمع الخامس على الطريق الدائري.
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
              أكثر من 65 عامًا في بناء أكثر المجتمعات العمرانية طموحًا في مصر، والآن توسع في العقارات التجارية المتكاملة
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
              تشارك مدينة مصر في تشكيل المشهد العمراني في مصر منذ عام{" "}
              <strong className="text-primary font-semibold">1959</strong>، وقد تأسست باسم{" "}
              <span className="text-accent font-medium">مدينة نصر للإسكان والتعمير</span>
              ، الشركة التي أسهمت في تطوير{" "}
              <strong className="text-primary font-semibold">مدينة نصر</strong>، أحد أهم الامتدادات العمرانية في القاهرة. وفي عام{" "}
              <strong className="text-primary font-semibold">2023</strong>
              {" "}غيّرت الشركة علامتها التجارية إلى مدينة مصر، في إشارة إلى رؤية استراتيجية أوسع قائمة على الابتكار والمجتمعات متعددة الاستخدامات والتنمية العمرانية طويلة المدى. ومشروعها الأبرز{" "}
              <span className="text-accent font-medium">Taj City</span>
              {" "}مشروع متعدد الاستخدامات على أرض مساحتها{" "}
              <strong className="text-primary font-semibold">3.7 مليون متر مربع</strong>
              {" "}على طريق السويس والطريق الدائري، أمام مطار القاهرة الدولي مباشرة، في قلب التجمع الخامس وعلى بعد 10 دقائق من مصر الجديدة ومدينة نصر. ولا يقتصر Taj City على كونه كمبوندًا سكنيًا، بل هو وجهة عمرانية متكاملة تجمع الأحياء السكنية والمحلات التجارية والفنادق والرعاية الصحية والتعليم والنشاط التجاري ضمن مخطط عام واحد.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              وبالنسبة للشركات والمستثمرين الذين يدرسون العقارات التجارية في التجمع الخامس، فإن أهم مشروعات مدينة مصر هو{" "}
              <span className="text-accent font-medium">Tajed</span>
              ، أول مشروع تجاري للشركة في التجمع الخامس، ويتمتع بموقع استراتيجي مع وصول مباشر إلى{" "}
              <strong className="text-primary font-semibold">الطريق الدائري</strong>
              {" "}و<strong className="text-primary font-semibold">طريق القاهرة السويس</strong>، بمساحة قابلة للتأجير تبلغ{" "}
              <strong className="text-primary font-semibold">30,000 متر مربع</strong>
              {" "}ومزيج متنوع من الأنشطة التجارية والعلامات التجارية والخدمات. ويجذب Tajed بالفعل علامات تجارية رائدة، إذ أصبحت{" "}
              <span className="text-accent font-medium">Carrefour</span>
              ، التي تديرها ماجد الفطيم، من أوائل المستأجرين الرئيسيين فيه وأحد أهم عوامل جذب الزوار للمشروع. ويتماشى Tajed مع استراتيجية مدينة مصر لتوسيع محفظتها من المشروعات متعددة الاستخدامات وتعزيز رؤيتها في تطوير وجهات متكاملة تجمع التسوق والخدمات والترفيه في مكان واحد. وبالنسبة للمستثمرين التجاريين ومشغلي المحلات الذين يدرسون فرص الستريب مول والمشروعات التجارية متعددة الاستخدامات في التجمع الخامس، يُعد Tajed من أفضل العناوين التجارية الجديدة اتصالًا في المنطقة، إذ يجذب الطريق الدائري الزوار من مختلف أنحاء شرق القاهرة وخارجها.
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
              مشروعات مدينة مصر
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
              لا توجد مشروعات تطابق هذا الاختيار.
            </p>
          )}
        </div>
      </section>

      {/* Live units + FAQs */}
      <DeveloperInventory slug="madinet-masr" />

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
              تبحث عن مساحة لمحل تجاري أو مطعم أو نشاط تجاري في Tajed؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع مستشار من PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات مدينة مصر يناسب احتياجات شركتك.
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
