import { Link, useLocation } from "wouter";
import { useEffect, useRef, useState } from "react";
import { RequirementsTrigger } from "@/components/RequirementsForm";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CornerSlideMagnet } from "@/components/magnets/CornerSlideMagnet";
import { Button } from "@/components/ui/button";
import { FadeInSection } from "@/components/ui/fade-in-section";
import { CountUp } from "@/components/ui/count-up";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { DeveloperStrip } from "@/components/DeveloperStrip";
import { DealAnnouncementCarousel } from "@/components/DealAnnouncementCarousel";
import { HomeListingCard } from "@/components/listings/HomeListingCard";
import { HeroWordmark } from "@/components/home/HeroWordmark";
import { ArrowLeft, ArrowRight, Check, MessageCircle, Building2, ClipboardList, BarChart3, ShieldCheck, CheckCircle2, Coins } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase, type Listing } from "@/lib/supabase";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { faqSchema } from "@/lib/schema";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { areaPageHref, hasArabicTwin, langOfPath, localHref } from "@/lib/i18n";
import { HOME_AR } from "@/lib/home-ar";

const HOME_FAQS = [
  {
    question: "What types of properties does PLACES list?",
    answer:
      "PLACES is specialized in administrative office real estate across Cairo's top business districts. Listings include business parks, business buildings, and mixed-use developments, all available for sale or rent depending on the unit.",
  },
  {
    question: "Which locations in Egypt does PLACES cover?",
    answer:
      "PLACES covers six key business districts in Cairo and Greater Cairo: New Cairo, Sheikh Zayed, 6th October, Downtown Cairo, Sheraton, and Maadi. These locations represent Egypt's most active administrative real estate markets.",
  },
  {
    question: "Does PLACES help with both buying and leasing?",
    answer:
      "Yes. PLACES assists with leasing, primary property purchases, resale transactions, and investment acquisitions. Whether you are a business looking to rent office space or an investor buying an office for income, PLACES provides advisory and market access for both.",
  },
  {
    question: "How is PLACES different from a regular real estate broker?",
    answer:
      "PLACES goes beyond listing availability. Before you commit to any space, we conduct a market survey, evaluate shortlisted units against your requirements, and perform due diligence on developer credibility, contract terms, and service charge history. The goal is to make sure you choose the right space — not just an available one.",
  },
];

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// "/" and its Arabic twin "/ar" (29 Nov): one template, Arabic text from
// lib/home-ar.ts. The server renders the same Arabic copy for crawlers
// (renderHomeAr) including the Arabic FAQ JSON-LD.
// "Recently closed" deals strip: hidden for now (3 Dec, user's call: it didn't
// sit well under the wide hero). Set to true to bring it back.
const SHOW_RECENT_DEALS = false;

export default function Home() {
  const [rawPath] = useLocation();
  const isAr = langOfPath(rawPath) === "ar";
  const lang = isAr ? "ar" : "en";
  const L = (enPath: string) => localHref(enPath, lang);
  const T = isAr ? HOME_AR : null;
  // Arabic: "Find an office" opens the Arabic listings once they're live; the
  // Arabic rent hub until then (keeps Arabic readers on Arabic pages).
  const findHref = isAr && !hasArabicTwin("/listings") ? L("/rent") : L("/listings");
  // Area cards: Arabic area guide when live, else the Arabic rent page for that
  // area, else the English guide.
  const areaHref = (slug: string) => areaPageHref(slug, lang);

  useDocumentMeta(
    T
      ? { title: T.title, description: T.description, url: "https://places-egy.com/ar" }
      : {
          title: "PLACES | Office Real Estate Broker in Cairo, Egypt",
          description:
            "PLACES is an office real estate broker in Egypt. Rent, buy or resell administrative offices in New Cairo, Sheikh Zayed, 6th October, Downtown and Maadi.",
          url: "https://places-egy.com/",
        },
  );

  const { data: listings = [] } = useQuery<Listing[]>({
    // Own key + limit: the homepage row shows 10 cards (3 Dec: a sideways
    // row with a peek of the next card); fetching all listings here cost
    // ~150 KB on the most-visited page.
    queryKey: ["home-listings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from<Listing>("listings")
        .select("*")
        .eq('is_test', false)
        .eq("property_type", "admin")
        .neq("rental_status", "rented")
        .order("updated_at", { ascending: false })
        .limit(10);
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen font-sans flex flex-col bg-background" lang={isAr ? "ar" : undefined}>
      {/* Arabic FAQ JSON-LD comes from the server render. */}
      {!isAr && <SchemaMarkup schema={faqSchema(HOME_FAQS)} />}
      <Navbar />

      {/* Hero (3 Dec redesign, "option 1"): the photo fades into the cream
          page instead of stopping at a white box; text sits low and to the
          reading start, with a broker line above the H1; one red button and
          a quiet text link; the numbers are one slim line inside the hero. */}
      <section className="relative isolate overflow-hidden mx-2 md:mx-4 rounded-b-[24px] md:rounded-b-[40px]">
        <div className="absolute inset-0 -z-10">
          <img
            src="/images/hero-section.jpg"
            alt={T ? T.heroAlt : "Modern Office Building"}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[50%_35%]"
          />
          {/* Dark at the top for the menu and deepest at the bottom behind the
              text and numbers; the photo ends on a clean rounded edge (3 Dec:
              replaced a fade into the page, which looked dated). */}
          <div className="absolute inset-0 bg-linear-to-b from-[#111111]/65 via-[#111111]/45 to-[#111111]/85" />
        </div>

        <div className="container mx-auto px-6 md:px-10 max-w-7xl flex min-h-[min(78svh,720px)] md:min-h-[min(calc(100svh-1rem),940px)] flex-col justify-end pt-24 lg:pt-28 pb-6 md:pb-10">
          {/* The big PLACES wordmark (4 Dec): letters rise on load, then it
              shrinks into the menu bar's logo spot as you scroll. Full width
              on phones; on desktop at most 80% wide (4 Dec, less crowded) and as wide as fits, so the whole hero sits
              inside the screen with a cream gap under it (same 16px as the
              sides). On desktop the headline sits on the left and the intro
              line + buttons on the right; phones stack them as before.
              It starts on the same edge as the headline (left in English,
              right in Arabic), not centred: centred, it lined up with
              nothing and looked off. The letters sit 2.2% inside their box
              (82 of 3750 units), so the box is pulled out by that much and
              the P's stem lines up with the headline (the S's edge in
              Arabic). */}
          <HeroWordmark className="mb-auto w-full text-white lg:[--wm-w:min(80%,max(20rem,calc((100svh-35rem)*4.36)))] xl:[--wm-w:min(80%,max(24rem,calc((100svh-33rem)*4.36)))] lg:w-(--wm-w) lg:ms-[calc(var(--wm-w)*-0.0219)] lg:rtl:ms-[calc(var(--wm-w)*-0.0223)]" />
          <div className="mt-6 max-w-3xl text-white lg:mt-10 lg:grid lg:max-w-none lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] md:text-sm font-semibold uppercase tracking-[0.1em] md:tracking-[0.18em] text-white/85">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                {T ? T.heroEyebrow : "Office real estate broker in Cairo"}
              </p>
              <h1 className="mt-4 font-serif text-[2.6rem] sm:text-6xl lg:text-[4.25rem] font-bold leading-[1.02] tracking-[-0.035em] text-white text-balance">
                {T ? (
                  <>
                    {T.h1.before}
                    <span className="text-accent">{T.h1.accent}</span>
                    {T.h1.after}
                  </>
                ) : (
                  <>
                    Find <span className="text-accent">your office</span> in Egypt
                  </>
                )}
              </h1>
            </div>
            <div>
              <p className="mt-5 lg:mt-0 max-w-xl text-base md:text-xl text-white/85 leading-relaxed">
                <span className="sm:hidden">{T ? T.subShort : "Cairo offices, advice you can trust."}</span>
                <span className="hidden sm:inline">
                  {T ? T.subLong : "Browse offices across Egypt's top business districts with a specialist office real estate broker on your side."}
                </span>
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link href={findHref}>
                  <Button size="lg" className="bg-accent text-white hover:bg-accent/90 font-semibold px-7 h-13 text-base md:h-14 md:px-9 md:text-lg shadow-[0_14px_36px_-12px_rgba(232,64,74,0.75)] transition-transform hover:-translate-y-0.5">
                    {T ? T.ctaFind : "Find an office"} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
                  </Button>
                </Link>
                <RequirementsTrigger config={{ intent: "rent", pageName: isAr ? "Home (AR): hero" : "Home: hero" }} fallbackHref={L("/contact")}>
                  <span className="group inline-flex items-center gap-1.5 text-base font-medium text-white/90 underline decoration-white/35 underline-offset-[6px] transition-colors hover:text-white hover:decoration-accent">
                    {T ? T.heroTalkLink : "or talk to an advisor"}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
                  </span>
                </RequirementsTrigger>
              </div>
            </div>
          </div>

          {/* The numbers: one slim line under a hairline, inside the photo.
              Hover: the number turns red and grows a little. */}
          <dl className="mt-10 md:mt-12 grid grid-cols-2 md:flex md:flex-wrap gap-x-4 gap-y-3 md:gap-x-14 border-t border-white/15 pt-5 md:pt-6 text-white">
            {[
              { end: 50, suffix: "+", label: T ? T.stats.developers : "developers" },
              { end: 1000, suffix: "+", label: T ? T.stats.listings : "listings" },
              { end: 6, suffix: "", label: T ? T.stats.locations : "office districts" },
              { end: 500, suffix: "+", label: T ? T.stats.businesses : "businesses helped" },
            ].map((s) => (
              <div key={s.label} className="group flex cursor-default items-baseline gap-3">
                <dt className="sr-only">{s.label}</dt>
                {/* Grows from its centre (never into the label beside it). */}
                <dd dir="ltr" className="inline-block origin-bottom font-serif text-xl md:text-3xl font-bold tabular-nums transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:text-accent">
                  <CountUp end={s.end} duration={2500} suffix={s.suffix} />
                </dd>
                <dd className="text-[12px] leading-tight md:whitespace-nowrap md:text-sm text-white/65 transition-colors duration-300 group-hover:text-white">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Latest closed deals — extra top margin + a small section eyebrow
          so it reads as its own moment on the page instead of a second
          card stacked on the stats above. */}
      {SHOW_RECENT_DEALS && (
      <FadeInSection>
        <section className="pt-14 md:pt-20 pb-6">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <p className="text-[11px] font-bold uppercase tracking-widest text-accent mb-4 text-center md:text-start">
              {T ? T.recentlyClosed : "Recently Closed"}
            </p>
            <DealAnnouncementCarousel lang={lang} />
          </div>
        </section>
      </FadeInSection>
      )}

      {/* New available units (3 Dec): a sideways row inside the page column,
          with the next card peeking in so it's clear you can scroll; arrows
          on desktop. */}
      <FadeInSection>
        <NewUnitsRow listings={listings} isAr={isAr} T={T} findHref={findHref} />
      </FadeInSection>

      {/* Developer Logo Strip */}
      <FadeInSection>
        <DeveloperStrip lang={lang} />
      </FadeInSection>

      {/* Services */}
      <FadeInSection>
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <div className="mb-8 md:mb-16">
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4 leading-tight">
                <span className="md:hidden">{T ? T.servicesShort : "Real estate services"}</span>
                <span className="hidden md:inline">{T ? T.servicesLong : "Comprehensive real estate services"}</span>
              </h2>
            </div>

            <ServicesExplorer lang={lang} />
          </div>
        </section>
      </FadeInSection>

      {/* Buy / Rent (2 Dec redesign): two big text links, no boxes or
          photos, so the page breathes between the services photo panel above
          and the dark "how it works" band below. No lines (4 Dec, user's
          call; the divider also landed on the outer edge in Arabic). Text is
          top-aligned so both titles sit on one line even when one description
          wraps longer; the arrows line up along the bottom. */}
      <FadeInSection>
        <section className="py-10 md:py-16">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <div className="grid md:grid-cols-2 md:gap-10">
              {[
                { href: L("/buy"), icon: Coins, eyebrow: T ? T.buy.eyebrow : "Buying", title: T ? T.buy.title : "Buy an office", desc: T ? T.buy.desc : "Units direct from developers, resale offices and leased offices that pay rent.", cta: T ? T.buy.cta : "Browse offices for sale" },
                { href: L("/rent"), icon: Building2, eyebrow: T ? T.rent.eyebrow : "Renting", title: T ? T.rent.title : "Rent an office", desc: T ? T.rent.desc : "Every office available to rent, with a broker on your side for free.", cta: T ? T.rent.cta : "Browse offices for rent" },
              ].map((d, i) => (
                <Link
                  key={d.href}
                  href={d.href}
                  className={`group relative flex items-start justify-between gap-6 py-8 md:py-12 ${i === 0 ? "md:pe-6" : "md:ps-6"}`}
                >
                  <div>
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                      <d.icon className="h-4 w-4" aria-hidden /> {d.eyebrow}
                    </span>
                    <h3 className="mt-3 font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-none tracking-[-0.03em] text-primary">
                      <span className="bg-linear-to-r from-accent to-accent bg-[length:0%_3px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_3px] rtl:bg-right-bottom">
                        {d.title}
                      </span>
                    </h3>
                    <p className="mt-4 max-w-sm text-base text-muted-foreground leading-relaxed">{d.desc}</p>
                    <span className="sr-only">{d.cta}</span>
                  </div>
                  <span
                    aria-hidden
                    className="self-end flex h-14 w-14 md:h-16 md:w-16 shrink-0 items-center justify-center rounded-full border border-primary/20 text-primary transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white group-hover:-rotate-45 rtl:group-hover:rotate-45"
                  >
                    <ArrowRight className="h-6 w-6 rtl:rotate-180" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* How It Works */}
      <FadeInSection>
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <div className="bg-primary/95 text-white rounded-3xl px-5 py-8 md:p-14 shadow-lg shadow-primary/5">
              <div className="text-center mb-7 md:mb-10 max-w-2xl mx-auto">
                <h2 className="text-2xl md:text-4xl font-serif font-bold mb-3 text-white">{T ? T.howTitle : "The right space for your business exists."}</h2>
                <p className="text-white/60 text-base">
                  {T ? T.howSub : "We're here to make sure you find it fast."}
                </p>
              </div>

              <div className="grid md:grid-cols-4 gap-3 md:gap-4">
                {[
                  { icon: ClipboardList, title: "Understand", desc: "We start by understanding your business model, budget & what you actually need from a space." },
                  { icon: BarChart3, title: "Analyze", desc: "We survey the market, map competing supply & identify options that align with your office requirements." },
                  { icon: ShieldCheck, title: "Advise", desc: "We give you an objective view of your options, including the risks, the trade-offs & even what we'd do in your position." },
                  { icon: CheckCircle2, title: "Execute", desc: "We manage the transaction from offer to handover so nothing falls through the cracks." }
                ].map((step, i) => (T ? { ...step, ...T.steps[i] } : step)).map((step, i) => (
                  <div key={i} className="flex gap-4 md:block bg-white/[0.04] rounded-2xl p-4 md:p-6 hover:bg-white/[0.08] transition-all duration-300">
                    <div className="w-10 h-10 shrink-0 bg-accent/15 rounded-full flex items-center justify-center md:mb-4 text-accent">
                      <step.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-1 md:mb-2 font-serif text-white">{step.title}</h3>
                      <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 md:mt-10 text-center">
                <RequirementsTrigger config={{ intent: "rent", pageName: isAr ? "Home (AR): how it works" : "Home: how it works" }} fallbackHref={L("/contact")}>
                  <span className="inline-flex items-center text-accent font-medium hover:text-white transition-colors">
                    {T ? T.howCta : "Tell us what you need — we'll handle the rest"} <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
                  </span>
                </RequirementsTrigger>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Locations Preview */}
      <FadeInSection>
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">{T ? T.locTitle : "Prime locations"}</h2>
                <p className="text-muted-foreground text-lg">{T ? T.locSub : "Discover offices in Egypt's most sought-after business districts."}</p>
              </div>
              <Link href={L("/locations")}>
                <Button variant="ghost" className="hidden md:flex">{T ? T.locAll : "View All Locations"} <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" /></Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Link href={areaHref("new-cairo")} className="group relative h-72 md:h-105 rounded-2xl overflow-hidden cursor-pointer shadow-lg shadow-primary/5 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 block">
                <img src="/images/new-cairo.jpg" alt={isAr ? "التجمع الخامس" : "New Cairo"} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-0 start-0 p-8">
                  <h3 className="text-3xl font-serif text-white font-bold mb-2">{isAr ? "التجمع الخامس" : "New Cairo"}</h3>
                  <p className="text-gray-300 mb-4">{T ? T.newCairoBlurb : "The new heart of business with premium administrative hubs."}</p>
                  <span className="text-accent text-sm font-bold uppercase tracking-wider flex items-center gap-2">{T ? T.explore : "Explore"} <ArrowRight className="w-4 h-4 rtl:rotate-180" /></span>
                </div>
              </Link>

              <div className="grid grid-rows-2 gap-6 md:min-h-105">
                <Link href={areaHref("sheikh-zayed")} className="group relative h-44 md:h-auto rounded-2xl overflow-hidden cursor-pointer shadow-lg shadow-primary/5 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 block">
                  <img src="/images/Sheikh-zayed.jpg" alt={isAr ? "الشيخ زايد" : "Sheikh Zayed"} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-0 start-0 p-6">
                    <h3 className="text-2xl font-serif text-white font-bold">{isAr ? "الشيخ زايد" : "Sheikh Zayed"}</h3>
                  </div>
                </Link>
                <Link href={areaHref("downtown-cairo")} className="group relative h-44 md:h-auto rounded-2xl overflow-hidden cursor-pointer shadow-lg shadow-primary/5 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 block">
                  <img src="/images/downtown-cairo.jpg" alt={isAr ? "وسط البلد" : "Downtown Cairo"} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-0 start-0 p-6">
                    <h3 className="text-2xl font-serif text-white font-bold">{isAr ? "وسط البلد" : "Downtown Cairo"}</h3>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* FAQ (4 Dec): heading on one side, numbered questions on the other,
          on the page background (no white band), so it no longer reads like
          the closing call-to-action stacked on top of it. */}
      <FadeInSection>
        <section className="pt-12 md:pt-20 pb-2 md:pb-4">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div className="lg:pt-2">
                <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary leading-tight">{T ? T.faqTitle : "Frequently asked questions"}</h2>
                <p className="mt-3 max-w-sm text-base text-muted-foreground leading-relaxed">
                  {T ? T.faqLead : "Short answers to what companies ask us most."}
                </p>
                {!T && (
                  <Link href="/faqs" className="mt-5 inline-flex items-center text-sm font-semibold text-accent hover:underline underline-offset-4">
                    See all FAQs <ArrowRight className="ms-1.5 h-4 w-4" aria-hidden />
                  </Link>
                )}
              </div>
              <Accordion type="single" collapsible className="w-full border-t border-primary/10">
                {(T ? T.faqs : HOME_FAQS).map((f, i) => (
                  <AccordionItem key={f.question} value={`item-${i + 1}`} className="border-b border-primary/10">
                    <AccordionTrigger className="gap-4 py-5 text-start text-base md:text-lg font-medium text-primary hover:text-accent hover:no-underline">
                      <span className="flex items-baseline gap-4">
                        <span dir="ltr" className="w-6 shrink-0 font-serif text-sm font-bold tabular-nums text-accent/80">{String(i + 1).padStart(2, "0")}</span>
                        <span>{f.question}</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="ps-10 text-muted-foreground text-base leading-relaxed">
                      {f.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Final call to action (4 Dec): an open row (no box) on a soft glow,
          with real advisor faces and three reasons to reach out. */}
      <FadeInSection>
        <section className="relative isolate py-14 md:py-20">
          {/* Soft edgeless glow (no box): a light lift behind the heading and a
              faint red warmth behind the buttons; mirrored for Arabic. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 rtl:-scale-x-100 bg-[radial-gradient(80%_35%_at_40%_22%,rgba(255,255,255,1),transparent_75%),radial-gradient(75%_28%_at_50%_82%,rgba(232,64,74,0.16),transparent_75%)] md:bg-[radial-gradient(50%_65%_at_28%_45%,rgba(255,255,255,1),transparent_75%),radial-gradient(40%_60%_at_78%_50%,rgba(232,64,74,0.2),transparent_75%),radial-gradient(70%_45%_at_50%_95%,rgba(17,17,17,0.06),transparent_75%)]"
          />
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center border-b border-primary/15 pb-12 md:pb-16">
              <div>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary leading-[1.1] tracking-[-0.02em] text-balance">
                  {T ? T.finalTitle : "Need personalized guidance?"}
                </h2>
                <p className="mt-4 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
                  {T ? T.finalText : "Our team is ready to listen to your requirements and offer tailored advice for your business."}
                </p>
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
                  {(T ? T.finalPoints : ["Free for tenants", "A reply the same day", "All across Cairo"]).map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-sm font-medium text-primary">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col items-start gap-5 lg:items-end">
                <div className="flex items-center gap-3">
                  <div className="flex">
                    {/* Faces pre-cropped per photo (public/images/optimized/advisors); overlap uses logical margins so EN and AR match. */}
                    {["ahmed-eslam", "mohamed-safwat", "omar-gamal", "ahmed-ali"].map((f) => (
                      <img
                        key={f}
                        src={`/images/optimized/advisors/${f}.jpg`}
                        alt=""
                        aria-hidden
                        loading="lazy"
                        width={48}
                        height={48}
                        className="-ms-3 first:ms-0 h-12 w-12 rounded-full object-cover ring-[3px] ring-background bg-[#2a2826]"
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-primary/70">{T ? T.finalTeam : "PLACES advisors"}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <RequirementsTrigger config={{ intent: "rent", pageName: isAr ? "Home (AR): final call to action" : "Home: final call to action" }} fallbackHref={L("/contact")}>
                    <Button size="lg" className="bg-accent hover:bg-accent/90 text-white px-7 h-13 text-base font-semibold shadow-[0_14px_36px_-12px_rgba(232,64,74,0.7)] transition-transform hover:-translate-y-0.5">
                      {T ? T.finalCta : "Talk to an advisor"} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
                    </Button>
                  </RequirementsTrigger>
                  <a
                    href="https://wa.me/201063618217"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-13 items-center gap-2 rounded-full border border-primary/20 bg-white px-6 text-base font-semibold text-primary transition-colors hover:border-primary/50"
                  >
                    <MessageCircle className="h-4 w-4" /> {T ? T.finalWhatsApp : "WhatsApp"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      <Footer />
      <CornerSlideMagnet />
    </div>
  );
}

/** "New available units" (4 Dec): slim cards, four in the page column, arrows + a progress line. */
function NewUnitsRow({ listings, isAr, T, findHref }: { listings: Listing[]; isAr: boolean; T: typeof HOME_AR | null; findHref: string }) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  // Progress line: how much of the row is in view, and where.
  const [bar, setBar] = useState({ size: 1, offset: 0 });
  const updateBar = () => {
    const row = rowRef.current;
    if (!row || row.scrollWidth <= 0) return;
    const size = Math.min(1, row.clientWidth / row.scrollWidth);
    const offset = Math.abs(row.scrollLeft) / row.scrollWidth; // RTL scrolls negative
    setBar({ size, offset });
  };
  useEffect(() => {
    updateBar();
    window.addEventListener("resize", updateBar);
    return () => window.removeEventListener("resize", updateBar);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listings.length]);
  // One card's width per click; in RTL the row scrolls the other way.
  const scrollBy = (dir: 1 | -1) => {
    const row = rowRef.current;
    const card = row?.firstElementChild as HTMLElement | null;
    if (!row || !card) return;
    row.scrollBy({ left: dir * (card.offsetWidth + 24) * (isAr ? -1 : 1), behavior: "smooth" });
  };
  return (
    <section className="py-10 md:py-14">
      <div className="container mx-auto px-6 md:px-10 max-w-7xl">
        <div className="flex justify-between items-center gap-4 mb-6 md:mb-8">
          <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-accent bg-accent/10 px-4 py-2 rounded-full shadow-sm shadow-accent/20">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
            </span>
            {T ? T.newUnits : "New Available Units"}
          </span>
          <div className="hidden md:flex items-center gap-5">
            <Link href={findHref} className="inline-flex items-center text-primary font-medium hover:text-accent transition-colors group">
              {T ? T.viewAll : "View all available offices"} <ArrowRight className="ms-2 w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
            <div className="flex gap-2">
              <button type="button" onClick={() => scrollBy(-1)} aria-label={isAr ? "السابق" : "Previous offices"} className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/15 bg-white text-primary transition-colors hover:border-accent hover:text-accent">
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button type="button" onClick={() => scrollBy(1)} aria-label={isAr ? "التالي" : "Next offices"} className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-accent">
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>

        {/* Inside the page column: 4 cards on desktop, 3 on small laptops, 2 on
            tablets; phones show one card with the next one peeking in. */}
        <div
          ref={rowRef}
          onScroll={updateBar}
          className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-ps-6 sm:scroll-ps-0 -mx-6 px-6 sm:mx-0 sm:px-0 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {listings.map((listing) => (
            <div key={listing.id} className="w-[78%] sm:w-[calc((100%-1.5rem)/2)] md:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-4.5rem)/4)] shrink-0 snap-start">
              <HomeListingCard listing={listing} lang={isAr ? "ar" : "en"} />
            </div>
          ))}
        </div>

        {/* Progress line under the row */}
        {bar.size < 1 && (
          <div className="relative mt-6 h-0.5 rounded-full bg-primary/10" aria-hidden>
            <div
              className="absolute top-0 h-full rounded-full bg-primary/60 transition-[inset-inline-start] duration-150"
              style={{ width: `${bar.size * 100}%`, insetInlineStart: `${bar.offset * 100}%` }}
            />
          </div>
        )}

        <div className="mt-6 text-center md:hidden">
          <Link href={findHref}>
            <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">
              {T ? T.viewAll : "View all listings"}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
