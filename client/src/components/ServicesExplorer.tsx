import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Handshake, Building2, Repeat, TrendingUp, Coins, ArrowRight, Check } from "lucide-react";
import { HOME_AR, SERVICES_AR } from "@/lib/home-ar";
import { SERVICES_INDEX_AR } from "@/lib/services-ar";
import { localHref, type Lang } from "@/lib/i18n";

// Home page services (2 Dec redesign): a numbered list beside a photo panel.
// The panel carries each service's photo (same ones as /services), its one
// promise, who it's for and a clear button, instead of a plain white card.
const services = [
  {
    slug: "tenant-representation",
    icon: Handshake,
    title: "Tenant Representation",
    desc: "We represent your company, not the landlord: we find, compare and negotiate your office across Cairo and review the lease. Free for tenants.",
    promise: { en: "Free for tenants", ar: "مجانية للمستأجرين" },
    tags: ["First offices", "Relocations & expansions", "Companies entering Egypt"],
    image: "/images/leasing.jpg",
    imageAlt: "Reviewing an office lease before signing",
  },
  {
    slug: "primary-property",
    icon: Building2,
    title: "Primary Property",
    desc: "Buy directly from the developer. We give you access to off-plan and newly launched units across Egypt's most active developments.",
    promise: { en: "Off-plan and new launches", ar: "وحدات تحت الإنشاء وطروحات جديدة" },
    tags: ["First-time buyers", "Early-access investors", "End users"],
    image: "/images/hero-main.jpg",
    imageAlt: "A new office development in Egypt",
  },
  {
    slug: "property-resale",
    icon: Repeat,
    title: "Property Resale",
    desc: "Buy or sell a unit that has already been transacted. We connect serious buyers with motivated sellers and provide full market context on both sides.",
    promise: { en: "Priced on real transactions", ar: "تسعير مبني على صفقات فعلية" },
    tags: ["Ready-now buyers", "Sellers", "Value investors"],
    image: "/images/hero-section.jpg",
    imageAlt: "Office buildings available on the resale market",
  },
  {
    slug: "investment-consultation",
    icon: TrendingUp,
    title: "Investment Consultation",
    desc: "Not sure where to put your money? We analyze yield potential, vacancy risk, and capital appreciation across administrative office assets in Egypt.",
    promise: { en: "Data before decisions", ar: "قرارات مبنية على البيانات" },
    tags: ["First-time investors", "Second opinions", "Institutional buyers"],
    image: "/images/investment-consultation.jpg",
    imageAlt: "Reviewing investment figures for an office asset",
  },
  {
    slug: "income-generating-property",
    icon: Coins,
    title: "Income Generating Property",
    desc: "Find units that generate consistent rental income. We identify assets with strong tenant demand and sustainable yield in Egypt's most active business districts.",
    promise: { en: "Units with real tenant demand", ar: "وحدات عليها طلب حقيقي من المستأجرين" },
    tags: ["Yield-focused investors", "Portfolio builders", "Passive investors"],
    image: "/images/Allegria-Business-Park.jpg",
    imageAlt: "Allegria Business Park, an income-generating office location",
  },
];

type Slug = keyof typeof SERVICES_INDEX_AR.tags;

export function ServicesExplorer({ lang = "en" }: { lang?: Lang } = {}) {
  const [active, setActive] = useState(0);
  const isAr = lang === "ar";
  // Phones: keep the chosen tab in view in the sideways-scrolling row
  // (scrolls the row only, never the page).
  const rowRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const row = rowRef.current;
    const tab = row?.children[active] as HTMLElement | undefined;
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    // Centre the tab by its on-screen position: works for RTL rows too.
    const r = row.getBoundingClientRect();
    const t = tab.getBoundingClientRect();
    row.scrollBy({ left: t.left + t.width / 2 - (r.left + r.width / 2), behavior: "smooth" });
  }, [active]);
  const list = services.map((s, i) => ({
    ...s,
    title: isAr ? SERVICES_AR[i].title : s.title,
    desc: isAr ? SERVICES_AR[i].desc : s.desc,
    link: isAr ? localHref(SERVICES_AR[i].href, "ar") : `/services/${s.slug}`,
    promise: isAr ? s.promise.ar : s.promise.en,
    tags: isAr ? [...(SERVICES_INDEX_AR.tags[s.slug as Slug] ?? [])].slice(0, 3) : s.tags,
    imageAlt: isAr ? SERVICES_INDEX_AR.imageAlt[s.slug as Slug] ?? s.imageAlt : s.imageAlt,
  }));
  const current = list[active];
  const num = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-6 lg:gap-12 items-stretch">
      {/* Numbered list: a scrolling row of tabs on phones, a list on desktop */}
      <div ref={rowRef} role="tablist" aria-label={isAr ? "الخدمات" : "Services"} className="flex lg:flex-col gap-2 lg:gap-0 overflow-x-auto lg:overflow-visible -mx-6 px-6 lg:mx-0 lg:px-0 pb-1 lg:pb-0 [scrollbar-width:none]">
        {list.map((service, i) => {
          const isActive = i === active;
          return (
            <button
              key={service.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(i)}
              className={`group relative flex shrink-0 items-center gap-4 text-start transition-colors rounded-full lg:rounded-none px-4 py-2.5 lg:px-0 lg:py-4 lg:flex-1 lg:border-b lg:border-primary/10 lg:first:border-t ${
                isActive ? "bg-primary text-white lg:bg-transparent lg:text-primary" : "bg-white text-primary/70 lg:bg-transparent hover:text-primary"
              }`}
            >
              {/* Desktop: red bar marks the open service */}
              <span
                aria-hidden
                className={`hidden lg:block absolute start-0 top-0 h-full w-[3px] rounded-full bg-accent transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`}
              />
              <span className={`hidden lg:block w-10 ps-4 font-serif text-sm font-bold tabular-nums transition-colors ${isActive ? "text-accent" : "text-primary/35 group-hover:text-primary/60"}`}>
                {num(i)}
              </span>
              <service.icon className={`h-5 w-5 shrink-0 lg:hidden ${isActive ? "text-accent" : "text-primary/45"}`} aria-hidden />
              <span className={`whitespace-nowrap lg:whitespace-normal text-sm lg:text-xl font-serif ${isActive ? "font-bold" : "font-semibold"}`}>{service.title}</span>
              <ArrowRight
                aria-hidden
                className={`hidden lg:block ms-auto h-4 w-4 transition-all rtl:rotate-180 ${isActive ? "text-accent opacity-100" : "opacity-0 group-hover:opacity-40"}`}
              />
            </button>
          );
        })}
      </div>

      {/* Photo panel */}
      <div role="tabpanel" className="relative min-h-[440px] lg:min-h-[420px] overflow-hidden rounded-3xl bg-primary">
        {list.map((s, i) => (
          <img
            key={s.slug}
            src={s.image}
            alt={i === active ? s.imageAlt : ""}
            aria-hidden={i !== active}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${i === active ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
          />
        ))}
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/55 to-black/10" aria-hidden />
        <div key={current.slug} className="relative z-10 flex h-full min-h-[440px] lg:min-h-[420px] flex-col justify-between gap-6 p-6 md:p-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              <Check className="h-3.5 w-3.5 text-accent" strokeWidth={3} aria-hidden /> {current.promise}
            </span>
            <span dir="ltr" className="font-serif text-sm font-bold tabular-nums text-white/60" aria-hidden>
              {num(active)} / {num(list.length - 1)}
            </span>
          </div>
          <div>
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-white">
              <current.icon className="h-6 w-6" aria-hidden />
            </div>
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-white leading-tight">{current.title}</h3>
            <p className="mt-2.5 max-w-xl text-[15px] md:text-base text-white/80 leading-relaxed">{current.desc}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={isAr ? "لمن هذه الخدمة" : "Who it's for"}>
              {current.tags.map((t) => (
                <li key={t} className="rounded-full border border-white/25 px-3 py-1 text-xs font-medium text-white/85">
                  {t}
                </li>
              ))}
            </ul>
            <Link
              href={current.link}
              className="mt-6 inline-flex items-center rounded-full bg-accent px-6 h-11 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(232,64,74,0.7)] transition-transform hover:-translate-y-0.5"
            >
              {isAr ? HOME_AR.learnMore : "Learn more"} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
