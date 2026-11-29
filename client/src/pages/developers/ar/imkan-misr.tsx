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

const PROJECTS = getProjectsByDeveloper("imkan-misr");

const FACT_BULLETS = [
  "الذراع المصرية لشركة IMKAN Properties التابعة لـ Abu Dhabi Capital Group، والمدعومة بمحفظة من 26 مشروعًا دوليًا في 5 دول",
  "المشروع الرئيسي Alburouj: مجتمع متكامل على مساحة 1,200 فدان في هليوبوليس الجديدة بشرق القاهرة",
  "يُدار Alburouj Business Park باسم Smart Village East، أول قرية أعمال ذكية في شرق القاهرة، ويضم 12 مبنى على مساحة 120,000 م²",
  "مساحات مكتبية تبدأ من 115 م²، كاملة التشطيب ومكيفة مركزيًا، من تصميم المكتب البريطاني الحائز على جوائز Squire and Partners",
  "موقع استراتيجي على طريق القاهرة الإسماعيلية مع وصول مباشر إلى العاصمة الإدارية الجديدة والتجمع الخامس والطريق الدائري الإقليمي",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "LMD", logo: "/images/LMD-developments.png", slug: "lmd" },
  { name: "The Waterway", logo: "/images/waterway.png", slug: "the-waterway" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
];

const imkanMisrOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Imkan Misr",
  alternateName: "إمكان مصر",
  url: "https://places-egy.com/ar/developers/imkan-misr",
  logo: "https://places-egy.com/images/imkan-misr-logo.png",
  inLanguage: "ar",
  parentOrganization: {
    "@type": "Organization",
    name: "IMKAN Properties",
    address: {
      "@type": "PostalAddress",
      addressCountry: "AE",
      addressLocality: "Abu Dhabi",
    },
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "إمكان مصر هي الشركة التابعة في مصر لـ IMKAN Properties، المطور الرئيسي الذي يقع مقره في أبوظبي. مشروعها الرئيسي Alburouj مجتمع متكامل على مساحة 1,200 فدان في شرق القاهرة، ويضم Alburouj Business Park الذي يُدار باسم Smart Village East، أول قرية أعمال ذكية خارج المحاور التقليدية في التجمع الخامس.",
};

export default function ImkanMisrPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات إمكان مصر (Imkan Misr) ومكاتبها الإدارية | PLACES",
    description: "إمكان مصر، الذراع المصرية لـ IMKAN Properties، تقدم مكاتب إدارية كاملة التشطيب تبدأ من 115 م² في Alburouj Business Park بمشروع Alburouj في شرق القاهرة.",
    url: "https://places-egy.com/ar/developers/imkan-misr",
    image: imkanMisrOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "إمكان مصر", url: "/ar/developers/imkan-misr" },
        ])}
      />
      <SchemaMarkup schema={imkanMisrOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/imkan-misr-rpoejcts.jpeg"
            alt="Alburouj Business Park من إمكان مصر"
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
            <span className="text-white">إمكان مصر</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مشروعات إمكان مصر (Imkan Misr) الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            إمكان مصر هي الذراع المصرية لشركة IMKAN Properties من أبوظبي، وتطور Alburouj، أحد أكبر المجتمعات المتكاملة متعددة الاستخدامات في شرق القاهرة، إلى جانب البيزنس بارك الرئيسي التابع له في Smart Village East.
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
              مطور رئيسي مدعوم من أبوظبي وراء أول قرية أعمال ذكية في شرق القاهرة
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
              إمكان مصر هي الشركة التابعة في مصر لشركة{" "}
              <span className="text-accent font-medium">IMKAN Properties</span>، وهي مطور عقاري عالمي يقع مقره الرئيسي في{" "}
              <strong className="text-primary font-semibold">أبوظبي</strong>
              {" "}وينتمي إلى Abu Dhabi Capital Group. وبفضل محفظة الشركة الأم التي تضم{" "}
              <strong className="text-primary font-semibold">26 مشروعًا</strong>
              {" "}في خمس دول عبر قارتين، منها الإمارات ومصر والمغرب وسريلانكا وسيشل، تنقل إمكان مصر خبرة دولية في تخطيط وتطوير الأماكن إلى سوق العقارات التجارية في مصر، بمنهج قائم على البحث يمنح الأولوية للبيئات المتكاملة التي تتمحور حول المجتمع بدلًا من المشروعات المنفردة.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              في مصر، المشروع الرئيسي لإمكان مصر هو{" "}
              <span className="text-accent font-medium">Alburouj</span>، وهو مجتمع متكامل على مساحة{" "}
              <strong className="text-primary font-semibold">1,200 فدان</strong>
              {" "}في هليوبوليس الجديدة (مدينة الشروق) بشرق القاهرة، صُمم كوجهة متعددة الاستخدامات متكاملة الخدمات. وفي قلبه يقع{" "}
              <strong className="text-primary font-semibold">Alburouj Business Park</strong>
              {" "}الذي يُدار باسم{" "}
              <span className="text-accent font-medium">Smart Village East</span>، أول وأوحد قرية أعمال ذكية في شرق القاهرة، من تصميم المكتب المعماري البريطاني الحائز على جوائز Squire and Partners. ويضع هذا البيزنس بارك إمكان مصر ضمن عدد قليل من المطورين في مصر الذين يقدمون مساحات مكتبية من الفئة A داخل منطقة تجارية ضمن مخطط عام متكامل، خارج المحاور التقليدية في التجمع الخامس.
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
              مشروعات إمكان مصر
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
                  {type === "All" ? "الكل" : subtypeAr(type) || PROJECT_TYPE_LABELS[type]}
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
      <DeveloperInventory slug="imkan-misr" />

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
              تبحث عن مكتب إداري في Alburouj Business Park؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات إمكان مصر يناسب احتياجات شركتك.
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
