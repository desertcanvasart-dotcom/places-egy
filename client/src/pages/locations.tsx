import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CornerSlideMagnet } from "@/components/magnets/CornerSlideMagnet";
import { Link } from "wouter";
import { ArrowRight, MapPin } from "lucide-react";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { breadcrumbSchema, locationsCollectionSchema } from "@/lib/schema";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { useLang } from "@/lib/ui-text";
import { areaAr } from "@/lib/listing-text-ar";
import { AR_PAGE_META, STATIC_PAGE_META } from "@/lib/page-meta";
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
  h1: "مناطق المكاتب الإدارية في القاهرة",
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
      : STATIC_PAGE_META["/locations"],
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

      {/* Hero (1 Dec): split. Heading, intro and stats (no box, numbers kept
          left-to-right so Arabic shows "50+") on one side; a collage of three
          district photos on the other, tying the top to the zigzag below. */}
      <section className="pt-28 md:pt-36 pb-14 md:pb-20">
        <div className="container mx-auto px-6 md:px-10 max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent">
                <MapPin className="h-4 w-4" aria-hidden />
                {A ? "مناطق الأعمال في القاهرة" : "Cairo's business districts"}
              </span>
              <h1 className="mt-4 text-4xl md:text-[3.25rem] font-serif font-bold text-primary leading-tight text-balance">
                {A ? A.h1 : "Office locations across Cairo"}
              </h1>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-xl">
                {A ? A.intro : "PLACES operates across Cairo's most active commercial and administrative districts — each with its own demand profile, tenant mix, and investment dynamics."}
              </p>
              <div className="mt-10 grid grid-cols-3 divide-x divide-border/70 rtl:divide-x-reverse border-y border-border/70 py-6">
                {[
                  { n: "6", l: A ? A.stats[0] : "Districts" },
                  { n: "150+", l: A ? A.stats[1] : "Projects" },
                  // No listing counts (rule since 29 Nov): developers instead.
                  { n: "50+", l: A ? A.stats[2] : "Developers" },
                ].map((st, i) => (
                  <div key={st.l} className={i === 0 ? "pe-4" : "px-4"}>
                    <p className="font-serif text-4xl md:text-5xl font-bold text-accent leading-none" dir="ltr">{st.n}</p>
                    <p className="mt-2 text-sm text-primary/60">{st.l}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 grid-rows-2 gap-3 md:gap-4 h-80 md:h-[28rem]">
              {[4, 3, 5].map((idx, k) => {
                const loc = locations[idx];
                return (
                  <a
                    key={loc.slug}
                    href={L(`/locations/${loc.slug}`)}
                    className={`group relative overflow-hidden rounded-3xl ${k === 0 ? "row-span-2" : ""}`}
                  >
                    <img
                      src={loc.image}
                      alt={loc.name}
                      loading={k === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-primary/55 via-transparent to-transparent" />
                    <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-primary shadow">
                      <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden />
                      {loc.name}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* All locations (1 Dec, zigzag): one district per row, photo on one
          side and its details on the other, swapping sides every row
          (mirrors automatically in Arabic). Details come from each area
          guide: headline figure, "best for", "for investors". */}
      <section className="pb-14 md:pb-20">
        <div className="container mx-auto px-6 md:px-10 max-w-7xl">
          {/* Lead-in between the hero and the rows (4 Dec). */}
          <div className="mb-10 md:mb-14 border-t border-border/70 pt-10 md:pt-14">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary">
              {A ? "قارن بين مناطق المكاتب في القاهرة" : "Compare Cairo's office districts"}
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
              {A
                ? "لكل منطقة طابعها: من يناسبها، وما الذي يجذب المستثمرين إليها. افتح دليل أي منطقة لترى مشروعاتها وأسعارها."
                : "Each district has its own character: who it suits and what draws investors. Open any area guide for its projects and prices."}
            </p>
          </div>
          <div className="space-y-14 md:space-y-24">
          {locations.map((loc, i) => {
            const c = A ? LOCATION_CONTENT_AR[loc.slug] : LOCATION_CONTENT[loc.slug];
            const flip = i % 2 === 1;
            return (
              <article key={loc.slug} className="grid items-center gap-7 md:grid-cols-2 md:gap-14 lg:gap-24">
                <a
                  href={L(`/locations/${loc.slug}`)}
                  className={`group relative block h-64 md:h-[24rem] overflow-hidden rounded-3xl ${flip ? "md:order-2" : ""}`}
                  aria-label={loc.name}
                >
                  <img
                    src={loc.image}
                    alt={loc.name}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-primary/50 via-transparent to-transparent" />
                  {c && (
                    <div className="absolute bottom-4 start-4 rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur max-w-[85%]">
                      <span className="block font-serif text-2xl font-bold text-accent leading-none" dir={/^[\d.,–-]+[+%]?$/.test(c.why.operators.stat) ? "ltr" : undefined}>
                        {c.why.operators.stat}
                      </span>
                      <span className="mt-1 block text-xs text-primary/70 leading-snug">{c.why.operators.statLabel}</span>
                    </div>
                  )}
                </a>

                <div className={`max-w-lg ${flip ? "md:order-1" : ""}`}>
                  <span className="text-xs font-bold text-accent tabular-nums tracking-widest">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-3 flex items-center gap-2 text-3xl md:text-4xl font-serif font-bold text-primary">
                    <MapPin className="h-6 w-6 text-accent shrink-0" aria-hidden />
                    {loc.name}
                  </h2>
                  <p className="mt-4 text-[17px] text-muted-foreground leading-relaxed">{loc.desc}</p>
                  {c && (
                    <dl className="mt-7 grid gap-5 sm:grid-cols-2 border-t border-border/60 pt-6">
                      <div>
                        <dt className="text-xs font-semibold text-accent">{A ? "مناسبة لـ" : "Best for"}</dt>
                        <dd className="mt-1 text-sm text-primary/85 leading-snug">{c.why.operators.headline}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-accent">{A ? "للمستثمرين" : "For investors"}</dt>
                        <dd className="mt-1 text-sm text-primary/85 leading-snug">{c.why.investors.headline}</dd>
                      </div>
                    </dl>
                  )}
                  <a
                    href={L(`/locations/${loc.slug}`)}
                    className="group mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-accent"
                  >
                    {A ? `دليل ${loc.name}` : `Explore ${loc.name}`}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
                  </a>
                </div>
              </article>
            );
          })}
          </div>
        </div>
      </section>

      {/* Not sure which district (1 Dec, v3): a short light call-to-action
          in the site's cream card style. The photo cards above already
          describe each district, and a dark band here read as part of the
          footer. */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-6 md:px-10 max-w-7xl">
          <div className="flex flex-col gap-6 rounded-3xl border border-border/40 bg-secondary/60 p-7 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">
                {A ? A.ctaTitle : "Not sure which district fits?"}
              </h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                {A
                  ? "أخبرنا أين يسكن فريقك وأين عملاؤك، ونقترح عليك المنطقة المناسبة، مجانًا عند الإيجار."
                  : "Tell us where your team lives and where your clients are. We'll suggest the right district, free when you're renting."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href={L("/contact")}
                className="inline-flex h-12 items-center rounded-full bg-accent px-7 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition-colors hover:bg-accent/90"
              >
                {A ? A.ctaButton : "Talk to an advisor"}
              </Link>
              <Link
                href={L("/guides/office-rental-prices-cairo-2026")}
                className="inline-flex h-12 items-center rounded-full border border-primary/20 px-7 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
              >
                {A ? "أسعار 2026 حسب المنطقة" : "2026 prices by district"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <CornerSlideMagnet />
    </div>
  );
}
