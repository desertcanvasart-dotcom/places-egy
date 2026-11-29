import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ListingCardAr } from "@/components/listings/ListingCardAr";
import { supabase, type Listing } from "@/lib/supabase";
import { ArrowRight, MapPin, Building2, ChevronRight, Briefcase, ShoppingBag, Users, Cpu, Headphones, TrendingUp, Globe, AlertTriangle, Car, Layers, ClipboardCheck } from "lucide-react";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { listingUrl } from "@/lib/listings";
import { DEVELOPER_DISPLAY_NAMES, getProjectsByType } from "@/lib/projects";
import { developerNameAr } from "@/lib/developers-ar";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { AR_PAGE_META } from "@/lib/page-meta";
import { localHref } from "@/lib/i18n";
import { areaAr, arabicListingTitle } from "@/lib/listing-text-ar";

// Projects grid — sourced from the centralized project list. Any project
// anywhere in the app tagged `type: "business-park"` will appear here automatically.
const businessParkProjects = getProjectsByType("business-park");

// Project locations are "Area · Street" (e.g. "New Cairo · South 90 Street").
// The area goes through areaAr; the street/sub-area parts use this map and
// fall back to the original text if a new one is added later.
const LOCATION_PART_AR: Record<string, string> = {
  "South 90 Street": "شارع التسعين الجنوبي",
  "North 90 Street": "شارع التسعين الشمالي",
  "Golden Square": "المربع الذهبي",
  "Suez Road": "طريق السويس",
  "Ring Road": "الطريق الدائري",
  "Middle Ring Road": "الطريق الدائري الأوسطي",
  "Maadi Ring Road": "الطريق الدائري بالمعادي",
  "Mohamed Naguib Axis": "محور محمد نجيب",
  "Cairo-Sokhna Highway": "طريق القاهرة السخنة",
  "New Heliopolis": "هليوبوليس الجديدة",
  "El Shorouk": "الشروق",
  "Smart Village East": "القرية الذكية الشرقية",
};

const projectLocationAr = (location: string) =>
  location
    .split(" · ")
    .map((part) => LOCATION_PART_AR[part.trim()] ?? areaAr(part))
    .join(" · ");

export default function BusinessParkAr() {
  useDocumentMeta(AR_PAGE_META["/ar/admin/business-park"]);

  // Individual listings from Supabase for the "Top units available now" section below —
  // stays Supabase-driven so new listings auto-appear.
  const { data: businessParkListings = [] } = useQuery<Listing[]>({
    queryKey: ["business-park-listings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from<Listing>("listings")
        .select("*")
        .eq('is_test', false)
        .eq("subtype", "business-park")
        .neq("rental_status", "rented")
        .order("updated_at", { ascending: false })
        .limit(4);
      if (error) throw error;
      return data;
    },
  });

  const topBusinessParkListings = businessParkListings;

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المكاتب الإدارية", url: localHref("/admin", "ar") },
          { name: "بيزنس بارك", url: "/ar/admin/business-park" },
        ])}
      />
      {topBusinessParkListings.length > 0 && (
        <SchemaMarkup
          schema={itemListSchema({
            name: "وحدات مكتبية في بيزنس بارك",
            url: "/ar/admin/business-park",
            items: topBusinessParkListings.slice(0, 30).map((l) => ({ name: arabicListingTitle(l), url: listingUrl(l) })),
          })}
        />
      )}
      <Navbar />

      {/* Section 1 — Hero */}
      <section className="relative min-h-[40vh] md:min-h-[55vh] pt-28 md:pt-32 pb-14 md:pb-20 overflow-hidden flex flex-col justify-between gap-8">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/business-park.jpg"
            alt="بيزنس بارك"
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
            <span className="text-white">بيزنس بارك</span>
          </nav>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight max-w-3xl">
            مكاتب إدارية للإيجار والبيع في بيزنس بارك بالقاهرة
          </h1>
          <p className="text-base md:text-lg text-white/90 font-medium mb-8 max-w-2xl">
            مجمعات مكتبية متكاملة مصممة لاستيعاب أعداد كبيرة من الموظفين، مع مواقف السيارات والمرونة التي تحتاجها الشركات النامية فعلًا. إيجار أقل من المباني الإدارية المستقلة، ومساحات أكبر، وخدمات متكاملة داخل الموقع.
          </p>
          <a href="#business-park-listings">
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
              يتخلى البيزنس بارك عن وجاهة الموقع المركزي مقابل ما تحتاجه الفرق الكبيرة فعلًا: المساحة، ومواقف السيارات، والقدرة على التوسع.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-4xl">
              فريق من 200 موظف لا يتسع بسهولة لدور واحد في مبنى بقلب المدينة، لكنه يتسع في بيزنس بارك. تحصل على أدوار بمساحات أكبر، ونسبة أفضل من مواقف السيارات، وإمكانية التوسع إلى الدور أو المبنى التالي مع نمو شركتك، دون الحاجة إلى نقل الشركة بالكامل.
            </p>
          </div>
        </div>
      </section>

      {/* Top business parks — dynamic from projects tagged type=business-park */}
      {businessParkProjects.length > 0 && (
        <section className="pt-2 pb-12">
          <div className="container mx-auto px-6 md:px-10">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {businessParkProjects.map(({ name, developer, location, image }, i) => (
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
              هل البيزنس بارك مناسب لك؟
            </h2>
          </div>

          {(() => {
            const worksFor = [
              { icon: Users, text: "الشركات المتوسطة والكبيرة ذات الأعداد الكبيرة من الموظفين، التي تحتاج إلى أدوار عالية الكفاءة في استغلال المساحة ومواقف سيارات كافية" },
              { icon: Cpu, text: "فرق التكنولوجيا والبرمجيات التي تهتم بالخدمات وأجواء المجمع المتكامل أكثر من العنوان في قلب المدينة" },
              { icon: Headphones, text: "مراكز الخدمات المشتركة وشركات التعهيد (BPO) ومراكز الاتصال التي تعتمد على أدوار مفتوحة واسعة والعمل بنظام الورديات" },
              { icon: TrendingUp, text: "الشركات التي تتوقع النمو؛ إذ يتيح لك البيزنس بارك زيادة مساحتك دون الانتقال إلى مبنى آخر" },
              { icon: Globe, text: "الشركات متعددة الجنسيات التي تؤسس مقرها في مصر: أدوار أكبر، وبنية تحتية جاهزة، وسهولة أكبر في التشطيب على نطاق واسع" },
            ];
            const beforeCommit = [
              "وجاهة أقل للموقع مقارنة بالمبنى الإداري؛ فالعنوان هنا عملي أكثر منه واجهة للمكانة",
              "المسافة عن المناطق السكنية للموظفين عامل مهم؛ فطول مدة التنقل يؤثر سلبًا على الاحتفاظ بالموظفين.",
              "الخدمات المشتركة على مستوى المجمع (منطقة المطاعم، والنادي الرياضي، والخدمات المصرفية) تعتمد على حرص المطور على الحفاظ على مستوى المجمع",
              "قد يصعب إعادة تأجير الأدوار ذات المساحات الكبيرة إذا قررت المغادرة مبكرًا، لذا فإن شروط عقد الإيجار مهمة.",
            ];
            return (
              <div className="grid md:grid-cols-2 gap-8 md:gap-x-8 md:gap-y-4 mb-12 items-start">
                {/* Column 1: Who business parks work for. Its heading sits
                    with its own items so mobile stacking makes sense
                    (heading → items → next heading → items). */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-accent">
                    لمن يناسب البيزنس بارك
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

                {/* Column 2: Before you sign. */}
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
            <p className="text-sm text-muted-foreground mb-4">تفكر في أنواع أخرى من المكاتب؟ قارن بين:</p>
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
                    المشروعات متعددة الاستخدامات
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

      {/* Section 4 — Top office units in business parks */}
      {topBusinessParkListings.length > 0 && (
      <section id="business-park-listings" className="py-8 md:py-12 scroll-mt-24">
        <div className="container mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary">
              أفضل الوحدات المكتبية المتاحة حاليًا
            </h2>
            <Link href={localHref("/listings", "ar")} className="hidden md:inline-flex items-center text-primary font-medium hover:text-accent transition-colors group mt-4 md:mt-0">
              عرض الكل <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>

          {topBusinessParkListings.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {topBusinessParkListings.map((listing) => (
                <ListingCardAr key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground py-8">لا توجد وحدات بيزنس بارك متاحة حاليًا.</p>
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
                    { icon: Car, title: "سهولة الوصول والتنقل", desc: "كيف يصل الموظفون فعليًا إلى العمل، ووسائل المواصلات، والمسافة عن التجمعات السكنية" },
                    { icon: Layers, title: "مراجعة مساحة الدور", desc: "كفاءة استغلال المساحة، ونسبة مواقف السيارات، وإمكانية التوسع في الدور نفسه أو المبنى نفسه" },
                    { icon: ClipboardCheck, title: "دراسة شاملة على مستوى المجمع", desc: "المخطط العام، والخدمات داخل الموقع، وجودة الخدمات، وسجل إنجازات المطور" },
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
                  وجدت مكتبًا في بيزنس بارك يثير اهتمامك؟ أرسله إلينا، وسنُجري مراجعة كاملة لسهولة الوصول والدور والمجمع قبل أن توقّع.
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

      {/* Where Cairo's business parks are */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-10">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary mb-3">
              أين تقع مشروعات البيزنس بارك في القاهرة
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                name: "الشيخ زايد",
                desc: "أصبح محور 26 يوليو الشريان الرئيسي لمشروعات البيزنس بارك في غرب القاهرة، حيث تقع هنا Capital Business Park وArkan Plaza وIvory Business Park وPark Street. يحظى بجاذبية قوية لدى شركات التكنولوجيا والإعلام ومراكز العمليات المساندة التي تنتقل من المناطق الأقدم.",
                slug: "sheikh-zayed",
                image: "/images/Sheikh-zayed.jpg",
              },
              {
                name: "6 أكتوبر",
                desc: "أكبر مخزون في مصر من مشروعات البيزنس بارك ذات الأدوار الواسعة. تنقل أسهل للموظفين المقيمين في غرب القاهرة، وإيجار أقل للمتر المربع مقارنة بالتجمع الخامس، وأدوار بمساحات أكبر مما تجده على أيٍّ من ضفتي النيل.",
                slug: "6th-october",
                image: "/images/6thoctober .jpg",
              },
              {
                name: "التجمع الخامس",
                desc: "مشروعات بيزنس بارك أحدث تجمع بين اتساع المجمعات المتكاملة والقرب من تجمع المقرات الرئيسية للشركات على شارع التسعين. وتقع في هذا المحور Mivida Business Park وThe Ark وYellow Lane وCairo Festival City Business Park.",
                slug: "new-cairo",
                image: "/images/new-cairo.jpg",
              },
              {
                name: "المعادي",
                desc: "منطقة راسخة ذات تاريخ طويل في استضافة الشركات متعددة الجنسيات وشركات الاستشارات. أهدأ من المدن الجديدة، وتضم مشروعات بيزنس بارك مستقرة ومحيطًا سكنيًا يجذب كبار الموظفين. خيار قوي للمستأجرين طويلي الأمد، مع طلب مستقر.",
                slug: "maadi",
                image: "/images/Maadi.jpg",
              },
            ].map((loc, i) => (
              <a
                key={i}
                href={localHref(`/listings?type=admin&subtype=business-park&location=${loc.slug}`, "ar")}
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
