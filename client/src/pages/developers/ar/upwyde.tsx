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

const PROJECTS = getProjectsByDeveloper("upwyde");

const FACT_BULLETS = [
  "أسسها ستة من المتخصصين في العقارات بخبرة مجمعة تبلغ نصف قرن في السوق العقاري المصري",
  "أكثر من 100,000 م² من الأراضي المطورة في أنحاء مصر، وتسليم أكثر من 2,000 وحدة عقارية",
  "أربعة مشروعات تجارية متعددة الاستخدامات في التجمع الخامس: IT (التسعين الجنوبي)، Cinco (التسعين الشمالي)، Park Vie (شارع النصر)، Granoy (التسعين الشمالي)",
  "يمتد Cinco Mall على مساحة 21,000 م² على شارع التسعين الشمالي، ويقدم وحدات تجارية وإدارية وطبية تبدأ من 60 م²، بأسعار تبدأ من 25,500,000 ج.م",
  "تم تسليم IT Business Hub و Granoy بوحدات تبدأ من 39 م² و31 م² على التوالي، وتستهدف الشركات الصغيرة والمتوسطة والمستثمرين",
  "تمتد المحفظة خارج التجمع الخامس لتشمل الشيخ زايد و6 أكتوبر والعاصمة الإدارية الجديدة",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Catalyst Developments", logo: "/images/catalyst-logo.png", slug: "catalyst" },
  { name: "Inma Developments", logo: "/images/inma-developments.png", slug: "inma-developments" },
  { name: "Afaaq Developments", logo: "/images/Afaaq-developments-logo.png", slug: "afaaq" },
  { name: "Al Rabat Properties", logo: "/images/alrabat-properties.png", slug: "al-rabat-properties" },
  { name: "Larz Developments", logo: "/images/larz-developments-logo.png", slug: "larz" },
];

const upwydeOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Upwyde",
  alternateName: "Upwyde",
  url: "https://places-egy.com/ar/developers/upwyde",
  logo: "https://places-egy.com/images/upwyde-logo.png",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "Upwyde من أنشط مطوري العقارات التجارية في مصر، أسسها ستة من خبراء القطاع بخبرة مجمعة تبلغ نصف قرن، وتقدم أربعة مشروعات تجارية متعددة الاستخدامات على أنشط المحاور التجارية في التجمع الخامس: IT و Cinco و Park Vie و Granoy.",
  inLanguage: "ar",
};

export default function UpwydePageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "Upwyde: المشروعات والمكاتب الإدارية في مصر | PLACES",
    description: "مشروعات Upwyde التجارية في التجمع الخامس: IT Business Hub و Cinco و Park Vie و Granoy، بمكاتب إدارية ومحلات وعيادات تبدأ من 31 م². استشر PLACES في المتاح.",
    url: "https://places-egy.com/ar/developers/upwyde",
    image: "https://places-egy.com/images/upwyde-logo.png",
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "Upwyde", url: "/ar/developers/upwyde" },
        ])}
      />
      <SchemaMarkup schema={upwydeOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/It-Business-Hub-New-Cairo.webp"
            alt="Upwyde: مشروع IT Business Hub على شارع التسعين الجنوبي في التجمع الخامس"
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
            <span className="text-white">Upwyde</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-4xl">
            Upwyde: المشروعات الإدارية والتجارية في التجمع الخامس
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            من أنشط مطوري العقارات التجارية في مصر، أسسها ستة من خبراء القطاع بخبرة مجمعة تبلغ نصف قرن، وتقدم أربعة مشروعات تجارية متعددة الاستخدامات على أنشط المحاور التجارية في التجمع الخامس: IT و Cinco و Park Vie و Granoy.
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
              ستة مؤسسين. خمسون عامًا من الخبرة. أربعة عناوين تجارية في التجمع الخامس.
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
              <span className="text-accent font-medium">Upwyde</span>
              {" "}عندما اجتمع{" "}
              <strong className="text-primary font-semibold">ستة من كبار رجال الأعمال في القطاع العقاري</strong>
              {" "}ووحّدوا خبراتهم ليقدموا للمستثمرين والشركات تجربة تجارية مختلفة في مصر. وتقدم الشركة للسوق أكثر من{" "}
              <strong className="text-primary font-semibold">25 عامًا</strong>
              {" "}من الخبرة العقارية الإقليمية، وتغطي أكثر من{" "}
              <strong className="text-primary font-semibold">100,000 م²</strong>
              {" "}من الأراضي في أنحاء مصر، وسلّمت أكثر من{" "}
              <strong className="text-primary font-semibold">2,000 وحدة عقارية</strong>
              {" "}في مشروعات سكنية وتجارية. ويبدأ نهج Upwyde باختيار مواقع متميزة، إذ يقع كل مشروع بالقرب من المحاور والطرق الرئيسية لتحقيق أقصى سهولة في الوصول، ثم يُقسَّم كل مشروع بما يوازن بين الوحدات التجارية ومساحات الخدمات والمرافق الواسعة، ليجد الملاك والمستأجرون ما يحتاجونه داخل المشروع نفسه.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              في سوق العقارات التجارية بالتجمع الخامس، بنت Upwyde واحدة من أكثر المحافظ تركيزًا من المولات متعددة الاستخدامات على المحاور التجارية الرئيسية في المنطقة.{" "}
              <span className="text-accent font-medium">IT Business Hub</span>
              {" "}يقع على{" "}
              <strong className="text-primary font-semibold">شارع التسعين الجنوبي</strong>
              {" "}بالقرب من الطريق الدائري وطريق السويس، وهو مول تجاري وإداري وطبي بوحدات تبدأ من 39 م².{" "}
              <span className="text-accent font-medium">Cinco Mall</span>
              {" "}يقع على{" "}
              <strong className="text-primary font-semibold">شارع التسعين الشمالي</strong>
              {" "}في مواجهة Maxim Mall و Emerald Park مباشرة، بمساحة{" "}
              <strong className="text-primary font-semibold">21,000 م²</strong>
              {" "}في واحد من أبرز عناوين الأعمال في التجمع الخامس.{" "}
              <span className="text-accent font-medium">Granoy Mall</span>
              {" "}يقع أيضًا على شارع التسعين الشمالي، على بعد دقائق من الطريق الدائري وطريق السويس، وهو مشروع متعدد الاستخدامات من أرضي وأربعة أدوار بوحدات تبدأ من 31 م². أما{" "}
              <span className="text-accent font-medium">Park Vie</span>
              {" "}فيقع على{" "}
              <strong className="text-primary font-semibold">شارع النصر</strong>
              {" "}في المربع الذهبي بالتجمع الخامس، ويخدم سوق الاستثمار التجاري والطبي في التجمع الأول. وتغطي المشروعات الأربعة معًا التسعين الجنوبي والتسعين الشمالي وشارع النصر، لتوفر نقاط دخول متعددة إلى منظومة الأعمال المتنامية في التجمع الخامس بمساحات وأسعار متنوعة.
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
              مشروعات Upwyde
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
      <DeveloperInventory slug="upwyde" />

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
              هل تبحث عن مكتب أو محل تجاري أو عيادة في أحد مشروعات Upwyde بالتجمع الخامس؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة حاليًا في IT و Cinco و Park Vie و Granoy، وأي مشروعات Upwyde يناسب نموذج عملك أو متطلباتك الاستثمارية.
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
