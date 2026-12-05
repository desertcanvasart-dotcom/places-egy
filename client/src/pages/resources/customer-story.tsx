import { useMemo } from "react";
import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Check, ChevronRight, Quote } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { HomeListingCard } from "@/components/listings/HomeListingCard";
import { CtaBand } from "@/components/service-page";
import { CustomerStoryCard } from "@/components/CustomerStoryCards";
import { breadcrumbSchema } from "@/lib/schema";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { useLang } from "@/lib/ui-text";
import { supabase, type Listing } from "@/lib/supabase";
import { LISTING_BROWSE_FIELDS, LISTINGS_RETRY } from "@/lib/listings";
import { DEVELOPER_DISPLAY_NAMES, PROJECTS } from "@/lib/projects";
import { developerNameAr } from "@/lib/developers-ar";
import { listingsOfProject, projectPageCounts, projectPath, projectSlug } from "@/lib/project-pages";
import { hasArabicTwin } from "@/lib/i18n";
import {
  AREA_NAMES,
  HUB_COPY,
  NEED_LABELS,
  STORIES_HUB,
  dealLabel,
  publishedStories,
  sizeLabel,
  storiesLive,
  storyBySlug,
  storyPath,
  storySchema,
} from "@/lib/customer-stories";
import NotFound from "@/pages/not-found";

const SITE = "https://places-egy.com";

// /customer-stories/{slug} and the /ar twin (5 Dec). The server
// renders the same words for crawlers (server/seo/customer-stories.ts).
export default function CustomerStoryPage() {
  const params = useParams<{ slug: string }>();
  const preview = import.meta.env.DEV;
  const story = storyBySlug(String(params.slug ?? ""), preview);
  const { isAr, href } = useLang();
  const lang = isAr ? "ar" : "en";

  // Same query (and cache) as the /listings page, for "similar offices".
  const { data: all = [] } = useQuery<Listing[]>({
    queryKey: ["listings"],
    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
    ...LISTINGS_RETRY,
    queryFn: async () => {
      const { data, error } = await supabase
        .from<Listing>("listings")
        .select(LISTING_BROWSE_FIELDS)
        .eq("is_test", false)
        .eq("property_type", "admin")
        .order("updated_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const project = story?.project ? PROJECTS.find((p) => p.name === story.project) ?? null : null;
  const similar = useMemo(() => {
    if (!story) return [];
    const wantSale = story.deal === "purchase";
    const sameDeal = (l: Listing) => (wantSale ? l.transaction_type === "sale" : l.transaction_type === "rent") && l.rental_status !== "rented";
    const inProject = project ? listingsOfProject(project, all).filter(sameDeal) : [];
    const inArea = all.filter((l) => sameDeal(l) && l.location === AREA_NAMES[story.area].en && !inProject.includes(l));
    return [...inProject, ...inArea].slice(0, 4);
  }, [story, project, all]);
  const projectHasPage = project ? projectPageCounts(all).has(projectSlug(project.name)) : false;

  const path = story ? storyPath(story) : STORIES_HUB;
  const text = story?.[lang];
  useDocumentMeta({
    title: text?.title ?? HUB_COPY[lang].title,
    description: text?.description ?? "",
    url: `${SITE}${isAr ? `/ar${path}` : path}`,
    image: story?.image ? `${SITE}${encodeURI(story.image)}` : undefined,
    type: "article",
    robots: storiesLive() ? undefined : "noindex, follow",
  });

  if (!story || !text) return <NotFound />;

  const client = isAr ? story.client.nameAr ?? story.client.name : story.client.name;
  const area = AREA_NAMES[story.area][lang];
  const devName = story.developer ? DEVELOPER_DISPLAY_NAMES[story.developer] ?? story.developer : null;
  const link = "font-semibold text-primary underline decoration-primary/25 underline-offset-4 hover:text-accent hover:decoration-accent transition-colors";
  const locationHref = href(`/locations/${story.area}`);

  const stats: Array<{ label: string; value: React.ReactNode }> = [
    { label: isAr ? "المساحة" : "Size", value: <bdi>{sizeLabel(story, lang)}</bdi> },
    { label: isAr ? "المدة" : "Timeline", value: text.timelineShort ?? text.timeline },
    { label: isAr ? "المنطقة" : "Area", value: area },
    { label: isAr ? "الصفقة" : "Deal", value: dealLabel(story, lang) },
  ];

  const facts: Array<{ label: string; value: React.ReactNode }> = [
    { label: isAr ? "العميل" : "Client", value: client },
    { label: isAr ? "القطاع" : "Industry", value: text.industry },
    { label: isAr ? "الهدف" : "Need", value: NEED_LABELS[story.need][lang] },
    {
      label: isAr ? "الموقع" : "Location",
      value: (
        <>
          {project && projectHasPage ? (
            <Link href={href(projectPath(project))} className={link}><bdi>{project.name}</bdi></Link>
          ) : story.project ? (
            <bdi>{story.project}</bdi>
          ) : null}
          {story.project ? (isAr ? "، " : ", ") : null}
          <Link href={locationHref} className={link}>{area}</Link>
        </>
      ),
    },
    ...(text.timelineShort ? [{ label: isAr ? "المدة بالتفصيل" : "Timeline in full", value: text.timeline }] : []),
  ];

  const sections: Array<{ h: string; body: React.ReactNode }> = [
    { h: isAr ? "الوضع قبل البحث" : "The situation", body: <p>{text.situation}</p> },
    {
      h: isAr ? "ما كانت تحتاجه الشركة" : "What they needed",
      body: (
        <ul className="divide-y divide-primary/10 border-y border-primary/10">
          {text.needs.map((n) => (
            <li key={n} className="flex gap-4 py-4">
              <Check className="mt-1.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
              <span className="text-primary">{n}</span>
            </li>
          ))}
        </ul>
      ),
    },
    { h: isAr ? "كيف بحثنا" : "How we searched", body: <p>{text.search}</p> },
    { h: isAr ? "الصفقة" : "The deal", body: <p>{text.deal}</p> },
    { h: isAr ? "النتيجة" : "The result", body: <p>{text.outcome}</p> },
  ];

  const explore = [
    { href: locationHref, title: isAr ? `دليل منطقة ${area}` : `${area} area guide`, desc: isAr ? "المشروعات والمطورون ونظرة على السوق" : "Projects, developers and market overview" },
    ...(project && projectHasPage
      ? [{ href: href(projectPath(project)), title: isAr ? `مكاتب في ${project.name}` : `Offices in ${project.name}`, desc: isAr ? "كل المكاتب المتاحة في المشروع" : "Every office listed in the project" }]
      : []),
    ...(story.developer && devName
      ? [{ href: href(`/developers/${story.developer}`), title: isAr ? developerNameAr(story.developer, devName) : devName, desc: isAr ? "مشروعات المطور ومكاتبه المتاحة" : "The developer's projects and offices" }]
      : []),
    { href: href("/services/tenant-representation"), title: isAr ? "تمثيل المستأجر" : "Tenant representation", desc: isAr ? "كيف نبحث ونتفاوض نيابة عن الشركات" : "How we search and negotiate for companies" },
    { href: href("/guides/office-rental-prices-cairo-2026"), title: isAr ? "أسعار إيجار المكاتب في القاهرة" : "Office rental prices in Cairo", desc: isAr ? "الأسعار حسب المنطقة والتشطيب" : "Prices by area and finishing" },
  ].filter((l) => !l.href.startsWith("/ar/") || hasArabicTwin(l.href));

  const others = publishedStories(preview).filter((s) => s.slug !== story.slug).slice(0, 3);
  const pageUrl = `${SITE}${isAr ? `/ar${path}` : path}`;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: isAr ? "الرئيسية" : "Home", url: `${SITE}${isAr ? "/ar" : "/"}` },
          { name: HUB_COPY[lang].eyebrow, url: `${SITE}${isAr ? `/ar${STORIES_HUB}` : STORIES_HUB}` },
          { name: client, url: pageUrl },
        ])}
      />
      <SchemaMarkup schema={storySchema(story, lang, SITE)} />
      <Navbar />
      <main className="flex-1">
        {/* Hero: the office photo full width, the headline set on it. */}
        <section className="pt-24 md:pt-28">
          <div className="container mx-auto px-4 md:px-10 max-w-[90rem]">
            <nav className="px-2 md:px-0 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground mb-5" aria-label={isAr ? "مسار التنقل" : "Breadcrumb"}>
              <Link href={href("/")} className="hover:text-primary transition-colors">{isAr ? "الرئيسية" : "Home"}</Link>
              <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden />
              <Link href={href(STORIES_HUB)} className="hover:text-primary transition-colors">{HUB_COPY[lang].eyebrow}</Link>
              <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden />
              <span className="text-primary font-medium" aria-current="page">{client}</span>
            </nav>
            <div className="relative isolate overflow-hidden rounded-[1.75rem] md:rounded-[2.25rem] bg-primary min-h-[34rem] md:min-h-[38rem] lg:min-h-[min(44rem,78vh)] flex items-end">
              {story.image && (
                <img src={story.image} alt={isAr ? `مكتب ${client}` : `${client} office, ${area}`} className="absolute inset-0 -z-10 h-full w-full object-cover" fetchPriority="high" decoding="async" />
              )}
              <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/45 to-black/5" />
              <div className="w-full p-6 sm:p-10 lg:p-14">
                <p className="text-sm text-white/80">
                  <span className="font-semibold text-white">{NEED_LABELS[story.need][lang]}</span>
                  <span className="mx-2 text-white/40" aria-hidden>/</span>
                  {story.project ? (
                    <>
                      <bdi>{story.project}</bdi>
                      {isAr ? "، " : ", "}
                    </>
                  ) : null}
                  {area}
                </p>
                <h1 className="mt-4 max-w-4xl text-[2.2rem] sm:text-5xl lg:text-[4.25rem] font-serif font-semibold text-white leading-[1.02] tracking-[-0.035em] text-balance">
                  {text.h1}
                </h1>
                {story.client.logo && (
                  <span className="mt-7 inline-flex h-12 items-center rounded-xl bg-white/95 px-3">
                    <img src={story.client.logo} alt={client} className="h-8 w-auto max-w-[150px] object-contain" loading="eager" decoding="async" />
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* The numbers: big, in a row, no boxes. */}
        <section className="pt-14 md:pt-20 pb-6">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-10">
              {stats.map((st, i) => (
                <div key={st.label} className={`pe-6 ${i % 2 === 1 ? "ps-6 border-s border-primary/15" : ""} ${i >= 2 ? "lg:ps-6 lg:border-s lg:border-primary/15" : ""}`}>
                  <dt className="text-sm text-muted-foreground">{st.label}</dt>
                  <dd className="mt-2 font-serif text-[1.7rem] sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.03em] text-primary">{st.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-12 md:mt-16 max-w-4xl font-serif text-2xl md:text-[2.1rem] leading-[1.25] tracking-[-0.02em] text-primary text-balance">
              <span className="text-accent">{isAr ? "النتيجة. " : "The result. "}</span>
              {text.result}
            </p>
          </div>
        </section>

        {/* The story: one roomy reading column, small facts on the side. */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl grid gap-12 lg:grid-cols-[14rem_1fr] lg:gap-24">
            <aside className="self-start lg:sticky lg:top-28">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-1">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-sm text-muted-foreground">{f.label}</dt>
                    <dd className="mt-1 text-base font-medium text-primary">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
            <article className="max-w-[42rem] text-lg md:text-[1.2rem] leading-[1.75] text-primary/80">
              {sections.map((sec, i) => (
                <div key={sec.h} className="mb-16 md:mb-20 last:mb-0">
                  <p className="font-serif text-sm font-semibold text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                  <h2 className="mt-2 mb-5 text-3xl md:text-[2.4rem] font-serif font-semibold leading-[1.1] tracking-[-0.025em] text-primary">{sec.h}</h2>
                  {sec.body}
                </div>
              ))}
              {story.advisor && (
                <p className="mt-14 text-base text-muted-foreground">
                  {isAr ? "تولّى الصفقة" : "Deal handled by"} <span className="font-medium text-primary">{story.advisor}</span>
                </p>
              )}
            </article>
          </div>
        </section>

        {/* The quote: dark band, large type. */}
        {text.quote && (
          <section className="bg-primary text-white">
            <figure className="container mx-auto px-6 md:px-10 max-w-6xl py-20 md:py-28">
              <Quote className="h-10 w-10 md:h-12 md:w-12 text-accent rtl:-scale-x-100" aria-hidden />
              <blockquote className="mt-8 font-serif text-[1.9rem] sm:text-4xl lg:text-[3.2rem] font-medium leading-[1.15] tracking-[-0.03em] text-balance">
                {text.quote.text}
              </blockquote>
              <figcaption className="mt-10 text-base text-white/65">
                <span className="font-semibold text-white">{text.quote.name}</span>
                <span className="mx-2 text-white/30" aria-hidden>/</span>
                {text.quote.role}, {client}
              </figcaption>
            </figure>
          </section>
        )}

        {similar.length > 0 && (
          <section className="pt-20 md:pt-28 pb-6">
            <div className="container mx-auto px-6 md:px-10 max-w-7xl">
              <h2 className="mb-10 max-w-2xl text-3xl md:text-[2.6rem] font-serif font-semibold leading-[1.08] tracking-[-0.02em] text-primary text-balance">
                {isAr ? `مكاتب مشابهة متاحة الآن في ${area}` : `Similar offices available now in ${area}`}
              </h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {similar.map((l) => (
                  <HomeListingCard key={l.id} listing={l} lang={lang} />
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="pt-20 md:pt-28 pb-20 md:pb-28">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <h2 className="text-3xl md:text-[2.6rem] font-serif font-semibold leading-[1.08] tracking-[-0.02em] text-primary">{isAr ? "تابع الاستكشاف" : "Keep exploring"}</h2>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12">
              {explore.map((l) => (
                <Link key={l.href} href={l.href} className="group flex items-start justify-between gap-4 border-t border-primary/15 py-6">
                  <span>
                    <span className="block font-serif text-xl font-semibold tracking-[-0.01em] text-primary group-hover:text-accent transition-colors">{l.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{l.desc}</span>
                  </span>
                  <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
                </Link>
              ))}
            </div>
            {others.length > 0 && (
              <>
                <h3 className="mt-20 md:mt-28 text-3xl md:text-[2.6rem] font-serif font-semibold leading-[1.08] tracking-[-0.02em] text-primary">{isAr ? "قصص عملاء أخرى" : "More customer stories"}</h3>
                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {others.map((s) => (
                    <CustomerStoryCard key={s.slug} story={s} />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        <CtaBand
          title={isAr ? "تبحث عن مكتب مشابه؟" : "Looking for a similar office?"}
          text={
            isAr
              ? "أخبرنا بالمساحة والميزانية وموعد الانتقال، وسيرسل لك مستشار من PLACES الخيارات المناسبة."
              : "Tell us your size, budget and move-in date. A PLACES advisor will send you the options that fit."
          }
          primary={{ label: isAr ? "أرسل متطلباتك" : "Send us your requirements", href: href("/contact"), form: { intent: story.deal === "purchase" ? "buy" : "rent", pageName: `Customer story: ${story.client.name}` } }}
        />
      </main>
      <Footer />
    </div>
  );
}
