import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ListingCardAr } from "@/components/listings/ListingCardAr";
import { supabase, type Listing } from "@/lib/supabase";
import { ArrowRight, MapPin, Building2, ChevronRight, Building, ShoppingBag, Briefcase, Scale, Landmark, Sparkles, TrendingUp, AlertTriangle, Maximize, FileText } from "lucide-react";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { listingUrl } from "@/lib/listings";
import { DEVELOPER_DISPLAY_NAMES, getProjectsByType } from "@/lib/projects";
import { developerNameAr } from "@/lib/developers-ar";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { AR_PAGE_META } from "@/lib/page-meta";
import { localHref } from "@/lib/i18n";
import { areaAr, arabicListingTitle } from "@/lib/listing-text-ar";

// Arabic twin of /admin/business-building. Same projects grid and Supabase
// listings as the English page; project names stay as written (Latin).
const businessBuildingProjects = getProjectsByType("business-building");

// Project locations are written "Area · Street" (e.g. "New Cairo · South 90 Street").
// The area goes through areaAr; the street part through this map (unknown parts stay as written).
const SUBLOCATION_AR: Record<string, string> = {
  "South 90 Street": "شارع التسعين الجنوبي",
  "North 90 Street": "شارع التسعين الشمالي",
  "El Narges": "النرجس",
  "El Mahkama": "المحكمة",
  "Maadi Ring Road": "الطريق الدائري بالمعادي",
  "Suez Road": "طريق السويس",
  "Golden Square": "المربع الذهبي",
  "Mohamed Naguib Axis": "محور محمد نجيب",
  "Middle Ring Road": "الطريق الدائري الأوسطي",
};

const projectLocationAr = (location: string): string =>
  location
    .split("·")
    .map((part, i) => {
      const p = part.trim();
      return i === 0 ? areaAr(p) : SUBLOCATION_AR[p] ?? p;
    })
    .join(" · ");

export default function BusinessBuildingAr() {
  useDocumentMeta(AR_PAGE_META["/ar/admin/business-building"]);

  // Individual listings from Supabase for the "Top units available now" section below —
  // stays Supabase-driven so new listings auto-appear.
  const { data: businessBuildingListings = [] } = useQuery<Listing[]>({
    queryKey: ["business-building-listings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from<Listing>("listings")
        .select("*")
        .eq('is_test', false)
        .eq("subtype", "business-building")
        .neq("rental_status", "rented")
        .order("updated_at", { ascending: false })
        .limit(4);
      if (error) throw error;
      return data;
    },
  });

  const topBusinessBuildingListings = businessBuildingListings;

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المكاتب الإدارية", url: localHref("/admin", "ar") },
          { name: "مبانٍ إدارية", url: "/ar/admin/business-building" },
        ])}
      />
      {topBusinessBuildingListings.length > 0 && (
        <SchemaMarkup
          schema={itemListSchema({
            name: "مكاتب في مبانٍ إدارية",
            url: "/ar/admin/business-building",
            items: topBusinessBuildingListings.slice(0, 30).map((l) => ({ name: arabicListingTitle(l), url: listingUrl(l) })),
          })}
        />
      )}
      <Navbar />

      {/* Section 1 — Hero */}
      <section className="relative min-h-[40vh] md:min-h-[55vh] pt-28 md:pt-32 pb-14 md:pb-20 overflow-hidden flex flex-col justify-between gap-8">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/Mivida-Linea.webp"
            alt="مبنى إداري في القاهرة"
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
            <span className="text-white">مبانٍ إدارية</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مكاتب للإيجار والبيع في مبانٍ إدارية بالقاهرة
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-2xl">
            مبانٍ إدارية مستقلة في أبرز مناطق الأعمال بالقاهرة، مصممة للمقرات الرئيسية والمكاتب الإقليمية ومكاتب المحاماة، ولكل شركة يُعد عنوانها جزءًا من صورتها أمام عملائها.
          </p>
          <a href="#business-building-listings">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold px-8 h-12 text-base shadow-xl shadow-accent/30 transition-all hover:scale-105">
              تصفح الوحدات المكتبية <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
            </Button>
          </a>
        </div>
      </section>

      {/* Statement */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-6 md:px-10">
          <div className="border-s-4 border-accent ps-6 md:ps-8">
            <p className="text-2xl md:text-3xl font-serif font-bold text-primary leading-snug mb-4 max-w-4xl">
              المبنى الإداري يسوّق لعنوانك بقدر ما يوفّر لك المساحة.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-4xl">
              حين يصل العميل إلى مكتبك، فإنه يقرأ المبنى قبل أن يقرأ بطاقة عملك. العنوان المناسب يفتح لك الأبواب: في التوظيف، وفي اجتماعات العملاء، وفي أن تُؤخذ شركتك على محمل الجد. أما العنوان غير المناسب فيكلّفك في صمت كفاءات وصفقات لن تعرف أبدًا أنك خسرتها.
            </p>
          </div>
        </div>
      </section>

      {/* Top business buildings — dynamic from projects tagged type=business-building */}
      {businessBuildingProjects.length > 0 && (
        <section className="pt-2 pb-12">
          <div className="container mx-auto px-6 md:px-10">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {businessBuildingProjects.map(({ name, developer, location, image }, i) => (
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
              هل المبنى الإداري مناسب لك؟
            </h2>
          </div>

          {(() => {
            const worksFor = [
              { icon: Briefcase, text: "المقرات الرئيسية والمكاتب الإقليمية للشركات التي تحتاج إلى عنوان يليق بها أمام العملاء والشركاء والموظفين" },
              { icon: Scale, text: "مكاتب المحاماة والمحاسبة والاستشارات التي تستقبل عملاءها في مقرها كل أسبوع" },
              { icon: Landmark, text: "البنوك وشركات الخدمات المالية والتأمين، حيث المصداقية جزء من المنتج نفسه" },
              { icon: Sparkles, text: "شركات التكنولوجيا والإعلام التي تتنافس على استقطاب الكفاءات، فالموظفون الأصغر سنًا يهتمون بالمكان الذي يذهبون إليه للعمل كل يوم" },
              { icon: TrendingUp, text: "الشركات الصغيرة والمتوسطة النامية المستعدة للانتقال من مساحة عمل مشتركة أو مكتب منزلي إلى عنوان حقيقي" },
            ];
            const beforeCommit = [
              "سعر إيجار المتر أعلى منه في مشروعات البيزنس بارك للمساحة نفسها، فأنت تدفع مقابل الموقع",
              "أماكن انتظار السيارات محدودة في معظم المباني. حدّد مخصصات الموظفين والزوار قبل التوقيع.",
              "قد تضيف رسوم الخدمات والصيانة 20-30% فوق قيمة الإيجار. اقرأ تفاصيل العقد بعناية.",
              "مساحات الأدوار ثابتة في الغالب. إذا نما فريقك بسرعة، فقد يضيق بك الدور قبل انتهاء عقد الإيجار.",
            ];
            return (
              <div className="grid md:grid-cols-2 gap-8 md:gap-x-8 md:gap-y-4 mb-12 items-start">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-accent">
                    لمن تناسب المباني الإدارية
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
                    قبل أن توقّع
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
            <p className="text-sm text-muted-foreground mb-4">تبحث عن أنماط أخرى؟ قارن بين:</p>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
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
                    بيزنس بارك
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180 transition-all shrink-0" />
              </Link>
              <Link
                href={localHref("/admin/mixed-use", "ar")}
                className="group flex items-center gap-4 bg-white rounded-xl border border-border/40 border-s-4 border-s-accent px-5 py-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-accent mb-0.5">
                    المكاتب الإدارية
                  </span>
                  <span className="block text-base font-serif font-bold text-primary">
                    مشروعات متعددة الاستخدامات
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180 transition-all shrink-0" />
              </Link>
            </div>
            <Link href={localHref("/admin", "ar")} className="inline-flex items-center text-sm font-medium text-accent hover:text-primary transition-colors">
              عرض جميع المكاتب الإدارية <ArrowRight className="ms-1.5 w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4 — Top office units */}
      {topBusinessBuildingListings.length > 0 && (
      <section id="business-building-listings" className="py-8 md:py-12 scroll-mt-24">
        <div className="container mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary">
              أبرز الوحدات المكتبية المتاحة الآن
            </h2>
            <Link href={localHref("/listings", "ar")} className="hidden md:inline-flex items-center text-primary font-medium hover:text-accent transition-colors group mt-4 md:mt-0">
              عرض الكل <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>

          {topBusinessBuildingListings.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {topBusinessBuildingListings.map((listing) => (
                <ListingCardAr key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground py-8">لا توجد وحدات مكتبية معروضة بعد.</p>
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
                    { icon: MapPin, title: "مراجعة الموقع", desc: "الشارع، والجوار، والشركات الأخرى التي تشغل مكاتب في المبنى، وطريقة وصول العملاء" },
                    { icon: Maximize, title: "تقييم الدور", desc: "كفاءة مساحة الدور، والتخطيط، والإضاءة الطبيعية، وارتفاع الأسقف، ومدى ملاءمته لفريقك" },
                    { icon: FileText, title: "عقد الإيجار ورسوم الخدمات", desc: "ما يشمله العقد وما يُحتسب إضافيًا، وأماكن الانتظار، وقواعد التشطيب، وبنود إنهاء التعاقد" },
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
                  وجدت مكتبًا يهمك؟ أرسله إلينا، وسنراجع الموقع والدور وجميع شروط عقد الإيجار قبل أن توقّع.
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

      {/* Where Cairo's business districts are */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-10">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary mb-3">
              أين تقع مناطق الأعمال في القاهرة
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                name: areaAr("new-cairo"),
                desc: "أكبر تجمع لمكاتب الشركات في مصر. على امتداد شارع التسعين، بشقيه الشمالي والجنوبي، استقرت معظم الشركات متعددة الجنسيات والبنوك ومكاتب المحاماة الكبرى. عناوين مميزة، وتراخيص إدارية كاملة، والخدمات على بُعد خطوات.",
                slug: "new-cairo",
                image: "/images/new-cairo.jpg",
              },
              {
                name: areaAr("sheikh-zayed"),
                desc: "تجمع متنامٍ لمقرات الشركات، خاصة على امتداد محور 26 يوليو. يجذب بقوة فرق التكنولوجيا والإعلام والخدمات المهنية التي تبحث عن مقر أهدأ من التجمع الخامس دون التنازل عن قيمة العنوان.",
                slug: "sheikh-zayed",
                image: "/images/Sheikh-zayed.jpg",
              },
              {
                name: areaAr("downtown-cairo"),
                desc: "القلب التاريخي للأعمال. مبانٍ أقدم، وموقع مركزي يسهل الوصول إليه، وقاعدة راسخة من الشركات القانونية والمالية والجهات المرتبطة بالعمل الحكومي. الخيار الأمثل إذا كان عملاؤك في الوزارات أو المحاكم أو القطاع المصرفي.",
                slug: "downtown-cairo",
                image: "/images/downtown-cairo.jpg",
              },
              {
                name: areaAr("6th-october"),
                desc: "منطقة أعمال متنامية ترتكز على الصناعة والخدمات اللوجستية ومعروض متزايد من المكاتب. لا تزال الأسعار أقل من التجمع الخامس والشيخ زايد، ما يجعلها مقرًا جذابًا للشركات التي تعطي الأولوية للقيمة وسهولة الوصول إلى محور غرب القاهرة.",
                slug: "6th-october",
                image: "/images/6thoctober .jpg",
              },
            ].map((loc, i) => (
              <a
                key={i}
                href={localHref(`/listings?type=admin&subtype=business-building&location=${loc.slug}`, "ar")}
                className="group relative h-64 rounded-2xl overflow-hidden block hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <img
                  src={loc.image}
                  alt={`مبنى إداري في ${loc.name}`}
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
                    عرض الوحدات <ArrowRight className="ms-1.5 w-3 h-3 rtl:rotate-180 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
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
