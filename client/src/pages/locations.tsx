import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CornerSlideMagnet } from "@/components/magnets/CornerSlideMagnet";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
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
  stats: ["مناطق", "مشروع", "وحدة معروضة"],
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
                <p className="text-4xl md:text-5xl font-serif font-bold text-accent mb-1">1000+</p>
                <p className="text-xs text-primary/60 uppercase tracking-widest">{A ? A.stats[2] : "Listings"}</p>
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

      {/* Compare the districts (1 Dec): one table built from each area guide's
          "who it suits" and "for investors" lines, so the hub answers "which
          district?" on its own (it was a thin list of cards). */}
      <section className="pb-4 pt-6">
        <div className="container mx-auto px-6 md:px-10">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-3">
            {A ? "مقارنة بين مناطق الأعمال في القاهرة" : "Compare Cairo's business districts"}
          </h2>
          <p className="text-muted-foreground max-w-3xl mb-6 leading-relaxed">
            {A
              ? "لكل منطقة طابعها، فالتجمع الخامس هو أنشط سوق للمكاتب، والشيخ زايد و6 أكتوبر تقدمان مساحات أوسع غرب القاهرة، ووسط البلد وشيراتون والمعادي عناوين راسخة. ابدأ بالمنطقة التي يسكن فيها فريقك ويصل إليها عملاؤك بسهولة، ثم قارن الأسعار."
              : "Each district has its own character. New Cairo is the most active office market, Sheikh Zayed and 6th October offer larger floors in west Cairo, and Downtown, Sheraton and Maadi are established addresses. Start with where your team lives and your clients can reach, then compare prices."}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-border/50 bg-white">
            <table className="w-full text-sm text-start">
              <thead className="bg-secondary/40 text-primary">
                <tr>
                  <th className="px-4 py-3 text-start font-semibold">{A ? "المنطقة" : "District"}</th>
                  <th className="px-4 py-3 text-start font-semibold">{A ? "لمن تناسب" : "Who it suits"}</th>
                  <th className="px-4 py-3 text-start font-semibold">{A ? "للمستثمرين" : "For investors"}</th>
                </tr>
              </thead>
              <tbody>
                {locations.map((loc) => {
                  const c = A ? LOCATION_CONTENT_AR[loc.slug] : LOCATION_CONTENT[loc.slug];
                  if (!c) return null;
                  return (
                    <tr key={loc.slug} className="border-t border-border/40 align-top">
                      <td className="px-4 py-3 font-semibold text-primary whitespace-nowrap">
                        <Link href={L(`/locations/${loc.slug}`)} className="hover:text-accent">{loc.name}</Link>
                      </td>
                      <td className="px-4 py-3 text-primary/80">{c.why.operators.headline}</td>
                      <td className="px-4 py-3 text-primary/80">{c.why.investors.headline}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground mt-5">
            {A ? "قارن الإيجارات في " : "Compare rents in "}
            <Link href={L("/guides/office-rental-prices-cairo-2026")} className="text-accent font-semibold hover:underline">
              {A ? "أسعار إيجار المكاتب 2026 حسب المنطقة" : "Cairo office rental prices 2026 by district"}
            </Link>
            {A ? "، أو اقرأ " : ", or read "}
            <Link href={L("/guides/how-to-choose-office-broker-egypt")} className="text-accent font-semibold hover:underline">
              {A ? "كيف تختار شركة بروكر عقارات للمكاتب" : "how to choose an office real estate broker"}
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10">
        <div className="container mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-10 border-t border-border/40">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-2">
                {A ? A.ctaTitle : "Not sure which location fits?"}
              </h2>
              <p className="text-muted-foreground">
                {A ? A.ctaText : "Tell us your requirements and we'll recommend the right district."}
              </p>
            </div>
            <Link href={L("/contact")}>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white px-8 h-12 text-base font-medium shadow-lg shadow-accent/30 transition-all hover:scale-105 shrink-0">
                {A ? A.ctaButton : "Talk to an advisor"}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <CornerSlideMagnet />
    </div>
  );
}
