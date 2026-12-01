import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CornerSlideMagnet } from "@/components/magnets/CornerSlideMagnet";
import { Phone, MessageCircle, Mail, Clock, BadgeCheck, Building2, ArrowUpRight, ArrowRight, Search, BookOpen, HelpCircle } from "lucide-react";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { breadcrumbSchema, contactPageSchema } from "@/lib/schema";
import { trackEvent } from "@/lib/analytics";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { LeadForm } from "@/components/LeadForm";
import { useLang } from "@/lib/ui-text";
import { hasArabicTwin } from "@/lib/i18n";
import { AR_PAGE_META } from "@/lib/page-meta";

// Arabic twin /ar/contact (29 Nov): same page, Arabic text.
const CONTACT_AR = {
  home: "الرئيسية",
  crumb: "تواصل معنا",
  eyebrow: "تواصل مع PLACES",
  h1: "لنجد المكتب المناسب لشركتك",
  trust1: "نرد عليك غالبًا في اليوم نفسه",
  trust2Before: "الخدمة مجانية للشركات التي تستأجر مكتبًا، فالمالك يدفع أتعابنا (",
  trust2Link: "الوسيط العقاري للشركات",
  trust2After: ")",
  trust3: "مكاتب إدارية فقط، في ست مناطق أعمال بالقاهرة",
  quickTitle: "تفضل الحديث الآن؟",
  quickNote: "تواصل مع مستشار مباشرةً.",
  whatsappValue: "أسرع رد",
  browseText: "إيجار وبيع في المناطق الست",
  guideTitle: "كيف تختار شركة بروكر عقارات",
  guideText: "من يدفع، وماذا تسأل، وعلامات التحذير",
  guidesTitle: "أدلة المكاتب الإدارية",
  guidesText: "الأسعار والمساحة والتشطيب",
  lead: "أخبرنا بما تحتاجه، وسيعود إليك أحد مستشاري PLACES بقائمة مختصرة من المكاتب المناسبة، غالبًا في اليوم نفسه.",
  repBefore: "تبحث عن مكتب للإيجار؟ خدمة ",
  repLink: "الوسيط العقاري للشركات",
  repAfter: " مجانية للمستأجرين.",
  talkTitle: "تحدث مع مستشار",
  talkText: "لديك متطلبات محددة أو تحتاج إلى توجيه؟ سيعود إليك فريقنا خلال ساعات قليلة.",
  call: "اتصل بنا",
  whatsapp: "واتساب",
  email: "راسلنا بالبريد",
  selfTitle: "لست مستعدًا للحديث بعد؟",
  selfText: "تصفح أولًا، وسنكون هنا عندما تكون مستعدًا.",
  browse: "تصفح المكاتب المتاحة",
  faqs: "اقرأ الأسئلة الشائعة",
  formTitle: "أرسل لنا متطلباتك",
  formText: "المنطقة والمساحة والميزانية وموعد الانتقال تكفي للبداية، وسنرد عليك بقائمة مختصرة من الوحدات المتاحة.",
  submit: "أرسل متطلباتي",
  successTitle: "شكرًا، وصلتنا رسالتك.",
  successBody: "سيتواصل معك أحد مستشاري PLACES قريبًا بوحدات تناسبك. للأمور العاجلة، راسلنا على واتساب.",
  messageLabel: "ما الذي تبحث عنه؟",
  messagePlaceholder: "مثال: 200-300 م²، متشطب، إيجار، ميزانية 250 ألف ج.م شهريًا، الانتقال قبل مارس",
  whatsappText: "مرحبًا، أود معرفة المزيد عن PLACES والوحدات المتاحة.",
  schemaName: "تواصل مع PLACES",
};

const PHONE = "01063618217";
const PHONE_DISPLAY = "+20 106 361 8217";
const EMAIL = "admin@places-egy.com";

export default function Contact() {
  const { isAr, href: L } = useLang();
  const A = isAr ? CONTACT_AR : null;
  useDocumentMeta(
    A
      ? AR_PAGE_META["/ar/contact"]
      : {
          title: "Contact PLACES — Talk to an Office Real Estate Advisor",
          description:
            "Get in touch with PLACES for office leasing, sales, or investment advice across Egypt. Direct line, WhatsApp, or Calendly — same-day response.",
          url: "https://places-egy.com/contact",
        },
  );
  // Arabic "Browse": Arabic listings once live, the Arabic rent hub until then.
  const browseHref = isAr && !hasArabicTwin("/listings") ? L("/rent") : L("/listings");

  const whatsappMessage = encodeURIComponent(A ? A.whatsappText : "Hi, I'd like to learn more about PLACES and your available properties.");
  const handleCallClick = () => trackEvent("call_click", { source: "contact_page" });
  const handleWhatsappClick = () => trackEvent("whatsapp_click", { source: "contact_page" });
  const handleEmailClick = () =>
    trackEvent("outbound_click", { channel: "email", source: "contact_page" });

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background" lang={isAr ? "ar" : undefined}>
      <SchemaMarkup
        schema={breadcrumbSchema(
          A
            ? [
                { name: A.home, url: L("/") },
                { name: A.crumb, url: "/ar/contact" },
              ]
            : [
                { name: "Home", url: "/" },
                { name: "Contact", url: "/contact" },
              ],
        )}
      />
      <SchemaMarkup
        schema={
          A
            ? { ...contactPageSchema(), name: A.schemaName, url: "https://places-egy.com/ar/contact", inLanguage: "ar" }
            : contactPageSchema()
        }
      />
      <Navbar />

      <main className="flex-1">
        {/* Contact page redesign (1 Dec): one clear primary action (the brief
            form) in a cream hero (site style) with trust points beside it; then one row of
            matching quick-contact cards; then what happens next; then the
            self-serve links. Logical start/end so Arabic mirrors itself. */}
        <section className="bg-secondary/30 pt-28 md:pt-36 pb-14 md:pb-20">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-6 lg:pt-4">
                <span className="text-xs font-bold uppercase tracking-widest text-accent">
                  {A ? A.eyebrow : "Contact PLACES"}
                </span>
                <h1 className="mt-4 text-3xl md:text-5xl font-serif font-bold leading-tight text-balance text-primary">
                  {A ? A.h1 : "Let's find the right office for your company"}
                </h1>
                <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
                  {A ? A.lead : "Tell us what you need and a PLACES advisor will come back with a shortlist of offices that fit, usually the same day."}
                </p>
                <ul className="mt-8 space-y-4">
                  {[
                    { icon: Clock, text: A ? A.trust1 : "A reply usually the same day" },
                    {
                      icon: BadgeCheck,
                      text: (
                        <>
                          {A ? A.trust2Before : "Free for companies renting an office, the landlord pays our fee ("}
                          <Link href={L("/services/tenant-representation")} className="text-accent font-medium hover:underline">
                            {A ? A.trust2Link : "tenant representation"}
                          </Link>
                          {A ? A.trust2After : ")"}
                        </>
                      ),
                    },
                    { icon: Building2, text: A ? A.trust3 : "Offices only, across six Cairo business districts" },
                  ].map((t, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                        <t.icon className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="text-[15px] text-primary/80 leading-relaxed pt-1">{t.text}</span>
                    </li>
                  ))}
                </ul>

                {/* Talk now: three colour-coded buttons (was a separate row of boxes). */}
                <div className="mt-9 border-t border-primary/10 pt-6">
                  <p className="text-sm font-semibold text-primary mb-3">{A ? A.quickTitle : "Prefer to talk now?"}</p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={`https://wa.me/2${PHONE}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleWhatsappClick}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1fb855]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden /> {A ? A.whatsapp : "WhatsApp"}
                    </a>
                    <a
                      href={`tel:+2${PHONE}`}
                      onClick={handleCallClick}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
                    >
                      <Phone className="h-4 w-4" aria-hidden /> <bdi dir="ltr">{PHONE_DISPLAY}</bdi>
                    </a>
                    <a
                      href={`mailto:${EMAIL}`}
                      onClick={handleEmailClick}
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-primary/20 px-5 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
                    >
                      <Mail className="h-4 w-4" aria-hidden /> {A ? A.email : "Email us"}
                    </a>
                  </div>
                </div>
              </div>

              {/* Primary action: the brief. Many company tenants won't call or
                  WhatsApp a broker cold but will send a brief. Same leads
                  table, admin notification and welcome email as other forms. */}
              <div id="requirements" className="lg:col-span-6 rounded-3xl border border-border/50 bg-white text-primary p-6 md:p-8 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.25)]">
                <h2 className="text-xl md:text-2xl font-serif font-bold">
                  {A ? A.formTitle : "Send us your requirements"}
                </h2>
                <p className="mt-2 mb-6 text-sm text-muted-foreground leading-relaxed">
                  {A ? A.formText : "Area, size, budget and move-in date are enough to start. We reply with a shortlist of available units."}
                </p>
                {A ? (
                  <LeadForm
                    leadSource="contact_page"
                    submitLabel={A.submit}
                    successTitle={A.successTitle}
                    successBody={A.successBody}
                    messageLabel={A.messageLabel}
                    messagePlaceholder={A.messagePlaceholder}
                  />
                ) : (
                  <LeadForm
                    leadSource="contact_page"
                    submitLabel="Send my requirements"
                    successTitle="Thanks, we've got it."
                    successBody="A PLACES advisor will contact you shortly with matching units. For anything urgent, WhatsApp us."
                    messageLabel="What are you looking for?"
                    messagePlaceholder="e.g. 200–300 m², finished, rent, budget 250K EGP/month, move in by March"
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* What happens next: dark band (site black) with a connected 1-2-3
            timeline, to break up the cream and avoid another row of boxes. */}
        <section className="bg-primary text-white py-14 md:py-20">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">{A ? "خطوات العمل" : "How it works"}</span>
            <h2 className="mt-3 text-2xl md:text-4xl font-serif font-bold text-white">
              {A ? "ماذا يحدث بعد أن تتواصل معنا؟" : "What happens after you get in touch"}
            </h2>
            <ol className="relative mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
              <div aria-hidden className="hidden md:block absolute top-5 start-5 end-[calc(33%-1.25rem)] h-px bg-gradient-to-r from-accent/70 to-white/10 rtl:bg-gradient-to-l" />
              {(A
                ? [
                    { t: "قائمة مختصرة", d: "يرد عليك أحد مستشارينا، غالبًا في اليوم نفسه، بوحدات مناسبة من السوق كله، لا من عروضنا فقط." },
                    { t: "معاينات", d: "نرتب المعاينات في المواعيد التي تناسبك، ونقارن الأسعار ورسوم الخدمات وحالة التشطيب جنبًا إلى جنب." },
                    { t: "تفاوض ومراجعة العقد", d: "نتفاوض على الشروط في صفك ونراجع العقد قبل التوقيع، ثم نساعدك في الاستلام والتشطيب." },
                  ]
                : [
                    { t: "A shortlist", d: "An advisor replies, usually the same day, with suitable units from across the market, not just our own listings." },
                    { t: "Viewings", d: "We arrange viewings at times that suit you and compare prices, service charges and fit-out condition side by side." },
                    { t: "Negotiation and lease review", d: "We negotiate the terms on your side and review the contract before you sign, then help with handover and fit-out." },
                  ]
              ).map((st, i) => (
                <li key={st.t} className="relative">
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-bold text-white tabular-nums ring-8 ring-primary">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-white">{st.t}</h3>
                  <p className="mt-2 text-[15px] text-white/70 leading-relaxed max-w-sm">{st.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Not ready to talk: self-serve links */}
        <section className="container mx-auto px-4 md:px-6 max-w-6xl py-12 md:py-16">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-2">
            {A ? A.selfTitle : "Not ready to talk yet?"}
          </h2>
          <p className="text-muted-foreground mb-6">{A ? A.selfText : "Look around first. We'll be here when you're ready."}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
            {[
              { href: browseHref, icon: Search, title: A ? A.browse : "Browse available offices", text: A ? A.browseText : "Rent and sale, all six districts" },
              { href: L("/guides/how-to-choose-office-broker-egypt"), icon: BookOpen, title: A ? A.guideTitle : "How to choose an office broker", text: A ? A.guideText : "Who pays, what to ask, red flags" },
              A
                ? { href: L("/guides"), icon: HelpCircle, title: A.guidesTitle, text: A.guidesText }
                : { href: "/faqs", icon: HelpCircle, title: "Read the FAQs", text: "Renting, buying and investing" },
            ].map((c) => (
              <Link
                key={c.title}
                href={c.href}
                className="group flex items-start gap-4 border-t-2 border-primary pt-5 transition-colors hover:border-accent"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <c.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-lg font-semibold text-primary group-hover:text-accent transition-colors">{c.title}</span>
                  <span className="block text-sm text-muted-foreground">{c.text}</span>
                </span>
                <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 text-primary/40 transition-transform group-hover:translate-x-1 group-hover:text-accent rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      {!isAr && <CornerSlideMagnet />}
    </div>
  );
}
