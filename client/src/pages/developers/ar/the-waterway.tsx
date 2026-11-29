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

const PROJECTS = getProjectsByDeveloper("the-waterway");

const FACT_BULLETS = [
  "تأسست عام 2010 على يد أحمد السويدي وحسام حسن، وهما من أبرز الأسماء في السوق العقاري المصري",
  "مشروعات تجارية على الطريق الدائري ومحور محمد نجيب وشارع التسعين الجنوبي وشارع التسعين الشمالي والمربع الذهبي في التجمع الخامس",
  "محفظة تغطي الطيف التجاري كاملًا: بيزنس باركات ومولات متعددة الاستخدامات وستريب مولات",
  "تعمل من خلال عدة شركات تابعة تغطي التطوير وإدارة المرافق وإدارة الوجهات التجارية والضيافة",
  "تتوسع دوليًا بمشروعات مرتقبة في السعودية وليبيا وسلوفينيا واليونان",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "LMD", logo: "/images/LMD-developments.png", slug: "lmd" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
  { name: "Arabella", logo: "/images/arabella-developments.png", slug: "arabella" },
];

const waterwayOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "The Waterway Developments",
  alternateName: "ذا ووتر واي",
  url: "https://places-egy.com/ar/developers/the-waterway",
  logo: "https://places-egy.com/images/waterway.png",
  inLanguage: "ar",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  foundingDate: "2010",
  founder: [
    { "@type": "Person", name: "Ahmed El Sewedy" },
    { "@type": "Person", name: "Hossam Hassan" },
  ],
  description:
    "ذا ووتر واي من أنشط المطورين التجاريين في التجمع الخامس، وتقدم منذ 2010 بيزنس باركات وستريب مولات ووجهات متعددة الاستخدامات في أنحاء المنطقة.",
};

export default function TheWaterwayPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "ذا ووتر واي (The Waterway): المشروعات والمكاتب الإدارية | PLACES",
    description: "مشروعات ذا ووتر واي الإدارية والتجارية في التجمع الخامس: بيزنس باركات وستريب مولات ووجهات متعددة الاستخدامات على الطريق الدائري ومحور محمد نجيب وشارع التسعين.",
    url: "https://places-egy.com/ar/developers/the-waterway",
    image: waterwayOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "ذا ووتر واي", url: "/ar/developers/the-waterway" },
        ])}
      />
      <SchemaMarkup schema={waterwayOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/waterway-2.jpg"
            alt="مشروعات ذا ووتر واي في التجمع الخامس"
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
            <span className="text-white">ذا ووتر واي</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            ذا ووتر واي (The Waterway): المشروعات الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            ذا ووتر واي من أنشط المطورين التجاريين في التجمع الخامس، وتقدم منذ 2010 بيزنس باركات وستريب مولات ووجهات متعددة الاستخدامات على أبرز محاور المنطقة.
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
              أنشط المطورين تجاريًا في التجمع الخامس، بحضور على كل محور رئيسي في المنطقة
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
              ذا ووتر واي مجموعة عقارية مصرية تأسست عام <strong className="text-primary font-semibold">2010</strong> على يد <span className="text-accent font-medium">أحمد السويدي</span> و<span className="text-accent font-medium">حسام حسن</span>، وهما رائدا أعمال لهما جذور راسخة في مجتمعي العقارات والأعمال في مصر. ومنذ البداية، قدّمت ووتر واي نفسها كمطور لوجهات بوتيك عالية الجودة تجمع السكني والتجاري والضيافة ضمن رؤية واحدة متكاملة. وتعمل المجموعة من خلال عدة شركات تابعة تغطي التطوير والمبيعات العقارية، وإدارة المرافق، وإنشاء الوجهات التجارية وإدارتها، والضيافة عبر علامتها الفندقية الخاصة <span className="text-accent font-medium">My Ōtel</span>، ما يجعلها من المطورين المصريين القلائل الذين يتحكمون في دورة حياة أصولهم التجارية بالكامل.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              في العقارات التجارية، بنت ذا ووتر واي واحدة من أكثر المحافظ تنوعًا جغرافيًا في التجمع الخامس، بمشروعات قائمة على <strong className="text-primary font-semibold">الطريق الدائري</strong> و<strong className="text-primary font-semibold">محور محمد نجيب</strong> و<strong className="text-primary font-semibold">شارع التسعين الجنوبي</strong> و<strong className="text-primary font-semibold">شارع التسعين الشمالي</strong> و<strong className="text-primary font-semibold">المربع الذهبي</strong>. وهذا يعني أن الشركات والمستثمرين الباحثين عن مساحة تجارية في أي محور تقريبًا بالتجمع الخامس سيجدون مشروعًا من مشروعات ووتر واي في متناولهم. ويمتد عرضها التجاري من بيزنس باركات مثل <strong className="text-primary font-semibold">5A</strong> و<strong className="text-primary font-semibold">The View</strong>، إلى وجهات متعددة الاستخدامات منها <strong className="text-primary font-semibold">The Hub</strong> و<strong className="text-primary font-semibold">W Signature</strong> و<strong className="text-primary font-semibold">Waterway Villas – Gentle Turquoise</strong>، وصولًا إلى ستريب مولات في <strong className="text-primary font-semibold">Waterway 1</strong> و<strong className="text-primary font-semibold">Waterway 2</strong> و<strong className="text-primary font-semibold">Waterway Villas</strong>، لتوفر كل أنواع العقارات التجارية لدى مطور واحد في أنشط عناوين التجمع الخامس.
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
              مشروعات ذا ووتر واي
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
      <DeveloperInventory slug="the-waterway" />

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
              تبحث عن مساحة في أحد مشروعات ذا ووتر واي؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات ذا ووتر واي يناسب احتياجات شركتك.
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
