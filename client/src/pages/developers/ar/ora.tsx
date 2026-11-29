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

const PROJECTS = getProjectsByDeveloper("ora");

const FACT_BULLETS = [
  "تأسست باسم Gemini ثم غيّرت علامتها التجارية إلى أورا عام 2018، وتعمل في مصر وقبرص وغرينادا وباكستان والإمارات والعراق",
  "يقودها نجيب ساويرس، أحد أبرز رجال الأعمال في مصر",
  "خطة استثمارية بقيمة 131 مليار ج.م لمشروعاتها في مصر خلال 3-5 سنوات القادمة",
  "ثلاثة مشروعات بيزنس بارك في مصر متاحة عبر PLACES: Solana East (التجمع الخامس · شارع التسعين الجنوبي)، وZed West (الشيخ زايد)، وZed East (التجمع الخامس · الطريق الدائري)",
  "يضم ZED East مساحات إدارية تبلغ 126,193 م² ومساحات تجارية تبلغ 22,288 م²، إلى جانب نادي ZED East الرياضي على مساحة نحو 40 فدانًا",
  "يمثل المشترون الدوليون نحو 25% من إجمالي مبيعات أورا، ما يعكس مصداقية العلامة عالميًا وجاذبيتها الاستثمارية",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "Palm Hills", logo: "/images/PalmHills_logo.png", slug: "palm-hills" },
  { name: "MARAKEZ", logo: "/images/Marakez _logo.png", slug: "marakez" },
  { name: "LMD", logo: "/images/LMD-developments.png", slug: "lmd" },
];

const oraOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ORA Developers Egypt",
  alternateName: ["ORA Real Estate", "أورا"],
  url: "https://places-egy.com/ar/developers/ora",
  logo: "https://places-egy.com/images/ora-logo.png",
  inLanguage: "ar",
  founder: {
    "@type": "Person",
    name: "Naguib Sawiris",
  },
  foundingDate: "2018",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  description:
    "أورا مجموعة عقارية دولية دخلت السوق المصرية عام 2018 برؤية تقوم على الحياة بجوار الحدائق والمجتمعات المتكاملة، بقيادة نجيب ساويرس، ولها ثلاثة مشروعات بيزنس بارك في التجمع الخامس والشيخ زايد.",
};

export default function OraPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات أورا (ORA Developers) ومكاتبها الإدارية | PLACES",
    description: "مكاتب إدارية من أورا في ثلاثة مشروعات بيزنس بارك: Solana East وZed East في التجمع الخامس وZed West في الشيخ زايد. تعرّف على المساحات المتاحة مع PLACES.",
    url: "https://places-egy.com/ar/developers/ora",
    image: oraOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "أورا", url: "/ar/developers/ora" },
        ])}
      />
      <SchemaMarkup schema={oraOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/ORA Zed East.jpeg"
            alt="أورا: مشروع Zed East بيزنس بارك في التجمع الخامس"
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
            <span className="text-white">أورا</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-4xl">
            مشروعات أورا (ORA) الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            مجموعة عقارية دولية دخلت السوق المصرية عام 2018 برؤية تقوم على الحياة بجوار الحدائق والمجتمعات المتكاملة، بقيادة رجل الأعمال البارز نجيب ساويرس، ولها ثلاثة مشروعات بيزنس بارك في التجمع الخامس والشيخ زايد متاحة عبر PLACES.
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
              خبرة دولية، وثلاثة عناوين بيزنس بارك في التجمع الخامس والشيخ زايد.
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
              تأسست{" "}
              <span className="text-accent font-medium">أورا</span>
              {" "}في الأصل باسم{" "}
              <span className="text-accent font-medium">Gemini</span>
              ، وهي علامة دولية تعمل في{" "}
              <strong className="text-primary font-semibold">8 دول</strong>
              ، قبل أن تغيّر علامتها التجارية إلى ORA Real Estate عام{" "}
              <strong className="text-primary font-semibold">2018</strong>. وتمتلك المجموعة سجلًا مثبتًا في إنشاء بيئات تجمع بين التصميم المتميز والقيمة المجتمعية طويلة المدى في أسواق منها{" "}
              <strong className="text-primary font-semibold">قبرص وغرينادا وباكستان ومصر</strong>. وفي مصر، تعمل الشركة بقيادة{" "}
              <span className="text-accent font-medium">نجيب ساويرس</span>
              {" "}والرئيس التنفيذي{" "}
              <span className="text-accent font-medium">هيثم عبد العظيم</span>
              ، مع خطة استثمارية معلنة بقيمة{" "}
              <strong className="text-primary font-semibold">131 مليار ج.م</strong>
              {" "}في الإنشاء والتطوير خلال السنوات الثلاث إلى الخمس القادمة.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              تطور أورا حاليًا مشروعات سكنية وتجارية ورياضية وفندقية في شرق القاهرة وغربها، منها{" "}
              <span className="text-accent font-medium">ZED El Sheikh Zayed</span>
              {" "}و<span className="text-accent font-medium">ZED East</span>
              {" "}و<span className="text-accent font-medium">Solana East</span>
              {" "}و<span className="text-accent font-medium">Solana West</span>
              ، إضافة إلى مشروع{" "}
              <span className="text-accent font-medium">Silversands</span>
              {" "}في الساحل الشمالي. ويمتد{" "}
              <span className="text-accent font-medium">ZED East</span>
              {" "}في التجمع الخامس على مساحة{" "}
              <strong className="text-primary font-semibold">332 فدانًا</strong>
              ، ويضم{" "}
              <strong className="text-primary font-semibold">126,193 م²</strong>
              {" "}من المساحات الإدارية و<strong className="text-primary font-semibold">22,288 م²</strong>
              {" "}من المساحات التجارية، إلى جانب نادٍ رياضي ومجمع سينمات، مع تخصيص أكثر من 75% من إجمالي مساحة الأرض للمساحات المفتوحة والمسطحات الخضراء. وبالنسبة للشركات التي تبحث عن مكاتب في مشروعات بيزنس بارك، والمستثمرين الباحثين عن أصول تجارية داخل مجتمعات متكاملة ذات مخطط عام متميز، تُعد مشروعات أورا الثلاثة من أكثر عناوين بيزنس بارك تكاملًا في الخدمات بالقاهرة الكبرى.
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
              مشروعات أورا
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
              لا توجد مشروعات تطابق هذا الاختيار.
            </p>
          )}
        </div>
      </section>

      {/* Live units + FAQs */}
      <DeveloperInventory slug="ora" />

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
              تبحث عن مكتب في أحد مشروعات أورا للبيزنس بارك؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع مستشار من PLACES عن المساحات المتاحة حاليًا في Solana East وZed West وZed East، وأي مشروع من مشروعات أورا يناسب احتياجات شركتك أو استراتيجيتك الاستثمارية.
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
