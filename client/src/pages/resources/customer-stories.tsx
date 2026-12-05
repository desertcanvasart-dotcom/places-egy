import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Deal } from "@/lib/deals";
import { ArrowDown, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { CtaBand } from "@/components/service-page";
import { DealAnnouncementCarousel } from "@/components/DealAnnouncementCarousel";
import { CustomerStoryCard } from "@/components/CustomerStoryCards";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { useLang } from "@/lib/ui-text";
import { HUB_COPY, STORIES_HUB, publishedStories, storiesLive, storyPath } from "@/lib/customer-stories";
import NotFound from "@/pages/not-found";

const SITE = "https://places-egy.com";

// /customer-stories and /ar/customer-stories (5 Dec).
// The server renders the same words for crawlers (server/seo/customer-stories.ts).
// No live stories → 404; fewer than STORIES_MIN_LIVE → noindex.
export default function CustomerStoriesPage() {
  const { isAr, href } = useLang();
  const lang = isAr ? "ar" : "en";
  const copy = HUB_COPY[lang];
  const preview = import.meta.env.DEV;
  const stories = publishedStories(preview);
  const path = isAr ? `/ar${STORIES_HUB}` : STORIES_HUB;

  const { data: deals = [] } = useQuery<Deal[]>({
    queryKey: ["deals"],
    queryFn: async () => {
      const res = await fetch("/api/deals");
      if (!res.ok) return [];
      return res.json();
    },
    staleTime: 5 * 60 * 1000,
  });

  useDocumentMeta({
    title: copy.title,
    description: copy.description,
    url: `${SITE}${path}`,
    robots: storiesLive() ? undefined : "noindex, follow",
  });

  if (!stories.length) return <NotFound />;
  const [featured, ...rest] = stories;
  const logos = deals.filter((d) => d.client_logo);
  const totalSqm = deals.reduce((sum, d) => sum + (Number(d.sqm) || 0), 0);

  const crumbs = [
    { name: isAr ? "الرئيسية" : "Home", href: href("/") },
    { name: copy.eyebrow },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: crumbs[0].name, url: `${SITE}${isAr ? "/ar" : "/"}` },
          { name: copy.eyebrow, url: `${SITE}${path}` },
        ])}
      />
      <SchemaMarkup
        schema={itemListSchema({
          name: copy.h1,
          url: path,
          items: stories.map((s) => ({ name: s[lang].h1, url: isAr ? `/ar${storyPath(s)}` : storyPath(s) })),
        })}
      />
      <Navbar />
      <main className="flex-1">
        {/* Hero (5 Dec): dark band, headline, and the real clients from the
            closed deals (admin → Deals) moving along the bottom, with the
            office space placed for them added up from the same rows. */}
        <section className="pt-24 md:pt-28">
          <div className="container mx-auto px-4 md:px-10 max-w-[90rem]">
            <nav className="px-2 md:px-0 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground mb-5" aria-label={isAr ? "مسار التنقل" : "Breadcrumb"}>
              {crumbs.map((c, i) => (
                <span key={i} className="inline-flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden />}
                  {c.href ? (
                    <Link href={c.href} className="hover:text-primary transition-colors">{c.name}</Link>
                  ) : (
                    <span className="text-primary font-medium" aria-current="page">{c.name}</span>
                  )}
                </span>
              ))}
            </nav>
            <div className="relative isolate overflow-hidden rounded-[1.75rem] md:rounded-[2.25rem] bg-primary text-white">
              <div aria-hidden className="absolute -top-40 end-[-10%] -z-10 h-[32rem] w-[32rem] rounded-full bg-accent/25 blur-[120px]" />
              <div className="px-6 pt-12 pb-10 sm:px-10 md:pt-20 lg:px-16 lg:pt-24 grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:items-end lg:gap-16">
                <div>
                  <p className="text-sm font-semibold text-accent">{copy.eyebrow}</p>
                  <h1 className="mt-5 text-[2.6rem] sm:text-6xl lg:text-[5rem] font-serif font-semibold text-white leading-[0.98] tracking-[-0.04em] text-balance">
                    {copy.h1}
                  </h1>
                </div>
                <div className="lg:pb-2">
                  <p className="text-lg text-white/70 leading-relaxed">{copy.intro}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href="#stories" className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-accent/90">
                      {isAr ? "اقرأ القصص" : "Read the stories"}
                      <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
                    </a>
                    <Link href={href("/contact")} className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-white/60">
                      {isAr ? "تحدث مع مستشار" : "Talk to an advisor"}
                    </Link>
                  </div>
                </div>
              </div>

              {logos.length > 0 && (
                <div className="mt-6 md:mt-10 border-t border-white/10 grid lg:grid-cols-[auto_1fr] items-center">
                  {totalSqm >= 1000 && (
                    <div className="px-6 pt-8 sm:px-10 lg:ps-16 lg:pe-12 lg:py-10 lg:border-e lg:border-white/10">
                      <p className="font-serif text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-white">
                        <bdi>{(Math.floor(totalSqm / 1000) * 1000).toLocaleString("en-US")}+</bdi>
                        <span className="ms-2 text-xl md:text-2xl text-white/50">{isAr ? "متر مربع" : "SQM"}</span>
                      </p>
                      <p className="mt-2 text-sm text-white/55">{isAr ? "مكاتب وجدناها لهذه الشركات" : "of offices placed for these companies"}</p>
                    </div>
                  )}
                  <div
                    dir="ltr"
                    className="relative overflow-hidden py-8 lg:py-10 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
                    aria-label={isAr ? "شركات ساعدناها" : "Companies we have placed"}
                    role="list"
                  >
                    <div className="flex w-max items-center gap-14 md:gap-20 pe-14 md:pe-20 motion-safe:animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused]">
                      {[...logos, ...logos].map((d, i) => (
                        <img
                          key={`${d.id}-${i}`}
                          src={d.client_logo!}
                          alt={i < logos.length ? d.client_name : ""}
                          aria-hidden={i >= logos.length || undefined}
                          role={i < logos.length ? "listitem" : undefined}
                          loading="lazy"
                          decoding="async"
                          className="h-9 md:h-11 w-auto max-w-[9rem] object-contain brightness-0 invert opacity-70"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="stories" className="scroll-mt-28 pt-16 md:pt-24 pb-20 md:pb-28">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl space-y-5">
            {featured && <CustomerStoryCard story={featured} large />}
            {rest.length > 0 && (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((s) => (
                  <CustomerStoryCard key={s.slug} story={s} />
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="pb-20 md:pb-28">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <div className="mb-10 grid gap-4 border-t border-primary/15 pt-10 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
              <h2 className="text-3xl md:text-[2.6rem] font-serif font-semibold text-primary leading-[1.08] tracking-[-0.02em]">{copy.moreHeading}</h2>
              <p className="text-base md:text-lg text-primary/70 leading-relaxed">
                {isAr
                  ? "صفقات أغلقناها لشركات في القاهرة الجديدة والشيخ زايد وغيرهما. ننشر القصة الكاملة عندما يوافق العميل."
                  : "Deals we have closed for companies across New Cairo, Sheikh Zayed and beyond. We publish the full story when the client agrees."}
              </p>
            </div>
            <DealAnnouncementCarousel lang={lang} />
          </div>
        </section>

        <CtaBand
          title={isAr ? "تبحث عن مكتب لشركتك؟" : "Looking for an office for your company?"}
          text={
            isAr
              ? "أخبرنا بالمساحة والميزانية وموعد الانتقال، وسيرسل لك مستشار من PLACES الخيارات المناسبة."
              : "Tell us your size, budget and move-in date. A PLACES advisor will send you the options that fit."
          }
          primary={{ label: isAr ? "تحدث مع مستشار" : "Talk to an advisor", href: href("/contact"), form: { intent: "rent", pageName: "Customer Stories hub" } }}
        />
      </main>
      <Footer />
    </div>
  );
}
