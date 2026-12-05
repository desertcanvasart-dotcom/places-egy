import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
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

  useDocumentMeta({
    title: copy.title,
    description: copy.description,
    url: `${SITE}${path}`,
    robots: storiesLive() ? undefined : "noindex, follow",
  });

  if (!stories.length) return <NotFound />;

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
        <section className="pt-24 md:pt-28 pb-10 md:pb-14">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <nav className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground mb-5 md:mb-7" aria-label={isAr ? "مسار التنقل" : "Breadcrumb"}>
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
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{copy.eyebrow}</p>
            <h1 className="mt-3 max-w-3xl text-[2.1rem] md:text-5xl font-serif font-bold text-primary leading-[1.05] tracking-[-0.03em] text-balance">{copy.h1}</h1>
            <p className="mt-4 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">{copy.intro}</p>
          </div>
        </section>

        <section className="pb-14 md:pb-20">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {stories.map((s) => (
                <CustomerStoryCard key={s.slug} story={s} />
              ))}
            </div>
          </div>
        </section>

        <section className="pb-14 md:pb-20">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-6">{copy.moreHeading}</h2>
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
