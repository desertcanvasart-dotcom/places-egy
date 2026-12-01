import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CornerSlideMagnet } from "@/components/magnets/CornerSlideMagnet";
import { Link } from "wouter";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { breadcrumbSchema, locationsCollectionSchema } from "@/lib/schema";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { useLang } from "@/lib/ui-text";
import { areaAr } from "@/lib/listing-text-ar";
import { AR_PAGE_META } from "@/lib/page-meta";
import { LOCATION_CONTENT } from "@/lib/location-content";
import { LOCATION_CONTENT_AR } from "@/lib/location-content-ar";

// Arabic twin /ar/locations (29 Nov).
const DESC_AR: Record<string, string> = {
  "new-cairo": "أسرع مناطق الأعمال نموًا في القاهرة: مجمعات مكتبية متميزة ومراكز أعمال وأنشط المشروعات الإدارية في مصر.",
  "sheikh-zayed": "محور متميز في غرب القاهرة بمشروعات تجارية راقية وقوة شرائية مرتفعة.",
  "6th-october": "من أكبر التجمعات السكانية في القاهرة: مولات كبيرة ومجمعات أعمال وحركة تجارية مرتفعة.",
  "downtown-cairo": "القلب التجاري التاريخي للقاهرة: أعمال راسخة ومحلات في مبانٍ تراثية وحركة يومية كثيفة.",
  sheraton: "محور تجاري استراتيجي يربط منطقة المطار بوسط المدينة، بمحلات خدمية ومكاتب.",
  maadi: "حي سكني راسخ يزداد فيه الطلب على المحلات والمطاعم والمساحات المكتبية المهنية.",
};
const LOCS_AR = {
  home: "الرئيسية",
  crumb: "المناطق",
  h1: "المناطق التي نغطيها",
  intro: "تعمل PLACES في أنشط مناطق الأعمال التجارية والإدارية في القاهرة، ولكل منطقة طبيعة طلب ومزيج مستأجرين وديناميكية استثمار خاصة بها.",
  stats: ["مناطق", "مشروع", "مطور"],
  ctaTitle: "لست متأكدًا أي منطقة تناسبك؟",
  ctaText: "أخبرنا بمتطلباتك وسنرشح لك المنطقة المناسبة.",
  ctaButton: "تحدث مع مستشار",
};

const LOCATIONS = [
  {
    name: "New Cairo",
    desc: "Cairo's fastest-growing business district — premium office parks, business hubs, and Egypt's most active administrative developments.",
    image: "/images/new-cairo.jpg",
    slug: "new-cairo",
  },
  {
    name: "Sheikh Zayed",
    desc: "A premium west Cairo corridor with luxury-leaning commercial developments and strong consumer spending.",
    image: "/images/Sheikh-zayed.jpg",
    slug: "sheikh-zayed",
  },
  {
    name: "6th October",
    desc: "One of Cairo's largest demographic catchments — large-scale malls, business parks, and high-volume retail.",
    image: "/images/6thoctober .jpg",
    slug: "6th-october",
  },
  {
    name: "Downtown Cairo",
    desc: "Cairo's historic commercial core — established businesses, heritage retail, and high daily footfall.",
    image: "/images/downtown-cairo.jpg",
    slug: "downtown-cairo",
  },
  {
    name: "Sheraton",
    desc: "A strategic commercial corridor connecting Cairo's airport district to the city center — service-oriented retail and offices.",
    image: "/images/sheraton.jpg",
    slug: "sheraton",
  },
  {
    name: "Maadi",
    desc: "An established residential district with growing demand for neighborhood retail, F&B, and professional office space.",
    image: "/images/Maadi.jpg",
    slug: "maadi",
  },
];

export default function Locations() {
  const { isAr, href: L } = useLang();
  const A = isAr ? LOCS_AR : null;
  useDocumentMeta(
    A
      ? AR_PAGE_META["/ar/locations"]
      : {
          title: "Office Locations Across Cairo | PLACES",
          description:
            "Admin offices for buy or rent across Cairo's six most active districts — New Cairo, Sheikh Zayed, 6th October, Downtown, Sheraton, and Maadi.",
          url: "https://places-egy.com/locations",
        },
  );
  const locations = A ? LOCATIONS.map((l) => ({ ...l, name: areaAr(l.slug), desc: DESC_AR[l.slug] ?? l.desc })) : LOCATIONS;

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background" lang={isAr ? "ar" : undefined}>
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: A ? A.home : "Home", url: L("/") },
          { name: A ? A.crumb : "Locations", url: L("/locations") },
        ])}
      />
      <SchemaMarkup
        schema={locationsCollectionSchema(
          locations.map((l) => ({ name: l.name, description: l.desc })),
        )}
      />
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-6">
        <div className="container mx-auto px-6 md:px-10">
          <h1 className="text-3xl md:text-[3.25rem] font-serif font-bold text-primary mb-4 leading-tight flex items-center gap-3">
            <span>{A ? A.h1 : "Locations we cover"}</span>
            <MapPin className="w-7 h-7 md:w-9 md:h-9 text-accent shrink-0" />
          </h1>
          <p className="text-lg text-muted-foreground">
            {A ? A.intro : "PLACES operates across Cairo's most active commercial and administrative districts — each with its own demand profile, tenant mix, and investment dynamics."}
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8">
        <div className="container mx-auto px-6 md:px-10">
          <div className="bg-secondary/60 rounded-2xl border border-border/40 p-7 md:p-10">
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-4xl md:text-5xl font-serif font-bold text-accent mb-1">6</p>
                <p className="text-xs text-primary/60 uppercase tracking-widest">{A ? A.stats[0] : "Districts"}</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-serif font-bold text-accent mb-1">150+</p>
                <p className="text-xs text-primary/60 uppercase tracking-widest">{A ? A.stats[1] : "Projects"}</p>
              </div>
              <div>
                {/* No listing counts (rule since 29 Nov): developers instead. */}
                <p className="text-4xl md:text-5xl font-serif font-bold text-accent mb-1">50+</p>
                <p className="text-xs text-primary/60 uppercase tracking-widest">{A ? A.stats[2] : "Developers"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All locations — 2 per row */}
      <section className="py-10">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-2 gap-6">
            {locations.map((loc) => (
              <a
                key={loc.slug}
                href={L(`/locations/${loc.slug}`)}
                className="group relative h-72 rounded-2xl overflow-hidden block hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <img
                  src={loc.image}
                  alt={loc.name}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/35 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-8">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    <h2 className="text-2xl font-serif font-bold text-white">{loc.name}</h2>
                  </div>
                  <p className="text-sm text-white/80 leading-relaxed">{loc.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Which district fits (1 Dec, redesigned): one dark band (site black,
          as on Why PLACES and /contact) that replaces both the plain table and
          the old "Not sure which location fits?" box. Heading + CTAs on one
          side, the six districts as rows with "best for / for investors" on
          the other. Text comes from each area guide (EN + AR). */}
      <section className="bg-primary text-white py-14 md:py-20 mt-6">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                {A ? "اختر المنطقة" : "Choosing a district"}
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-serif font-bold text-white leading-tight">
                {A ? "أي منطقة تناسب شركتك؟" : "Which district fits your company?"}
              </h2>
              <p className="mt-4 text-white/70 leading-relaxed">
                {A
                  ? "ابدأ بالمنطقة التي يسكن فيها فريقك ويصل إليها عملاؤك بسهولة، ثم قارن الأسعار. ونساعدك في الاختيار مجانًا عند الإيجار."
                  : "Start with where your team lives and your clients can reach, then compare prices. We'll help you choose, free when you're renting."}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={L("/contact")}
                  className="inline-flex h-11 items-center rounded-full bg-accent px-6 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition-colors hover:bg-accent/90"
                >
                  {A ? A.ctaButton : "Talk to an advisor"}
                </Link>
                <Link
                  href={L("/guides/office-rental-prices-cairo-2026")}
                  className="inline-flex h-11 items-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:border-white/60"
                >
                  {A ? "أسعار 2026 حسب المنطقة" : "2026 prices by district"}
                </Link>
              </div>
            </div>

            <ul className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
              {locations.map((loc, i) => {
                const c = A ? LOCATION_CONTENT_AR[loc.slug] : LOCATION_CONTENT[loc.slug];
                if (!c) return null;
                return (
                  <li key={loc.slug}>
                    <Link href={L(`/locations/${loc.slug}`)} className="group grid grid-cols-[auto_1fr_auto] items-start gap-4 md:gap-6 py-5 md:py-6">
                      <span className="pt-1 text-xs font-bold text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span className="min-w-0">
                        <span className="block font-serif text-xl md:text-2xl font-semibold text-white transition-colors group-hover:text-accent">
                          {loc.name}
                        </span>
                        <span className="mt-2 grid gap-1.5 text-sm md:grid-cols-2 md:gap-6">
                          <span className="text-white/70">
                            <span className="font-semibold text-accent">{A ? "مناسبة لـ " : "Best for "}</span>
                            {c.why.operators.headline}
                          </span>
                          <span className="text-white/70">
                            <span className="font-semibold text-accent">{A ? "للمستثمرين " : "For investors "}</span>
                            {c.why.investors.headline}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="mt-1.5 h-5 w-5 text-white/35 transition-all group-hover:text-accent group-hover:-translate-y-0.5 rtl:-scale-x-100" aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <Footer />
      <CornerSlideMagnet />
    </div>
  );
}
