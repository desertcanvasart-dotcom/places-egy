import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { supabase, type Listing } from "@/lib/supabase";
import { ListingCardAr } from "@/components/listings/ListingCardAr";
import { DeveloperStrip } from "@/components/DeveloperStrip";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { breadcrumbSchema } from "@/lib/schema";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { AR_PAGE_META } from "@/lib/page-meta";
import { localHref } from "@/lib/i18n";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  TrendingUp,
  Briefcase,
  Building,
  ShoppingBag,
  Search,
  ClipboardCheck,
  ScanLine,
  MapPin,
  Users,
  Maximize,
  Wallet,
  Car,
  Globe,
  Sparkles,
} from "lucide-react";

// Arabic twin of client/src/pages/admin.tsx (/admin → /ar/admin).
export default function AdminOfficesAr() {
  useDocumentMeta(AR_PAGE_META["/ar/admin"]);

  const { data: adminListings = [] } = useQuery<Listing[]>({
    queryKey: ["admin-listings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from<Listing>("listings")
        .select("*")
        .eq("property_type", "admin")
        .neq("rental_status", "rented")
        .order("updated_at", { ascending: false })
        .limit(6);
      if (error) throw error;
      return data;
    },
  });

  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: "الرئيسية", url: localHref("/", "ar") },
          { name: "المكاتب الإدارية", url: "/ar/admin" },
        ])}
      />
      <Navbar />

      {/* Section 1 — Hero */}
      <section className="relative min-h-[60vh] md:h-[85vh] pt-28 md:pt-0 pb-12 md:pb-0 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/admin 1.jpg"
            alt="مكاتب إدارية في القاهرة"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#111111]/60" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight max-w-3xl">
            مكاتب إدارية للإيجار والبيع في القاهرة
          </h1>
          <p className="text-lg md:text-xl text-white font-medium mb-10 max-w-2xl">
            مكاتب إدارية في مبانٍ إدارية ومشروعات بيزنس بارك ومشروعات متعددة الاستخدامات في أهم مناطق الأعمال بالقاهرة. مناسبة للمقرات الرئيسية للشركات، والفرق التي تنمو، والشركات متعددة الجنسيات، والمستثمرين.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-start mb-10">
            <a href="#listings">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold px-6 h-12 text-base md:px-8 md:h-14 md:text-lg shadow-xl shadow-accent/30 transition-all hover:scale-105">
                استكشف المكاتب المتاحة
              </Button>
            </a>
            <Link href={localHref("/contact", "ar")}>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary font-medium px-6 h-12 text-base md:px-8 md:h-14 md:text-lg backdrop-blur-sm bg-white/10">
                تحدث مع مستشار
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-white/90 text-sm font-medium">
            {[
              { icon: Briefcase, label: "المقرات الرئيسية للشركات" },
              { icon: TrendingUp, label: "الشركات النامية" },
              { icon: Globe, label: "الشركات متعددة الجنسيات" },
              { icon: Sparkles, label: "شركات الخدمات المهنية" },
              { icon: Wallet, label: "المستثمرون" },
            ].map((tag, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                <tag.icon className="w-3.5 h-3.5 text-accent" />
                {tag.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Choose the right office */}
      <section className="py-10">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-10">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary mb-3">
              اختر المكتب المناسب لشركتك
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              يتوقف الشكل المناسب على طريقة عمل فريقك، ومن يزورك من العملاء، وسرعة نمو شركتك.
            </p>
          </div>

          {/* Three format cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Briefcase, title: "مبنى إداري", tagline: "مكاتب في مبانٍ مستقلة بعناوين مميزة", link: "/admin/business-building", image: "/images/admin 1.jpg" },
              { icon: Building, title: "بيزنس بارك", tagline: "مجمّع أعمال متكامل بمواقف سيارات ومساحة للتوسع", link: "/admin/business-park", image: "/images/business-park.jpg" },
              { icon: ShoppingBag, title: "مشروع متعدد الاستخدامات", tagline: "مكاتب فوق المحلات التجارية والمطاعم والمقاهي", link: "/admin/mixed-use", image: "/images/mixed-use.jpg" },
            ].map((item, i) => (
              <Link
                key={i}
                href={localHref(item.link, "ar")}
                className="group relative block p-6 md:p-10 rounded-3xl overflow-hidden transition-all duration-300"
              >
                <img src={item.image} alt={item.title} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-primary/75 group-hover:bg-primary/65 transition-colors duration-300" />
                <div className="relative z-10">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-accent/20 rounded-2xl flex items-center justify-center mb-6 md:mb-8 text-accent">
                    <item.icon className="w-6 h-6 md:w-8 md:h-8" />
                  </div>
                  {/* No md:whitespace-nowrap here: "مشروع متعدد الاستخدامات" is too long to stay on one line in a third-width card. */}
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-white/70 text-sm">{item.tagline}</p>
                </div>
                <ArrowRight className="absolute top-6 end-6 md:top-10 md:end-10 z-10 w-5 h-5 text-white/30 group-hover:text-accent group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 transition-all" />
              </Link>
            ))}
          </div>

          {/* Decision factors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8 border border-border/40 rounded-2xl p-4 md:p-6 shadow-[0_4px_30px_0_rgba(0,0,0,0.04)]">
            {[
              { icon: Users, label: "فريقك", desc: "عدد الموظفين وطريقة عملهم، سواء بنظام العمل الهجين أو من المكتب بالكامل. طبيعة الفريق هي ما يحدد كل ما عداه." },
              { icon: MapPin, label: "العنوان وسهولة الوصول", desc: "من أين يأتي عملاؤك، وكيف يصل موظفوك إلى العمل. العنوان المناسب يفتح لك الأبواب ويختصر وقت التنقل." },
              { icon: Maximize, label: "مساحة الدور والمرونة", desc: "كفاءة مساحة الدور وإمكانية التوسع خلال مدة العقد. الأدوار الأكبر والمساحات المنتظمة توفر المال من اليوم الأول." },
              { icon: Car, label: "مواقف السيارات والخدمات", desc: "نسبة مواقف السيارات إلى المساحة بالمتر المربع، والمطاعم والخدمات داخل المشروع. المباني محدودة المواقف تكلفك الكفاءات والوقت." },
              { icon: Wallet, label: "إجمالي تكلفة الإشغال", desc: "الإيجار ورسوم الخدمات والتشطيب وحصة مواقف السيارات. قيمة الإيجار المعلنة نادراً ما تعكس الصورة الكاملة." },
            ].map((factor, i) => (
              <div key={i} className="group flex flex-col items-center text-center px-2 py-4 rounded-xl hover:bg-white/60 transition-colors duration-200">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-3 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-200">
                  <factor.icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium text-primary mb-1">{factor.label}</span>
                <p className="text-xs text-muted-foreground leading-relaxed md:max-h-0 md:overflow-hidden md:opacity-0 md:group-hover:max-h-24 md:group-hover:opacity-100 md:transition-all md:duration-300">
                  {factor.desc}
                </p>
              </div>
            ))}
          </div>

          <div>
            <Link
              href={localHref("/contact", "ar")}
              className="inline-flex items-center text-accent font-medium hover:text-primary transition-colors"
            >
              لست متأكداً من الشكل المناسب؟ تحدث مع مستشار <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* Explore available offices */}
      <section id="listings" className="py-10 scroll-mt-24">
        <div className="container mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary">
              تصفح المكاتب الإدارية المتاحة
            </h2>
            <Link href={localHref("/listings?type=admin", "ar")} className="hidden md:inline-flex items-center text-primary font-medium hover:text-accent transition-colors group mt-4 md:mt-0">
              عرض كل المكاتب الإدارية <ArrowRight className="ms-2 w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>
          {adminListings.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {adminListings.slice(0, 3).map((listing) => (
                <ListingCardAr key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground py-8">لا توجد مكاتب معروضة حالياً.</p>
          )}
          <div className="mt-8 md:hidden">
            <Link href={localHref("/listings?type=admin", "ar")}>
              <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">
                عرض كل المكاتب الإدارية
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Developer logos */}
      <DeveloperStrip lang="ar" />

      {/* How PLACES helps */}
      <section className="py-10">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-12">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary mb-4">
              كيف تساعدك PLACES
            </h2>
          </div>

          {/* Timeline: 3 numbered circles connected by a horizontal line on desktop */}
          <div className="relative">
            {/* Horizontal connecting line */}
            <div
              className="hidden md:block absolute top-[26px] start-[26px] end-[26px] h-px bg-border"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0">
              {[
                { step: "01", icon: Search, title: "دراسة السوق", desc: "نرصد المساحات المتاحة في مناطق المكاتب بالقاهرة ونطابقها مع طريقة عمل شركتك الفعلية." },
                { step: "02", icon: ClipboardCheck, title: "العناية الواجبة", desc: "نراجع عقد الإيجار ورسوم الخدمات وحصة مواقف السيارات ونوع الترخيص، إداري أم تجاري، قبل أن تلتزم." },
                { step: "03", icon: ScanLine, title: "تقييم الوحدة", desc: "نقيّم الوحدة نفسها: كفاءة مساحة الدور، والإضاءة الطبيعية، وارتفاع الأسقف، والمستأجرين المجاورين، وبنود إنهاء العقد." },
              ].map((item, i) => {
                const align =
                  i === 0
                    ? "md:items-start md:text-start"
                    : i === 1
                      ? "md:items-center md:text-center"
                      : "md:items-end md:text-end";
                return (
                  <div key={i} className={`flex flex-col items-start ${align}`}>
                    <div className="relative z-10 w-[52px] h-[52px] bg-primary rounded-full flex items-center justify-center mb-5 text-white font-serif font-bold text-base">
                      {item.step}
                    </div>
                    <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center mb-4 text-accent">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-serif font-bold text-primary mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed max-w-[260px]">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Office locations across Egypt */}
      <section className="py-10">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-12">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary mb-3">
              مواقع المكاتب الإدارية في مصر
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              {
                name: "التجمع الخامس",
                tagline: "المركز الأول للأعمال في مصر، ويضم 73% من إجمالي المعروض من المكاتب",
                image: "/images/new-cairo.jpg",
                slug: "new-cairo",
              },
              {
                name: "الشيخ زايد",
                tagline: "تجمع الشركات المتنامي في غرب القاهرة",
                image: "/images/Sheikh-zayed.jpg",
                slug: "sheikh-zayed",
              },
              {
                name: "6 أكتوبر",
                tagline: "البديل الأقل تكلفة",
                image: "/images/6thoctober .jpg",
                slug: "6th-october",
              },
              {
                name: "وسط البلد",
                tagline: "قلب الأعمال التاريخي في القاهرة",
                image: "/images/downtown-cairo.jpg",
                slug: "downtown-cairo",
              },
            ].map((loc) => (
              <a
                key={loc.slug}
                href={localHref(`/listings?type=admin&location=${loc.slug}`, "ar")}
                className="group relative h-56 rounded-2xl overflow-hidden block hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <img
                  src={loc.image}
                  alt={`مكاتب إدارية في ${loc.name}`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-primary/95 via-primary/50 to-transparent" />
                <div className="absolute bottom-0 start-0 end-0 p-5">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                    <h3 className="text-base font-serif font-bold text-white leading-tight">{loc.name}</h3>
                  </div>
                  <p className="text-[11px] font-medium text-accent">{loc.tagline}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-10">
        <div className="container mx-auto px-6 md:px-10">
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary mb-8">الأسئلة الشائعة</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-b border-border/40 py-1">
              <AccordionTrigger className="text-base font-medium text-primary hover:text-accent hover:no-underline text-start">
                ما الفرق بين الترخيص الإداري والترخيص التجاري في مصر؟
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                الترخيص الإداري مخصص للأنشطة المكتبية، مثل الخدمات والاستشارات والتمويل والأعمال القانونية والتكنولوجيا وأعمال المساندة الإدارية. أما الترخيص التجاري فيشمل محلات التجزئة والمطاعم والمقاهي والأنشطة التجارية. ونوع الترخيص مرتبط بالوحدة نفسها وليس بنشاطك فقط، أي أنك إذا تعاقدت على مكتب ليس له ترخيص إداري فلن تتمكن من العمل بشكل قانوني حتى لو كان نشاطك إدارياً بالكامل. تأكد دائماً من ترخيص الوحدة قبل التوقيع.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-b border-border/40 py-1">
              <AccordionTrigger className="text-base font-medium text-primary hover:text-accent hover:no-underline text-start">
                كيف أختار بين المبنى الإداري والبيزنس بارك والمشروع متعدد الاستخدامات؟
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                يتوقف الاختيار على ثلاثة أسئلة. هل يهم عنوانك عملاءك؟ إذا كانت الإجابة نعم، فالمبنى الإداري هو الأنسب. هل تحتاج إلى مساحة كبيرة ومواقف سيارات لفريق كبير؟ البيزنس بارك. هل تمثل المطاعم والخدمات داخل المشروع جزءاً من قدرتك على جذب الكفاءات؟ المشروع متعدد الاستخدامات. وتساعدك PLACES على حسم هذا الاختيار من أول محادثة.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-b border-border/40 py-1">
              <AccordionTrigger className="text-base font-medium text-primary hover:text-accent hover:no-underline text-start">
                ما المطورون العقاريون الذين تتعامل معهم PLACES في المكاتب الإدارية؟
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                نتعامل مع أغلب كبار المطورين في القاهرة، ومنهم SODIC، EMAAR، Mivida، Palm Hills، Hyde Park، MARAKEZ، Misr Italia، وغيرهم. ولسنا مرتبطين بمطور واحد، لذلك تنطلق توصياتنا من احتياجاتك، لا من محفظة وحدات مطلوب منا تسويقها.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border-b border-border/40 py-1">
              <AccordionTrigger className="text-base font-medium text-primary hover:text-accent hover:no-underline text-start">
                هل تساعد PLACES في شراء المكاتب وإيجارها؟
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                نعم، في الحالتين. معظم الشركات تستأجر مكتبها الأول ثم تشتري لاحقاً بعد أن تستقر، أما المستثمرون فعادة ما يشترون من البداية. ونساعدك في الحالتين، بما في ذلك المكاتب المطروحة من المطورين بنظام التقسيط، حيث يمكن أن تمتد فترة السداد من 4 إلى 8 سنوات.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="border-b border-border/40 py-1">
              <AccordionTrigger className="text-base font-medium text-primary hover:text-accent hover:no-underline text-start">
                ما الذي يجب مراجعته قبل توقيع عقد إيجار مكتب في مصر؟
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                خمسة أمور بالترتيب: (1) الترخيص، إداري أم تجاري، (2) إجمالي التكلفة، أي الإيجار مع رسوم الخدمات وحصة مواقف السيارات، (3) نسبة مواقف السيارات إلى المساحة مقارنة بحجم فريقك، (4) قواعد التشطيب وما يتحمله المالك، (5) بنود إنهاء العقد. وتتولى PLACES هذه المراجعة نيابة عنك لكل وحدة قبل التوقيع.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="py-1">
              <AccordionTrigger className="text-base font-medium text-primary hover:text-accent hover:no-underline text-start">
                ما الذي يميز PLACES عن الوسيط العقاري التقليدي؟
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                معظم الوسطاء يعرضون عليك ما لديهم من وحدات. أما نحن فنبدأ بفهم طريقة عمل شركتك، من حجم الفريق وخطة النمو وطبيعة العملاء والميزانية، ثم نطابق السوق مع هذه الاحتياجات. نحن مستشارون أولاً، ثم مسوقون للوحدات. الوحدة تأتي بعد الاستراتيجية.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-10">
        <div className="container mx-auto px-6 md:px-10">
          <div className="bg-primary rounded-3xl p-12 md:p-20 text-center">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
              تحدث مع PLACES
            </h2>
            <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              لست مستعداً للتصفح بعد؟ ناقش متطلبات مكتبك مع أحد مستشارينا.
            </p>
            <Link href={localHref("/contact", "ar")}>
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white px-6 h-12 text-base md:px-10 md:h-14 md:text-lg font-medium shadow-lg shadow-accent/30 transition-all hover:scale-105"
              >
                تحدث مع مستشار
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
