import type { ReactNode } from "react";
import { useLang } from "@/lib/ui-text";

// ─── Guide image ─────────────────────────────────────────────────────────
// Full-width editorial photo inside a guide article. Uses images from the
// codebase's existing photo library (client/public/images/). Renders with:
//   - 16:9 aspect ratio (consistent visual rhythm across guides)
//   - Rounded corners + subtle shadow
//   - Optional italic caption below in the same style as PLACES's other
//     figure captions
//   - Lazy-loaded so it never blocks initial page paint
//   - Responsive: full width in the article column on any viewport
//
//   <GuideImage
//     src="/images/cairo-festival-city.webp"
//     alt="Aerial view of Cairo Festival City Business Park"
//     caption="Cairo Festival City — anchor of the New Cairo prime price
//     band at ~EGP 1,100–1,400/m²/month."
//   />
export function GuideImage({
  src,
  alt,
  caption,
  credit,
}: {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
}) {
  return (
    <figure className="not-prose my-6 md:my-8">
      <div className="relative overflow-hidden rounded-2xl shadow-md shadow-primary/10 ring-1 ring-primary/[0.04] aspect-video bg-primary/5">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      {(caption || credit) && (
        <figcaption className="mt-3 text-xs sm:text-sm text-primary/60 leading-relaxed italic px-1">
          {caption}
          {credit && (
            <span className="not-italic text-primary/40">
              {caption ? " · " : ""}
              {credit}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}


// Reusable editorial building blocks for /guides/* content. Each element
// is designed to earn its place — used sparingly (2-5 per guide) so guides
// feel produced rather than cluttered. Voice matches PLACES brand: serif
// numbers, accent-red highlights, cream backgrounds, primary-dark on white.
//
// Import in any guide page:
//   import { HighlightNumber, StatCallout, KeyInsight, PullQuote,
//            PriceRangeBar, ProgressStep, ProgressTimeline,
//            ComparisonPanel } from "@/components/guides/GuideElements";

// ─── Inline number highlight ────────────────────────────────────────────
// Wrap a number in prose to make it visually pop:
//   <HighlightNumber>EGP 24 million</HighlightNumber>
// Renders in accent red with tabular numbers. Use for any specific figure
// the reader should remember.
export function HighlightNumber({ children }: { children: ReactNode }) {
  return (
    <span
      className="text-accent font-bold not-italic"
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {children}
    </span>
  );
}

// ─── Stat callout ───────────────────────────────────────────────────────
// Big pull-out number that anchors a section visually. Use at key data
// reveals (e.g. "the headline rental range"), 3-5 times per guide max.
//
//   <StatCallout value="EGP 700 – 1,400" label="Prime New Cairo, per m² / month" />
export function StatCallout({
  value,
  label,
  caption,
}: {
  value: string;
  label: string;
  caption?: string;
}) {
  return (
    <div className="not-prose my-6 md:my-8 border-y border-accent/20 py-6 md:py-8 grid md:grid-cols-[auto_1fr] items-center gap-3 md:gap-8">
      <div
        className="font-serif font-bold text-accent leading-none break-words"
        style={{
          fontVariantNumeric: "tabular-nums",
          // Smaller minimum for narrow phones so long values like
          // "EGP 200 – 1,400" don't overflow the container.
          fontSize: "clamp(1.75rem, 6vw, 3.25rem)",
        }}
      >
        {value}
      </div>
      <div>
        <p className="text-xs md:text-sm font-semibold text-primary uppercase tracking-widest leading-snug">
          {label}
        </p>
        {caption && (
          <p className="text-sm text-primary/60 mt-1.5 leading-relaxed">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Key insight callout ────────────────────────────────────────────────
// A branded aside for "wait, this matters" moments. Cream background,
// accent bar left. Use 2-3 per guide, sparingly.
//
//   <KeyInsight>
//     Watch out for service-charge inflation — landlords have raised…
//   </KeyInsight>
export function KeyInsight({
  children,
  label,
}: {
  children: ReactNode;
  label?: string;
}) {
  const { isAr } = useLang();
  label = label ?? (isAr ? "نقطة مهمة" : "Key insight");
  return (
    // Editorial aside — no left accent bar (that language belongs to the
    // promotional magnet CTA now). Instead: subtle top border in accent,
    // slightly warmer background so it reads as a "note in the margin"
    // moment rather than a promotional block.
    <aside className="not-prose my-6 md:my-8 rounded-2xl bg-white border border-primary/10 p-5 sm:p-6 md:p-7 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-accent via-accent/70 to-accent/30" />
      <div className="flex items-start gap-2.5 mb-2">
        <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-accent/10 text-accent shrink-0 mt-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3">
            <path d="M12 9v4" />
            <path d="M12 17h.01" />
            <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
          </svg>
        </span>
        <p className="text-[10px] font-bold uppercase tracking-widest text-accent leading-none pt-1">
          {label}
        </p>
      </div>
      <div className="text-primary text-sm sm:text-base leading-relaxed pl-7 sm:pl-8">
        {children}
      </div>
    </aside>
  );
}

// ─── Pull quote ─────────────────────────────────────────────────────────
// A big italic quote with a left accent bar. Use for the ONE most important
// takeaway per guide — max 1-2 per guide.
export function PullQuote({
  children,
  attribution,
}: {
  children: ReactNode;
  attribution?: string;
}) {
  return (
    <blockquote className="not-prose my-8 md:my-10 border-l-4 border-accent pl-5 sm:pl-6 md:pl-8">
      <p className="font-serif text-lg sm:text-xl md:text-2xl italic text-primary leading-snug">
        {children}
      </p>
      {attribution && (
        <p className="mt-3 text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-primary/60">
          — {attribution}
        </p>
      )}
    </blockquote>
  );
}

// ─── Price range bar ────────────────────────────────────────────────────
// Small SVG bar chart showing a rent range within a global market min-max.
// Used in the pricing guide to visualize each district's spread. All bars
// share the same scale so districts read comparatively at a glance.
//
//   <PriceRangeBar
//     rows={[
//       { label: "New Cairo (Fifth Settlement)", min: 700, max: 1400 },
//       { label: "Sheikh Zayed", min: 500, max: 1100 },
//       ...
//     ]}
//     unit="EGP/m²"
//   />
type RangeRow = { label: string; min: number; max: number };
export function PriceRangeBar({
  rows,
  unit,
  format = (n: number) => new Intl.NumberFormat("en-US").format(n),
}: {
  rows: RangeRow[];
  unit: string;
  format?: (n: number) => string;
}) {
  const { isAr } = useLang();
  const globalMin = Math.min(...rows.map((r) => r.min));
  const globalMax = Math.max(...rows.map((r) => r.max));
  const span = globalMax - globalMin || 1;

  return (
    <div className="not-prose my-6 md:my-8 rounded-2xl border border-border/60 bg-white p-4 sm:p-6 md:p-7 shadow-sm">
      <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
        <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-primary/60">
          {isAr ? "نطاق الإيجار · حسب المنطقة" : "Rental range · by district"}
        </p>
        <p
          className="text-[10px] sm:text-xs text-primary/60 font-medium"
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {unit}
        </p>
      </div>

      <div className="space-y-4">
        {rows.map((row) => {
          const leftPct = ((row.min - globalMin) / span) * 100;
          const widthPct = ((row.max - row.min) / span) * 100;
          return (
            <div key={row.label}>
              <div className="flex items-baseline justify-between gap-2 mb-1.5 flex-wrap">
                <p className="text-xs sm:text-sm font-semibold text-primary leading-snug">
                  {row.label}
                </p>
                <p
                  className="text-[11px] sm:text-xs font-medium text-primary/70 whitespace-nowrap"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {/* dir="ltr": keeps "700 – 1,400" in order on Arabic pages */}
                  <bdi dir="ltr">{format(row.min)} – {format(row.max)}</bdi>
                </p>
              </div>
              <div className="relative h-2.5 rounded-full bg-primary/5 overflow-hidden">
                <div
                  className="absolute inset-y-0 rounded-full bg-gradient-to-r from-accent/70 to-accent"
                  style={{
                    insetInlineStart: `${leftPct}%`,
                    width: `${Math.max(widthPct, 2)}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Scale ticks */}
      <div
        className="mt-4 flex justify-between text-[10px] font-medium text-primary/50"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        <span>{format(globalMin)}</span>
        <span>{format(Math.round((globalMin + globalMax) / 2))}</span>
        <span>{format(globalMax)}</span>
      </div>
    </div>
  );
}

// ─── Progress timeline ──────────────────────────────────────────────────
// A vertical numbered timeline. Turns "step 1 → step 7" numbered lists
// into a visual journey. Use in the "how to rent" guide.
//
//   <ProgressTimeline>
//     <ProgressStep n={1} title="Nail down your requirements">…</ProgressStep>
//     <ProgressStep n={2} title="Shortlist districts">…</ProgressStep>
//   </ProgressTimeline>
export function ProgressTimeline({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-8 relative">
      <div
        className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-accent/40 via-accent/20 to-transparent"
        aria-hidden="true"
      />
      <div className="space-y-6">{children}</div>
    </div>
  );
}

export function ProgressStep({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="relative pl-14">
      <div className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white font-serif font-bold text-sm shadow-md shadow-primary/20">
        {n}
      </div>
      <h4 className="font-serif text-lg font-bold text-primary leading-tight mb-2">
        {title}
      </h4>
      <div className="text-base text-primary/85 leading-relaxed">
        {children}
      </div>
    </div>
  );
}

// ─── Comparison panel ───────────────────────────────────────────────────
// Two-column side-by-side comparison with distinct headline colors + icon
// bullets. Use for "buy vs rent," "serviced vs traditional," etc.
//
//   <ComparisonPanel
//     left={{ label: "Rent", tone: "neutral", points: ["A", "B"] }}
//     right={{ label: "Buy", tone: "accent", points: ["C", "D"] }}
//   />
type ComparisonSide = {
  label: string;
  points: string[];
  tone?: "neutral" | "accent";
};
export function ComparisonPanel({
  left,
  right,
}: {
  left: ComparisonSide;
  right: ComparisonSide;
}) {
  const sides = [left, right];
  return (
    <div className="not-prose my-8 grid md:grid-cols-2 gap-4">
      {sides.map((side, i) => {
        const isAccent = side.tone === "accent";
        return (
          <div
            key={i}
            className={`rounded-2xl p-6 md:p-7 border ${
              isAccent
                ? "bg-primary text-white border-primary"
                : "bg-white text-primary border-border/60"
            }`}
          >
            <p
              className={`text-[10px] font-bold uppercase tracking-widest mb-3 ${
                isAccent ? "text-accent" : "text-accent"
              }`}
            >
              {side.label}
            </p>
            <ul className="space-y-2.5">
              {side.points.map((p, idx) => (
                <li key={idx} className="flex gap-2.5 text-sm leading-relaxed">
                  <span
                    className={`shrink-0 mt-1.5 inline-block h-1.5 w-1.5 rounded-full ${
                      isAccent ? "bg-accent" : "bg-accent"
                    }`}
                  />
                  <span className={isAccent ? "text-white/90" : "text-primary/85"}>
                    {p}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

// ─── Budget breakdown ───────────────────────────────────────────────────
// Stacked horizontal bar visualizing % breakdown by category. Used for
// fit-out costs guide's "where the money goes" section.
//
//   <BudgetBreakdown
//     total="EGP 2.1M for a 300m² fit-out"
//     rows={[
//       { label: "HVAC + MEP", pct: 18, color: "#E8404A" },
//       { label: "Partitions & doors", pct: 17, color: "#171717" },
//       ...
//     ]}
//   />
export function BudgetBreakdown({
  total,
  rows,
}: {
  total: string;
  rows: { label: string; pct: number; color?: string }[];
}) {
  const palette = ["#E8404A", "#171717", "#4A4A4A", "#8A6C50", "#B8956B", "#6B7A88", "#A85A66"];
  const { isAr } = useLang();
  return (
    <div className="not-prose my-6 md:my-8 rounded-2xl border border-border/60 bg-white p-4 sm:p-6 md:p-7 shadow-sm">
      <div className="flex items-baseline justify-between gap-3 mb-4 flex-wrap">
        <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-primary/60">
          {isAr ? "توزيع الميزانية" : "Budget breakdown"}
        </p>
        <p
          className="text-[11px] sm:text-xs font-medium text-primary"
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {total}
        </p>
      </div>

      {/* Stacked bar */}
      <div className="flex h-3 rounded-full overflow-hidden mb-5 shadow-inner">
        {rows.map((r, i) => (
          <div
            key={i}
            style={{
              width: `${r.pct}%`,
              backgroundColor: r.color ?? palette[i % palette.length],
            }}
            title={`${r.label}: ${r.pct}%`}
          />
        ))}
      </div>

      {/* Legend */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
        {rows.map((r, i) => (
          <li key={i} className="flex items-center gap-2.5 text-sm text-primary">
            <span
              className="h-2.5 w-2.5 rounded-sm shrink-0"
              style={{ backgroundColor: r.color ?? palette[i % palette.length] }}
            />
            <span className="flex-1 leading-tight">{r.label}</span>
            <span
              className="font-semibold text-primary/70"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {r.pct}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
