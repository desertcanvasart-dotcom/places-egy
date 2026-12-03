import { useEffect, useState } from "react";
import { X, FileText, ArrowRight } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { trackEvent } from "@/lib/analytics";
import { useLocation } from "wouter";
import { useLang } from "@/lib/ui-text";
import { reportAllowed, scheduleReport, setReportOnScreen } from "@/lib/magnet-coord";

// Bottom-right corner slide-in for homepage + listing pages.
// Dark primary card, accent-red icon + button, larger typography, one-shot
// pulse animation on first appearance to grab attention without being annoying.
// Chat-widget style (like Intercom / Drift) — small, dismissible, brand-punchy.
//
// Fires:
//   - corner_magnet_shown    (once per mount, after visible + not dismissed)
//   - corner_magnet_open     (user clicked CTA — form expands)
//   - corner_magnet_dismiss  (user clicked X)

// Session-only dismiss: X button suppresses the popup for the current tab
// only. Close the tab and come back tomorrow → magnet appears again. The
// ONLY permanent suppression is a successful form submission (SUBMITTED_KEY
// in localStorage) — that persists forever across visits.
const DISMISS_KEY = "corner_magnet_dismissed_this_session";
const SUBMITTED_KEY = "market_report_submitted_at";
// Mobile viewports get a longer delay — the concierge appears at 8s on
// mobile (see ConciergeWidget), so pushing this one further out avoids
// two popups landing back-to-back on phones.
const SHOW_AFTER_MS_DESKTOP = 15000;
const SHOW_AFTER_MS_MOBILE = 30000;
const SHOW_AFTER_MS =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(max-width: 767px)").matches
    ? SHOW_AFTER_MS_MOBILE
    : SHOW_AFTER_MS_DESKTOP;

function isSuppressed(): boolean {
  try {
    // Permanent: they submitted the form. Never nag them again.
    if (localStorage.getItem(SUBMITTED_KEY)) return true;
    // Session-only: they X'd the popup this visit. Clears when tab closes.
    if (sessionStorage.getItem(DISMISS_KEY)) return true;
    return false;
  } catch {
    return false;
  }
}

// Popup text in both languages (29 Nov). Arabic sign-ups get the Arabic PDF.
const RT = {
  en: {
    close: "Close",
    dismiss: "Dismiss",
    badgeOpen: "Free · PDF · 2026",
    badge: "Free · 2026 Report",
    title: "Cairo Office Market Report",
    sub: "Pricing, supply, yields — sent to your inbox.",
    cta: "Get it free",
    submit: "Send me the report",
    successTitle: "You're on the list.",
  },
  ar: {
    close: "إغلاق",
    dismiss: "إخفاء",
    badgeOpen: "مجاني · PDF · 2026",
    badge: "تقرير مجاني · 2026",
    title: "تقرير سوق المكاتب في القاهرة",
    sub: "الأسعار والمعروض والعائد الإيجاري، يصلك على بريدك الإلكتروني.",
    cta: "احصل عليه مجانًا",
    submit: "أرسل لي التقرير",
    successTitle: "تم تسجيل طلبك.",
  },
};

export function CornerSlideMagnet() {
  const { lang, isAr } = useLang();
  const T = RT[lang];
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Only on pages the rules in magnet-coord give it, and never while the
  // concierge is on screen (scheduleReport waits for it to close + 15s).
  const [location] = useLocation();
  const allowed = reportAllowed(location);
  useEffect(() => {
    if (!allowed || isSuppressed()) return;
    return scheduleReport(SHOW_AFTER_MS, () => {
      setReportOnScreen(true);
      setMounted(true);
      requestAnimationFrame(() => setVisible(true));
      trackEvent("corner_magnet_shown", {
        magnet: "cairo_office_market_report_2026",
      });
    });
  }, [allowed]);

  useEffect(() => () => setReportOnScreen(false), []);

  const dismiss = () => {
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore — user just sees it again next visit.
    }
    trackEvent("corner_magnet_dismiss", {
      magnet: "cairo_office_market_report_2026",
    });
    setVisible(false);
    setReportOnScreen(false);
    setTimeout(() => {
      setMounted(false);
      setExpanded(false);
    }, 500);
  };

  const open = () => {
    setExpanded(true);
    trackEvent("corner_magnet_open", {
      magnet: "cairo_office_market_report_2026",
    });
  };

  const handleFormSuccess = () => {
    try {
      localStorage.setItem(SUBMITTED_KEY, String(Date.now()));
    } catch {
      // Ignore — worst case they see the popup again next visit.
    }
  };

  if (!mounted || !allowed) return null;

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      lang={isAr ? "ar" : undefined}
      // Below lg the Browse/WhatsApp bar sits at the bottom: stay just above it
      // (MobileBottomBar sets --bottom-bar-offset; 1rem when the bar is hidden).
      className={`fixed end-4 bottom-[calc(var(--bottom-bar-offset,4.5rem)+env(safe-area-inset-bottom))] lg:bottom-6 lg:end-6 z-50 max-w-[calc(100vw-2rem)] transition-all duration-500 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0 pointer-events-none"
      }`}
    >
      {expanded ? (
        <div className="w-[min(26rem,calc(100vw-2rem))] max-h-[calc(100dvh-10rem)] lg:max-h-[calc(100dvh-3rem)] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-primary/10">
          <div className="bg-primary px-6 py-5 relative">
            <button
              onClick={() => setExpanded(false)}
              aria-label={T.close}
              className="absolute top-3 end-3 text-white/60 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-accent bg-accent/20 px-2.5 py-1 rounded-full mb-2">
              {T.badgeOpen}
            </span>
            <h3 className="text-lg font-serif font-bold text-white leading-tight">
              {T.title}
            </h3>
            <p className="text-xs text-white/70 mt-1">
              {T.sub}
            </p>
          </div>
          <div className="p-6">
            <LeadForm
              leadSource="corner_popup"
              magnet="cairo_office_market_report_2026"
              submitLabel={T.submit}
              successTitle={T.successTitle}
              successBody={isAr ? "تابع بريدك الإلكتروني، سيصلك التقرير خلال دقائق." : "Watch your inbox — the report will land within a few minutes."}
              onSubmitSuccess={handleFormSuccess}
            />
          </div>
        </div>
      ) : (
        // 3 Dec: a compact cream pill (same family as the help pop-up)
        // instead of a big dark card with a pulsing icon, which felt
        // overwhelming on phones and covered the page.
        <button
          onClick={open}
          className="group relative flex items-center gap-3 rounded-full bg-[#F5F0EA] text-primary shadow-[0_18px_44px_-14px_rgba(17,17,17,0.45)] ring-1 ring-primary/10 ps-1.5 pe-1.5 py-1.5 transition-all duration-300 hover:-translate-y-0.5 hover:ring-accent/40"
        >
          <span className="flex h-9 w-9 lg:h-11 lg:w-11 shrink-0 items-center justify-center rounded-full bg-accent text-white">
            <FileText className="h-4 w-4 lg:h-5 lg:w-5" />
          </span>

          <span className="min-w-0 text-start">
            <span className="block text-[13px] lg:text-[15px] font-semibold leading-tight">{T.title}</span>
            <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] lg:text-xs leading-tight text-primary/60">
              {T.badge}
              <ArrowRight className="h-3 w-3 text-accent transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </span>
          </span>

          {/* Close: a quiet × inside the pill. span+stopPropagation so it
              doesn't trigger the button. */}
          <span
            role="button"
            tabIndex={0}
            aria-label={T.dismiss}
            onClick={(e) => {
              e.stopPropagation();
              dismiss();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.stopPropagation();
                dismiss();
              }
            }}
            className="flex h-8 w-7 shrink-0 items-center justify-center rounded-full text-primary/40 transition-colors hover:text-primary cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </span>
        </button>
      )}
    </div>
  );
}
