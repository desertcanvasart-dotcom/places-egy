import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { COMPANY_PROFILE_DOWNLOAD_NAME, COMPANY_PROFILE_HREF } from "@/lib/company-profile";
import { Footer } from "@/components/layout/Footer";
import { CornerSlideMagnet } from "@/components/magnets/CornerSlideMagnet";
import { ClientsStrip } from "@/components/ClientsStrip";
import { ShieldCheck, TrendingUp, Users, Award, Building2, HeartHandshake, Download, MapPin, Handshake, FileCheck2, LineChart } from "lucide-react";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { aboutPageSchema, breadcrumbSchema } from "@/lib/schema";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { useLang } from "@/lib/ui-text";
import { AR_PAGE_META } from "@/lib/page-meta";

// Arabic twin /ar/why-places (29 Nov): same page, Arabic text. Team names stay
// as written; titles in Arabic.
const WHY_AR = {
  home: "الرئيسية",
  crumb: "لماذا PLACES",
  eyebrow: "عن PLACES",
  h1: "لماذا PLACES",
  about: [
    "PLACES شركة وساطة عقارية (بروكر) بخبرة عميقة في قطاع واحد: المكاتب الإدارية، بيعًا وإيجارًا واستشارة.",
    "ومن خلال معرفتنا القوية بالسوق وعلاقاتنا الواسعة في القطاع، نساعد المطورين والملاك والمستثمرين والمستأجرين على اتخاذ قرارات واثقة والحصول على أفضل الفرص المتاحة.",
  ],
  focusEyebrow: "تخصصنا",
  focusLine: "نتخصص في المكاتب الإدارية.",
  whoLabel: "نعمل مع",
  who: ["المطورين", "ملاك العقارات", "المستثمرين", "المستأجرين"],
  stepsTitle: "كيف نعمل معك",
  stepsCount: "5 خطوات",
  steps: [
    { label: "اختيار الموقع", desc: "تحديد الموقع المثالي لنشاطك." },
    { label: "تحديد العقار", desc: "إيجاد المباني والمساحات المكتبية المناسبة." },
    { label: "التفاوض", desc: "الحصول على أفضل الشروط الممكنة في كل صفقة." },
    { label: "مراجعة العقود", desc: "التأكد من أن الأوراق تحمي مصالحك." },
    { label: "الاستشارات الاستثمارية", desc: "توجيه استراتيجي لأداء الأصل على المدى الطويل." },
  ],
  missionEyebrow: "01 · مهمتنا",
  missionTitle: "نجعل قرار العقار أسهل",
  missionBefore:
    "تقديم خدمات عقارية متخصصة تركز بالكامل على المساحات الإدارية في كل قطاعات السوق. نقدم دعمًا كاملًا لتأمين المساحات المكتبية المناسبة من خلال ",
  missionLink: "الإيجار، حيث نمثل المستأجر",
  missionAfter:
    "، أو الشراء، سواء كان أصلًا مؤجرًا مدرًا للدخل أو وحدة شاغرة لها فرصة استثمارية. ومهمتنا ضمان كفاءة التشغيل مع تعظيم أداء الأصل وقيمته على المدى الطويل.",
  stats: ["عميل سعيد", "سنوات خبرة", "م² إداري مؤجر", "م² إداري مباع"],
  download: "تحميل ملف الشركة",
  pillarsEyebrow: "02 · ما يميزنا",
  pillarsTitle: "ست ركائز ووعد واحد",
  values: [
    { title: "خبرة موثوقة", desc: "سنوات من المعرفة العميقة بالسوق في أهم مناطق الأعمال في مصر." },
    { title: "رؤية استثمارية", desc: "توصيات مبنية على البيانات تساعدك على تعظيم العائد وتقليل المخاطر." },
    { title: "العميل أولًا", desc: "نضع احتياجات نشاطك في قلب كل قرار لنقدم حلولًا مصممة تناسب أهدافك." },
    { title: "شبكة علاقات متميزة", desc: "تثق بنا شركات رائدة مثل talabat وHenkel وBosch وACWA Power، مدعومين بعلاقات عميقة في السوق." },
    { title: "محفظة مختارة", desc: "عقارات منتقاة بعناية في أهم المواقع الاستراتيجية بالقاهرة وخارجها." },
    { title: "دعم متكامل", desc: "من أول بحث حتى إتمام الصفقة، نحن معك في كل خطوة." },
  ],
  teamEyebrow: "03 · الفريق",
  teamTitle: "الفريق وراء PLACES",
  teamLead: "مستشارون ووسطاء يعرفون سوق المكاتب الإدارية في مصر من البداية للنهاية.",
  titles: {
    "Co-Founder": "شريك مؤسس",
    "Senior Corporate Consultant": "مستشار أول لقطاع الشركات",
    "Senior Sales Consultant": "مستشار مبيعات أول",
    "Real Estate & Corporate Leasing Consultant": "مستشارة عقارية وإيجارات الشركات",
    "Corporate Consultant": "مستشار لقطاع الشركات",
    "Senior Sales": "مبيعات أول",
    "Real Estate Advisor": "مستشار عقاري",
  } as Record<string, string>,
  ctaTitle: "تريد رأينا في وضعك تحديدًا؟",
  ctaText: "احجز استشارة مجانية لمدة 15 دقيقة مع أحد مستشاري PLACES.",
  ctaButton: "تحدث معنا على واتساب",
  whatsapp: "مرحبًا، أود حجز استشارة لمدة 15 دقيقة مع أحد مستشاري PLACES.",
  schemaName: "لماذا PLACES",
};

const ABOUT_EN = [
  "PLACES is a commercial real estate brokerage with deep expertise in one focused sector: administrative office real estate — including sales, leasing, and consultancy.",
  "Through strong market knowledge and extensive industry relationships, we help developers, property owners, investors, and tenants make confident decisions and secure the best available opportunities.",
];
const WHO_EN = ["Developers", "Property owners", "Investors", "Tenants"];
const STEPS_EN = [
  { n: "01", icon: MapPin, label: "Site selection", desc: "Identifying the ideal location for your business." },
  { n: "02", icon: Building2, label: "Property identification", desc: "Sourcing the right buildings and office spaces." },
  { n: "03", icon: Handshake, label: "Negotiation", desc: "Securing the best possible terms on every deal." },
  { n: "04", icon: FileCheck2, label: "Contract review", desc: "Making sure paperwork protects your interests." },
  { n: "05", icon: LineChart, label: "Investment advisory", desc: "Strategic guidance for long-term asset performance." },
];

export default function WhyPlaces() {
  const { isAr, href: L } = useLang();
  const A = isAr ? WHY_AR : null;
  useDocumentMeta(
    A
      ? AR_PAGE_META["/ar/why-places"]
      : {
          title: "Why PLACES — Egypt's Administrative Office Real Estate Specialists",
          description:
            "Meet the team and mission behind PLACES — Egypt's specialized partner for administrative office real estate across Cairo, New Cairo, Sheikh Zayed, 6th October, Downtown, Sheraton, and Maadi.",
          url: "https://places-egy.com/why-places",
        },
  );
  const valuesEn = [
    {
      icon: ShieldCheck,
      title: "Trusted Expertise",
      desc: "Years of deep market knowledge across Egypt's most prestigious business districts.",
    },
    {
      icon: TrendingUp,
      title: "Investment Insight",
      desc: "Data-driven recommendations that help you maximize returns and minimize risk.",
    },
    {
      icon: Users,
      title: "Client-First Approach",
      desc: "We place your business needs at the core of every decision to ensure tailor-made solutions that align with your goals.",
    },
    {
      icon: Award,
      title: "Premium Network",
      desc: "Trusted by leading companies like talabat, Henkel, Bosch, and ACWA Power, backed by deep market relationships.",
    },
    {
      icon: Building2,
      title: "Curated Portfolio",
      desc: "Hand-picked properties across the most strategic locations in Cairo and beyond.",
    },
    {
      icon: HeartHandshake,
      title: "End-to-End Support",
      desc: "From initial search to final transaction — we're with you every step of the way.",
    },
  ];
  const values = A ? valuesEn.map((v, i) => ({ ...v, ...A.values[i] })) : valuesEn;

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background" lang={isAr ? "ar" : undefined}>
      <SchemaMarkup
        schema={breadcrumbSchema(
          A
            ? [
                { name: A.home, url: L("/") },
                { name: A.crumb, url: "/ar/why-places" },
              ]
            : [
                { name: "Home", url: "/" },
                { name: "Why PLACES", url: "/why-places" },
              ],
        )}
      />
      <SchemaMarkup
        schema={
          A
            ? { ...aboutPageSchema(), name: A.schemaName, url: "https://places-egy.com/ar/why-places", description: AR_PAGE_META["/ar/why-places"].description, inLanguage: "ar" }
            : aboutPageSchema()
        }
      />
      <Navbar />

      {/* Hero */}
      <section className="relative bg-secondary/30 pt-24 md:pt-32 pb-8 md:pb-10 overflow-hidden">
        <div className="relative z-10 container mx-auto px-4 text-center max-w-5xl">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent mb-5">
            {A ? A.eyebrow : "About PLACES"}
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary">
            {A ? A.h1 : "Why PLACES"}
          </h1>
        </div>
      </section>

      {/* About (30 Nov redesign): a dark statement panel (what we focus on,
          who we help) beside the five steps as a connected journey with
          icons. Logical properties (start/end) so Arabic mirrors itself. */}
      <section className="bg-secondary/30 pt-2 pb-16 md:pb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {/* Statement panel */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-3xl bg-primary text-white p-7 md:p-10 flex flex-col">
              <div aria-hidden className="pointer-events-none absolute -top-28 -end-28 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
              <div aria-hidden className="pointer-events-none absolute -bottom-32 -start-24 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
              <span className="relative text-xs font-bold uppercase tracking-widest text-accent">
                {A ? A.focusEyebrow : "Our focus"}
              </span>
              <p className="relative mt-4 text-2xl md:text-[2rem] font-serif font-bold leading-snug text-balance">
                {A ? A.focusLine : "We specialize in administrative offices."}
              </p>
              <div className="relative mt-6 space-y-4 text-[15px] md:text-base text-white/75 leading-relaxed">
                {(A ? A.about : ABOUT_EN).map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              <div className="relative mt-auto pt-8">
                <p className="text-xs text-white/50 mb-3">{A ? A.whoLabel : "Who we work with"}</p>
                <ul className="flex flex-wrap gap-2">
                  {(A ? A.who : WHO_EN).map((w) => (
                    <li key={w} className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs md:text-sm text-white/85">
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* The five steps, as one connected journey */}
            <div className="lg:col-span-7 flex flex-col rounded-3xl bg-background border border-border/50 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.25)] p-6 md:p-9">
              <div className="flex items-baseline justify-between gap-4 mb-7">
                <h2 className="text-xl md:text-2xl font-serif font-bold text-primary">
                  {A ? A.stepsTitle : "How we work with you"}
                </h2>
                <span className="text-xs font-semibold text-accent shrink-0">{A ? A.stepsCount : "5 steps"}</span>
              </div>
              <ol className="flex flex-1 flex-col">
                {STEPS_EN.map((item, i) => (A ? { ...item, ...A.steps[i] } : item)).map((item, i, all) => (
                  <li key={item.n} className="group relative flex gap-4 md:gap-5 pb-6 last:pb-0 lg:flex-1 lg:last:flex-none">
                    {i < all.length - 1 && (
                      <span aria-hidden className="absolute start-5 top-12 bottom-1 w-px bg-gradient-to-b from-accent/40 to-border" />
                    )}
                    <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent ring-4 ring-background transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                      <item.icon className="h-[18px] w-[18px]" aria-hidden />
                    </span>
                    <div className="flex-1 pt-1">
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-xs font-bold text-accent/70 tabular-nums">{item.n}</span>
                        <h3 className="text-base md:text-lg font-serif font-semibold text-primary leading-tight">{item.label}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed mt-1">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link
                href={L("/guides/how-to-choose-office-broker-egypt")}
                className="mt-6 inline-block text-sm font-semibold text-accent hover:underline"
              >
                {A ? "كيف تختار شركة بروكر عقارات للمكاتب في مصر ←" : "How to choose an office real estate broker in Egypt →"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission + Stats */}
      <section className="bg-secondary/30 pb-4">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-accent" />
              <span className="text-xs font-bold uppercase tracking-widest text-accent">{A ? A.missionEyebrow : "01 · The Mission"}</span>
              <span className="h-px w-8 bg-accent" />
            </div>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary mb-5">
              {A ? A.missionTitle : "Making real estate effortless"}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-5xl mx-auto text-start">
              {A ? (
                <>
                  {A.missionBefore}
                  <Link href={L("/services/tenant-representation")} className="text-accent font-medium hover:underline">{A.missionLink}</Link>
                  {A.missionAfter}
                </>
              ) : (
                <>
              To provide specialized real estate services focused entirely on
              administrative spaces across all sectors of the market. We offer
              full support in securing suitable office spaces through{" "}
              <Link href="/services/tenant-representation" className="text-accent font-medium hover:underline">leasing, where we represent the tenant</Link>, or
              acquisition — whether for income-generating leased assets or
              vacant properties with investment potential. Our mission is to
              ensure efficient operations while maximizing long-term asset
              performance and value.
                </>
              )}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 text-center pt-10 border-t border-border/40">
            <div>
              <p className="text-3xl md:text-5xl font-serif font-bold text-accent mb-1">500+</p>
              <p className="text-xs text-primary/60 uppercase tracking-widest">{A ? A.stats[0] : "Happy clients"}</p>
            </div>
            <div>
              <p className="text-3xl md:text-5xl font-serif font-bold text-accent mb-1">3+</p>
              <p className="text-xs text-primary/60 uppercase tracking-widest">{A ? A.stats[1] : "Years experience"}</p>
            </div>
            <div>
              <p className="text-3xl md:text-5xl font-serif font-bold text-accent mb-1">250K</p>
              <p className="text-xs text-primary/60 uppercase tracking-widest">{A ? A.stats[2] : "Admin sqm leased"}</p>
            </div>
            <div>
              <p className="text-3xl md:text-5xl font-serif font-bold text-accent mb-1">100K</p>
              <p className="text-xs text-primary/60 uppercase tracking-widest">{A ? A.stats[3] : "Admin sqm sold"}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Customers — same client logo wall as the homepage */}
      <ClientsStrip />

      {/* Values Grid */}
      <section className="pt-2 pb-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <a
              href={COMPANY_PROFILE_HREF}
              download={COMPANY_PROFILE_DOWNLOAD_NAME}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-bold uppercase tracking-widest text-accent-foreground transition-colors hover:bg-accent/90"
            >
              <Download className="h-4 w-4" />
              {A ? A.download : "Download Company Profile"}
            </a>
          </div>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-accent" />
              <span className="text-xs font-bold uppercase tracking-widest text-accent">{A ? A.pillarsEyebrow : "02 · What Sets Us Apart"}</span>
              <span className="h-px w-8 bg-accent" />
            </div>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary mb-4">
              {A ? A.pillarsTitle : "Six pillars, one promise"}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((value, i) => (
              <div
                key={i}
                className="bg-background p-5 rounded-xl border border-border/60 hover:shadow-lg hover:border-accent/50 transition-all duration-300 group"
              >
                <div className="w-11 h-11 bg-primary/5 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                  <value.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif font-bold mb-2 text-primary">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-secondary/30 pt-20 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-accent" />
              <span className="text-xs font-bold uppercase tracking-widest text-accent">{A ? A.teamEyebrow : "03 · The Team"}</span>
              <span className="h-px w-8 bg-accent" />
            </div>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary mb-4">
              {A ? A.teamTitle : "The people behind PLACES"}
            </h2>
            <p className="text-muted-foreground mx-auto md:whitespace-nowrap">
              {A ? A.teamLead : "Advisors and brokers with end-to-end knowledge of Egypt's administrative real estate market."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {[
              // Founders
              { name: "Ahmed Eslam", title: "Co-Founder", image: "/images/optimized/why-places/Ahmed Eslam.JPG" },
              { name: "Mohamed Safwat", title: "Co-Founder", image: "/images/optimized/why-places/Mohamed Safwat .JPG", objectPosition: "center 25%" },
              // Senior leadership
              { name: "Omar Gamal", title: "Senior Corporate Consultant", image: "/images/optimized/why-places/Omar Gamal.JPG", objectPosition: "center 25%" },
              // Senior consultants
              { name: "Abdelrhman Younis", title: "Senior Corporate Consultant", image: "/images/optimized/why-places/Abdelrahman Younes.JPG" },
              { name: "Ahmed Ali", title: "Senior Corporate Consultant", image: "/images/optimized/why-places/Ahmed Ali.JPG" },
              { name: "Ibrahim Samir", title: "Senior Corporate Consultant", image: "/images/optimized/why-places/Ebrahim Samir .jpeg" },
              { name: "Mohamed Mohsen", title: "Senior Corporate Consultant", image: "/images/optimized/why-places/Mohamed Mohsen .JPG" },
              { name: "Mostafa Ezzat", title: "Senior Corporate Consultant", image: "/images/optimized/why-places/Mostafa Ezzat.JPG" },
              { name: "Abdallah Sleem", title: "Senior Corporate Consultant", image: "/images/optimized/why-places/Abdallah Sleem - senior corporate consultant _ 4  transactions - Celebrating exceptional performance and commitment throughout 2025..JPG" },
              { name: "Youssef Safwat", title: "Senior Corporate Consultant", image: "/images/optimized/why-places/Youssef Safwa.JPG" },
              { name: "Mohamed Eid", title: "Senior Corporate Consultant", image: "/images/optimized/why-places/Mohamed Eid.JPG" },
              // Consultants
              { name: "Ahmed Khaled", title: "Senior Sales Consultant", image: "/images/optimized/why-places/Ahmed Khaled .JPG" },
              { name: "Dalia Ramadan", title: "Real Estate & Corporate Leasing Consultant", image: "/images/optimized/why-places/Dalia Ramadan.jpeg" },
              { name: "Youssef Hosny", title: "Corporate Consultant", image: "/images/optimized/why-places/Youssef Hussni.JPG" },
              { name: "Mohamed Sami", title: "Corporate Consultant", image: "/images/optimized/why-places/Mohamed Sami.JPG" },
              { name: "Ahmed Amr", title: "Corporate Consultant", image: "/images/optimized/why-places/Ahmed Amr .JPG" },
              { name: "Anas Harirah", title: "Corporate Consultant", image: "/images/optimized/why-places/Anas Harira.JPG" },
              { name: "Abdelrhman Salah", title: "Corporate Consultant", image: "/images/optimized/why-places/Abdelrahman Salah .JPG" },
              { name: "Ahmed Medhat", title: "Corporate Consultant", image: "/images/optimized/why-places/Ahmed Medhat.JPG" },
              { name: "Zeyad Medhat", title: "Senior Sales", image: "/images/optimized/why-places/Zeyad Medhat .JPG" },
              { name: "Mohamed Khaled", title: "Real Estate Advisor", image: "/images/optimized/why-places/Mohamed Khaled.JPG" },
            ].map((member, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-full aspect-square rounded-2xl overflow-hidden bg-primary/5 mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                    style={member.objectPosition ? { objectPosition: member.objectPosition } : undefined}
                  />
                </div>
                <h3 className="text-base font-serif font-bold text-primary mb-1 leading-tight">
                  {member.name}
                </h3>
                <p className="text-xs text-muted-foreground leading-snug">
                  {A ? A.titles[member.title] ?? member.title : member.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation CTA — compact card with a left accent stripe and a
          horizontal copy/button layout. */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-xl border border-border/60 border-s-4 border-s-accent bg-background p-6 md:py-5 md:px-7">
            <div>
              <h3 className="text-lg md:text-xl font-serif font-bold text-primary mb-1">
                {A ? A.ctaTitle : "Want our take on your specific situation?"}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {A ? A.ctaText : "Book a free 15-minute consultation with a PLACES advisor."}
              </p>
            </div>
            <a
              href={A ? `https://wa.me/201063618217?text=${encodeURIComponent(A.whatsapp)}` : "https://wa.me/201063618217?text=Hi%2C%20I%27d%20like%20to%20book%20a%2015-minute%20consultation%20with%20a%20PLACES%20advisor."}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center h-11 px-6 rounded-full bg-accent text-white text-sm font-medium hover:bg-accent/90 transition-colors"
            >
              {A ? A.ctaButton : "Talk to us on WhatsApp"}
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <CornerSlideMagnet />
    </div>
  );
}
