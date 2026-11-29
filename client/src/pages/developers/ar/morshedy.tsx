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

const PROJECTS = getProjectsByDeveloper("morshedy");

const FACT_BULLETS = [
  "أسسها محمد المرشدي عام 1983 باسم معمار المرشدي، ثم أصبح اسمها مجموعة المرشدي، وتمتد أنشطتها بين العقارات والرعاية الصحية والتعليم والترفيه",
  "نموذج متكامل من مصدر واحد: التصميم والتخطيط والهندسة والتنفيذ داخل المجموعة من خلال Degla for Real Estate Developments",
  "21 مشروعًا ضخمًا، وأكثر من 40,000 وحدة سكنية، وأكثر من 4,000 وحدة إدارية، و25 مولًا، وأكثر من 80,000 عميل في المعادي والقطامية و6 أكتوبر ومدينة نصر والتجمع الخامس والعلمين الجديدة",
  "صُمم Rehana Plaza بالتعاون مع Van Carter Studio في أمستردام، شريك التصميم لمشروعات YOO العالمية لـ Marcel Wanders وPhilippe Starck",
  "محفظة تجارية نشطة على الطريق الدائري بالمعادي تشمل One Kattameya وBavaria Town وRehana Plaza وCrystal Plaza وGateway Business District وAxis Admin",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "LMD", logo: "/images/LMD-developments.png", slug: "lmd" },
  { name: "MARAKEZ", logo: "/images/Marakez _logo.png", slug: "marakez" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
];

const morshedyOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Morshedy Group",
  alternateName: ["Memaar Al Morshedy", "مجموعة المرشدي"],
  url: "https://places-egy.com/ar/developers/morshedy",
  logo: "https://places-egy.com/images/morshedy-group.png",
  inLanguage: "ar",
  founder: {
    "@type": "Person",
    name: "Mohamed Morshedy",
  },
  foundingDate: "1983",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Maadi, Cairo",
  },
  description:
    "مجموعة المرشدي، معمار المرشدي سابقًا، من أقدم المطورين العقاريين في مصر، وتعمل منذ 1983 وسلّمت 21 مشروعًا ضخمًا و40,000 وحدة سكنية و4,000 وحدة إدارية في المعادي والقطامية والقاهرة الكبرى.",
};

export default function MorshedyPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات مجموعة المرشدي (Morshedy) ومكاتبها الإدارية | PLACES",
    description: "مجموعة المرشدي تقدم مكاتب ووحدات إدارية وتجارية على الطريق الدائري بالمعادي في One Kattameya وBavaria Town وRehana Plaza، بخبرة في التطوير العقاري منذ 1983.",
    url: "https://places-egy.com/ar/developers/morshedy",
    image: morshedyOrganizationSchema.logo,
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "مجموعة المرشدي", url: "/ar/developers/morshedy" },
        ])}
      />
      <SchemaMarkup schema={morshedyOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/morshedy-group-projects.jpeg"
            alt="مشروعات مجموعة المرشدي على الطريق الدائري بالمعادي"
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
            <span className="text-white">مجموعة المرشدي</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مشروعات مجموعة المرشدي (Morshedy Group) الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            مجموعة المرشدي، معمار المرشدي سابقًا، من أقدم المطورين العقاريين في مصر، وتعمل منذ 1983 وسلّمت 21 مشروعًا ضخمًا و40,000 وحدة سكنية و4,000 وحدة إدارية في المعادي والقطامية والقاهرة الكبرى.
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
              أربعة عقود من التطوير المتكامل من مصدر واحد في المعادي والقاهرة الكبرى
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
              مجموعة المرشدي من أقدم المطورين العقاريين في مصر وأغزرهم إنتاجًا، تأسست عام <strong className="text-primary font-semibold">1983</strong> على يد <span className="text-accent font-medium">محمد المرشدي</span> تحت اسمها الأصلي <span className="text-accent font-medium">معمار المرشدي</span> قبل أن يتغير اسمها إلى مجموعة المرشدي في السنوات الأخيرة. وتقوم الشركة على نموذج متكامل من مصدر واحد، إذ تتولى تصميم جميع مشروعاتها وتخطيطها وهندستها وتنفيذها داخل المجموعة من خلال <span className="text-accent font-medium">Degla for Real Estate Developments</span>، الركيزة التي تأسست عليها المجموعة، ما يمنح مجموعة المرشدي تحكمًا كاملًا في الجودة المعمارية ومواعيد التسليم لا يملكه إلا قليل من المطورين المصريين. ويقع مقرها الرئيسي في <span className="text-accent font-medium">البرج 5 في Bavaria Town</span> على الطريق الدائري بالمعادي، وقد توسعت الشركة إلى ما هو أبعد من التطوير السكني لتشمل الرعاية الصحية والتعليم والترفيه، وتربطها علاقة تعاون مع <span className="text-accent font-medium">مجموعة المرشدي في اليونان</span>، ما يضيف بعدًا دوليًا إلى حضورها المحلي الراسخ. وعلى مدار أربعة عقود، سلّمت مجموعة المرشدي <strong className="text-primary font-semibold">21 مشروعًا ضخمًا</strong>، وأكثر من <strong className="text-primary font-semibold">40,000 وحدة سكنية</strong>، و<strong className="text-primary font-semibold">4,000 وحدة إدارية</strong>، و<strong className="text-primary font-semibold">25 مولًا</strong>، و<strong className="text-primary font-semibold">28 مدرسة وحضانة</strong>، و<strong className="text-primary font-semibold">6 مراكز طبية ومستشفيات</strong>، وتخدم أكثر من <strong className="text-primary font-semibold">80,000 عميل</strong>.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              وفي المعادي تحديدًا، يُعد حضور مجموعة المرشدي على <strong className="text-primary font-semibold">الطريق الدائري</strong> من الأكثف بين المطورين في القاهرة. وتشمل أبرز وجهاتها في المعادي <span className="text-accent font-medium">One Kattameya</span>، مجتمع أعمال وأسلوب حياة متكامل على الطريق الدائري يرسّخ حضور المجموعة في محور القطامية؛ و<span className="text-accent font-medium">Bavaria Town</span>، مشروع متعدد الاستخدامات يضم المقر الرئيسي للشركة ويجمع مباني سكنية وإدارية وتجارية في عنوان واحد؛ و<span className="text-accent font-medium">Rehana Plaza</span> (ويُكتب أيضًا Rayhanah Plaza)، مشروع متعدد الاستخدامات بين دجلة والمعادي الجديدة، صُمم بالتعاون مع <span className="text-accent font-medium">Van Carter Studio</span> في أمستردام، ويضم <strong className="text-primary font-semibold">297 وحدة سكنية</strong> و<strong className="text-primary font-semibold">127 وحدة إدارية</strong> وفندقًا خمس نجوم ومولًا تجاريًا متكاملًا. وإلى جانب هذه المشروعات الثلاثة، تضم محفظة المجموعة الأوسع في المعادي والقاهرة الكبرى <span className="text-accent font-medium">Skyline</span> و<span className="text-accent font-medium">Crystal Plaza</span> و<span className="text-accent font-medium">Gateway Business District</span> و<span className="text-accent font-medium">Axis Admin</span> و<span className="text-accent font-medium">The Plaza</span> و<span className="text-accent font-medium">Lakefront</span> و<span className="text-accent font-medium">West Courts</span> و<span className="text-accent font-medium">Zahra</span> و<span className="text-accent font-medium">Avenue</span> و<span className="text-accent font-medium">Gardens</span> و<span className="text-accent font-medium">Palms</span> و<span className="text-accent font-medium">Towers</span> و<span className="text-accent font-medium">Grand Gate</span> و<span className="text-accent font-medium">Grand City</span> و<span className="text-accent font-medium">D View</span> و<span className="text-accent font-medium">Landmark</span>، ما يجعل مجموعة المرشدي من أغزر المطورين إنتاجًا في الممرات التجارية لشرق القاهرة وغربها.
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
              مشروعات مجموعة المرشدي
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
      <DeveloperInventory slug="morshedy" />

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
              تبحث عن مكتب إداري أو محل أو مساحة تجارية في One Kattameya أو Rehana Plaza أو Bavaria Town؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات مجموعة المرشدي يناسب احتياجات شركتك.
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
