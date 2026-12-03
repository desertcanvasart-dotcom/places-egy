import { Link } from "wouter";
import { type Listing } from "@/lib/supabase";
import { FURNISHING_OPTIONS, getEnumLabel } from "@/lib/enums";
import { listingUrl } from "@/lib/listings";
import { listingCurrency } from "@/lib/currency";
import { supabaseImage, supabaseImageOnError } from "@/lib/image-url";
import { cleanListingTitle, placeName } from "@/lib/listing-text";
import { AREA_AR, areaAr, currencyAr, furnishingAr, projectNameAr, txAr } from "@/lib/listing-text-ar";
import { localHref } from "@/lib/i18n";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000";

const norm = (v: string | null | undefined) => (v ?? "").toLowerCase().replace(/[-_\s]+/g, " ").trim();

/** The listing's project, unless it only repeats an area ("new cairo"). */
function projectOf(l: Listing): string {
  const p = l.project?.trim() ?? "";
  if (!p || norm(p) === norm(l.location)) return "";
  if (Object.keys(AREA_AR).some((k) => norm(k) === norm(p))) return "";
  return placeName(p);
}

const TX_EN: Record<string, string> = { rent: "Rent", sale: "Sale", "income-property": "Income" };

/**
 * Slim homepage card (4 Dec): photo, deal tag, price and one line of facts
 * ("68 m² · Finished · Silver Star, New Cairo"). The whole card is the link;
 * the full card (buttons, labels, photo arrows) stays on the listings pages.
 */
export function HomeListingCard({ listing, lang }: { listing: Listing; lang: "en" | "ar" }) {
  const isAr = lang === "ar";
  const tx = (listing.transaction_type ?? "").toLowerCase();
  const rent = tx === "rent";
  const image = listing.images?.[0] ?? FALLBACK_IMAGE;
  const href = isAr && listing.title_ar?.trim() ? localHref(listingUrl(listing), "ar") : listingUrl(listing);
  const title = isAr ? listing.title_ar?.trim() || cleanListingTitle(listing.title ?? "") : cleanListingTitle(listing.title ?? "");
  const project = projectOf(listing);
  const area = Number(listing.area_sqm) > 0 ? Number(listing.area_sqm).toLocaleString("en-US") : "";
  const finish = isAr ? furnishingAr(listing.furnishing) : listing.furnishing ? getEnumLabel(FURNISHING_OPTIONS, listing.furnishing) : "";
  const place = isAr
    ? [project ? projectNameAr(project) : "", areaAr(listing.location)].filter(Boolean).join("، ")
    : [project, placeName(listing.location)].filter(Boolean).join(", ");
  const facts = [area ? (isAr ? `${area} م²` : `${area} m²`) : "", finish, place].filter(Boolean);
  const hasPrice = listing.price != null && Number(listing.price) > 0;

  return (
    <Link
      href={href}
      aria-label={title}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-primary/[0.07] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(17,17,17,0.4)] hover:ring-primary/15"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={supabaseImage(image, "card")}
          onError={supabaseImageOnError(image)}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {tx && (
          <span className="absolute top-3 start-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary shadow-sm">
            {isAr ? txAr(tx) : TX_EN[tx] ?? tx}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        {hasPrice ? (
          <p className="flex items-baseline gap-1.5 text-primary">
            <span dir="ltr" className="font-serif text-xl font-bold tabular-nums">{Number(listing.price).toLocaleString("en-US")}</span>
            <span className="text-xs text-muted-foreground">
              {isAr ? currencyAr(listing.currency) : listingCurrency(listing)}
              {rent ? (isAr ? " / شهريًا" : " / month") : ""}
            </span>
          </p>
        ) : (
          <p className="font-serif text-base font-semibold text-primary">{isAr ? "السعر عند الطلب" : "Price on request"}</p>
        )}
        <p className="line-clamp-1 text-sm text-muted-foreground">
          {facts.map((f, i) => (
            <span key={i}>
              {i > 0 && <span aria-hidden> · </span>}
              <bdi>{f}</bdi>
            </span>
          ))}
        </p>
      </div>
    </Link>
  );
}
