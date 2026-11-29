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

const PROJECTS = getProjectsByDeveloper("marakez");

const FACT_BULLETS = [
  "الذراع المصرية لمجموعة Fawaz Al Hokair السعودية، المشغّلة لأكثر من 2,100 متجر في 16 دولة و17 مركز تسوق في الشرق الأوسط",
  "تأسست عام 2015، وتضم محفظتها Mall of Arabia وMall of Tanta وMall of Katameya وMall of Mansoura وTown Center وAeon Towers وDistrict 5",
  "يمتد District 5 على مساحة نحو 258 فدانًا على طريق القاهرة السخنة، وتُخصص 82% من أرضه للمساحات الخضراء والمناظر الطبيعية",
  "يقدم Mindhaus Campus أكثر من 110 وحدات مكتبية مرنة تبدأ من 69 م²، ويقدم Mindhaus Strip مباني مكاتب بوتيك (أرضي + 3 أدوار) بمساحات من 600 إلى 2,400 م²",
  "على بُعد 8 دقائق من شارع التسعين الجنوبي و8 دقائق من الجامعة الأمريكية بالقاهرة و5 دقائق من وادي دجلة، ويتصل بمحيطه عبر جسرين أُنشئا خصيصًا فوق طريق القاهرة السخنة",
];

const RELATED: { name: string; logo: string; slug?: string }[] = [
  { name: "SODIC", logo: "/images/SODIC_Logo.png", slug: "sodic" },
  { name: "Emaar Misr", logo: "/images/Emaar_logo.png", slug: "emaar" },
  { name: "LMD", logo: "/images/LMD-developments.png", slug: "lmd" },
  { name: "Majid Al Futtaim", logo: "/images/majid-al-futtaim.png", slug: "majid-al-futtaim" },
  { name: "Al Futtaim", logo: "/images/Al futtaim _ logo.png", slug: "al-futtaim" },
];

const marakezOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MARAKEZ",
  alternateName: "مراكز",
  url: "https://places-egy.com/ar/developers/marakez",
  logo: "https://places-egy.com/images/Marakez%20_logo.png",
  parentOrganization: {
    "@type": "Organization",
    name: "Fawaz Al Hokair Group",
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Cairo",
  },
  foundingDate: "2015",
  inLanguage: "ar",
  description:
    "مراكز هي الذراع العقارية المصرية لمجموعة Fawaz Al Hokair السعودية، ومطور District 5، الوجهة المتكاملة متعددة الاستخدامات على مساحة نحو 258 فدانًا على محور القاهرة السخنة في التجمع الخامس.",
};

export default function MarakezPageAr() {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");

  const projectTypes = useMemo<("All" | ProjectType)[]>(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))],
    [],
  );

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  useDocumentMeta({
    title: "مشروعات مراكز (MARAKEZ) ومكاتبها الإدارية | PLACES",
    description: "مكاتب إدارية من مراكز في District 5 بالتجمع الخامس: Mindhaus Campus بوحدات مرنة تبدأ من 69 م²، وMindhaus Strip بمبانٍ إدارية مستقلة من 600 إلى 2,400 م².",
    url: "https://places-egy.com/ar/developers/marakez",
    image: "https://places-egy.com/images/Marakez%20_logo.png",
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المطورون", url: localHref("/developers", "ar") },
          { name: "مراكز", url: "/ar/developers/marakez" },
        ])}
      />
      <SchemaMarkup schema={marakezOrganizationSchema} />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] pt-28 md:pt-32 pb-12 md:pb-16 overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/District-5.jpg"
            alt="District 5 من مراكز، وجهة متعددة الاستخدامات في التجمع الخامس"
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
            <span className="text-white">مراكز</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مشروعات مراكز (MARAKEZ) الإدارية والتجارية
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-4xl">
            مراكز هي الذراع المصرية لمجموعة Fawaz Al Hokair السعودية، أكبر مطور للمولات في الشرق الأوسط، وتطور District 5 New Cairo، الوجهة المتكاملة متعددة الاستخدامات على مساحة نحو 258 فدانًا على محور القاهرة السخنة.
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
              مطور مشروعات متعددة الاستخدامات مدعوم من السعودية، يقف وراء واحدة من أكبر وجهات الأعمال ونمط الحياة المتكاملة في التجمع الخامس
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
              مراكز هي الذراع العقارية المصرية لمجموعة{" "}
              <span className="text-accent font-medium">Fawaz Al Hokair</span>، وهي تكتل سعودي متعدد الجنسيات تأسس عام{" "}
              <strong className="text-primary font-semibold">1990</strong>
              {" "}ويدير اليوم أكثر من{" "}
              <strong className="text-primary font-semibold">2,100 متجر تجزئة</strong>
              {" "}في{" "}
              <strong className="text-primary font-semibold">16 دولة</strong>
              {" "}تمثل أكثر من{" "}
              <strong className="text-primary font-semibold">80 علامة تجارية عالمية</strong>، إلى جانب محفظة عقارية تضم{" "}
              <strong className="text-primary font-semibold">17 مركز تسوق</strong>
              {" "}تدير أكثر من{" "}
              <strong className="text-primary font-semibold">1.6 مليون م²</strong>
              {" "}من مساحات التجزئة المتميزة، ما يجعلها من أكبر مشغلي التجزئة والعقارات في السعودية والشرق الأوسط. وتأسست مراكز عام{" "}
              <strong className="text-primary font-semibold">2015</strong>
              {" "}لتجمع استثمارات Fawaz Al Hokair المتنوعة في مصر، وبنت واحدة من أبرز محافظ المشروعات متعددة الاستخدامات في البلاد، ومنها{" "}
              <span className="text-accent font-medium">Mall of Arabia</span>، و
              <span className="text-accent font-medium">Mall of Tanta</span>، و
              <span className="text-accent font-medium">Mall of Mansoura</span>، و
              <span className="text-accent font-medium">Mall of Katameya</span>، و
              <span className="text-accent font-medium">Town Center</span>، و
              <span className="text-accent font-medium">Aeon Towers</span>
              ، أول مشروع سكني من الأبراج الشاهقة في غرب القاهرة.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              وفي التجمع الخامس، يُعد{" "}
              <span className="text-accent font-medium">District 5</span>
              {" "}المشروع الرئيسي لمراكز، وهو مجتمع متكامل متعدد الاستخدامات على مساحة{" "}
              <strong className="text-primary font-semibold">نحو 258 فدانًا</strong>
              {" "}على{" "}
              <strong className="text-primary font-semibold">طريق القاهرة السخنة</strong>
              {" "}في القطامية الجديدة، ويقوم على خمس «رحلات» لنمط الحياة: السكن والترفيه والنمو والتسوق والعمل. ويُعد عنصر «العمل»،{" "}
              <span className="text-accent font-medium">Mindhaus</span>، من أكبر مشروعات البيزنس بارك المخصصة في شرق القاهرة، وينقسم إلى بيئتين مكتبيتين مختلفتين:{" "}
              <strong className="text-primary font-semibold">Mindhaus Campus</strong>
              {" "}على مساحة{" "}
              <strong className="text-primary font-semibold">106,000 م²</strong>
              {" "}تضم أكثر من{" "}
              <strong className="text-primary font-semibold">50,000 م²</strong>
              {" "}من المساحات المكتبية القابلة للتأجير موزعة على{" "}
              <strong className="text-primary font-semibold">أكثر من 110 وحدات مرنة</strong>
              {" "}مصممة للشركات الناشئة والصغيرة والمتوسطة والمؤسسات الإبداعية، و
              <strong className="text-primary font-semibold">Mindhaus Strip</strong>
              {" "}الممتد على{" "}
              <strong className="text-primary font-semibold">نحو 15 فدانًا</strong>
              {" "}من مباني المكاتب البوتيك (أرضي + 3 أدوار) بمساحات تتراوح من{" "}
              <strong className="text-primary font-semibold">600 إلى 2,400 م²</strong>، مصممة للشركات المتوسطة والكبيرة الباحثة عن مقرات رئيسية مستقلة.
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
              مشروعات مراكز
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
      <DeveloperInventory slug="marakez" />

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
              تبحث عن مكتب إداري في Mindhaus بمشروع District 5؟
            </h2>
            <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              تحدث مع أحد مستشاري PLACES عن المساحات المتاحة والأسعار، وأي مشروع من مشروعات مراكز يناسب احتياجات شركتك.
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
