import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CornerSlideMagnet } from "@/components/magnets/CornerSlideMagnet";
import { FavoriteButton } from "@/components/FavoriteButton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { breadcrumbSchema, listingSchema } from "@/lib/schema";
import { supabase, type Listing } from "@/lib/supabase";
import { DEVELOPER_OPTIONS, FURNISHING_OPTIONS, MAINTENANCE_STATUS_OPTIONS, getEnumLabel } from "@/lib/enums";
import { listingUrl, parseListingId } from "@/lib/listings";
import { formatEgpShort, formatRateDate, listingCurrency, priceInEgp, useUsdEgpRate } from "@/lib/currency";
import { extraAreaWord, maintenanceArea, outdoorAmount, totalPrice } from "@/lib/listing-pricing";
import { supabaseImage, supabaseImageOnError } from "@/lib/image-url";
import { trackEvent, listingEventParams as listingEventParamsFor } from "@/lib/analytics";
import { openCalendly } from "@/lib/calendly";
import { useScrollDepth } from "@/lib/use-scroll-depth";
import { ViewingRequestModal } from "@/components/ViewingRequestModal";
import { rankSimilar } from "@/lib/similar-listings";
import { DEALS, eligibleLandingPages } from "@/lib/landing-pages";
import { cleanListingTitle, districtName, listingSnippet, placeName, rentedLabel } from "@/lib/listing-text";
import { listingPageTitleFor } from "@/lib/listing-page-title";
import DOMPurify from "dompurify";
import { marked } from "marked";
import { TenantRepCallout } from "@/components/TenantRepCallout";
import { useLang } from "@/lib/ui-text";
import { arabicPath, localHref } from "@/lib/i18n";
import { projectOfListing, projectPath } from "@/lib/project-pages";
import { RequirementsTrigger } from "@/components/RequirementsForm";
import { arabicBidi, arabicBidiMarkdown, areaAr, currencyAr, furnishingAr, projectLocationAr, projectNameAr, rentedLabelAr, subtypeAr, txAr } from "@/lib/listing-text-ar";
import { developerNameAr } from "@/lib/developers-ar";
import { dealHeadingAr } from "@/lib/landing-pages-ar";
import {
  DETAIL_AR,
  arabicFallbackDescription,
  arabicTitleOf,
  extraAreaLabelAr,
  extraAreaShortAr,
  extraAreaWordAr,
  formatEgpShortAr,
  maintenanceStatusAr,
  propertyTypeAr,
  rateDateAr,
} from "@/lib/listing-detail-ar";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronRight as ChevronRightIcon,
  MapPin,
  Building2,
  Maximize,
  Calendar,
  CalendarCheck,
  CarFront,
  Phone,
  MessageCircle,
  Loader2,
} from "lucide-react";

const PHONE = "01063618217";
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000";

function formatLabel(value: string | null | undefined): string {
  if (!value) return "";
  return value.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

// Tiny helper that creates or updates a <meta> tag in <head>. Used for the
// dynamic per-listing meta title, description, and Open Graph tags so each
// listing has its own SEO/social-preview metadata pulled from Supabase.
function setMetaTag(key: string, value: string, attr: "name" | "property" = "name") {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

// Arabic twin (29 Nov): /ar/listings/{id}-{slug} (same English slug) renders
// this same component. On Arabic every label comes from DETAIL_AR, the title
// and description from title_ar / description_ar (fallbacks: a title built
// from the listing's fields, and the English description).
const ARABIC_SCHEMA_PLACE = (location: string | null | undefined) =>
  location ? { areaServed: { "@type": "Place", name: areaAr(location) } } : {};

function arabicListingSchema(
  base: ReturnType<typeof listingSchema>,
  opts: { name: string; url: string; description: string; location?: string | null },
) {
  const b = base as Record<string, unknown> & {
    offers: Record<string, unknown>;
    image?: Array<Record<string, unknown>>;
  };
  return {
    ...b,
    "@id": `${opts.url}#listing`,
    name: opts.name,
    url: opts.url,
    inLanguage: "ar",
    ...(opts.description && { description: opts.description }),
    ...(b.image && { image: b.image.map((img) => ({ ...img, caption: opts.name })) }),
    offers: { ...b.offers, url: opts.url },
    ...ARABIC_SCHEMA_PLACE(opts.location),
  };
}

export default function ListingDetailPage() {
  const { idSlug } = useParams<{ idSlug: string }>();
  const [, setLocation] = useLocation();
  const { isAr } = useLang();
  const id = parseListingId(idSlug);

  // Soft client-side redirect: a malformed URL (no leading number) sends the
  // user back to /listings instead of a hard 404. The replace flag swaps the
  // bad URL out of history so the back button doesn't bounce them back.
  useEffect(() => {
    if (id === null) {
      setLocation(isAr ? localHref("/listings", "ar") : "/listings", { replace: true });
    }
  }, [id, setLocation, isAr]);

  if (id === null) return null;

  return <DetailView id={id} idSlug={idSlug ?? ""} />;
}

// Separated so the hooks below run after the id-validity guard above.
function DetailView({ id, idSlug }: { id: number; idSlug: string }) {
  const fx = useUsdEgpRate();
  const [, setLocation] = useLocation();
  const [imageIndex, setImageIndex] = useState(0);
  const [viewingOpen, setViewingOpen] = useState(false);
  const { isAr, href: L } = useLang();
  const A = isAr ? DETAIL_AR : null;
  // Arabic readers go to /ar/listings once Arabic listings are switched on
  // (localHref checks AR_LIVE), else to the English page.
  const LISTINGS = isAr ? L("/listings") : "/listings";
  const langParams = isAr ? { lang: "ar" } : {};

  useScrollDepth(`${isAr ? "/ar" : ""}/listings/${idSlug}`);

  // Track gallery navigation — fires when user views images beyond the first.
  // Gives us "gallery engagement rate" per listing (are people browsing all
  // photos, or bouncing after one?).
  useEffect(() => {
    if (imageIndex === 0) return;
    trackEvent("listing_gallery_view", {
      listing_id: id,
      image_index: imageIndex,
      ...(isAr ? { lang: "ar" } : {}),
    });
  }, [imageIndex, id, isAr]);

  const { data: listing, isLoading, isError } = useQuery<Listing | null>({
    queryKey: ["listing", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from<Listing>("listings")
        .select("*")
        .eq('is_test', false)
        .eq("id", id)
        .maybeSingle();
      if (error) throw error;
      return data ?? null;
    },
  });

  // Every listing with the same transaction type (card fields only), cached
  // across listing pages; ranked by rankSimilar (area, location, price).
  const { data: similarPool = [] } = useQuery<Listing[]>({
    // Arabic pages also need title_ar for the tiles (own cache entry).
    queryKey: isAr ? ["similar-pool", listing?.transaction_type, "ar"] : ["similar-pool", listing?.transaction_type],
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      if (!listing?.transaction_type) return [];
      const base =
        "id,title,transaction_type,property_type,subtype,developer,project,location,location_area,price,currency,area_sqm,furnishing,images,rental_status,rental_end,updated_at,price_per_meter,maintenance_fees,maintenance_status,floor,parking,delivery_date";
      const arCols = isAr ? ",title_ar" : "";
      const query = (cols: string) =>
        supabase
          .from<Listing>("listings")
          .select(cols)
          .eq("is_test", false)
          .eq("property_type", "admin")
          .eq("transaction_type", listing.transaction_type);
      let { data, error } = await query(`${base}${arCols},outdoor_area_sqm,outdoor_price_per_meter,outdoor_area_type,price_is_lump_sum`);
      // Before sql/listings-outdoor-and-fx.sql runs, those columns don't exist.
      if (error) ({ data, error } = await query(base));
      if (error) throw error;
      return data ?? [];
    },
    enabled: !!listing?.transaction_type,
  });

  const similarListings = useMemo<Listing[]>(
    () => (listing ? rankSimilar(listing, similarPool, 4) : []),
    [similarPool, listing],
  );
  // The "Offices for Rent in New Cairo"-style page for this unit, if it's live.
  const landingPage = useMemo(
    () =>
      listing
        ? eligibleLandingPages(similarPool).find(
            (p) => DEALS[p.deal].tx === listing.transaction_type && p.loc.name === listing.location,
          )
        : undefined,
    [similarPool, listing],
  );

  // Listing not found → soft redirect to /listings (replace history so the
  // bad URL doesn't trap the back button).
  useEffect(() => {
    if (!isLoading && !isError && listing === null) {
      setLocation(LISTINGS, { replace: true });
    }
  }, [isLoading, isError, listing, setLocation, LISTINGS]);

  // GA4 conversion event — fires once per listing detail view. Richer than
  // the generic page_view so you can slice "which listings get viewed" in GA4.
  useEffect(() => {
    if (!listing) return;
    trackEvent("listing_view", { ...listingEventParamsFor(listing), ...(isAr ? { lang: "ar" } : {}) });
  }, [listing, isAr]);

  // Dynamic per-listing meta tags pulled from Supabase. Updates whenever the
  // listing data changes. Restores generic site-level meta on unmount so the
  // tags don't leak into the next page.
  useEffect(() => {
    if (!listing) return;

    // The server works out every listing's title together (so different units
    // never share one) and hands it over in the HTML; use it on a direct visit.
    // In-site navigation has no server title for this page: same rules, minus
    // the tie-breakers that need the other listings (lib/listing-page-title.ts).
    const serverTitle = document.head.querySelector<HTMLMetaElement>('meta[name="places:page-title"]');
    const samePage = (p?: string) => {
      try { return !!p && decodeURI(p) === decodeURI(window.location.pathname); } catch { return false; }
    };
    const title = serverTitle && samePage(serverTitle.dataset.path)
      ? serverTitle.content
      : listingPageTitleFor(listing, isAr ? "ar" : "en");
    const description = isAr
      ? listingSnippet(listing.description_ar ?? "") || arabicFallbackDescription(listing)
      : listingSnippet(listing.description ?? "") ||
        `${listing.area_sqm ? listing.area_sqm + " sqm " : ""}${formatLabel(listing.property_type)} for ${formatLabel(listing.transaction_type)} in ${formatLabel(listing.location)}.`;
    const url = `https://places-egy.com${isAr ? arabicPath(listingUrl(listing)) : listingUrl(listing)}`;
    const image = listing.images?.[0];

    const previousTitle = document.title;
    document.title = title;
    // Explicitly assert this listing is indexable — guarantees a detail page is
    // never left noindexed if the user arrived from a filtered /listings?… view
    // (which sets robots=noindex). Individual listings are exactly what we WANT
    // indexed (each is in the sitemap + prerendered). EXCEPT test listings:
    // when admin flags one as is_test, emit a hard noindex so a leaked direct
    // URL never gets indexed.
    setMetaTag(
      "robots",
      (listing as Listing & { is_test?: boolean }).is_test
        ? "noindex,nofollow,noarchive"
        : "index,follow",
    );
    setMetaTag("description", description);
    setMetaTag("og:title", title, "property");
    setMetaTag("og:description", description, "property");
    setMetaTag("og:url", url, "property");
    setMetaTag("og:type", "product", "property");
    if (image) {
      setMetaTag("og:image", image, "property");
      // The static og:image:width/height/type/alt tags in index.html describe
      // the site-level og-image.jpg (1200x630 JPEG). When we override og:image
      // to a listing's own photo, those dimension tags become misleading —
      // scrapers will trust them and render the wrong aspect ratio. Drop them
      // so scrapers infer dims from the image URL itself.
      document.head.querySelector('meta[property="og:image:width"]')?.remove();
      document.head.querySelector('meta[property="og:image:height"]')?.remove();
      document.head.querySelector('meta[property="og:image:type"]')?.remove();
      document.head.querySelector('meta[property="og:image:alt"]')?.remove();
      document.head.querySelector('meta[property="og:image:secure_url"]')?.remove();
      document.head.querySelector('meta[name="twitter:image:alt"]')?.remove();
    }
    setMetaTag("twitter:card", image ? "summary_large_image" : "summary");
    setMetaTag("twitter:title", title);
    setMetaTag("twitter:description", description);
    if (image) setMetaTag("twitter:image", image);

    return () => {
      document.title = previousTitle;
    };
  }, [listing, isAr]);

  // Canonical URL guard — if the user landed on a stale slug
  // (`/listings/47-old-slug` after the title changed), silently update the URL
  // to the canonical form without causing a navigation. This keeps SEO clean
  // and matches the slug to the current title. Arabic pages keep their /ar.
  useEffect(() => {
    if (!listing) return;
    const canonical = listingUrl(listing).replace(/^\/listings\//, "");
    if (canonical !== idSlug) {
      window.history.replaceState(null, "", isAr ? arabicPath(listingUrl(listing)) : listingUrl(listing));
    }
  }, [listing, idSlug, isAr]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col font-sans bg-background" lang={isAr ? "ar" : undefined}>
        <Navbar />
        <div className="flex-1 flex items-center justify-center pt-32">
          <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" aria-label={A ? A.loading : undefined} />
        </div>
        <Footer />
      </div>
    );
  }

  // While the redirect effect is firing for a missing listing, render nothing.
  if (!listing) return null;

  const images = listing.images?.length ? listing.images : [FALLBACK_IMAGE];
  const hasMultiple = images.length > 1;
  // Name shown on the page: the team's English title, or on Arabic the
  // Arabic title (fallback: one built from the listing's fields).
  const pageTitle = A ? arabicTitleOf(listing) : cleanListingTitle(listing.title ?? "");
  const pagePath = isAr ? arabicPath(listingUrl(listing)) : listingUrl(listing);
  const whatsappMessage = encodeURIComponent(
    A
      ? A.whatsappMessage(pageTitle)
      : `Hi, I'm interested in the ${cleanListingTitle(listing.title ?? "")} listing on PLACES.`,
  );
  const isRent = listing.transaction_type?.toLowerCase() === "rent";
  // Arabic money: Western digits whatever the browser locale; ج.م / دولار.
  const cur = A ? currencyAr(listing.currency) : listingCurrency(listing);
  const money = (x: number) => Number(x).toLocaleString("en-US");
  // Arabic description (Markdown, same renderer); the English one stays
  // left-to-right when there is no Arabic text yet.
  const arDescription = listing.description_ar?.trim() ? listing.description_ar : null;
  const description = A ? arDescription ?? listing.description : listing.description;
  const descriptionIsEnglish = !!A && !arDescription;

  const listingEventParams = { ...listingEventParamsFor(listing), ...langParams };
  const handleCallClick = () =>
    trackEvent("call_click", { source: "listing_detail", ...listingEventParams });
  const handleWhatsappClick = () =>
    trackEvent("whatsapp_click", { source: "listing_detail", ...listingEventParams });

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background" lang={isAr ? "ar" : undefined}>
      <SchemaMarkup
        schema={breadcrumbSchema(
          A
            ? [
                { name: A.home, url: L("/") },
                { name: A.listings, url: LISTINGS },
                { name: pageTitle, url: pagePath },
              ]
            : [
                { name: "Home", url: "/" },
                { name: "Listings", url: "/listings" },
                { name: cleanListingTitle(listing.title ?? ""), url: listingUrl(listing) },
              ],
        )}
      />
      <SchemaMarkup
        schema={
          A
            ? arabicListingSchema(listingSchema(listing), {
                name: pageTitle,
                url: `https://places-egy.com${pagePath}`,
                description: arDescription ? listingSnippet(arDescription, 5000) : arabicFallbackDescription(listing),
                location: listing.location,
              })
            : listingSchema(listing)
        }
      />
      <Navbar />

      {/* Header: breadcrumb + title + price */}
      <section className="pt-24 md:pt-32 pb-6">
        <div className="container mx-auto px-6 md:px-10">
          <nav className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground mb-6">
            <Link href={A ? L("/") : "/"} className="hover:text-primary transition-colors">{A ? A.home : "Home"}</Link>
            <ChevronRightIcon className="w-3.5 h-3.5 rtl:rotate-180" />
            <Link href={LISTINGS} className="hover:text-primary transition-colors">{A ? A.listings : "Listings"}</Link>
            <ChevronRightIcon className="w-3.5 h-3.5 rtl:rotate-180" />
            <span className="text-primary line-clamp-1">{A ? arabicBidi(pageTitle) : pageTitle}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="min-w-0">
              <Badge
                className={`${listing.transaction_type?.toLowerCase() === "sale" ? "bg-emerald-600" : "bg-accent text-accent-foreground"} uppercase tracking-wider text-[10px] font-bold shadow-sm border-0 mb-3`}
              >
                {A ? txAr(listing.transaction_type) : formatLabel(listing.transaction_type)}
              </Badge>
              {listing.rental_status === "rented" && (
                <span className="inline-block mb-3 rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold tracking-wide text-white">
                  {A ? rentedLabelAr(listing) : rentedLabel(listing)}
                </span>
              )}
              <h1 className="text-2xl md:text-4xl font-serif font-bold text-primary leading-tight">
                {A ? arabicBidi(pageTitle) : pageTitle}
              </h1>
              <div className="flex items-center gap-2 md:gap-3 mt-3 text-muted-foreground flex-wrap">
                <div className="flex items-center gap-2 shrink-0">
                  <MapPin className="w-4 h-4" />
                  <span>
                    {A ? areaAr(listing.location) : formatLabel(listing.location)}
                    {/* District, unless it only repeats the area ("new cairo" under New Cairo). */}
                    {(A ? listing.location_area && projectLocationAr(listing.location_area) !== areaAr(listing.location) : districtName(listing)) && (
                      <span className="text-muted-foreground/70">
                        {" · "}
                        {A ? <bdi>{projectLocationAr(listing.location_area!)}</bdi> : districtName(listing)}
                      </span>
                    )}
                  </span>
                </div>
                {listing.developer && (
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider text-accent bg-accent/10 px-2.5 py-1 rounded-full shrink-0"
                  >
                    {A ? developerNameAr(listing.developer, getEnumLabel(DEVELOPER_OPTIONS, listing.developer)) : getEnumLabel(DEVELOPER_OPTIONS, listing.developer)}
                  </span>
                )}
              </div>
            </div>

            {/* Right column — favorite + price + unlock CTA stacked as
                one cohesive vertical group. Heart sits above the price
                so the whole right side reads as one column instead of
                a floating heart + a bottom-anchored price. */}
            {/* Phones (4 Dec): the heart sits at the end of the price row
                instead of on its own line, so the photo comes up sooner. */}
            <div className="flex flex-col items-start md:items-end shrink-0 gap-3 w-full md:w-auto">
              <div className="hidden md:block">
                <FavoriteButton listingId={listing.id} size="lg" />
              </div>
              <div className="flex w-full items-center justify-between gap-3 md:block md:w-auto">
              {listing.price != null && (
                <div className="min-w-0 md:text-end">
                  <div className="flex items-baseline gap-1.5 md:justify-end">
                    <span className="text-3xl md:text-4xl font-bold text-primary font-serif">
                      {A ? money(listing.price) : listing.price.toLocaleString()}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {cur}
                      {isRent ? (A ? A.perMonth : " / month") : ""}
                    </span>
                  </div>
                  {outdoorAmount(listing) > 0 && (
                    <div className="text-sm text-muted-foreground mt-1 space-y-0.5">
                      {A ? (
                        <p>
                          {A.indoor} {money(listing.area_sqm ?? 0)} م² · + {extraAreaShortAr(listing.outdoor_area_type)}{" "}
                          {money(listing.outdoor_area_sqm ?? 0)} م² بسعر {money(listing.outdoor_price_per_meter ?? 0)} {cur} {A.perMeter}{" "}
                          = {money(outdoorAmount(listing))} {cur}
                        </p>
                      ) : (
                        <p>
                          Indoor ({Number(listing.area_sqm).toLocaleString("en-US")} m²) · + {extraAreaWord(listing)}{" "}
                          {Number(listing.outdoor_area_sqm).toLocaleString("en-US")} m² at{" "}
                          {Number(listing.outdoor_price_per_meter).toLocaleString("en-US")} {listingCurrency(listing)}/m²:{" "}
                          {outdoorAmount(listing).toLocaleString("en-US")} {listingCurrency(listing)}
                        </p>
                      )}
                      <p className="font-semibold text-primary">
                        {A ? A.total : "Total"} {totalPrice(listing).toLocaleString("en-US")} {cur}
                        {isRent ? (A ? A.perMonth : " / month") : ""}
                      </p>
                    </div>
                  )}
                  {listingCurrency(listing) === "USD" && priceInEgp(listing, fx.rate) != null && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {A ? (
                        <>
                          ≈ {formatEgpShortAr(priceInEgp(listing, fx.rate)!)}
                          {outdoorAmount(listing) > 0 ? A.totalWord : ""} {A.atRate} {fx.rate.toFixed(2)} {A.perUsd}
                          {rateDateAr(fx.asOf) ? ` (${rateDateAr(fx.asOf)})` : ""}
                        </>
                      ) : (
                        <>
                          ≈ {formatEgpShort(priceInEgp(listing, fx.rate)!)}{outdoorAmount(listing) > 0 ? " total" : ""} at {fx.rate.toFixed(2)} EGP/USD
                          {formatRateDate(fx.asOf) ? ` (${formatRateDate(fx.asOf)})` : ""}
                        </>
                      )}
                    </p>
                  )}
                </div>
              )}
                <div className="md:hidden ms-auto shrink-0">
                  <FavoriteButton listingId={listing.id} size="lg" />
                </div>
              </div>
              <Button
                type="button"
                onClick={() => setViewingOpen(true)}
                className="bg-accent hover:bg-accent/90 text-white rounded-full"
              >
                <CalendarCheck className="w-4 h-4 me-2" /> {A ? A.bookViewing : "Book a viewing"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Image gallery */}
      <section className="pb-8">
        <div className="container mx-auto px-6 md:px-10">
          <div className="relative aspect-[16/9] md:aspect-[16/7] rounded-2xl overflow-hidden bg-muted group">
            <img
              src={supabaseImage(images[imageIndex], "full")}
              onError={supabaseImageOnError(images[imageIndex])}
              alt={pageTitle}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
            />
            {hasMultiple && (
              <>
                <button
                  onClick={() => setImageIndex((c) => (c === 0 ? images.length - 1 : c - 1))}
                  className="absolute start-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60"
                  aria-label={A ? A.prevImage : "Previous image"}
                >
                  <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                </button>
                <button
                  onClick={() => setImageIndex((c) => (c === images.length - 1 ? 0 : c + 1))}
                  className="absolute end-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60"
                  aria-label={A ? A.nextImage : "Next image"}
                >
                  <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {images.map((_: string, i: number) => (
                    <button
                      key={i}
                      onClick={() => setImageIndex(i)}
                      className={`h-2 rounded-full transition-all ${i === imageIndex ? "bg-white w-6" : "bg-white/50 w-2"}`}
                      aria-label={A ? A.image(i + 1) : `Image ${i + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Thumbnail strip — desktop only */}
          {hasMultiple && (
            <div className="hidden md:flex gap-3 mt-4 overflow-x-auto">
              {images.map((src: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setImageIndex(i)}
                  className={`relative h-20 w-32 shrink-0 rounded-lg overflow-hidden border-2 transition-all ${i === imageIndex ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"}`}
                  aria-label={A ? A.showImage(i + 1) : `Show image ${i + 1}`}
                >
                  <img src={supabaseImage(src, "thumb")} onError={supabaseImageOnError(src)} alt="" loading="lazy" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Body — details + contact card */}
      <section className="py-8">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-[1fr_360px] gap-10">
            {/* Left — description + specs */}
            <div className="min-w-0">
              {description && (
                <div className="mb-10">
                  <h2 className="text-xl md:text-2xl font-serif font-bold text-primary mb-4">
                    {A ? A.aboutUnit : "About this unit"}
                  </h2>
                  <div
                    className={
                      A && !descriptionIsEnglish
                        ? // index.css sets list indents and the quote bar on the left; Arabic text needs them on the right.
                          "listing-description [&_ul]:pl-0! [&_ul]:pr-5! [&_ol]:pl-0! [&_ol]:pr-5! [&_blockquote]:border-l-0! [&_blockquote]:border-r-[3px]! [&_blockquote]:border-solid [&_blockquote]:border-r-accent! [&_blockquote]:pl-0! [&_blockquote]:pr-4!"
                        : "listing-description"
                    }
                    dir={descriptionIsEnglish ? "ltr" : undefined}
                    lang={descriptionIsEnglish ? "en" : undefined}
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(
                        // Descriptions often start with "# Title" in Markdown; the
                        // page already has its H1 (the listing title), so headings
                        // inside the description start at H2.
                        (marked.parse(A && arDescription ? arabicBidiMarkdown(description) : description, { async: false }) as string).replace(/<(\/?)h1\b/gi, "<$1h2"),
                      ),
                    }}
                  />
                </div>
              )}

              <div>
                <h2 className="text-xl md:text-2xl font-serif font-bold text-primary mb-5">
                  {A ? A.unitDetails : "Unit details"}
                </h2>
                {A ? (
                  <div className="grid sm:grid-cols-2 gap-3">
                    <DetailRow icon={MapPin} label={A.labels.project} value={listing.project ? (() => {
                      const text = <bdi>{projectNameAr(listing.project) !== listing.project ? projectNameAr(listing.project) : formatLabel(listing.project)}</bdi>;
                      const proj = projectOfListing(listing);
                      return proj ? <Link href={`/ar${projectPath(proj)}`} className="text-accent hover:underline">{text}</Link> : text;
                    })() : null} />
                    <DetailRow icon={MapPin} label={A.labels.location} value={areaAr(listing.location)} />
                    {listing.location_area && projectLocationAr(listing.location_area) !== areaAr(listing.location) && (
                      <DetailRow icon={MapPin} label={A.labels.area} value={<bdi>{projectLocationAr(listing.location_area)}</bdi>} />
                    )}
                    {listing.building_name?.trim() && (
                      <DetailRow icon={Building2} label={A.labels.building} value={<bdi>{formatLabel(listing.building_name.trim())}</bdi>} />
                    )}
                    {listing.street_name?.trim() && (
                      <DetailRow icon={MapPin} label={A.labels.street} value={<bdi>{formatLabel(listing.street_name.trim())}</bdi>} />
                    )}
                    <DetailRow icon={Building2} label={A.labels.propertyType} value={propertyTypeAr(listing.property_type)} />
                    {listing.subtype && (
                      <DetailRow icon={Building2} label={A.labels.subtype} value={subtypeAr(listing.subtype) || listing.subtype} />
                    )}
                    {listing.developer && (
                      <DetailRow
                        icon={Building2}
                        label={A.labels.developer}
                        value={<bdi>{developerNameAr(listing.developer, getEnumLabel(DEVELOPER_OPTIONS, listing.developer))}</bdi>}
                      />
                    )}
                    {listing.area_sqm != null && (
                      <DetailRow icon={Maximize} label={A.labels.builtUp} value={`${money(listing.area_sqm)} م²`} />
                    )}
                    {listing.outdoor_area_sqm != null && listing.outdoor_area_sqm > 0 && (
                      <DetailRow
                        icon={Maximize}
                        label={extraAreaLabelAr(listing.outdoor_area_type)}
                        value={
                          `${money(listing.outdoor_area_sqm)} م²` +
                          (listing.outdoor_price_per_meter != null
                            ? ` بسعر ${money(listing.outdoor_price_per_meter)} ${cur} ${A.perMeter}`
                            : "")
                        }
                      />
                    )}
                    {listing.price_per_meter != null && (
                      <DetailRow icon={Building2} label={A.labels.pricePerM2} value={`${money(listing.price_per_meter)} ${cur}`} />
                    )}
                    {!!listing.maintenance_fees && listing.maintenance_status !== "included" && (
                      <DetailRow icon={Building2} label={A.labels.maintenanceFees} value={`${money(listing.maintenance_fees)} ${cur}`} />
                    )}
                    {listing.maintenance_status && (
                      <DetailRow
                        icon={Building2}
                        label={A.labels.maintenance}
                        value={
                          maintenanceStatusAr(listing.maintenance_status) +
                          // Maintenance is charged on the outdoor area too.
                          (Number(listing.outdoor_area_sqm) > 0
                            ? ` (تُحسب على ${money(maintenanceArea(listing))} م² شاملة ${extraAreaWordAr(listing.outdoor_area_type)})`
                            : "")
                        }
                      />
                    )}
                    {listing.floor != null && Number(listing.floor) !== 0 && (
                      <DetailRow icon={Building2} label={A.labels.floor} value={String(listing.floor)} />
                    )}
                    {listing.parking != null && Number(listing.parking) !== 0 && (
                      <DetailRow icon={CarFront} label={A.labels.parking} value={String(listing.parking)} />
                    )}
                    {listing.delivery_date && (
                      <DetailRow icon={Calendar} label={A.labels.delivery} value={<bdi>{formatLabel(listing.delivery_date)}</bdi>} />
                    )}
                    {listing.furnishing && (
                      <DetailRow
                        icon={Building2}
                        label={A.labels.handover}
                        value={furnishingAr(listing.furnishing) || getEnumLabel(FURNISHING_OPTIONS, listing.furnishing) || listing.furnishing}
                      />
                    )}
                  </div>
                ) : (
                <div className="grid sm:grid-cols-2 gap-3">
                  <DetailRow icon={MapPin} label="Project" value={listing.project ? (() => {
                    const proj = projectOfListing(listing);
                    return proj ? <Link href={projectPath(proj)} className="text-accent hover:underline">{proj.name}</Link> : placeName(listing.project);
                  })() : null} />
                  <DetailRow icon={MapPin} label="Location" value={listing.location} />
                  {districtName(listing) && (
                    <DetailRow icon={MapPin} label="Area" value={districtName(listing)} />
                  )}
                  {listing.building_name?.trim() && (
                    <DetailRow icon={Building2} label="Building" value={listing.building_name.trim()} />
                  )}
                  {listing.street_name?.trim() && (
                    <DetailRow icon={MapPin} label="Street" value={listing.street_name.trim()} />
                  )}
                  <DetailRow icon={Building2} label="Property type" value={listing.property_type} />
                  {listing.subtype && (
                    <DetailRow icon={Building2} label="Subtype" value={listing.subtype} />
                  )}
                  {listing.developer && (
                    <DetailRow icon={Building2} label="Developer" value={getEnumLabel(DEVELOPER_OPTIONS, listing.developer)} />
                  )}
                  {listing.area_sqm != null && (
                    <DetailRow icon={Maximize} label="Built-up area" value={`${Number(listing.area_sqm).toLocaleString("en-US")} m²`} />
                  )}
                  {listing.outdoor_area_sqm != null && listing.outdoor_area_sqm > 0 && (
                    <DetailRow
                      icon={Maximize}
                      label={extraAreaWord(listing) === "outdoor" ? "Outdoor area" : extraAreaWord(listing).replace(/^./, (c) => c.toUpperCase())}
                      value={
                        `${Number(listing.outdoor_area_sqm).toLocaleString("en-US")} m²` +
                        (listing.outdoor_price_per_meter != null
                          ? ` at ${Number(listing.outdoor_price_per_meter).toLocaleString("en-US")} ${listingCurrency(listing)}/m²`
                          : "")
                      }
                    />
                  )}
                  {listing.price_per_meter != null && (
                    <DetailRow
                      icon={Building2}
                      label="Price per m²"
                      value={
                        (
`${listing.price_per_meter.toLocaleString()} ${listingCurrency(listing)}`
)
                      }
                    />
                  )}
                  {!!listing.maintenance_fees && listing.maintenance_status !== "included" && (
                    <DetailRow
                      icon={Building2}
                      label="Maintenance Fees"
                      value={`${listing.maintenance_fees.toLocaleString()} ${listingCurrency(listing)}`}
                    />
                  )}
                  {listing.maintenance_status && (
                    <DetailRow
                      icon={Building2}
                      label="Maintenance"
                      value={
                        getEnumLabel(MAINTENANCE_STATUS_OPTIONS, listing.maintenance_status) +
                        // Maintenance is charged on the outdoor area too.
                        (Number(listing.outdoor_area_sqm) > 0
                          ? ` (on indoor + ${extraAreaWord(listing)}: ${maintenanceArea(listing).toLocaleString("en-US")} m²)`
                          : "")
                      }
                    />
                  )}
                  {/* 0 is the admin form's default, not data: "Floor 0 / Parking
                      spots 0" showed on units that are whole buildings or have
                      parking. Hidden like a zero maintenance fee. */}
                  {listing.floor != null && Number(listing.floor) !== 0 && (
                    <DetailRow icon={Building2} label="Floor" value={String(listing.floor)} />
                  )}
                  {listing.parking != null && Number(listing.parking) !== 0 && (
                    <DetailRow icon={CarFront} label="Parking spots" value={String(listing.parking)} />
                  )}
                  {listing.delivery_date && (
                    <DetailRow icon={Calendar} label="Delivery date" value={listing.delivery_date} />
                  )}
                  {listing.furnishing && (
                    <DetailRow
                      icon={Building2}
                      label="Handover condition"
                      value={getEnumLabel(FURNISHING_OPTIONS, listing.furnishing) || listing.furnishing}
                    />
                  )}
                </div>
                )}
              </div>
            </div>

            {/* Right — sticky contact card */}
            <aside className="lg:sticky lg:top-28 self-start">
              <div className="bg-secondary/40 border border-border/40 rounded-2xl p-6 md:p-7">
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
                  {A ? A.interested : "Interested in this unit?"}
                </p>
                <h2 className="text-lg font-serif font-bold text-primary mb-1">
                  {A ? A.talkAdvisor : "Talk to a PLACES advisor"}
                </h2>
                <p className="text-sm text-muted-foreground mb-6">
                  {A ? A.talkAdvisorLead : "Get more details, schedule a viewing, or ask about availability."}
                </p>
                <div className="flex flex-col gap-3">
                  <a href={`tel:${PHONE}`} onClick={handleCallClick}>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                      <Phone className="w-4 h-4 me-2" /> {A ? A.callUs : "Call us"}
                    </Button>
                  </a>
                  <a
                    href={`https://wa.me/2${PHONE}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsappClick}
                  >
                    <Button className="w-full bg-[#25D366] hover:bg-[#1fb855] text-white">
                      <MessageCircle className="w-4 h-4 me-2" /> {A ? A.whatsapp : "WhatsApp"}
                    </Button>
                  </a>
                </div>
                {/* Not quite right? The requirements form (2 Dec) catches people
                    who like the area but not this unit. */}
                <RequirementsTrigger
                  config={{ intent: listing.transaction_type === "sale" ? "buy" : listing.transaction_type === "income-property" ? "invest" : "rent", pageName: `Listing #${listing.id}${A ? " (AR)" : ""}` }}
                  fallbackHref={A ? "/ar/contact" : "/contact"}
                >
                  <span className="mt-4 block text-center text-xs text-muted-foreground">{A ? "ليست الوحدة المناسبة؟" : "Not the right unit?"}</span>
                  <span className="mt-1.5 flex w-full items-center justify-center rounded-full border border-primary/15 bg-white px-4 py-2.5 text-sm font-semibold text-primary hover:border-accent hover:text-accent transition-colors">
                    {A ? "أرسل متطلباتك" : "Send your requirements"}
                  </span>
                </RequirementsTrigger>
                {/* Tertiary CTA — self-serve booking. Deliberately styled
                    as a low-key link, not a third full-width button, so
                    Call/WhatsApp stay the primary paths for hot leads. */}
                <button
                  type="button"
                  onClick={() =>
                    openCalendly("listing_detail", `listing_${listing.id}`)
                  }
                  className="mt-3 w-full text-center text-xs text-muted-foreground hover:text-accent transition-colors underline decoration-dotted underline-offset-4"
                >
                  {A ? A.bookCall : "Or book a 30-min call"}
                </button>
              </div>

              <Link
                href={LISTINGS}
                className="mt-6 inline-flex items-center text-sm font-medium text-primary hover:text-accent transition-colors"
              >
                <ChevronLeft className="w-4 h-4 me-1 rtl:rotate-180" /> {A ? A.backToListings : "Back to all listings"}
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* Tenant representation — available rent listings only */}
      {listing.transaction_type?.toLowerCase() === "rent" && listing.rental_status !== "rented" && (
        <section className="pb-8">
          <div className="container mx-auto px-6 md:px-10">
            <TenantRepCallout variant="listing" lang={isAr ? "ar" : "en"} />
          </div>
        </section>
      )}

      {/* Similar units — score-ranked off-ramp for users who aren't sold */}
      {similarListings.length > 0 && (
        <section className="py-8 md:py-12 bg-secondary/30 border-t border-border/40">
          <div className="container mx-auto px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">
                  {A ? A.notRightFit : "Not the right fit?"}
                </span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">
                  {A ? A.similarUnits : "Check out similar units"}
                </h2>
              </div>
              {landingPage ? (
                <Link
                  href={A ? L(landingPage.path) : landingPage.path}
                  className="inline-flex items-center text-sm font-medium text-primary hover:text-accent transition-colors"
                >
                  {A
                    ? A.seeAll(dealHeadingAr(landingPage.deal, areaAr(landingPage.loc.name)))
                    : `See all ${DEALS[landingPage.deal].heading(landingPage.loc.name)}`}
                  <ArrowRight className="ms-1.5 w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              ) : (
                <Link
                  href={LISTINGS}
                  className="hidden md:inline-flex items-center text-sm font-medium text-primary hover:text-accent transition-colors"
                >
                  {A ? A.viewAllListings : "View all listings"} <ArrowRight className="ms-1.5 w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              )}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {similarListings.map((l) => {
                const tileTitle = A ? arabicTitleOf(l) : l.title;
                // Same rule as ListingCardAr: the Arabic page only when the unit has Arabic text.
                const tileHref = isAr && l.title_ar?.trim() ? L(listingUrl(l)) : listingUrl(l);
                return (
                  <Link
                    key={l.id}
                    href={tileHref}
                    className="group block bg-white border border-border/40 rounded-xl overflow-hidden hover:border-accent hover:shadow-sm transition-all"
                  >
                    <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                      <img
                        src={supabaseImage(l.images?.[0] || FALLBACK_IMAGE, "card")}
                        onError={supabaseImageOnError(l.images?.[0] || FALLBACK_IMAGE)}
                        alt={tileTitle}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-medium text-primary line-clamp-2 mb-3 leading-snug">
                        {tileTitle}
                      </h3>
                      <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-accent group-hover:text-primary transition-colors">
                        {A ? A.viewUnit : "View unit"}{" "}
                        <ArrowRight className="ms-1 w-3 h-3 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
            <div className="mt-8 md:hidden text-center">
              <Link
                href={LISTINGS}
                className="inline-flex items-center text-sm font-medium text-primary hover:text-accent transition-colors"
              >
                {A ? A.viewAllListings : "View all listings"} <ArrowRight className="ms-1.5 w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <Footer />
      <CornerSlideMagnet />
      <ViewingRequestModal
        listing={listing}
        open={viewingOpen}
        onClose={() => setViewingOpen(false)}
      />
    </div>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  // ReactNode allowed so callers can pass a locked-state fallback component
  // (a React node) in place of a raw string/number.
  value: React.ReactNode;
}) {
  if (value == null || value === "") return null;
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-border/40">
      <span className="w-9 h-9 shrink-0 rounded-full bg-accent/10 flex items-center justify-center text-accent">
        <Icon className="w-4 h-4" />
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          {label}
        </p>
        <p className="text-sm font-semibold text-primary mt-0.5 break-words">
          {typeof value === "string" ? formatLabel(value) : value}
        </p>
      </div>
    </div>
  );
}
