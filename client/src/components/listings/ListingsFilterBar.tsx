import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import type { Listing } from "@/lib/supabase";
import {
  BudgetFields,
  budgetKindFor,
  FilterSidebar,
  formatBudgetShort,
  LOCATIONS,
  locationLabel,
  locationLabelAr,
  sameLocation,
  type Filters,
} from "@/components/listings/FilterSidebar";
import { useLang } from "@/lib/ui-text";
import { FILTERS_AR } from "@/lib/listings-browse-ar";

// Top filter bar for /listings: search + the four most-used filters as
// dropdown buttons, everything else behind "More filters" (the full
// FilterSidebar in a sheet). Writes to the same Filters state as before, so
// URL params, landing-page links and tracking are unchanged.

type SetFilters = (f: Filters | ((prev: Filters) => Filters)) => void;

const DEALS = [
  { value: "Rent", label: "For rent" },
  { value: "Sale", label: "For sale" },
  { value: "Income Property", label: "Income property" },
] as const;

function Pill({ label, value, active, children, wide, highlight }: { label: string; value: string; active: boolean; children: ReactNode; wide?: boolean; highlight?: boolean }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={`shrink-0 inline-flex items-center gap-1.5 h-11 px-4 rounded-full border text-sm transition-colors whitespace-nowrap ${
            active ? "bg-primary text-white border-primary" : "bg-white text-primary border-border/60 hover:border-primary/40"
          } ${highlight ? "ring-2 ring-accent ring-offset-2 ring-offset-background" : ""}`}
        >
          <span className="font-semibold">{label}:</span>
          <span className={active ? "text-white/90" : "text-muted-foreground"}>{value}</span>
          <ChevronDown className="w-3.5 h-3.5 opacity-70" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className={`${wide ? "w-80" : "w-60"} p-3 bg-white`}>
        {children}
      </PopoverContent>
    </Popover>
  );
}

// Budget before a deal type is chosen: looks inactive and doesn't open. A tap
// shows a short note above it (in a portal, so the sideways-scrolling pill
// row on phones can't clip it) and briefly highlights the Deal button.
function LockedBudgetPill({ onNudge }: { onNudge: () => void }) {
  const { isAr } = useLang();
  const A = isAr ? FILTERS_AR : null;
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const nudge = () => {
    setOpen(true);
    onNudge();
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 2500);
  };
  return (
    <Popover open={open} onOpenChange={(o) => !o && setOpen(false)}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-disabled="true"
          aria-label={A ? A.budgetLockedAria : "Budget — choose a deal type first"}
          onClick={(e) => {
            e.preventDefault();
            nudge();
          }}
          className="shrink-0 inline-flex items-center gap-1.5 h-11 px-4 rounded-full border text-sm whitespace-nowrap bg-white text-primary border-border/60 hover:border-primary/40 transition-colors"
        >
          <span className="font-semibold">{A ? A.budget : "Budget"}:</span>
          <span className="text-muted-foreground">{A ? A.any : "Any"}</span>
          <ChevronDown className="w-3.5 h-3.5 opacity-70" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="center"
        sideOffset={8}
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="w-auto max-w-[16rem] px-3 py-2 rounded-xl bg-primary text-white text-xs font-medium border-0 shadow-lg"
      >
        {A ? A.pickDealFirst : "Pick a deal type first"}
      </PopoverContent>
    </Popover>
  );
}

function Option({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-start px-3 py-2 rounded-lg text-sm transition-colors ${
        selected ? "bg-primary/10 text-primary font-semibold" : "text-foreground/80 hover:bg-muted"
      }`}
    >
      {children}
    </button>
  );
}

function rangeLabel(min: number | null, max: number | null, fmt: (n: number) => string, any: string, ar = false) {
  if (min != null && max != null) return `${fmt(min)} – ${fmt(max)}`;
  if (min != null) return ar ? FILTERS_AR.orMore(fmt(min)) : `${fmt(min)}+`;
  if (max != null) return ar ? FILTERS_AR.upTo(fmt(max)) : `Up to ${fmt(max)}`;
  return any;
}

export function ListingsFilterBar({
  filters,
  setFilters,
  listings,
  searchQuery,
  setSearchQuery,
}: {
  filters: Filters;
  setFilters: SetFilters;
  listings: Listing[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}) {
  const { isAr } = useLang();
  const A = isAr ? FILTERS_AR : null;
  const locations = useMemo(
    () => Array.from(new Set([...LOCATIONS, ...listings.map((l) => l.location).filter((l): l is string => !!l).map(locationLabel)])).sort(),
    [listings],
  );

  // Same rule as the sidebar: a budget never carries over between deal types.
  const setDeal = (type: Filters["transactionType"]) =>
    setFilters((p) => ({ ...p, transactionType: type, priceMin: null, priceMax: null }));
  const setArea = (key: "areaMin" | "areaMax", raw: string) => {
    const n = Number(raw.replace(/[^\d.]/g, ""));
    setFilters((p) => ({ ...p, [key]: raw.trim() === "" || !Number.isFinite(n) ? null : n }));
  };

  const budget = budgetKindFor(filters.transactionType);
  const moreCount = filters.subtype.length + filters.furnishing.length + (filters.developer ? 1 : 0);
  const dealLabel = A
    ? (filters.transactionType ? A.deals[filters.transactionType] : A.any)
    : DEALS.find((d) => d.value === filters.transactionType)?.label ?? "Any";
  const [dealNudge, setDealNudge] = useState(false);
  const nudgeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(nudgeTimer.current), []);
  const nudgeDeal = () => {
    setDealNudge(true);
    clearTimeout(nudgeTimer.current);
    nudgeTimer.current = setTimeout(() => setDealNudge(false), 2500);
  };

  return (
    <div className="flex flex-col xl:flex-row gap-3">
      <div className="relative xl:flex-1 xl:min-w-[16rem]">
        <Search className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder={A ? A.searchPlaceholder : "Search project or area"}
          aria-label={A ? A.searchAria : "Search listings"}
          className="ps-11 pe-10 h-11 rounded-full bg-white border-border/60"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            aria-label={A ? A.clearSearch : "Clear search"}
            className="absolute end-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-muted-foreground hover:text-primary"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Scrolls sideways on phones instead of wrapping into a tall block. */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-6 px-6 md:-mx-10 md:px-10 xl:mx-0 xl:px-0 xl:pb-0 xl:shrink-0 xl:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <Pill label={A ? A.deal : "Deal"} value={dealLabel} active={!!filters.transactionType} highlight={dealNudge && !filters.transactionType}>
          <Option selected={!filters.transactionType} onClick={() => setDeal(null)}>{A ? A.any : "Any"}</Option>
          {DEALS.map((d) => (
            <Option key={d.value} selected={filters.transactionType === d.value} onClick={() => setDeal(d.value)}>
              {A ? A.deals[d.value] : d.label}
            </Option>
          ))}
        </Pill>

        <Pill
          label={A ? A.location : "Location"}
          value={filters.location ? (A ? locationLabelAr(filters.location) : locationLabel(filters.location)) : A ? A.any : "All"}
          active={!!filters.location}
        >
          <Option selected={!filters.location} onClick={() => setFilters((p) => ({ ...p, location: null }))}>{A ? A.allLocations : "All locations"}</Option>
          {locations.map((loc) => (
            <Option key={loc} selected={sameLocation(filters.location, loc)} onClick={() => setFilters((p) => ({ ...p, location: loc }))}>
              {A ? locationLabelAr(loc) : loc}
            </Option>
          ))}
        </Pill>

        <Pill
          label={A ? A.size : "Size"}
          value={rangeLabel(filters.areaMin, filters.areaMax, (n) => `${n.toLocaleString("en-US")} ${A ? A.sqm : "m²"}`, A ? A.any : "Any", isAr)}
          active={filters.areaMin != null || filters.areaMax != null}
          wide
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">{A ? A.areaHeading : "Area (m²)"}</p>
          <div className="flex items-center gap-2">
            <Input type="number" inputMode="numeric" min={0} dir={A ? "ltr" : undefined} placeholder={A ? A.min : "Min"} aria-label={A ? A.minAreaAria : "Minimum area in square metres"} value={filters.areaMin ?? ""} onChange={(e) => setArea("areaMin", e.target.value)} />
            <span className="text-muted-foreground">–</span>
            <Input type="number" inputMode="numeric" min={0} dir={A ? "ltr" : undefined} placeholder={A ? A.max : "Max"} aria-label={A ? A.maxAreaAria : "Maximum area in square metres"} value={filters.areaMax ?? ""} onChange={(e) => setArea("areaMax", e.target.value)} />
          </div>
        </Pill>

        {budget ? (
          <Pill
            label={A ? A.budget : "Budget"}
            value={rangeLabel(filters.priceMin, filters.priceMax, (n) => formatBudgetShort(n, filters.budgetCurrency, isAr), A ? A.any : "Any", isAr)}
            active={filters.priceMin != null || filters.priceMax != null}
            wide
          >
            <BudgetFields filters={filters} setFilters={setFilters} kind={budget} />
          </Pill>
        ) : (
          <LockedBudgetPill onNudge={nudgeDeal} />
        )}

        <Sheet>
          <SheetTrigger asChild>
            <button
              type="button"
              className={`shrink-0 inline-flex items-center gap-1.5 h-11 px-4 rounded-full border text-sm font-semibold transition-colors whitespace-nowrap ${
                moreCount > 0 ? "bg-primary text-white border-primary" : "bg-white text-primary border-border/60 hover:border-primary/40"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              {A ? A.moreFilters : "More filters"}
              {moreCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-accent text-white text-[11px] font-bold">{moreCount}</span>
              )}
            </button>
          </SheetTrigger>
          <SheetContent side={isAr ? "left" : "right"} className="overflow-y-auto">
            <FilterSidebar filters={filters} setFilters={setFilters} listings={listings} className="mt-6" />
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
