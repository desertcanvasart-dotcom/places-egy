import { Switch, Route, useLocation } from "wouter";
import { useEffect, useLayoutEffect, lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CookieBanner } from "@/components/CookieBanner";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { BookMeetingFloat } from "@/components/BookMeetingFloat";
import { SignupGateModal } from "@/components/SignupGateModal";
import { ConciergeWidget } from "@/components/magnets/ConciergeWidget";
import { ChunkErrorBoundary } from "@/components/ChunkErrorBoundary";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { alternatesFor, langOfPath } from "@/lib/i18n";

// Eager imports — Home loads on first paint, NotFound is imported as a
// component by faqs-section + locations/detail (React.lazy can't be used
// when the result is rendered as <NotFound /> instead of routed).
import Home from "@/pages/home";
import NotFound from "@/pages/not-found";

// All other pages are code-split — each becomes its own chunk loaded on demand.
const ListingsPage = lazy(() => import("@/pages/listings"));
const ListingDetailPage = lazy(() => import("@/pages/listings/detail"));
const GlossaryPage = lazy(() => import("@/pages/resources/glossary"));
const FAQIndexPage = lazy(() => import("@/pages/resources/faqs"));
const FAQSectionPage = lazy(() => import("@/pages/resources/faqs-section"));
const BlogIndexPage = lazy(() => import("@/pages/resources/blog"));
const BlogPostPage = lazy(() => import("@/pages/resources/blog-post"));
const MarketReportPage = lazy(() => import("@/pages/resources/market-report"));
const GuidesIndexPage = lazy(() => import("@/pages/guides/index"));
const GuideRentalPricesPage = lazy(() => import("@/pages/guides/office-rental-prices-cairo-2026"));
const GuideHowToRentPage = lazy(() => import("@/pages/guides/how-to-rent-office-cairo"));
const GuideBuyVsRentPage = lazy(() => import("@/pages/guides/buy-vs-rent-office-cairo"));
const GuideSizePage = lazy(() => import("@/pages/guides/office-size-guide"));
const GuideFitOutPage = lazy(() => import("@/pages/guides/office-fit-out-costs-cairo"));
const GuideBrokerPage = lazy(() => import("@/pages/guides/how-to-choose-office-broker-egypt"));
// Arabic guides (29 Nov): same layout, translated bodies.
const GuideRentalPricesPageAr = lazy(() => import("@/pages/guides/ar/office-rental-prices-cairo-2026"));
const GuideHowToRentPageAr = lazy(() => import("@/pages/guides/ar/how-to-rent-office-cairo"));
const GuideBuyVsRentPageAr = lazy(() => import("@/pages/guides/ar/buy-vs-rent-office-cairo"));
const GuideSizePageAr = lazy(() => import("@/pages/guides/ar/office-size-guide"));
const GuideFitOutPageAr = lazy(() => import("@/pages/guides/ar/office-fit-out-costs-cairo"));
const GuideBrokerPageAr = lazy(() => import("@/pages/guides/ar/how-to-choose-office-broker-egypt"));
const SavedListingsPage = lazy(() => import("@/pages/saved"));
const PrivacyPolicyAr = lazy(() => import("@/pages/privacy-policy-ar"));
const TermsOfServiceAr = lazy(() => import("@/pages/terms-of-service-ar"));
const TenantRepresentationPage = lazy(() => import("@/pages/services/tenant-representation"));
const PrimaryProperty = lazy(() => import("@/pages/services/primary-property"));
const PropertyResale = lazy(() => import("@/pages/services/property-resale"));
const InvestmentConsultation = lazy(() => import("@/pages/services/investment-consultation"));
const IncomeGeneratingProperty = lazy(() => import("@/pages/services/income-generating-property"));
const ServicesIndex = lazy(() => import("@/pages/services"));
const WhyPlaces = lazy(() => import("@/pages/why-places"));
const AdminOffices = lazy(() => import("@/pages/admin"));
const BusinessBuilding = lazy(() => import("@/pages/admin/business-building"));
const BusinessPark = lazy(() => import("@/pages/admin/business-park"));
const MixedUseMall = lazy(() => import("@/pages/admin/mixed-use"));
const Contact = lazy(() => import("@/pages/contact"));
const Developers = lazy(() => import("@/pages/developers"));
const EmaarPage = lazy(() => import("@/pages/developers/emaar"));
const ArabellaPage = lazy(() => import("@/pages/developers/arabella"));
const AlFuttaimPage = lazy(() => import("@/pages/developers/al-futtaim"));
const MajidAlFuttaimPage = lazy(() => import("@/pages/developers/majid-al-futtaim"));
const LmdPage = lazy(() => import("@/pages/developers/lmd"));
const SodicPage = lazy(() => import("@/pages/developers/sodic"));
const TheWaterwayPage = lazy(() => import("@/pages/developers/the-waterway"));
const MarakezPage = lazy(() => import("@/pages/developers/marakez"));
const ImkanMisrPage = lazy(() => import("@/pages/developers/imkan-misr"));
const MisrItaliaPage = lazy(() => import("@/pages/developers/misr-italia"));
const ModadPage = lazy(() => import("@/pages/developers/modad"));
const TheArkDevelopmentsPage = lazy(() => import("@/pages/developers/the-ark-developments"));
const KvrdPage = lazy(() => import("@/pages/developers/kvrd"));
const PreDevelopmentsPage = lazy(() => import("@/pages/developers/pre-developments"));
const AlRabatPropertiesPage = lazy(() => import("@/pages/developers/al-rabat-properties"));
const AlJaziPage = lazy(() => import("@/pages/developers/al-jazi"));
const HorizonEgyptPage = lazy(() => import("@/pages/developers/horizon-egypt"));
const CatalystPage = lazy(() => import("@/pages/developers/catalyst"));
const AfaaqPage = lazy(() => import("@/pages/developers/afaaq"));
const TownWritersPage = lazy(() => import("@/pages/developers/town-writers"));
const LarzPage = lazy(() => import("@/pages/developers/larz"));
const MorshedyPage = lazy(() => import("@/pages/developers/morshedy"));
const ElSewedyPage = lazy(() => import("@/pages/developers/el-sewedy"));
const InmaPage = lazy(() => import("@/pages/developers/inma-developments"));
const AmerGroupPage = lazy(() => import("@/pages/developers/amer-group"));
const MadinetMasrPage = lazy(() => import("@/pages/developers/madinet-masr"));
const RaslanGroupPage = lazy(() => import("@/pages/developers/raslan-group"));
const UpwydePage = lazy(() => import("@/pages/developers/upwyde"));
const PalmHillsPage = lazy(() => import("@/pages/developers/palm-hills"));
const SkyPage = lazy(() => import("@/pages/developers/sky"));
const OraPage = lazy(() => import("@/pages/developers/ora"));
const AkoyaPage = lazy(() => import("@/pages/developers/akoya"));
const ElHazekPage = lazy(() => import("@/pages/developers/el-hazek"));
const WealthPage = lazy(() => import("@/pages/developers/wealth"));
const Locations = lazy(() => import("@/pages/locations"));
const ProjectsPage = lazy(() => import("@/pages/projects"));
const ProjectDetailPage = lazy(() => import("@/pages/project-detail"));
const CustomerStoriesPage = lazy(() => import("@/pages/resources/customer-stories"));
const CustomerStoryPage = lazy(() => import("@/pages/resources/customer-story"));
const LocationDetail = lazy(() => import("@/pages/locations/detail"));
// Arabic office-type pages (29 Nov).
const AdminOfficesAr = lazy(() => import("@/pages/admin/ar/index"));
const BusinessParkAr = lazy(() => import("@/pages/admin/ar/business-park"));
const BusinessBuildingAr = lazy(() => import("@/pages/admin/ar/business-building"));
const MixedUseAr = lazy(() => import("@/pages/admin/ar/mixed-use"));
// Arabic developer pages (29 Nov).
const DevelopersIndexAr = Developers;
const DevAfaaqAr = lazy(() => import("@/pages/developers/ar/afaaq"));
const DevAkoyaAr = lazy(() => import("@/pages/developers/ar/akoya"));
const DevAlFuttaimAr = lazy(() => import("@/pages/developers/ar/al-futtaim"));
const DevAlJaziAr = lazy(() => import("@/pages/developers/ar/al-jazi"));
const DevAlRabatPropertiesAr = lazy(() => import("@/pages/developers/ar/al-rabat-properties"));
const DevAmerGroupAr = lazy(() => import("@/pages/developers/ar/amer-group"));
const DevArabellaAr = lazy(() => import("@/pages/developers/ar/arabella"));
const DevCatalystAr = lazy(() => import("@/pages/developers/ar/catalyst"));
const DevElHazekAr = lazy(() => import("@/pages/developers/ar/el-hazek"));
const DevElSewedyAr = lazy(() => import("@/pages/developers/ar/el-sewedy"));
const DevEmaarAr = lazy(() => import("@/pages/developers/ar/emaar"));
const DevHorizonEgyptAr = lazy(() => import("@/pages/developers/ar/horizon-egypt"));
const DevImkanMisrAr = lazy(() => import("@/pages/developers/ar/imkan-misr"));
const DevInmaDevelopmentsAr = lazy(() => import("@/pages/developers/ar/inma-developments"));
const DevKvrdAr = lazy(() => import("@/pages/developers/ar/kvrd"));
const DevLarzAr = lazy(() => import("@/pages/developers/ar/larz"));
const DevLmdAr = lazy(() => import("@/pages/developers/ar/lmd"));
const DevMadinetMasrAr = lazy(() => import("@/pages/developers/ar/madinet-masr"));
const DevMajidAlFuttaimAr = lazy(() => import("@/pages/developers/ar/majid-al-futtaim"));
const DevMarakezAr = lazy(() => import("@/pages/developers/ar/marakez"));
const DevMisrItaliaAr = lazy(() => import("@/pages/developers/ar/misr-italia"));
const DevModadAr = lazy(() => import("@/pages/developers/ar/modad"));
const DevMorshedyAr = lazy(() => import("@/pages/developers/ar/morshedy"));
const DevOraAr = lazy(() => import("@/pages/developers/ar/ora"));
const DevPalmHillsAr = lazy(() => import("@/pages/developers/ar/palm-hills"));
const DevPreDevelopmentsAr = lazy(() => import("@/pages/developers/ar/pre-developments"));
const DevRaslanGroupAr = lazy(() => import("@/pages/developers/ar/raslan-group"));
const DevSkyAr = lazy(() => import("@/pages/developers/ar/sky"));
const DevSodicAr = lazy(() => import("@/pages/developers/ar/sodic"));
const DevTheArkDevelopmentsAr = lazy(() => import("@/pages/developers/ar/the-ark-developments"));
const DevTheWaterwayAr = lazy(() => import("@/pages/developers/ar/the-waterway"));
const DevTownWritersAr = lazy(() => import("@/pages/developers/ar/town-writers"));
const DevUpwydeAr = lazy(() => import("@/pages/developers/ar/upwyde"));
const DevWealthAr = lazy(() => import("@/pages/developers/ar/wealth"));
const LandingPage = lazy(() => import("@/pages/landing"));
const DealHubPage = lazy(() => import("@/pages/deal-hub"));
const AdminPage = lazy(() => import("@/pages/dashboard"));
const PrivacyPolicy = lazy(() => import("@/pages/privacy-policy"));
const TermsOfService = lazy(() => import("@/pages/terms-of-service"));

function ScrollToTop() {
  const [location] = useLocation();
  useLayoutEffect(() => {
    // If the URL has a hash (e.g. /resources/faqs#topic), let the page handle it.
    if (window.location.hash) return;
    // Force an instant jump even though html { scroll-behavior: smooth } is set
    // globally for in-page anchor links — otherwise route changes visibly
    // animate from the previous scroll position.
    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    html.style.scrollBehavior = previous;
  }, [location]);
  return null;
}

function PageViewTracker() {
  const [location] = useLocation();
  useEffect(() => {
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    if (typeof gtag === "function") {
      gtag("event", "page_view", {
        page_path: location,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  }, [location]);
  return null;
}

// Fires a `click_outbound` GA4 event whenever the user clicks any link whose
// href points to a different origin than the site. Also captures a
// `download_pdf` event for any anchor with a download attribute pointing at
// a .pdf file (so we can count company-profile downloads without wiring
// individual onClicks on the ~2 anchors that download the file).
//
// One global delegated listener > 10 individual onClick handlers scattered
// through templates — same effect, one place to maintain.
function OutboundClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = (e.target as HTMLElement | null)?.closest?.("a");
      if (!target) return;
      const href = (target as HTMLAnchorElement).href;
      if (!href) return;

      const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
      if (typeof gtag !== "function") return;

      const isPdfDownload =
        (target as HTMLAnchorElement).hasAttribute("download") &&
        /\.pdf(\?.*)?$/i.test(href);
      if (isPdfDownload) {
        gtag("event", "download_pdf", {
          file_name: href.split("/").pop()?.split("?")[0] ?? href,
          file_url: href,
        });
        return;
      }

      // Outbound = different origin from the current page.
      try {
        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin) {
          gtag("event", "click_outbound", {
            link_domain: url.hostname,
            link_url: href,
            link_text: (target.textContent || "").trim().slice(0, 100),
          });
        }
      } catch {
        // Malformed href — ignore.
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}

const SITE_ORIGIN = "https://places-egy.com";

// Keep <link rel="canonical"> pointed at the current path on every route.
// index.html ships a hardcoded canonical (homepage); without this, every SPA
// route would tell crawlers its canonical is the homepage, collapsing the
// whole site's indexing onto "/". Query strings (e.g. ?transaction=sale filter
// params) are stripped so filtered views canonicalize to their base path and
// don't register as duplicate content.
function CanonicalTag() {
  const [location] = useLocation();
  useEffect(() => {
    const path = location.split("?")[0].split("#")[0];
    // Normalize a trailing slash (except the root) so /listings and /listings/
    // don't produce two canonicals.
    const normalized = path !== "/" && path.endsWith("/") ? path.slice(0, -1) : path;
    const href = `${SITE_ORIGIN}${normalized}`;

    let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!el) {
      el = document.createElement("link");
      el.setAttribute("rel", "canonical");
      document.head.appendChild(el);
    }
    el.setAttribute("href", href);
  }, [location]);
  return null;
}

// Arabic site (28 Nov): <html lang dir> follows the address, and pages with a
// live Arabic twin get the en / ar / x-default hreflang links. The server puts
// the same tags in the first HTML; this keeps them right during in-app
// navigation. The blog manages its own hreflang (WordPress pairs), so its
// pages are left alone here.
function LanguageTags() {
  const [location] = useLocation();
  useEffect(() => {
    const path = location.split("?")[0].split("#")[0];
    const lang = langOfPath(path);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    // Our own tags never carry over to the next page.
    document.head.querySelectorAll('link[rel="alternate"][data-i18n]').forEach((el) => el.remove());
    const isBlog = /^\/(ar\/)?blog(\/|$)/.test(path);
    if (isBlog) return;
    // Outside the blog, also clear hreflang tags left by the server HTML or a
    // blog page visited earlier in this tab.
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    for (const a of alternatesFor(path)) {
      const el = document.createElement("link");
      el.setAttribute("rel", "alternate");
      el.setAttribute("hreflang", a.hreflang);
      el.setAttribute("href", a.url);
      el.setAttribute("data-i18n", "");
      document.head.appendChild(el);
    }
  }, [location]);
  return null;
}

// Suspense fallback shown while React.lazy() is fetching the chunk for a
// route the user just navigated to. Renders a full-height branded screen
// with the site background — deliberately NOT a bare white flash + tiny
// spinner. That's what users interpreted as "the page 404'd" — a moment
// of near-blank screen while the chunk loads.
function PageLoader() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="w-6 h-6 animate-spin text-accent/70" />
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Loading
        </p>
      </div>
    </div>
  );
}

function Router() {
  return (
    <ChunkErrorBoundary>
    <Suspense fallback={<PageLoader />}>
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/listings" component={ListingsPage} />
      <Route path="/listings/page/:page" component={ListingsPage} />
      <Route path="/listings/:idSlug" component={ListingDetailPage} />
      {/* Arabic listing pages (29 Nov): same components, Arabic via useLang. */}
      <Route path="/ar/listings" component={ListingsPage} />
      <Route path="/ar/listings/page/:page" component={ListingsPage} />
      <Route path="/ar/listings/:idSlug" component={ListingDetailPage} />
      <Route path="/why-places" component={WhyPlaces} />
      <Route path="/admin/business-building" component={BusinessBuilding} />
      <Route path="/admin/business-park" component={BusinessPark} />
      <Route path="/admin/mixed-use" component={MixedUseMall} />
      <Route path="/admin" component={AdminOffices} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route path="/services" component={ServicesIndex} />
      <Route path="/services/tenant-representation" component={TenantRepresentationPage} />
      <Route path="/services/primary-property" component={PrimaryProperty} />
      <Route path="/services/property-resale" component={PropertyResale} />
      <Route path="/services/investment-consultation" component={InvestmentConsultation} />
      <Route path="/services/income-generating-property" component={IncomeGeneratingProperty} />
      <Route path="/glossary" component={GlossaryPage} />
      <Route path="/faqs" component={FAQIndexPage} />
      <Route path="/faqs/:slug" component={FAQSectionPage} />
      <Route path="/resources/market-report" component={MarketReportPage} />
      <Route path="/customer-stories" component={CustomerStoriesPage} />
      <Route path="/customer-stories/:slug" component={CustomerStoryPage} />
      {/* Guides — long-form evergreen SEO content. Hub + 5 initial guides.
          Note: index route must be listed AFTER specific /guides/:slug
          routes so wouter matches the specific ones first. */}
      <Route path="/guides/office-rental-prices-cairo-2026" component={GuideRentalPricesPage} />
      <Route path="/guides/how-to-rent-office-cairo" component={GuideHowToRentPage} />
      <Route path="/guides/buy-vs-rent-office-cairo" component={GuideBuyVsRentPage} />
      <Route path="/guides/office-size-guide" component={GuideSizePage} />
      <Route path="/guides/office-fit-out-costs-cairo" component={GuideFitOutPage} />
      <Route path="/guides/how-to-choose-office-broker-egypt" component={GuideBrokerPage} />
      <Route path="/guides" component={GuidesIndexPage} />
      <Route path="/saved" component={SavedListingsPage} />
      <Route path="/blog">{() => <BlogIndexPage />}</Route>
      {/* Category filter — must come BEFORE /blog/:slug so wouter doesn't
          match "category" as a post slug. */}
      <Route path="/blog/category/:category">{() => <BlogIndexPage />}</Route>
      <Route path="/blog/:slug">{() => <BlogPostPage />}</Route>
      <Route path="/ar/blog">{() => <BlogIndexPage lang="ar" />}</Route>
      <Route path="/ar/blog/category/:category">{() => <BlogIndexPage lang="ar" />}</Route>
      <Route path="/ar/blog/:slug">{() => <BlogPostPage lang="ar" />}</Route>

      {/* Developer detail pages — must come before the generic /developers/:name fallback */}
      <Route path="/developers/emaar" component={EmaarPage} />
      <Route path="/developers/arabella" component={ArabellaPage} />
      <Route path="/developers/al-futtaim" component={AlFuttaimPage} />
      <Route path="/developers/majid-al-futtaim" component={MajidAlFuttaimPage} />
      <Route path="/developers/lmd" component={LmdPage} />
      <Route path="/developers/sodic" component={SodicPage} />
      <Route path="/developers/the-waterway" component={TheWaterwayPage} />
      <Route path="/developers/marakez" component={MarakezPage} />
      <Route path="/developers/imkan-misr" component={ImkanMisrPage} />
      <Route path="/developers/misr-italia" component={MisrItaliaPage} />
      <Route path="/developers/modad" component={ModadPage} />
      <Route path="/developers/the-ark-developments" component={TheArkDevelopmentsPage} />
      <Route path="/developers/kvrd" component={KvrdPage} />
      <Route path="/developers/pre-developments" component={PreDevelopmentsPage} />
      <Route path="/developers/al-rabat-properties" component={AlRabatPropertiesPage} />
      <Route path="/developers/al-jazi" component={AlJaziPage} />
      <Route path="/developers/horizon-egypt" component={HorizonEgyptPage} />
      <Route path="/developers/catalyst" component={CatalystPage} />
      <Route path="/developers/afaaq" component={AfaaqPage} />
      <Route path="/developers/town-writers" component={TownWritersPage} />
      <Route path="/developers/larz" component={LarzPage} />
      <Route path="/developers/morshedy" component={MorshedyPage} />
      <Route path="/developers/el-sewedy" component={ElSewedyPage} />
      <Route path="/developers/inma-developments" component={InmaPage} />
      <Route path="/developers/amer-group" component={AmerGroupPage} />
      <Route path="/developers/madinet-masr" component={MadinetMasrPage} />
      <Route path="/developers/raslan-group" component={RaslanGroupPage} />
      <Route path="/developers/upwyde" component={UpwydePage} />
      <Route path="/developers/palm-hills" component={PalmHillsPage} />
      <Route path="/developers/sky" component={SkyPage} />
      <Route path="/developers/ora" component={OraPage} />
      <Route path="/developers/akoya" component={AkoyaPage} />
      <Route path="/developers/el-hazek" component={ElHazekPage} />
      <Route path="/developers/wealth" component={WealthPage} />
      {/* Added 2026-08-25 */}

      {/* Location detail pages — dynamic template */}
      <Route path="/locations/:slug" component={LocationDetail} />
      {/* Search landing pages; the server 404s any page under the unit minimum. */}
      <Route path="/rent" component={DealHubPage} />
      <Route path="/buy" component={DealHubPage} />
      <Route path="/income-property" component={DealHubPage} />
      {/* Arabic site (28 Nov): hubs. Listed in AR_LIVE (lib/i18n.ts) only once checked. */}
      <Route path="/ar" component={Home} />
      <Route path="/ar/services" component={ServicesIndex} />
      <Route path="/ar/services/tenant-representation" component={TenantRepresentationPage} />
      <Route path="/ar/services/primary-property" component={PrimaryProperty} />
      <Route path="/ar/services/property-resale" component={PropertyResale} />
      <Route path="/ar/services/investment-consultation" component={InvestmentConsultation} />
      <Route path="/ar/services/income-generating-property" component={IncomeGeneratingProperty} />
      <Route path="/ar/contact" component={Contact} />
      <Route path="/ar/guides" component={GuidesIndexPage} />
      <Route path="/ar/why-places" component={WhyPlaces} />
      <Route path="/ar/admin" component={AdminOfficesAr} />
      <Route path="/ar/admin/business-park" component={BusinessParkAr} />
      <Route path="/ar/admin/business-building" component={BusinessBuildingAr} />
      <Route path="/ar/admin/mixed-use" component={MixedUseAr} />
      <Route path="/ar/projects" component={ProjectsPage} />
      <Route path="/ar/projects/:slug" component={ProjectDetailPage} />
      <Route path="/ar/developers" component={DevelopersIndexAr} />
      <Route path="/ar/developers/afaaq" component={DevAfaaqAr} />
      <Route path="/ar/developers/akoya" component={DevAkoyaAr} />
      <Route path="/ar/developers/al-futtaim" component={DevAlFuttaimAr} />
      <Route path="/ar/developers/al-jazi" component={DevAlJaziAr} />
      <Route path="/ar/developers/al-rabat-properties" component={DevAlRabatPropertiesAr} />
      <Route path="/ar/developers/amer-group" component={DevAmerGroupAr} />
      <Route path="/ar/developers/arabella" component={DevArabellaAr} />
      <Route path="/ar/developers/catalyst" component={DevCatalystAr} />
      <Route path="/ar/developers/el-hazek" component={DevElHazekAr} />
      <Route path="/ar/developers/el-sewedy" component={DevElSewedyAr} />
      <Route path="/ar/developers/emaar" component={DevEmaarAr} />
      <Route path="/ar/developers/horizon-egypt" component={DevHorizonEgyptAr} />
      <Route path="/ar/developers/imkan-misr" component={DevImkanMisrAr} />
      <Route path="/ar/developers/inma-developments" component={DevInmaDevelopmentsAr} />
      <Route path="/ar/developers/kvrd" component={DevKvrdAr} />
      <Route path="/ar/developers/larz" component={DevLarzAr} />
      <Route path="/ar/developers/lmd" component={DevLmdAr} />
      <Route path="/ar/developers/madinet-masr" component={DevMadinetMasrAr} />
      <Route path="/ar/developers/majid-al-futtaim" component={DevMajidAlFuttaimAr} />
      <Route path="/ar/developers/marakez" component={DevMarakezAr} />
      <Route path="/ar/developers/misr-italia" component={DevMisrItaliaAr} />
      <Route path="/ar/developers/modad" component={DevModadAr} />
      <Route path="/ar/developers/morshedy" component={DevMorshedyAr} />
      <Route path="/ar/developers/ora" component={DevOraAr} />
      <Route path="/ar/developers/palm-hills" component={DevPalmHillsAr} />
      <Route path="/ar/developers/pre-developments" component={DevPreDevelopmentsAr} />
      <Route path="/ar/developers/raslan-group" component={DevRaslanGroupAr} />
      <Route path="/ar/developers/sky" component={DevSkyAr} />
      <Route path="/ar/developers/sodic" component={DevSodicAr} />
      <Route path="/ar/developers/the-ark-developments" component={DevTheArkDevelopmentsAr} />
      <Route path="/ar/developers/the-waterway" component={DevTheWaterwayAr} />
      <Route path="/ar/developers/town-writers" component={DevTownWritersAr} />
      <Route path="/ar/developers/upwyde" component={DevUpwydeAr} />
      <Route path="/ar/developers/wealth" component={DevWealthAr} />
      <Route path="/ar/locations" component={Locations} />
      <Route path="/ar/locations/:slug" component={LocationDetail} />
      <Route path="/ar/resources/market-report" component={MarketReportPage} />
      <Route path="/ar/customer-stories" component={CustomerStoriesPage} />
      <Route path="/ar/customer-stories/:slug" component={CustomerStoryPage} />
      <Route path="/ar/saved" component={SavedListingsPage} />
      <Route path="/ar/privacy-policy" component={PrivacyPolicyAr} />
      <Route path="/ar/terms-of-service" component={TermsOfServiceAr} />
      <Route path="/ar/guides/office-rental-prices-cairo-2026" component={GuideRentalPricesPageAr} />
      <Route path="/ar/guides/how-to-rent-office-cairo" component={GuideHowToRentPageAr} />
      <Route path="/ar/guides/buy-vs-rent-office-cairo" component={GuideBuyVsRentPageAr} />
      <Route path="/ar/guides/office-size-guide" component={GuideSizePageAr} />
      <Route path="/ar/guides/office-fit-out-costs-cairo" component={GuideFitOutPageAr} />
      <Route path="/ar/guides/how-to-choose-office-broker-egypt" component={GuideBrokerPageAr} />
      <Route path="/ar/rent" component={DealHubPage} />
      <Route path="/ar/buy" component={DealHubPage} />
      <Route path="/ar/income-property" component={DealHubPage} />
      <Route path="/ar/rent/:location" component={LandingPage} />
      <Route path="/ar/buy/:location" component={LandingPage} />
      <Route path="/ar/income-property/:location" component={LandingPage} />
      <Route path="/rent/:location" component={LandingPage} />
      <Route path="/buy/:location" component={LandingPage} />
      <Route path="/income-property/:location" component={LandingPage} />

      {/* Route categories to Listings Page for prototype */}
      <Route path="/admin/:type" component={ListingsPage} />
      <Route path="/developers/:name" component={ListingsPage} />
      <Route path="/services/:type" component={ListingsPage} />
      <Route path="/developers" component={Developers} />
      <Route path="/locations" component={Locations} />
      <Route path="/projects" component={ProjectsPage} />
      <Route path="/projects/:slug" component={ProjectDetailPage} />
      <Route path="/contact" component={Contact} />
      <Route path="/dashboard" component={AdminPage} />
      {/* 
        For the prototype, other routes will fall back to 404 
        or we can map them to the listings page with different pre-sets 
        if we wanted to go deeper.
      */}
      <Route component={NotFound} />
    </Switch>
    </Suspense>
    </ChunkErrorBoundary>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SchemaMarkup schema={organizationSchema} />
        <SchemaMarkup schema={websiteSchema} />
        <Toaster />
        <ScrollToTop />
        <CanonicalTag />
        <LanguageTags />
        <PageViewTracker />
        <OutboundClickTracker />
        <Router />
        <MobileBottomBar />
        {/* Book-a-meeting float HIDDEN 2026-08-17 per user request.
            Component + build code intentionally kept in the codebase
            (client/src/components/BookMeetingFloat.tsx). To re-enable,
            uncomment the line below. */}
        {/* <BookMeetingFloat /> */}
        <SignupGateModal />
        <ConciergeWidget />
        <CookieBanner />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
