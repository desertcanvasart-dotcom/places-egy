// Building blocks for the /services/* pages. One template, so every service
// page shares the same rhythm: split hero → cream / white / dark bands →
// numbered process → comparison → FAQs beside an advisor panel → CTA band.
// Everything renders without data, so the build-time crawler render
// (script/ssr-pages.ts) carries the full text.
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Link } from "wouter";
import { useLang } from "@/lib/ui-text";
import { SERVICES_AR } from "@/lib/home-ar";
import { localHref } from "@/lib/i18n";
import { ArrowRight, Check, ChevronRight, MessageCircle, Phone, X, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaqAccordionList } from "@/components/FaqAccordionList";
import { RequirementsTrigger, type RequirementsFormConfig } from "@/components/RequirementsForm";

const PHONE_DISPLAY = "+20 106 361 8217";
const PHONE_TEL = "+201063618217";
const WHATSAPP = "https://wa.me/201063618217";

type Tone = "cream" | "white" | "dark";
const TONE: Record<Tone, string> = {
  cream: "bg-background",
  white: "bg-white",
  dark: "bg-primary text-white",
};

/** A page band with consistent vertical rhythm. */
export function Band({ tone = "cream", children, className = "", tight = false }: { tone?: Tone; children: ReactNode; className?: string; tight?: boolean }) {
  // tight: less space above and below (sections that should fit one screen).
  return (
    <section className={`${TONE[tone]} ${tight ? "py-12 md:py-16" : "py-16 md:py-24"} ${className}`}>
      <div className="container mx-auto px-6 md:px-10 max-w-6xl">{children}</div>
    </section>
  );
}

/** Section heading + optional lead, left-aligned. */
export function SectionHead({ title, lead, dark = false, compact = false }: { title: string; lead?: ReactNode; dark?: boolean; compact?: boolean }) {
  // compact: wider (heading stays on one line) with less space below — used
  // before the comparison table so the whole section fits on one screen.
  return (
    <div className={compact ? "max-w-5xl mb-8" : "max-w-3xl mb-10 md:mb-14"}>
      <h2 className={`text-3xl md:text-[2.75rem] font-serif font-bold leading-[1.1] tracking-[-0.02em] text-balance ${dark ? "text-white" : "text-primary"}`}>
        {title}
      </h2>
      {lead && <p className={`${compact ? "mt-3" : "mt-5"} text-lg leading-relaxed ${dark ? "text-white/75" : "text-muted-foreground"}`}>{lead}</p>}
    </div>
  );
}

export interface Crumb {
  name: string;
  href?: string;
}

/** Split hero: breadcrumb, H1, intro and actions on the left; a photo carrying the core promise on the right. */
export function ServiceHero({
  crumbs,
  title,
  intro,
  primary,
  image,
  imageAlt,
  promise,
  points,
}: {
  crumbs: Crumb[];
  title: string;
  intro: ReactNode;
  /** With `form`, the button opens the requirements form in place; `href` stays as the no-JS fallback. */
  primary: { label: string; href: string; form?: RequirementsFormConfig };
  image: string;
  imageAlt: string;
  /** Short statement pinned on the photo, e.g. "Free for tenants". */
  promise: { title: string; text: string };
  /** Three short facts under the actions. */
  points: string[];
}) {
  const { isAr } = useLang();
  return (
    <section className="pt-28 md:pt-36 pb-16 md:pb-24">
      <div className="container mx-auto px-6 md:px-10 max-w-6xl grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
        <div>
          <nav className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground mb-8" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={c.name} className="inline-flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden />}
                {c.href ? (
                  <Link href={c.href} className="hover:text-primary transition-colors">{c.name}</Link>
                ) : (
                  <span className="text-primary font-medium" aria-current="page">{c.name}</span>
                )}
              </span>
            ))}
          </nav>
          <h1 className="text-4xl md:text-[3.6rem] font-serif font-bold text-primary leading-[1.04] tracking-[-0.03em] text-balance">
            {title}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">{intro}</p>
          {/* data-cta-row: the phone bottom bar hides while these buttons are on screen. */}
          <div data-cta-row className="mt-9 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
            <PrimaryAction primary={primary}>
              <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white font-semibold px-7 h-13 text-base shadow-[0_10px_30px_-10px_rgba(232,64,74,0.6)] transition-transform hover:-translate-y-0.5">
                {primary.label} <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
              </Button>
            </PrimaryAction>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto bg-white text-primary border-primary/20 hover:border-primary/50 font-semibold px-7 h-13 text-base transition-transform hover:-translate-y-0.5"
            >
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4" /> {isAr ? "راسلنا على واتساب" : "WhatsApp us"}
              </a>
            </Button>
          </div>
          <ul className="mt-10 grid sm:grid-cols-3 gap-x-6 gap-y-3 border-t border-primary/10 pt-6">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm font-medium text-primary">
                <Check className="w-4 h-4 text-accent mt-0.5 shrink-0" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] lg:aspect-[4/5] max-h-[560px] w-full overflow-hidden rounded-2xl bg-muted">
            <img
              src={image}
              alt={imageAlt}
              width={800}
              height={1000}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 start-6 end-6 md:end-auto md:-start-8 md:max-w-[300px] rounded-2xl bg-primary text-white p-6 shadow-[0_24px_48px_-16px_rgba(17,17,17,0.45)]">
            <p className="text-xl font-serif font-bold leading-tight">{promise.title}</p>
            <p className="mt-2 text-sm text-white/75 leading-relaxed">{promise.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Two-column list: bold label + description, separated by hairlines. */
export function DefinitionList({ items, dark = false }: { items: { title: string; desc: string }[]; dark?: boolean }) {
  return (
    <div className="grid md:grid-cols-2 gap-x-12">
      {items.map((it) => (
        <div key={it.title} className={`py-6 border-t ${dark ? "border-white/15" : "border-primary/10"}`}>
          <h3 className={`text-lg font-serif font-bold ${dark ? "text-white" : "text-primary"}`}>{it.title}</h3>
          <p className={`mt-2 leading-relaxed ${dark ? "text-white/70" : "text-muted-foreground"}`}>{it.desc}</p>
        </div>
      ))}
    </div>
  );
}

/**
 * "What is …?" intro (28 Nov): heading across the top, then the explanation
 * and a card with the key points side by side, starting and ending on the
 * same lines (the card stretches to the text's height, content centred).
 */
export function IntroSplit({ title, cardTitle, items, children }: { title: string; cardTitle: string; items: string[]; children: ReactNode }) {
  return (
    <>
      <h2 className="max-w-4xl text-3xl md:text-[2.75rem] font-serif font-bold leading-[1.1] tracking-[-0.02em] text-balance text-primary">{title}</h2>
      <div className="mt-8 md:mt-10 grid lg:grid-cols-2 gap-8 lg:gap-14 items-stretch">
        <div className="space-y-5 text-lg text-muted-foreground leading-relaxed lg:self-center">{children}</div>
        <div className="flex flex-col justify-center rounded-2xl bg-background p-7 md:p-9">
          <h3 className="font-serif text-xl md:text-2xl font-bold leading-snug text-primary">{cardTitle}</h3>
          <div className="mt-5">
            <Checklist items={items} />
          </div>
        </div>
      </div>
    </>
  );
}

/** Checklist with accent ticks. */
export function Checklist({ items, dark = false, columns = 1 }: { items: string[]; dark?: boolean; columns?: 1 | 2 }) {
  return (
    <ul className={`grid gap-x-10 gap-y-4 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
      {items.map((s) => (
        <li key={s} className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex w-5 h-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
            <Check className="w-3 h-3" strokeWidth={3} aria-hidden />
          </span>
          <span className={dark ? "text-white/90" : "text-primary"}>{s}</span>
        </li>
      ))}
    </ul>
  );
}

/** Numbered steps: the order matters, so the numbers carry information. */
export function StepList({ steps }: { steps: { title: string; desc: string }[] }) {
  // Four steps: one row of 4 on desktop, 2 x 2 on tablets (never 3 + 1 alone).
  const cols = steps.length % 4 === 0 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <ol className={`grid ${cols} gap-x-8`}>
      {steps.map((s, i) => (
        <li key={s.title} className="relative py-6 border-t border-primary/10">
          <span className="block text-4xl font-serif font-bold text-accent/90 leading-none tabular-nums" aria-hidden>
            {i + 1}
          </span>
          <h3 className="mt-3 text-lg font-serif font-bold text-primary">{s.title}</h3>
          <p className="mt-1.5 text-[15px] text-muted-foreground leading-relaxed">{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}

/** "Us vs them" comparison: a table on desktop, stacked rows on phones. */
export function ComparisonTable({
  usLabel,
  themLabel,
  rows,
}: {
  usLabel: string;
  themLabel: string;
  rows: { label: string; us: string; them: string }[];
}) {
  const { isAr } = useLang();
  return (
    <>
      {/* The PLACES side is the one to pick (28 Nov): red header with a
          "Best for you" tag, a warm red tint and outline down the column,
          filled ticks; the other side stays muted. */}
      <div className="md:hidden space-y-3">
        {rows.map((r) => (
          <div key={r.label} className="overflow-hidden rounded-2xl bg-white">
            <h3 className="px-5 pt-4 pb-3 font-bold text-primary">{r.label}</h3>
            <p className="flex items-start gap-2.5 border-s-4 border-accent bg-accent/[0.07] px-4 py-3 text-sm text-primary">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
              </span>
              <span><span className="font-semibold">{usLabel}:</span> {r.us}</span>
            </p>
            <p className="flex items-start gap-2.5 px-4 py-3 text-sm text-muted-foreground">
              <X className="mt-0.5 h-4 w-4 shrink-0 text-primary/30" aria-hidden />
              <span><span className="font-semibold">{themLabel}:</span> {r.them}</span>
            </p>
          </div>
        ))}
      </div>
      <div className="hidden md:block overflow-hidden rounded-2xl bg-white">
        <table className="w-full text-[15px]">
          <thead>
            <tr>
              <th className="px-5 py-4 w-[24%]" scope="col"><span className="sr-only">{isAr ? "وجه المقارنة" : "Compared on"}</span></th>
              <th className="px-5 py-4 text-start bg-accent text-white" scope="col">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-serif text-lg font-bold">{usLabel}</span>
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold">{isAr ? "الأفضل لك" : "Best for you"}</span>
                </span>
              </th>
              <th className="px-5 py-4 text-start font-serif text-lg font-bold text-primary/55" scope="col">{themLabel}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.label} className="border-t border-primary/10">
                <th className="px-5 py-3.5 text-start font-semibold text-primary align-top" scope="row">{r.label}</th>
                <td className={`px-5 py-3.5 align-top bg-accent/[0.07] border-x-2 border-accent/40 ${i === rows.length - 1 ? "border-b-2" : ""}`}>
                  <span className="flex items-start gap-2.5 font-medium text-primary">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                    </span>
                    {r.us}
                  </span>
                </td>
                <td className="px-5 py-3.5 align-top text-muted-foreground">
                  <span className="flex items-start gap-2.5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-primary/30" aria-hidden />
                    {r.them}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/** Link rows (areas, related pages): title + one line, arrow on hover. */
export function LinkGrid({ items }: { items: { href: string; title: string; desc: string }[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
      {items.map((a) => (
        <Link
          key={a.href}
          href={a.href}
          className="group flex items-start justify-between gap-4 py-6 border-t border-primary/10"
        >
          <span>
            <span className="block text-lg font-serif font-bold text-primary group-hover:text-accent transition-colors">{a.title}</span>
            <span className="block mt-1.5 text-sm text-muted-foreground leading-relaxed">{a.desc}</span>
          </span>
          <ArrowRight className="w-4 h-4 mt-1.5 text-accent shrink-0 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
        </Link>
      ))}
    </div>
  );
}

/** Dark "question not here? talk to an advisor" card. */
function AdvisorPanel({ className = "" }: { className?: string }) {
  const { isAr } = useLang();
  return (
    <div className={`rounded-2xl bg-primary text-white p-7 ${className}`}>
      <p className="text-lg font-serif font-bold">{isAr ? "لديك سؤال غير موجود هنا؟" : "Have a question that isn't here?"}</p>
      <p className="mt-2 text-sm text-white/75 leading-relaxed">{isAr ? "تحدث مع أحد مستشارينا وسنرد عليك." : "Talk to an advisor. We'll answer it, no commitment."}</p>
      <div className="mt-5 flex flex-col gap-2">
        <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-accent transition-colors">
          <Phone className="w-4 h-4" /> <span dir="ltr">{PHONE_DISPLAY}</span>
        </a>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-accent transition-colors">
          <MessageCircle className="w-4 h-4" /> {isAr ? "واتساب" : "WhatsApp"}
        </a>
      </div>
    </div>
  );
}

/** FAQs beside a sticky "talk to an advisor" panel (after the questions on phones). */
export function FaqWithAdvisor({
  title,
  faqs,
  footer,
}: {
  title: string;
  faqs: { question: string; answer: string }[];
  footer?: ReactNode;
}) {
  return (
    <div className="grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-16 items-start">
      <div className="lg:sticky lg:top-28">
        <h2 className="text-3xl md:text-[2.75rem] font-serif font-bold text-primary leading-[1.1] tracking-[-0.02em] text-balance">{title}</h2>
        {/* Desktop: the panel sits under the heading, beside the questions. */}
        <AdvisorPanel className="hidden lg:block mt-8" />
      </div>
      <div>
        <FaqAccordionList faqs={faqs} />
        {footer && <p className="mt-6 text-sm text-muted-foreground">{footer}</p>}
        {/* Phones: the questions come first, then the "ask us" panel. */}
        <AdvisorPanel className="lg:hidden mt-8" />
      </div>
    </div>
  );
}

/** Closing call to action on a dark band. */
/** The red main button: opens the requirements form when `form` is set, otherwise a plain link. */
function PrimaryAction({ primary, children }: { primary: { href: string; form?: RequirementsFormConfig }; children: ReactNode }) {
  if (primary.form) {
    return (
      <RequirementsTrigger config={primary.form} fallbackHref={primary.href}>
        {children}
      </RequirementsTrigger>
    );
  }
  return <Link href={primary.href}>{children}</Link>;
}

export function CtaBand({ title, text, primary }: { title: string; text: string; primary: { label: string; href: string; form?: RequirementsFormConfig } }) {
  const { isAr } = useLang();
  return (
    <section className="bg-primary text-white">
      <div className="container mx-auto px-6 md:px-10 max-w-6xl py-16 md:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-[2.75rem] font-serif font-bold leading-[1.1] tracking-[-0.02em] text-balance text-white">{title}</h2>
          <p className="mt-4 text-lg text-white/75">{text}</p>
        </div>
        <div data-cta-row className="grid gap-3 sm:flex sm:flex-wrap shrink-0">
          <PrimaryAction primary={primary}>
            <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white font-semibold px-7 h-13 text-base">
              {primary.label} <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
            </Button>
          </PrimaryAction>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full sm:w-auto bg-transparent text-white border-white/30 hover:border-white/70 font-semibold px-7 h-13 text-base"
          >
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-4 h-4" /> {isAr ? "واتساب" : "WhatsApp"}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export interface Audience {
  title: string;
  /** What this audience needs, in their words ("You need …"). */
  need: string;
  /** How PLACES helps ("We …"). */
  help: string;
  image: string;
  imageAlt: string;
}

/**
 * "Who this is for" as a selector: audience names on the left, one panel with
 * a photo and two short lines on the right. Every panel is in the HTML (the
 * inactive ones are only hidden), so crawlers read all of them.
 */
export function AudienceTabs({ items, label }: { items: Audience[]; label: string }) {
  const { isAr } = useLang();
  const [active, setActive] = useState(0);
  const base = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? i + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? i - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const n = (next + items.length) % items.length;
    setActive(n);
    document.getElementById(`${base}-tab-${n}`)?.focus();
  };

  // Phones: the cards sit side by side in a swipeable row (the next one
  // peeks in), with dots + arrows below. Desktop: list on the left, one card
  // on the right. Every card stays in the HTML for crawlers either way.
  const slideTo = (i: number) => {
    const n = Math.max(0, Math.min(items.length - 1, i));
    const slide = trackRef.current?.children[n] as HTMLElement | undefined;
    slide?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    setActive(n);
  };
  const onTrackScroll = () => {
    const track = trackRef.current;
    if (!track || window.matchMedia("(min-width: 1024px)").matches) return;
    const first = track.children[0] as HTMLElement | undefined;
    if (!first) return;
    const step = first.offsetWidth + parseFloat(getComputedStyle(track).columnGap || "0");
    // Math.abs: in right-to-left pages scrollLeft counts down from 0.
    const n = Math.round(Math.abs(track.scrollLeft) / step);
    if (n !== active && n >= 0 && n < items.length) setActive(n);
  };

  return (
    // Desktop (28 Nov): the list and a horizontal card (photo left, text right)
    // side by side at the same height, so the whole section fits one screen.
    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-6 lg:gap-10 lg:items-stretch">
      <div role="tablist" aria-label={label} aria-orientation="vertical" className="hidden lg:flex lg:flex-col lg:justify-center gap-2">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <button
              key={it.title}
              id={`${base}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`group flex items-center justify-between gap-4 text-start rounded-xl px-5 py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                on ? "bg-primary text-white" : "bg-transparent text-primary hover:bg-white"
              }`}
            >
              <span className="text-lg font-serif font-bold">{it.title}</span>
              <ArrowRight className={`w-5 h-5 shrink-0 transition-transform rtl:rotate-180 ${on ? "text-accent translate-x-1 rtl:-translate-x-1" : "text-primary/30 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"}`} aria-hidden />
            </button>
          );
        })}
      </div>
      <div className="min-w-0">
        <div
          ref={trackRef}
          onScroll={onTrackScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 md:-mx-10 md:px-10 scroll-px-6 md:scroll-px-10 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:block lg:h-full lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0"
        >
          {items.map((it, i) => (
            <div
              key={it.title}
              id={`${base}-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`${base}-tab-${i}`}
              aria-roledescription="slide"
              aria-label={isAr ? `${i + 1} من ${items.length}: ${it.title}` : `${i + 1} of ${items.length}: ${it.title}`}
              className={`flex w-[84%] sm:w-[60%] shrink-0 snap-start lg:w-auto lg:h-full ${i === active ? "" : "lg:hidden"}`}
            >
              <div className="flex w-full flex-col overflow-hidden rounded-2xl bg-white lg:grid lg:grid-cols-[0.95fr_1.05fr] lg:min-h-[17rem]">
                <div className="relative aspect-[16/10] lg:aspect-auto bg-muted overflow-hidden">
                  <img src={it.image} alt={it.imageAlt} width={960} height={540} loading="lazy" decoding="async" className="w-full h-full object-cover lg:absolute lg:inset-0" />
                </div>
                <div className="flex-1 p-5 md:p-7 lg:flex lg:flex-col lg:justify-center">
                  <h3 className="text-xl lg:text-2xl font-serif font-bold text-primary leading-snug">{it.title}</h3>
                  <p className="mt-2 text-base text-primary/80 leading-relaxed">{it.need}</p>
                  <p className="mt-3 lg:mt-4 flex items-start gap-3 text-sm lg:text-base text-primary font-medium leading-relaxed">
                    <span className="mt-0.5 inline-flex w-5 h-5 lg:w-6 lg:h-6 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                      <Check className="w-3 h-3 lg:w-3.5 lg:h-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    {it.help}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Phone controls: where you are + how to move. */}
        <div className="mt-5 flex items-center justify-between lg:hidden">
          <div className="flex items-center gap-2">
            {items.map((it, i) => (
              <button
                key={it.title}
                type="button"
                onClick={() => slideTo(i)}
                aria-label={isAr ? `عرض: ${it.title}` : `Show ${it.title}`}
                aria-current={i === active}
                className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-primary" : "w-2 bg-primary/25"}`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => slideTo(active - 1)}
              disabled={active === 0}
              aria-label={isAr ? "السابق" : "Previous"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-white text-primary transition-opacity disabled:opacity-35"
            >
              <ArrowRight className="w-4 h-4 rotate-180 rtl:rotate-0" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => slideTo(active + 1)}
              disabled={active === items.length - 1}
              aria-label={isAr ? "التالي" : "Next"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white transition-opacity disabled:opacity-35"
            >
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface ServiceCardItem {
  href: string;
  name: string;
  desc: string;
  tags: string[];
  image: string;
  imageAlt: string;
}

/** Photo-led service cards; the first card is the featured one (wider on desktop). */
export function ServiceCards({ items }: { items: ServiceCardItem[] }) {
  const { isAr } = useLang();
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((s, i) => (
        <Link
          key={s.href}
          href={s.href}
          className={`group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_-20px_rgba(17,17,17,0.35)] transition-shadow hover:shadow-[0_20px_44px_-20px_rgba(17,17,17,0.45)] ${
            i === 0 ? "sm:col-span-2 lg:col-span-2" : ""
          }`}
        >
          <div className={`relative overflow-hidden bg-muted ${i === 0 ? "aspect-[16/6.5]" : "aspect-[16/9]"}`}>
            <img
              src={s.image}
              alt={s.imageAlt}
              width={960}
              height={600}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/15 to-transparent" aria-hidden />
            <h3 className="absolute left-5 right-5 bottom-4 text-2xl md:text-[1.7rem] font-serif font-bold text-white leading-tight">{s.name}</h3>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <p className="text-[15px] text-primary/80 leading-relaxed">{s.desc}</p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label={isAr ? `${s.name} مناسبة لـ` : `${s.name} is best for`}>
              {s.tags.map((t) => (
                <li key={t} className="rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary">
                  {t}
                </li>
              ))}
            </ul>
            <span className="mt-auto pt-4 inline-flex items-center text-accent font-semibold">
              {isAr ? "اعرف المزيد" : "Learn more"} <ArrowRight className="ms-2 w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

// Well-known client logos (static files, so they're in the crawler HTML with
// the company name as alt text). Checked visually 2026-11-25.
const CLIENT_LOGOS: { name: string; src: string }[] = [
  { name: "Bosch", src: "/images/clients/bosch.png" },
  { name: "Henkel", src: "/images/clients/henkel.png" },
  { name: "Bupa", src: "/images/clients/bupa.png" },
  { name: "OPPO", src: "/images/clients/oppo.png" },
  { name: "AXA", src: "/images/clients/axa.png" },
  { name: "Crédit Agricole", src: "/images/clients/credit-agricole.png" },
  { name: "talabat", src: "/images/clients/talabat.png" },
  { name: "Informa", src: "/images/clients/informa.png" },
  { name: "Knauf", src: "/images/clients/knauf.png" },
  { name: "IWG", src: "/images/clients/iwg.png" },
  { name: "ACWA Power", src: "/images/clients/acwa-power.png" },
  { name: "TMF Group", src: "/images/clients/tmf-group.png" },
];

/** "Companies we've placed": a grid of client logos with a link to the full list. */
export function ClientLogoStrip({ title }: { title?: string }) {
  const { isAr, href } = useLang();
  return (
    <div className="rounded-2xl bg-background p-7 md:p-9">
      <h2 className="text-3xl md:text-[2.75rem] font-serif font-bold leading-[1.1] tracking-[-0.02em] text-balance text-primary mb-8 md:mb-10">{title ?? (isAr ? "عملاء نعتز بهم" : "Companies we've placed")}</h2>
      <ul className="grid grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
        {CLIENT_LOGOS.map((c) => (
          <li key={c.name} className="flex h-16 md:h-24 items-center justify-center px-1.5 md:px-3">
            <img
              src={c.src}
              alt={c.name}
              width={250}
              height={100}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </li>
        ))}
      </ul>
      <Link
        href={href("/why-places")}
        aria-label={isAr ? "كل عملائنا" : "See all clients"}
        className="group mt-5 inline-flex items-center text-sm text-accent font-semibold hover:underline"
      >
        {isAr ? "عرض الكل" : "See all"} <ArrowRight className="ms-1 w-3.5 h-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
      </Link>
    </div>
  );
}

export interface AreaTile {
  href: string;
  name: string;
  line: string;
  image: string;
  imageAlt: string;
}

/** Areas as photo tiles: the name on the photo, one line underneath.
 *  slim: short cards with the photo faded behind the text (same look as the
 *  /rent area cards), so a whole set fits on one screen. */
export function AreaTiles({ items, columns = 3, slim = false }: { items: AreaTile[]; columns?: 3 | 4; slim?: boolean }) {
  if (slim) {
    return (
      <ul className={`grid auto-rows-fr grid-cols-1 sm:grid-cols-2 ${columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-3 md:gap-4`}>
        {items.map((a) => (
          <li key={a.href} className="flex">
            <Link
              href={a.href}
              className="group relative flex w-full flex-col justify-between gap-3 overflow-hidden rounded-2xl bg-[#F5F0EA] p-4 md:p-5 min-h-[7rem] md:min-h-[8.5rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <img
                src={a.image}
                alt=""
                aria-hidden
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.28] transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.04] group-hover:opacity-[0.38]"
              />
              <span className="relative flex items-start justify-between gap-2">
                <span className="text-lg md:text-xl font-serif font-bold leading-tight text-primary">{a.name}</span>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
              </span>
              <span className="relative text-sm text-primary/75 leading-snug">{a.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className={`grid grid-cols-2 ${columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-3 md:gap-5`}>
      {items.map((a) => (
        <li key={a.href} className="flex">
          <Link href={a.href} className="group flex w-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_-22px_rgba(17,17,17,0.4)]">
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              <img
                src={a.image}
                alt={a.imageAlt}
                width={600}
                height={450}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/10 to-transparent" aria-hidden />
              <span className="absolute left-3 right-3 bottom-3 md:left-5 md:bottom-4 flex items-end justify-between gap-2">
                <span className="text-base md:text-xl font-serif font-bold text-white leading-tight">{a.name}</span>
                <ArrowRight className="hidden md:block w-5 h-5 text-white shrink-0 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
              </span>
            </div>
            {/* Same height on every tile: room for 3 lines on phones, 2 on desktop. */}
            <p className="flex-1 px-3 py-3 md:px-5 md:py-4 text-xs md:text-sm text-muted-foreground leading-snug line-clamp-3 md:line-clamp-2 min-h-[calc(3*1.375em+1.5rem)] md:min-h-[calc(2*1.375em+2rem)]">
              {a.line}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// One short line + photo per service, shared by every "other services" block
// so the five pages stay consistent. Photos are each service page's hero
// (checked visually 2026-11-25).
const SERVICE_TILES: AreaTile[] = [
  { href: "/services/tenant-representation", name: "Tenant Representation", line: "We represent you, not the landlord", image: "/images/leasing.jpg", imageAlt: "Reviewing an office lease before signing" },
  { href: "/services/primary-property", name: "Primary Property", line: "Buy directly from the developer", image: "/images/hero-main.jpg", imageAlt: "A new office development in Egypt" },
  { href: "/services/property-resale", name: "Property Resale", line: "Buy or sell a ready office", image: "/images/hero-section.jpg", imageAlt: "Office buildings on the resale market" },
  { href: "/services/investment-consultation", name: "Investment Consultation", line: "Data-driven advice before you invest", image: "/images/investment-consultation.jpg", imageAlt: "Reviewing investment figures for an office asset" },
  { href: "/services/income-generating-property", name: "Income Generating Property", line: "Find units with real tenant demand", image: "/images/Allegria-Business-Park.jpg", imageAlt: "Allegria Business Park, an income-generating office location" },
];

/** The other four services as photo tiles (pass the current page's path to leave it out). */
// Arabic one-liners for the tiles, same order as SERVICE_TILES.
const SERVICE_LINES_AR: Record<string, { line: string; imageAlt: string }> = {
  "/services/tenant-representation": { line: "نمثلك أنت، لا المالك", imageAlt: "مراجعة عقد إيجار مكتب قبل التوقيع" },
  "/services/primary-property": { line: "اشترِ مباشرة من المطور", imageAlt: "مشروع إداري جديد في مصر" },
  "/services/property-resale": { line: "اشترِ أو بِع مكتبًا جاهزًا", imageAlt: "مبانٍ إدارية في سوق إعادة البيع" },
  "/services/investment-consultation": { line: "استشارة مبنية على البيانات قبل أن تستثمر", imageAlt: "مراجعة أرقام الاستثمار في أصل إداري" },
  "/services/income-generating-property": { line: "وحدات عليها طلب حقيقي من المستأجرين", imageAlt: "Allegria Business Park، موقع مكاتب مدرة للدخل" },
};

export function RelatedServices({ current, order }: { current: string; order?: string[] }) {
  const { isAr } = useLang();
  const tiles = SERVICE_TILES.filter((t) => t.href !== current).map((t) =>
    isAr
      ? {
          ...t,
          href: localHref(t.href, "ar"),
          name: SERVICES_AR.find((s) => s.href === t.href)?.title ?? t.name,
          ...SERVICE_LINES_AR[t.href],
          key: t.href,
        }
      : { ...t, key: t.href },
  );
  if (order) tiles.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
  return <AreaTiles items={tiles} columns={4} />;
}

export interface Reason {
  icon: LucideIcon;
  title: string;
  desc: string;
}

/** Reasons / features as a row of four: icon, short title, one sentence. */
export function ReasonGrid({ items, dark = false }: { items: Reason[]; dark?: boolean }) {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
      {items.map((r) => (
        <li key={r.title}>
          <span
            className={`inline-flex w-12 h-12 items-center justify-center rounded-2xl ${
              dark ? "bg-accent/15 text-accent" : "bg-accent/10 text-accent"
            }`}
          >
            <r.icon className="w-6 h-6" aria-hidden />
          </span>
          <h3 className={`mt-5 text-xl font-serif font-bold leading-snug ${dark ? "text-white" : "text-primary"}`}>{r.title}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-white/65" : "text-muted-foreground"}`}>{r.desc}</p>
        </li>
      ))}
    </ul>
  );
}
