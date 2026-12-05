import { useMemo } from "react";
import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ChevronRight, Quote } from "lucide-react";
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

  const facts: Array<{ label: string; value: React.ReactNode }> = [
    { label: isAr ? "العميل" : "Client", value: client },
    { label: isAr ? "القطاع" : "Industry", value: text.industry },
    { label: isAr ? "الهدف" : "Need", value: NEED_LABELS[story.need][lang] },
    { label: isAr ? "المساحة" : "Size", value: <bdi>{sizeLabel(story, lang)}</bdi> },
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
    { label: isAr ? "نوع الصفقة" : "Deal", value: dealLabel(story, lang) },
    { label: isAr ? "المدة" : "Timeline", value: text.timeline },
    { label: isAr ? "النتيجة" : "Result", value: text.result },
  ];

  const sections: Array<{ h: string; body: React.ReactNode }> = [
    { h: isAr ? "الوضع قبل البحث" : "The situation", body: <p>{text.situation}</p> },
    {
      h: isAr ? "ما كانت تحتاجه الشركة" : "What they needed",
      body: (
        <ul className="list-disc space-y-1.5 ps-5 marker:text-accent">
          {text.needs.map((n) => (
            <li key={n}>{n}</li>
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
        <section className="pt-24 md:pt-28 pb-10 md:pb-14">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <nav className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground mb-5 md:mb-7" aria-label={isAr ? "مسار التنقل" : "Breadcrumb"}>
              <Link href={href("/")} className="hover:text-primary transition-colors">{isAr ? "الرئيسية" : "Home"}</Link>
              <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden />
              <Link href={href(STORIES_HUB)} className="hover:text-primary transition-colors">{HUB_COPY[lang].eyebrow}</Link>
              <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden />
              <span className="text-primary font-medium" aria-current="page">{client}</span>
            </nav>
            <div className="grid lg:grid-cols-[1fr_1.1fr] gap-6 lg:gap-14 items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
                  {HUB_COPY[lang].eyebrow} · {area}
                </p>
                <h1 className="mt-3 text-[2.1rem] md:text-5xl font-serif font-bold text-primary leading-[1.05] tracking-[-0.03em] text-balance">{text.h1}</h1>
                <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">{text.result}</p>
                {story.client.logo && (
                  <img src={story.client.logo} alt={client} className="mt-6 h-10 w-auto max-w-[160px] object-contain" loading="eager" decoding="async" />
                )}
              </div>
              {story.image && (
                <div className="order-first lg:order-none aspect-[2/1] lg:aspect-[16/10] lg:max-h-[46vh] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-muted">
                  <img src={story.image} alt={isAr ? `مكتب ${client}` : `${client} office, ${area}`} className="h-full w-full object-cover" fetchPriority="high" decoding="async" />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* At a glance + the story */}
        <section className="pb-14 md:pb-20">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
            <aside className="lg:sticky lg:top-28 self-start rounded-2xl bg-white p-6 ring-1 ring-primary/[0.07]">
              <h2 className="text-lg font-serif font-bold text-primary">{isAr ? "نظرة سريعة" : "At a glance"}</h2>
              <dl className="mt-4 divide-y divide-primary/10">
                {facts.map((f) => (
                  <div key={f.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{f.label}</dt>
                    <dd className="mt-1 text-[15px] text-primary">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
            <article className="max-w-2xl text-[17px] leading-relaxed text-primary/85">
              {sections.map((s) => (
                <div key={s.h} className="mb-10 last:mb-0">
                  <h2 className="mb-3 text-2xl md:text-[1.75rem] font-serif font-bold text-primary">{s.h}</h2>
                  {s.body}
                </div>
              ))}
              {text.quote && (
                <figure className="mt-12 rounded-2xl bg-primary p-7 md:p-9 text-white">
                  <Quote className="h-7 w-7 text-accent rtl:-scale-x-100" aria-hidden />
                  <blockquote className="mt-4 font-serif text-xl md:text-2xl leading-snug">{text.quote.text}</blockquote>
                  <figcaption className="mt-5 text-sm text-white/75">
                    <span className="font-semibold text-white">{text.quote.name}</span>, {text.quote.role}, {client}
                  </figcaption>
                </figure>
              )}
              {story.advisor && (
                <p className="mt-8 text-sm text-muted-foreground">
                  {isAr ? "تولّى الصفقة" : "Deal handled by"} {story.advisor}
                </p>
              )}
            </article>
          </div>
        </section>

        {similar.length > 0 && (
          <section className="pb-14 md:pb-20">
            <div className="container mx-auto px-6 md:px-10 max-w-7xl">
              <h2 className="mb-6 text-2xl md:text-3xl font-serif font-bold text-primary">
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

        <section className="pb-16 md:pb-24">
          <div className="container mx-auto px-6 md:px-10 max-w-7xl">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">{isAr ? "تابع الاستكشاف" : "Keep exploring"}</h2>
            <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
              {explore.map((l) => (
                <Link key={l.href} href={l.href} className="group flex items-start justify-between gap-4 border-t border-primary/10 py-5">
                  <span>
                    <span className="block font-serif text-lg font-bold text-primary group-hover:text-accent transition-colors">{l.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{l.desc}</span>
                  </span>
                  <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
                </Link>
              ))}
            </div>
            {others.length > 0 && (
              <>
                <h3 className="mt-12 text-xl font-serif font-bold text-primary">{isAr ? "قصص عملاء أخرى" : "More customer stories"}</h3>
                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
