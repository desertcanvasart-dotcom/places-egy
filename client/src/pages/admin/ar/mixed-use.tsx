import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ListingCardAr } from "@/components/listings/ListingCardAr";
import { supabase, type Listing } from "@/lib/supabase";
import { ArrowRight, MapPin, Building2, ChevronRight, Briefcase, Building, Coffee, Sparkles, Lightbulb, Globe, TrendingUp, AlertTriangle, Store, Layers, FileText } from "lucide-react";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { listingUrl } from "@/lib/listings";
import { DEVELOPER_DISPLAY_NAMES, getProjectsByType } from "@/lib/projects";
import { developerNameAr } from "@/lib/developers-ar";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { AR_PAGE_META } from "@/lib/page-meta";
import { localHref } from "@/lib/i18n";
import { arabicListingTitle, projectLocationAr } from "@/lib/listing-text-ar";

// Arabic twin of /admin/mixed-use. Same structure, data and images as the
// English page; project names stay in Latin letters, locations in Arabic.
const mixedUseProjects = getProjectsByType("mixed-use");

export default function MixedUseAr() {
  useDocumentMeta(AR_PAGE_META["/ar/admin/mixed-use"]);

  // Individual listings from Supabase for the "Top units available now" section below —
  // stays Supabase-driven so new listings auto-appear.
  const { data: mixedUseListings = [] } = useQuery<Listing[]>({
    queryKey: ["mixed-use-listings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from<Listing>("listings")
        .select("*")
        .eq('is_test', false)
        .eq("subtype", "mixed-use")
        .neq("rental_status", "rented")
        .order("updated_at", { ascending: false })
        .limit(4);
      if (error) throw error;
      return data;
    },
  });

  const topMixedUseListings = mixedUseListings;

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المكاتب الإدارية", url: localHref("/admin", "ar") },
          { name: "مشروعات متعددة الاستخدامات", url: "/ar/admin/mixed-use" },
        ])}
      />
      {topMixedUseListings.length > 0 && (
        <SchemaMarkup
          schema={itemListSchema({
            name: "وحدات إدارية في مشروعات متعددة الاستخدامات",
            url: "/ar/admin/mixed-use",
            items: topMixedUseListings.slice(0, 30).map((l) => ({ name: arabicListingTitle(l), url: listingUrl(l) })),
          })}
        />
      )}
      <Navbar />

      {/* Section 1 — Hero */}
      <section className="relative min-h-[40vh] md:min-h-[55vh] pt-28 md:pt-32 pb-14 md:pb-20 overflow-hidden flex flex-col justify-between gap-8">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/mixed-use.jpg"
            alt="مشروع متعدد الاستخدامات يضم مكاتب إدارية ومحلات تجارية"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#111111]/85" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <nav className="flex items-center gap-1.5 text-sm text-white/70">
            <Link href={localHref("/", "ar")} className="hover:text-white transition-colors">الرئيسية</Link>
            <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
            <Link href={localHref("/admin", "ar")} className="hover:text-white transition-colors">المكاتب الإدارية</Link>
            <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
            <span className="text-white">مشروعات متعددة الاستخدامات</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مكاتب إدارية للإيجار والبيع في مشروعات متعددة الاستخدامات بالقاهرة
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-2xl">
            طوابق مكاتب إدارية فوق المحلات التجارية والمطاعم وأماكن الترفيه، وكل ذلك في مبنى واحد. فريقك يعمل في الطوابق العليا، والغداء في الطابق الأرضي، واجتماعات العملاء في مكان ما بينهما.
          </p>
          <a href="#mixed-use-listings">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold px-8 h-12 text-base shadow-xl shadow-accent/30 transition-all hover:scale-105">
              تصفح الوحدات الإدارية <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
            </Button>
          </a>
        </div>
      </section>

      {/* Statement */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-6 md:px-10">
          <div className="border-s-4 border-accent ps-6 md:ps-8">
            <p className="text-2xl md:text-3xl font-serif font-bold text-primary leading-snug mb-4 max-w-4xl">
              المكتب في مشروع متعدد الاستخدامات يقدّم لك يوم عمل متكاملًا، لا مجرد مساحة عمل.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-4xl">
              لا يحتاج الموظفون إلى مغادرة المبنى لتناول الغداء. يلتقي بك العملاء على فنجان قهوة في نفس البهو. وتُنجز المهام اليومية بين الاجتماعات. عندما يكون الاختيار صحيحًا، يصبح المبنى جزءًا من طريقة توظيفك، وطريقة بيعك، والطريقة التي يقضي بها فريقك يومه فعليًا. وعندما يكون الاختيار خاطئًا، تدفع إيجارًا مرتفعًا مقابل ضوضاء منطقة المطاعم في الأسفل.
            </p>
          </div>
        </div>
      </section>

      {/* Top mixed-use developments — dynamic from projects tagged type=mixed-use */}
      {mixedUseProjects.length > 0 && (
        <section className="pt-2 pb-12">
          <div className="container mx-auto px-6 md:px-10">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {mixedUseProjects.map(({ name, developer, location, image }, i) => (
                <div
                  key={`${name}-${i}`}
                  className="relative h-64 rounded-2xl overflow-hidden group bg-primary/80"
                >
                  {image && (
                    <img
                      src={image}
                      alt={name}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/10" />
                  <div className="relative z-10 h-full flex flex-col justify-between p-5">
                    {developer && (
                      <div className="flex items-center gap-2">
                        <Building2 className="w-3.5 h-3.5 text-white/80" />
                        <span className="text-xs font-bold uppercase tracking-wider text-white/80">{developerNameAr(developer, DEVELOPER_DISPLAY_NAMES[developer] ?? developer.replace(/-/g, " "))}</span>
                      </div>
                    )}
                    <div>
                      <h3 className="text-xl font-serif font-bold text-white mb-1">{name}</h3>
                      {location && (
                        <div className="flex items-center gap-1.5 text-white/70 text-sm mb-2">
                          <MapPin className="w-3.5 h-3.5" />
                          {projectLocationAr(location)}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <Link href={localHref("/projects", "ar")}>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-primary text-primary hover:bg-primary hover:text-white px-8 h-12 text-base font-medium transition-all hover:scale-105"
                >
                  استكشف جميع المشروعات <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Is this right for you? */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-10">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary mb-3">
              هل هذا الخيار مناسب لك؟
            </h2>
          </div>

          {(() => {
            const worksFor = [
              { icon: Coffee, text: "الشركات التي تتعامل مباشرة مع العملاء: تُعقد الاجتماعات في مقاهي المبنى ومطاعمه دون الحاجة إلى ترتيب مواعيد غداء منفصلة" },
              { icon: Sparkles, text: "الفرق التي تتنافس على استقطاب الكفاءات وتستخدم الخدمات المتاحة داخل المبنى (صالة رياضية، مطاعم ومقاهٍ، محلات تجارية، خدمات مصرفية) كجزء من عرضها للمرشحين" },
              { icon: Lightbulb, text: "الاستشاريون والوكالات والفرق الإبداعية التي تنظم ورش عمل متكررة مع العملاء وجلسات عمل خارج أجواء المكتب المعتادة" },
              { icon: Globe, text: "المكاتب الإقليمية للشركات متعددة الجنسيات التي تريد عنوانًا واحدًا يضم كل ما تحتاجه" },
              { icon: TrendingUp, text: "المستثمرون الذين يفضلون المباني ذات المزيج المتنوع من المستأجرين: المكاتب والمحلات التجارية والمطاعم معًا تعني مخاطر شغور أقل" },
            ];
            const beforeCommit = [
              "أنت تدفع سعرًا أعلى مقابل الخدمات المتكاملة. احسب ما إذا كان فريقك سيستخدمها فعلًا.",
              "يجب أن تكون حركة الزوار والضوضاء معزولة جيدًا عن طوابق المكاتب. تجوّل في المبنى في أوقات الذروة قبل التوقيع.",
              "رسوم الخدمات أعلى وأكثر تغيرًا مقارنة بالمباني الإدارية المستقلة. احصل عليها مكتوبة.",
              "تجربتك اليومية تعتمد على مشغلي المحلات التجارية والمطاعم أسفل مكتبك. منطقة مطاعم ضعيفة تعني ميزة ضعيفة.",
            ];
            return (
              <div className="grid md:grid-cols-2 gap-8 md:gap-x-8 md:gap-y-4 mb-12 items-start">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-accent">
                    لمن تناسب المكاتب في المشروعات متعددة الاستخدامات
                  </h3>
                  {worksFor.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-9 h-9 bg-primary/5 rounded-full flex items-center justify-center shrink-0 text-primary">
                        <item.icon className="w-4 h-4" />
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed pt-1.5">{item.text}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-accent">
                    قبل التوقيع
                  </h3>
                  {beforeCommit.map((text, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-9 h-9 bg-accent/5 rounded-full flex items-center justify-center shrink-0 text-accent">
                        <AlertTriangle className="w-4 h-4" />
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed pt-1.5">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          <div className="mt-10 pt-8 border-t border-border/40">
            <p className="text-sm text-muted-foreground mb-4">تبحث عن أنواع أخرى؟ قارن بين:</p>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <Link
                href={localHref("/admin/business-building", "ar")}
                className="group flex items-center gap-4 bg-white rounded-xl border border-border/40 border-s-4 border-s-accent px-5 py-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-accent mb-0.5">
                    المكاتب الإدارية
                  </span>
                  <span className="block text-base font-serif font-bold text-primary">
                    المباني الإدارية
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 transition-all shrink-0" />
              </Link>
              <Link
                href={localHref("/admin/business-park", "ar")}
                className="group flex items-center gap-4 bg-white rounded-xl border border-border/40 border-s-4 border-s-accent px-5 py-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                  <Building className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-accent mb-0.5">
                    المكاتب الإدارية
                  </span>
                  <span className="block text-base font-serif font-bold text-primary">
                    البيزنس بارك
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 transition-all shrink-0" />
              </Link>
            </div>
            <Link href={localHref("/admin", "ar")} className="inline-flex items-center text-sm font-medium text-accent hover:text-primary transition-colors">
              عرض جميع المكاتب الإدارية <ArrowRight className="ms-1.5 w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4 — Top office units in mixed-use */}
      {topMixedUseListings.length > 0 && (
      <section id="mixed-use-listings" className="py-8 md:py-12 scroll-mt-24">
        <div className="container mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary">
              أفضل الوحدات الإدارية المتاحة الآن
            </h2>
            <Link href={localHref("/listings", "ar")} className="hidden md:inline-flex items-center text-primary font-medium hover:text-accent transition-colors group mt-4 md:mt-0">
              تصفح الكل <ArrowRight className="ms-2 w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>

          {topMixedUseListings.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {topMixedUseListings.map((listing) => (
                <ListingCardAr key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground py-8">لا توجد حاليًا وحدات متاحة في مشروعات متعددة الاستخدامات.</p>
          )}

          <div className="mt-8 md:hidden">
            <Link href={localHref("/listings", "ar")}>
              <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">
                تصفح جميع الوحدات
              </Button>
            </Link>
          </div>
        </div>
      </section>
      )}

      {/* How PLACES checks every office */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-6 md:px-10">
          <div className="relative bg-primary rounded-3xl overflow-hidden p-8 md:p-14">
            {/* Subtle accent glow */}
            <div className="absolute -top-20 -end-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />

            <div className="relative z-10 grid md:grid-cols-5 gap-10 md:gap-12 items-center">
              {/* Start: steps */}
              <div className="md:col-span-3">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-8 leading-snug">
                  كيف نفحص كل مكتب قبل أن توقّع
                </h2>
                <div className="grid grid-cols-3 gap-4 md:gap-6">
                  {[
                    { icon: Store, title: "مراجعة مزيج المستأجرين", desc: "جودة مشغلي المحلات التجارية والمطاعم، وملاءمة العلامات التجارية، ونسب الإشغال" },
                    { icon: Layers, title: "فصل المكاتب", desc: "المصاعد، ومسارات الحركة، والعزل الصوتي بين المكاتب والمناطق العامة" },
                    { icon: FileText, title: "عقد الإيجار ورسوم الخدمات", desc: "ما الذي يشمله العقد، وما الذي يُحتسب إضافيًا، والجراجات، وهيكل تكاليف المناطق المشتركة" },
                  ].map((item, i) => (
                    <div key={i} className="flex flex-col items-start">
                      <div className="w-11 h-11 bg-accent/15 rounded-xl flex items-center justify-center mb-3 text-accent">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm md:text-base font-serif font-bold text-white mb-1 leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-white/60 text-[11px] md:text-xs leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* End: CTA */}
              <div className="md:col-span-2 md:border-s md:border-white/10 md:ps-12">
                <p className="text-base md:text-lg text-white/80 leading-relaxed mb-6">
                  وجدت مكتبًا في مشروع متعدد الاستخدامات يهمك؟ أرسله إلينا. سنراجع مزيج المستأجرين، ومدى فصل المكاتب عن المناطق العامة، وعقد الإيجار بالكامل قبل أن توقّع.
                </p>
                <Link href={localHref("/contact", "ar")}>
                  <Button
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-white px-8 h-12 text-base font-medium shadow-lg shadow-accent/30 transition-all hover:scale-105 w-full md:w-auto"
                  >
                    احصل على تقييم مجاني للوحدة <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where Cairo's mixed-use developments are */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-10">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary mb-3">
              أين تقع المشروعات متعددة الاستخدامات في القاهرة
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                name: "التجمع الخامس",
                desc: "أكبر تركّز للمشروعات متعددة الاستخدامات الراقية في مصر. تجمع مولات التجمع الخامس ومشروعاته مثل Cairo Festival City وThe Waterway وHyde Park، والمشروعات الممتدة على شارع التسعين، بين المكاتب الإدارية ومجموعات مختارة من المحلات التجارية والمطاعم والمقاهي التي تجذب حركة زوار حقيقية.",
                slug: "new-cairo",
                image: "/images/new-cairo.jpg",
              },
              {
                name: "الشيخ زايد",
                desc: "عدد متزايد من المشروعات متعددة الاستخدامات التي تستهدف شركات التكنولوجيا والإعلام والشركات التي تهتم بأسلوب الحياة. Arkan Plaza هو المشروع الرئيسي الراسخ، وتتبع المشروعات الأحدث على محور 26 يوليو النموذج نفسه.",
                slug: "sheikh-zayed",
                image: "/images/Sheikh-zayed.jpg",
              },
              {
                name: "6 أكتوبر",
                desc: "مشروعات كبرى متعددة الاستخدامات تخدم نطاقًا إقليميًا واسعًا. يبرز Mall of Egypt بينها، إذ يجمع بين المكاتب الإدارية وأحد أكبر وجهات التسوق في مصر أسفلها. إيجارات أقل من التجمع الخامس، ونطاق جذب أكبر بكثير.",
                slug: "6th-october",
                image: "/images/6thoctober .jpg",
              },
              {
                name: "وسط البلد",
                desc: "الاستخدام المتعدد في أكثر صوره أصالة. محلات تجارية ومطاعم ومقاهٍ في الطابق الأرضي، ومكاتب فوقها، في المباني نفسها التي تشكّل قلب الحياة الاجتماعية والتجارية في القاهرة منذ أكثر من قرن. حركة الزوار والجاذبية الثقافية لا مثيل لهما.",
                slug: "downtown-cairo",
                image: "/images/downtown-cairo.jpg",
              },
            ].map((loc, i) => (
              <a
                key={i}
                href={localHref(`/listings?type=admin&subtype=mixed-use&location=${loc.slug}`, "ar")}
                className="group relative h-64 rounded-2xl overflow-hidden block hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <img
                  src={loc.image}
                  alt={loc.name}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-primary/95 via-primary/40 to-transparent" />
                <div className="absolute bottom-0 start-0 end-0 p-5">
                  <div className="flex items-center gap-1.5 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-accent" />
                    <h3 className="text-lg font-serif font-bold text-white">{loc.name}</h3>
                  </div>
                  <p className="text-xs text-white/80 leading-relaxed mb-3 line-clamp-2">{loc.desc}</p>
                  <span className="inline-flex items-center text-accent text-xs font-bold uppercase tracking-wider">
                    عرض الوحدات <ArrowRight className="ms-1.5 w-3 h-3 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>


      <Footer />
    </div>
  );
}
