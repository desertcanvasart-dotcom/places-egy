import { Link, useLocation } from "wouter";
import { useHeroLogoBig } from "@/lib/hero-logo";
import { Menu, X, Building2, TrendingUp, Handshake, Repeat, Coins, MessageCircle, ChevronDown, ArrowRight, Newspaper, HelpCircle, BookOpen, Compass, Sparkles, Key, Quote } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { NavbarFavoriteButton } from "@/components/NavbarFavoriteButton";
import { LanguagePicker, LanguagePickerInline } from "@/components/layout/LanguagePicker";
import { useLang } from "@/lib/ui-text";
import { englishPath } from "@/lib/i18n";
import { STORIES_HUB, storiesLive } from "@/lib/customer-stories";

// Titles come from UI (lib/ui-text.ts) so the menu follows the page language.
const RESOURCES = [
  { key: "blog", href: "/blog", icon: Newspaper },
  { key: "guides", href: "/guides", icon: Compass },
  { key: "stories", href: STORIES_HUB, icon: Quote },
  { key: "faqs", href: "/faqs", icon: HelpCircle },
  { key: "glossary", href: "/glossary", icon: BookOpen },
] as const;

const SERVICES = [
  { key: "tenantRep", href: "/services/tenant-representation", icon: Handshake },
  { key: "primary", href: "/services/primary-property", icon: Building2 },
  { key: "resale", href: "/services/property-resale", icon: Repeat },
  { key: "investment", href: "/services/investment-consultation", icon: TrendingUp },
  { key: "income", href: "/services/income-generating-property", icon: Coins },
] as const;

const WHATSAPP_HREF = "https://wa.me/201063618217";

type Tone = "light" | "dark";

/**
 * Luminance (0 black … 1 white) and alpha of a computed CSS colour. Handles
 * rgb()/rgba() and the oklab()/oklch() values Tailwind v4 produces for
 * colours with opacity (L is perceptual lightness, so luminance ≈ L³).
 */
function parseColor(c: string): { lum: number; alpha: number } | null {
  const ok = c.match(/okl(?:ab|ch)\(([^)]+)\)/);
  if (ok) {
    const [main, alpha = "1"] = ok[1].split("/");
    const L = parseFloat(main.trim().split(/\s+/)[0]);
    const l = main.trim().split(/\s+/)[0].endsWith("%") ? L / 100 : L;
    return { lum: l ** 3, alpha: alpha.trim().endsWith("%") ? parseFloat(alpha) / 100 : parseFloat(alpha) };
  }
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = "1"] = m[1].split(/[ ,/]+/).filter(Boolean);
  const lin = (v: string) => {
    const x = Number(v) / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  };
  return { lum: 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b), alpha: Number(a) };
}

/**
 * What the bar is sitting on (2 Dec): looks at the page content right behind
 * it. A photo, video or gradient counts as dark (heroes darken their photos);
 * otherwise the first solid background decides. Cream / white → "light".
 */
function toneBehind(header: HTMLElement): Tone {
  const y = Math.round(header.offsetHeight / 2);
  // Middle of the bar first: the edges can sit on the page margin beside an
  // inset hero panel (3 Dec), which made the logo dark over a dark photo.
  for (const x of [Math.round(window.innerWidth / 2), 16]) {
    for (const el of document.elementsFromPoint(x, y)) {
      if (header.contains(el)) continue;
      if (el instanceof HTMLImageElement || el instanceof HTMLVideoElement || el instanceof HTMLCanvasElement) return "dark";
      const cs = getComputedStyle(el);
      if (cs.backgroundImage && cs.backgroundImage !== "none") return "dark";
      const c = parseColor(cs.backgroundColor);
      if (c && c.alpha > 0.5) return c.lum > 0.45 ? "light" : "dark";
    }
  }
  const body = parseColor(getComputedStyle(document.body).backgroundColor);
  return body && body.lum <= 0.45 ? "dark" : "light";
}

/** `solid`: always use the solid bar (pages without a dark photo header). */
export function Navbar({ solid = false }: { solid?: boolean } = {}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);
  const { t, href, isAr } = useLang();
  // No Arabic FAQ section or glossary (29 Nov): Arabic menus leave them out.
  // Customer Stories (5 Dec): in the menu only once enough stories are live
  // (always in the local preview).
  const resources = RESOURCES.filter(
    (r) => !(isAr && (r.key === "faqs" || r.key === "glossary")) && (r.key !== "stories" || storiesLive(import.meta.env.DEV)),
  );
  // Menu text: Arabic gets its own size and weight (Cairo reads larger than
  // Plus Jakarta at the same px; semibold is how Arabic menus usually look).
  const navText = isAr ? "text-[15px] font-semibold px-2 xl:px-3" : "text-[15px] font-medium px-2 xl:px-3";
  // The Arabic blog lives on WordPress: its own switcher sits on the page.
  const blogPage = /^\/(ar\/)?blog(\/|$)/.test(location);
  const enLocation = englishPath(location);

  const isActive = (path: string) => enLocation === path;

  const hasHero =
    ["/", "/listings", "/admin"].includes(enLocation) ||
    enLocation.startsWith("/developers/") ||
    /^\/locations\/[^/]+$/.test(enLocation) ||
    /^\/admin\/[^/]+$/.test(enLocation);
  // Homepage (4 Dec): while the hero's big wordmark is up, the bar stays
  // see-through and hides its own logo; the wordmark flies into that spot.
  const heroLogoBig = useHeroLogoBig();
  const useSolid = solid || !hasHero || (scrolled && !heroLogoBig);

  // The bar takes the colour of the section behind it (2 Dec): cream/white
  // sections get a light bar with dark text, dark bands and photos the dark
  // bar. Re-checked on scroll, resize, route change and as content loads.
  const headerRef = useRef<HTMLElement | null>(null);
  const [tone, setTone] = useState<Tone>("dark");
  useEffect(() => {
    // Throttled to one check per 80 ms while scrolling.
    let pending = 0;
    const check = () => {
      if (pending) return;
      pending = window.setTimeout(() => {
        pending = 0;
        if (headerRef.current) setTone(toneBehind(headerRef.current));
      }, 80);
    };
    check();
    const timers = [150, 600, 1500, 3000].map((ms) => window.setTimeout(check, ms));
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    const ro = new ResizeObserver(check);
    ro.observe(document.body);
    return () => {
      clearTimeout(pending);
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      ro.disconnect();
    };
  }, [location]);
  // The open phone menu is a dark panel: keep the bar dark with it.
  const light = tone === "light" && !isMobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobile = () => {
    setIsMobileMenuOpen(false);
    setOpenMobileSection(null);
  };

  const toggleSection = (key: string) =>
    setOpenMobileSection((curr) => (curr === key ? null : key));

  return (
    <header ref={headerRef} data-tone={light ? "light" : "dark"} className={cn(
      "group/nav fixed top-0 w-full transition-all duration-500",
      light ? "text-primary" : "text-white",
      // Open phone menu sits above the corner popups (also z-50).
      isMobileMenuOpen ? "z-[60]" : "z-50",
      useSolid
        ? // No line or shadow under the bar (3 Dec): it blends into the page as you scroll.
          light
          ? "bg-background/90 backdrop-blur-xl border-b border-transparent"
          : "bg-primary/90 backdrop-blur-xl border-b border-transparent"
        : "bg-transparent border-b border-transparent"
    )}>
      {/* Both languages (30 Nov): the menu follows the logo in reading order
          and the buttons sit at the far end (logo on the left in English, on
          the right in Arabic). Replaced a mathematically centred menu, which
          crowded the buttons when labels ran long. */}
      <div className={cn(
        "w-full px-6 md:px-10 h-20 flex items-center justify-between",
        "lg:justify-start lg:gap-5 xl:gap-10",
      )}>
        {/* Logo (start of the bar) */}
        <Link href={href("/")} className="flex items-center gap-2 shrink-0">
          <img data-nav-logo src="/images/places-logo.png" alt="PLACES" width={130} height={40} className={cn("h-10 w-auto brightness-0 shrink-0 transition-[filter] duration-500", !light && "invert", heroLogoBig && !isMobileMenuOpen && "opacity-0")} />
        </Link>

        {/* Menu, right after the logo */}
        <div className="hidden lg:flex items-center gap-2">
          <NavigationMenu delayDuration={0} skipDelayDuration={0} dir={isAr ? "rtl" : "ltr"}>
            <NavigationMenuList className="gap-0">
              {/* Properties */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={cn("bg-transparent hover:text-accent", light ? "text-primary hover:bg-primary/5 data-[state=open]:bg-primary/5" : "text-white hover:bg-white/10", navText)}>{t.adminOffices}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <AdminOfficesMenuContent />
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Locations */}
              <NavigationMenuItem>
                <Link href={href("/locations")} className={cn(navigationMenuTriggerStyle(), "bg-transparent hover:text-accent transition-colors", light ? "text-primary hover:bg-primary/5" : "text-white hover:bg-white/10", navText, isActive("/locations") && "text-accent font-medium")}>
                  {t.locations}
                </Link>
              </NavigationMenuItem>

              {/* Services */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={cn("bg-transparent hover:text-accent", light ? "text-primary hover:bg-primary/5 data-[state=open]:bg-primary/5" : "text-white hover:bg-white/10", navText)}>{t.services}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[280px] gap-1.5 p-3">
                    {SERVICES.map((item) => (
                      <li key={item.key}>
                        <Link href={href(item.href)} className="flex items-center gap-2.5 select-none rounded-md px-3 py-2 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <item.icon className="w-4 h-4 shrink-0" />
                          <div className="text-sm font-medium leading-none">{t.servicesItems[item.key]}</div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* About */}
              <NavigationMenuItem>
                <Link href={href("/why-places")} className={cn(navigationMenuTriggerStyle(), "bg-transparent hover:text-accent transition-colors", light ? "text-primary hover:bg-primary/5" : "text-white hover:bg-white/10", navText, isActive("/why-places") && "text-accent font-medium")}>
                  {t.about}
                </Link>
              </NavigationMenuItem>

              {/* Resources */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={cn("bg-transparent hover:text-accent", light ? "text-primary hover:bg-primary/5 data-[state=open]:bg-primary/5" : "text-white hover:bg-white/10", navText)}>{t.resources}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-55 gap-1.5 p-3">
                    {resources.map((item) => (
                      <li key={item.key}>
                        <Link href={item.key === "blog" && isAr ? "/ar/blog" : href(item.href)} className="flex items-center gap-2.5 select-none rounded-md px-3 py-2 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <item.icon className="w-4 h-4 shrink-0" />
                          <span className="text-sm font-medium leading-none">{t.resourcesItems[item.key]}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Desktop buttons, pushed to the end of the bar */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0 lg:ms-auto">
          {/* Language picker: every page except the blog (WordPress has its own). */}
          {!blogPage && <LanguagePicker />}
          <Link href={href("/contact")} className="hidden xl:block">
            <Button variant="outline" size="sm" className={cn("rounded-full px-4 h-9 text-sm bg-transparent", light ? "border-primary/20 text-primary hover:bg-primary/5 hover:text-primary hover:border-primary/40" : "border-white/30 text-white hover:bg-white/10 hover:text-white hover:border-white/50", isAr ? "font-semibold" : "font-medium")}>
              {t.contact}
            </Button>
          </Link>
          <Link href={href("/listings")}>
            <Button size="sm" className={cn("rounded-full px-4 h-9 text-sm bg-accent hover:bg-accent/90 text-primary shadow-lg shadow-accent/20", isAr ? "font-semibold" : "font-medium")}>
              {t.browseListings}
            </Button>
          </Link>
          <NavbarFavoriteButton />
        </div>

        {/* Mobile Menu Toggle — p-3 pushes tap target to 48×48 (well above
            iOS/Android 44×44 minimum) so users don't miss the hamburger
            when they mean to tap it. */}
        <button
          className={cn("lg:hidden p-3 -me-2", light ? "text-primary" : "text-white")}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? t.closeMenu : t.openMenu}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-primary border-b border-white/10 shadow-xl py-4 px-4 flex flex-col gap-2 animate-in slide-in-from-top-5 text-white h-[calc(100vh-5rem)] overflow-y-auto pb-20">
          {/* Browse Listings — primary CTA at top */}
          <Link href={href("/listings")} onClick={closeMobile}>
            <Button className="w-full bg-accent text-primary hover:bg-accent/90 font-semibold py-4 text-sm">
              {t.browseListings}
            </Button>
          </Link>
          {!blogPage && <LanguagePickerInline onPick={closeMobile} />}

          {/* Properties (expandable) */}
          <div className="border-b border-white/10">
            <button
              onClick={() => toggleSection("properties")}
              className={cn(
                "w-[calc(100%+1.5rem)] flex items-center justify-between text-lg font-medium py-3 px-3 -mx-3 rounded-md transition-colors hover:text-accent",
                openMobileSection === "properties" ? "text-accent bg-white/5" : "text-white",
              )}
            >
              {t.adminOffices}
              <ChevronDown className={cn("w-4 h-4 transition-transform", openMobileSection === "properties" && "rotate-180")} />
            </button>
            {openMobileSection === "properties" && (
              <div className="pb-3 ps-4 flex flex-col gap-1 border-s border-white/10">
                {/* Mobile mirrors the desktop 2x2 card layout as a stacked
                    list — each row has an icon + title + tagline so mobile
                    users get the same context without needing the card
                    treatment. Tap targets are py-3 = 48px vertical, well
                    above the 44px iOS/Android minimum. */}
                {ADMIN_SUBTYPES.map((item) => {
                  const Icon = item.icon;
                  const text = t.adminItems[item.key];
                  return (
                    <Link
                      key={item.href}
                      href={href(item.href)}
                      onClick={closeMobile}
                      className="flex items-center gap-3 py-3 px-2 rounded-md hover:bg-white/5 transition-colors"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-accent shrink-0">
                        <Icon className="h-4 w-4" strokeWidth={2.2} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white">{text.title}</div>
                        <p className="text-[11px] text-white/60 leading-tight mt-0.5">{text.tagline}</p>
                      </div>
                    </Link>
                  );
                })}
                <Link href={href("/admin")} onClick={closeMobile} className="text-xs font-semibold text-accent hover:text-accent/80 ps-2 mt-2 inline-flex items-center gap-1">{t.viewAllAdmin} <ArrowRight className="w-3 h-3 rtl:rotate-180" /></Link>
              </div>
            )}
          </div>

          {/* Locations (flat) */}
          <Link href={href("/locations")} onClick={closeMobile} className="text-lg font-medium py-3 border-b border-white/10 hover:text-accent">{t.locations}</Link>

          {/* Services (expandable) */}
          <div className="border-b border-white/10">
            <button
              onClick={() => toggleSection("services")}
              className={cn(
                "w-[calc(100%+1.5rem)] flex items-center justify-between text-lg font-medium py-3 px-3 -mx-3 rounded-md transition-colors hover:text-accent",
                openMobileSection === "services" ? "text-accent bg-white/5" : "text-white",
              )}
            >
              {t.services}
              <ChevronDown className={cn("w-4 h-4 transition-transform", openMobileSection === "services" && "rotate-180")} />
            </button>
            {openMobileSection === "services" && (
              <div className="pb-3 ps-4 flex flex-col gap-2">
                {SERVICES.map((item) => (
                  <Link key={item.key} href={href(item.href)} onClick={closeMobile} className="text-sm hover:text-accent">
                    {t.servicesItems[item.key]}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* About (flat) */}
          <Link href={href("/why-places")} onClick={closeMobile} className="text-lg font-medium py-3 border-b border-white/10 hover:text-accent">{t.about}</Link>

          {/* Resources (expandable) */}
          <div className="border-b border-white/10">
            <button
              onClick={() => toggleSection("resources")}
              className={cn(
                "w-[calc(100%+1.5rem)] flex items-center justify-between text-lg font-medium py-3 px-3 -mx-3 rounded-md transition-colors hover:text-accent",
                openMobileSection === "resources" ? "text-accent bg-white/5" : "text-white",
              )}
            >
              {t.resources}
              <ChevronDown className={cn("w-4 h-4 transition-transform", openMobileSection === "resources" && "rotate-180")} />
            </button>
            {openMobileSection === "resources" && (
              <div className="pb-3 ps-4 flex flex-col gap-2">
                {resources.map((item) => (
                  <Link key={item.key} href={item.key === "blog" && isAr ? "/ar/blog" : href(item.href)} onClick={closeMobile} className="text-sm hover:text-accent inline-flex items-center gap-2">
                    <item.icon className="w-4 h-4" /> {t.resourcesItems[item.key]}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Contact (flat) */}
          <Link href={href("/contact")} onClick={closeMobile} className="text-lg font-medium py-3 border-b border-white/10 hover:text-accent">{t.contact}</Link>

          {/* WhatsApp direct link — GA4 outbound_click so we can measure
              which pages drive the most WA taps from the mobile nav. */}
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent("outbound_click", {
                channel: "whatsapp",
                source: "navbar_mobile",
                page_url:
                  typeof window !== "undefined" ? window.location.pathname : null,
              });
              closeMobile();
            }}
            className="flex items-center gap-2 text-base font-medium py-3 text-accent hover:text-accent/80"
          >
            <MessageCircle className="w-5 h-5" /> {t.whatsappDirect}
          </a>
        </div>
      )}
    </header>
  );
}

// Admin Offices dropdown — reoriented from "property TYPE" to "deal INTENT"
// per user request 2026-09-07. Every visitor has one of these 4 questions on
// their mind when they click Admin Offices; giving them a one-tap path to
// the right filter cuts the number of clicks to the listing that fits them.
//
// Each item has a lucide icon (for visual scanning in a 2x2 grid), a bold
// title, and a one-line clarifier that removes any ambiguity about the
// deal type.
//
// Rent / Sale / Income Property go to the /rent, /buy and /income-property
// hubs (2026-11-27): same admin-office listings, but indexable pages built to
// rank, instead of filtered /listings?… URLs that robots.txt blocks.
const ADMIN_SUBTYPES = [
  { key: "rent", href: "/rent", icon: Key },
  { key: "sale", href: "/buy", icon: Handshake },
  { key: "income", href: "/income-property", icon: TrendingUp },
  { key: "primary", href: "/services/primary-property", icon: Sparkles },
] as const;

// Intent-first 2x2 grid dropdown. Each cell is a fast-decision card: an
// icon in an accent-tinted circle, a bold intent label, a one-line
// clarifier. Cards get an accent border + subtle lift on hover so users
// know they're clickable without needing an underline or explicit CTA.
//
// The bottom "View all admin offices →" row is preserved as a fifth
// escape hatch for browsers who want to scan every listing rather than
// commit to a specific deal type.
//
// Sizing: total width ~440px on desktop, comfortable click targets
// (~140px wide × ~110px tall per card, well above the 44px minimum).
// Mobile layout is handled separately in the hamburger menu below,
// so this component only renders on lg: viewports.
// Tightened 2026-09-07 per user feedback: icons now sit inline with the
// title (was stacked above) and the whole dropdown shrunk from 440px to
// 360px. Each card dropped from ~110px tall to ~68px tall — roughly 40%
// smaller vertically. Still fully accessible: card is 168px wide × 68px
// tall = well above the 44px minimum tap target.
// Intent-first 2x2 dropdown. Wrapper uses the site's warm cream tone
// (matches the FadeInSection cards on the homepage) so the panel feels
// like an editorial extension of PLACES's design language, not a
// generic bootstrap dropdown floating on white.
//
// Cards float on top with slightly-off-white surfaces + accent hover
// tint. The header row and footer link have their own faint separators
// so the eye reads: [heading] → [choices] → [browse everything].
function AdminOfficesMenuContent() {
  const { t, href } = useLang();
  return (
    <div className="w-92 bg-[#F8F5F1] p-4 rounded-md">
      {/* Eyebrow — anchors what the visitor is looking at */}
      <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-3">
        {t.lookingFor}
      </p>
      <div className="grid grid-cols-2 gap-2">
        {ADMIN_SUBTYPES.map((item) => {
          const Icon = item.icon;
          const text = t.adminItems[item.key];
          return (
            <Link
              key={item.href}
              href={href(item.href)}
              className="group/card flex flex-col select-none rounded-lg no-underline outline-none bg-white border border-border/40 px-3 py-3 transition-all hover:border-accent/60 hover:bg-accent/[0.03] hover:-translate-y-0.5 hover:shadow-sm focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/30"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/10 text-accent shrink-0 transition-colors group-hover/card:bg-accent group-hover/card:text-accent-foreground">
                  <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                </div>
                <div className="text-sm font-semibold text-foreground leading-none">
                  {text.title}
                </div>
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground leading-snug">
                {text.tagline}
              </p>
            </Link>
          );
        })}
      </div>
      <div className="mt-3 pt-3 border-t border-primary/10">
        <Link
          href={href("/admin")}
          className="group/all flex items-center justify-between px-1 py-1 text-xs font-semibold text-primary hover:text-accent transition-colors"
        >
          <span>{t.viewAllAdmin}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/all:translate-x-0.5 rtl:rotate-180 rtl:group-hover/all:-translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
