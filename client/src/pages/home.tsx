import { Link, useLocation } from "wouter";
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
import { ListingCard } from "@/components/listings/ListingCard";
import { ListingCardAr } from "@/components/listings/ListingCardAr";
import { ArrowRight, Building2, ClipboardList, BarChart3, ShieldCheck, CheckCircle2, Coins } from "lucide-react";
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
    // Own key + limit: the homepage shows 4 cards; fetching all listings
    // here cost ~150 KB on the most-visited page.
    queryKey: ["home-listings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from<Listing>("listings")
        .select("*")
        .eq('is_test', false)
        .eq("property_type", "admin")
        .neq("rental_status", "rented")
        .order("updated_at", { ascending: false })
        .limit(4);
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen font-sans flex flex-col bg-background" lang={isAr ? "ar" : undefined}>
      {/* Arabic FAQ JSON-LD comes from the server render. */}
      {!isAr && <SchemaMarkup schema={faqSchema(HOME_FAQS)} />}
      <Navbar />

      {/* Hero Section */}
      {/* Phones (2 Dec): a shorter hero (about two thirds of the screen) so the
          landscape photo isn't zoomed in and stretched to fill a tall screen;
          desktop keeps the full-height hero. */}
      <section className="relative h-[66svh] min-h-[500px] max-h-[620px] md:max-h-none md:h-[85vh] md:min-h-[580px] flex items-center justify-center overflow-hidden pt-16 md:pt-0">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-section.jpg"
            alt={T ? T.heroAlt : "Modern Office Building"}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#111111]/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[#F5F0EA]/15 mix-blend-overlay" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10 max-w-7xl text-center text-white">
          <div className="animate-in fade-in zoom-in duration-1000 slide-in-from-bottom-10">
            <h1 className="font-serif text-[2.1rem] sm:text-5xl md:text-7xl font-bold mb-3 md:mb-6 tracking-tight leading-tight text-white">
              {T ? (
                <>
                  {T.h1.before}
                  <span className="text-accent">{T.h1.accent}</span>
                  {T.h1.after}
                </>
              ) : (
                <>
                  Find <span className="text-accent">Your Office</span> in Egypt
                </>
              )}
            </h1>
            {/* Mobile gets the tight one-line subtitle; sm+ gets the fuller
                statement. Prevents 3-line wrap on phones. */}
            <p className="text-base md:text-xl text-white mb-6 md:mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
              <span className="sm:hidden">{T ? T.subShort : "Cairo offices, advice you can trust."}</span>
              <span className="hidden sm:inline">
                {T ? T.subLong : "Browse offices across Egypt's top business districts with a specialist office real estate broker on your side."}
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <Link href={findHref}>
                <Button size="lg" className="bg-accent text-white hover:bg-accent/90 font-bold px-6 h-12 text-base md:px-8 md:h-14 md:text-lg shadow-xl shadow-accent/30 transition-all hover:scale-105">
                  {T ? T.ctaFind : "Find an Office"}
                </Button>
              </Link>
              <RequirementsTrigger config={{ intent: "rent", pageName: isAr ? "Home (AR): hero" : "Home: hero" }} fallbackHref={L("/contact")}>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary font-medium px-6 h-12 text-base md:px-8 md:h-14 md:text-lg backdrop-blur-sm bg-white/10">
                  {T ? T.ctaTalk : "Talk to Us"}
                </Button>
              </RequirementsTrigger>
            </div>
          </div>
        </div>

        <div className="hidden md:block absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/40 z-10">
          <div className="w-px h-16 bg-linear-to-b from-transparent via-white to-transparent" />
        </div>
      </section>

      {/* Stats Trust Bar — slimmed to a light inline strip so it reads as
          part of the hero-close, not as a floating card competing with
          the deals section below. Card treatment stripped (no shadow, no
          heavy background), just hairline dividers between numbers. */}
      <FadeInSection>
        <section className="pt-8 md:pt-10 pb-6 md:pb-8 relative z-20 bg-white/60 backdrop-blur-sm">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 text-center md:divide-x md:rtl:divide-x-reverse md:divide-primary/10">
              <div className="md:px-4">
                <p dir="ltr" className="text-2xl md:text-4xl font-serif font-bold text-primary hover:text-accent transition-colors cursor-default mb-1">
                  <CountUp end={50} duration={3500} suffix="+" />
                </p>
                <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-widest">{T ? T.stats.developers : "Developers"}</p>
              </div>
              <div className="md:px-4">
                <p dir="ltr" className="text-2xl md:text-4xl font-serif font-bold text-primary hover:text-accent transition-colors cursor-default mb-1">
                  <CountUp end={1000} duration={3500} suffix="+" />
                </p>
                <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-widest">{T ? T.stats.listings : "Listings"}</p>
              </div>
              <div className="md:px-4">
                <p dir="ltr" className="text-2xl md:text-4xl font-serif font-bold text-primary hover:text-accent transition-colors cursor-default mb-1">
                  <CountUp end={6} duration={3500} />
                </p>
                <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-widest">{T ? T.stats.locations : "Key Locations"}</p>
              </div>
              <div className="md:px-4">
                <p dir="ltr" className="text-2xl md:text-4xl font-serif font-bold text-primary hover:text-accent transition-colors cursor-default mb-1">
                  <CountUp end={500} duration={3500} suffix="+" />
                </p>
                <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-widest">{T ? T.stats.businesses : "Businesses Helped"}</p>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Latest closed deals — extra top margin + a small section eyebrow
          so it reads as its own moment on the page instead of a second
          card stacked on the stats above. */}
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

      {/* Curated Opportunities */}
      <FadeInSection>
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <div className="flex justify-between items-center mb-8">
              <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-accent bg-accent/10 px-4 py-2 rounded-full shadow-sm shadow-accent/20">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
                </span>
                {T ? T.newUnits : "New Available Units"}
              </span>
              <Link href={findHref} className="hidden md:inline-flex items-center text-primary font-medium hover:text-accent transition-colors group">
                {T ? T.viewAll : "View all available offices"} <ArrowRight className="ms-2 w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
            </div>

            {/* Phones: a sideways-swiping row (one card and a peek of the next)
                instead of four full cards stacked down the page (2 Dec). */}
            <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-6xl mx-auto overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-6 px-6 sm:mx-auto sm:px-0 pb-2 sm:pb-0 [scrollbar-width:none]">
              {listings.slice(0, 4).map((listing) => (
                <div key={listing.id} className="w-[85%] shrink-0 snap-start sm:w-auto">
                  {isAr ? <ListingCardAr listing={listing} /> : <ListingCard listing={listing} />}
                </div>
              ))}
            </div>

            <div className="mt-6 text-center md:hidden">
              <Link href={findHref}>
                <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">
                  {T ? T.viewAll : "View all listings"}
                </Button>
              </Link>
            </div>
          </div>
        </section>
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

      {/* Buy / Rent (2 Dec redesign): two big text links between hairlines,
          no boxes or photos, so the page breathes between the services
          photo panel above and the dark "how it works" band below. */}
      <FadeInSection>
        <section className="py-10 md:py-16">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <div className="grid md:grid-cols-2 border-y border-primary/15 md:divide-x md:rtl:divide-x-reverse divide-primary/15">
              {[
                { href: L("/buy"), icon: Coins, eyebrow: T ? T.buy.eyebrow : "Buying", title: T ? T.buy.title : "Buy an office", desc: T ? T.buy.desc : "Units direct from developers, resale offices and leased offices that pay rent.", cta: T ? T.buy.cta : "Browse offices for sale" },
                { href: L("/rent"), icon: Building2, eyebrow: T ? T.rent.eyebrow : "Renting", title: T ? T.rent.title : "Rent an office", desc: T ? T.rent.desc : "Every office available to rent, with a broker on your side for free.", cta: T ? T.rent.cta : "Browse offices for rent" },
              ].map((d, i) => (
                <Link
                  key={d.href}
                  href={d.href}
                  className={`group relative flex items-end justify-between gap-6 py-8 md:py-12 ${i === 0 ? "md:pe-10 border-b md:border-b-0 border-primary/15" : "md:ps-10"}`}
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
                    className="flex h-14 w-14 md:h-16 md:w-16 shrink-0 items-center justify-center rounded-full border border-primary/20 text-primary transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white group-hover:-rotate-45 rtl:group-hover:rotate-45"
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

      {/* FAQ */}
      <FadeInSection>
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-primary mb-8">{T ? T.faqTitle : "Frequently asked questions"}</h2>
            <Accordion type="single" collapsible className="w-full">
              {(T ? T.faqs : HOME_FAQS).map((f, i, all) => (
                <AccordionItem key={f.question} value={`item-${i + 1}`} className={i < all.length - 1 ? "border-b border-border/40" : undefined}>
                  <AccordionTrigger className="text-lg font-medium text-primary hover:text-accent hover:no-underline text-start">
                    {f.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                    {f.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </FadeInSection>

      {/* Final CTA */}
      <FadeInSection>
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <div className="bg-white rounded-3xl shadow-xl shadow-primary/5 border border-border/40 px-6 py-10 md:p-20 text-center">
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4 md:mb-6">{T ? T.finalTitle : "Need personalized guidance?"}</h2>
              <p className="text-base md:text-lg text-muted-foreground mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed">
                {T ? T.finalText : "Our team is ready to listen to your requirements and offer tailored advice for your business."}
              </p>
              <RequirementsTrigger config={{ intent: "rent", pageName: isAr ? "Home (AR): final call to action" : "Home: final call to action" }} fallbackHref={L("/contact")}>
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white px-6 h-12 text-base md:px-10 md:h-14 md:text-lg font-medium shadow-lg shadow-accent/30 transition-all hover:scale-105">
                  {T ? T.finalCta : "Talk to an Advisor"}
                </Button>
              </RequirementsTrigger>
            </div>
          </div>
        </section>
      </FadeInSection>

      <Footer />
      <CornerSlideMagnet />
    </div>
  );
}
