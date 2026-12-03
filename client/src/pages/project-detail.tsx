import { useMemo, useState } from "react";
import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ChevronRight, MapPin, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { ListingCard } from "@/components/listings/ListingCard";
import { ListingCardAr } from "@/components/listings/ListingCardAr";
import { CtaBand } from "@/components/service-page";
import { RequirementsTrigger } from "@/components/RequirementsForm";
import { Button } from "@/components/ui/button";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { useLang } from "@/lib/ui-text";
import { supabase, type Listing } from "@/lib/supabase";
import { LISTING_BROWSE_FIELDS, LISTINGS_RETRY } from "@/lib/listings";
import { DEVELOPER_DISPLAY_NAMES, PROJECT_TYPE_LABELS } from "@/lib/projects";
import { developerNameAr } from "@/lib/developers-ar";
import { projectLocationAr, projectNameAr, subtypeAr } from "@/lib/listing-text-ar";
import { listingUrl } from "@/lib/listings";
import {
  listingsOfProject,
  perSqmRange,
  projectAreaSlug,
  projectBySlug,
  projectPageCounts,
  projectPath,
  projectSlug,
  projectTypePath,
  relatedProjects,
} from "@/lib/project-pages";
import { projectPageCopy } from "@/lib/project-page-copy";
import NotFound from "@/pages/not-found";

const SITE = "https://places-egy.com";
const WHATSAPP = "https://wa.me/201063618217";

type Deal = "all" | "rent" | "sale";

// /projects/{slug} and /ar/projects/{slug} (2 Dec): one page per project with
// offices listed. The server renders the same content for crawlers
// (server/seo/render.ts renderProject) and 404s projects without listings.
export default function ProjectDetailPage() {
  const params = useParams<{ slug: string }>();
  const project = projectBySlug(String(params.slug ?? ""));
  const { isAr, href } = useLang();
  const [deal, setDeal] = useState<Deal>("all");
  // Big projects (Mivida, District 5) have 50+ units: show 6 at a time
  // (4 Dec: 9 full cards made the phone page ~9,700px long).
  const [visible, setVisible] = useState(6);

  // Same query (and cache) as the /listings page.
  const { data: all = [], isLoading } = useQuery<Listing[]>({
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

  const rows = useMemo(() => (project ? listingsOfProject(project, all) : []), [project, all]);
  const withPages = useMemo(() => new Set(projectPageCounts(all).keys()), [all]);
  const copy = project ? projectPageCopy(project, rows, isAr ? "ar" : "en") : null;
  const path = project ? projectPath(project) : "/projects";

  useDocumentMeta({
    title: copy?.title ?? "Office projects | PLACES",
    description: copy?.description ?? "",
    url: `${SITE}${isAr ? `/ar${path}` : path}`,
    image: project ? `${SITE}${encodeURI(project.image)}` : undefined,
  });

  if (!project || !copy) return <NotFound />;

  const deals = Array.from(new Set(rows.map((r) => (r.transaction_type === "sale" ? "sale" : "rent")))) as Array<"rent" | "sale">;
  const shown = deal === "all" ? rows : rows.filter((r) => (deal === "sale" ? r.transaction_type === "sale" : r.transaction_type !== "sale"));
  const devName = DEVELOPER_DISPLAY_NAMES[project.developer] ?? project.developer;
  const name = isAr ? projectNameAr(project.name) : project.name;
  const areaSlug = projectAreaSlug(project);
  const typePath = projectTypePath(project);
  const related = relatedProjects(project, withPages);
  const rent = perSqmRange(rows, "rent");
  const sale = perSqmRange(rows, "sale");
  const fmt = (n: number) => n.toLocaleString("en-US");

  const facts: Array<{ label: string; value: React.ReactNode }> = [
    {
      label: isAr ? "المطور" : "Developer",
      value: (
        <Link href={href(`/developers/${project.developer}`)} className="font-semibold text-primary hover:text-accent transition-colors">
          {isAr ? developerNameAr(project.developer, devName) : devName}
        </Link>
      ),
    },
    {
      label: isAr ? "الموقع" : "Location",
      value: areaSlug ? (
        <Link href={href(`/locations/${areaSlug}`)} className="font-semibold text-primary hover:text-accent transition-colors">
          {isAr ? projectLocationAr(project.location) : project.location}
        </Link>
      ) : (
        <span className="font-semibold text-primary">{isAr ? projectLocationAr(project.location) : project.location}</span>
      ),
    },
    {
      label: isAr ? "نوع المشروع" : "Project type",
      value: typePath ? (
        <Link href={href(typePath)} className="font-semibold text-primary hover:text-accent transition-colors">
          {isAr ? subtypeAr(project.type) : PROJECT_TYPE_LABELS[project.type]}
        </Link>
      ) : (
        <span className="font-semibold text-primary">{isAr ? subtypeAr(project.type) : PROJECT_TYPE_LABELS[project.type]}</span>
      ),
    },
    ...(rent
      ? [{ label: isAr ? "الإيجار المطلوب عادة" : "Typical asking rent", value: isAr ? <span className="font-semibold text-primary"><bdi dir="ltr">{`${fmt(rent[0])}–${fmt(rent[1])}`}</bdi> ج.م للمتر شهريًا</span> : <span className="font-semibold text-primary">EGP {fmt(rent[0])}–{fmt(rent[1])} / m² / month</span> }]
      : []),
    ...(sale
      ? [{ label: isAr ? "سعر البيع المطلوب عادة" : "Typical asking price", value: isAr ? <span className="font-semibold text-primary"><bdi dir="ltr">{`${fmt(sale[0])}–${fmt(sale[1])}`}</bdi> ج.م للمتر</span> : <span className="font-semibold text-primary">EGP {fmt(sale[0])}–{fmt(sale[1])} / m²</span> }]
      : []),
  ];

  const crumbs = [
    { name: isAr ? "الرئيسية" : "Home", href: href("/") },
    { name: isAr ? "المشروعات" : "Projects", href: href("/projects") },
    { name },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: crumbs[0].name, url: `${SITE}${isAr ? "/ar" : "/"}` },
          { name: crumbs[1].name, url: `${SITE}${crumbs[1].href}` },
          { name, url: `${SITE}${isAr ? `/ar${path}` : path}` },
        ])}
      />
      {rows.length > 0 && (
        <SchemaMarkup
          schema={itemListSchema({ name: copy.h1, url: isAr ? `/ar${path}` : path, items: rows.slice(0, 48).map((l) => ({ name: l.title ?? "", url: listingUrl(l) })) })}
        />
      )}
      <Navbar />
      <main className="flex-1">
        {/* Hero: name, facts and actions beside the project photo */}
        <section className="pt-28 md:pt-36 pb-14 md:pb-20">
          <div className="container mx-auto px-6 md:px-10 max-w-6xl grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">
            <div>
              <nav className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground mb-7" aria-label={isAr ? "مسار التنقل" : "Breadcrumb"}>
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
              <h1 className="mt-3 text-4xl md:text-[3.3rem] font-serif font-bold text-primary leading-[1.05] tracking-[-0.03em] text-balance">{copy.h1}</h1>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-xl">{copy.intro}</p>
              <dl className="mt-7 divide-y divide-primary/10 border-y border-primary/10">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-4 py-3 text-[15px]">
                    <dt className="text-muted-foreground">{f.label}</dt>
                    <dd className="text-end">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <div data-cta-row className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
                <RequirementsTrigger config={{ intent: deals.length === 1 && deals[0] === "sale" ? "buy" : "rent", pageName: `Project page: ${project.name}` }} fallbackHref={href("/contact")}>
                  <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white font-semibold px-7 h-13 text-base">
                    {isAr ? "أرسل متطلباتك" : "Send us your requirements"} <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
                  </Button>
                </RequirementsTrigger>
                <Button asChild size="lg" variant="outline" className="w-full sm:w-auto bg-white text-primary border-primary/20 hover:border-primary/50 font-semibold px-7 h-13 text-base">
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4" /> {isAr ? "راسلنا على واتساب" : "WhatsApp us"}
                  </a>
                </Button>
              </div>
            </div>
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted">
              <img src={project.image} alt={isAr ? `مشروع ${name}` : `${project.name}, ${project.location}`} className="h-full w-full object-cover" fetchPriority="high" decoding="async" />
            </div>
          </div>
        </section>

        {/* Offices listed in the project */}
        <section className="bg-white py-14 md:py-20">
          <div className="container mx-auto px-6 md:px-10 max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <h2 className="text-3xl md:text-[2.5rem] font-serif font-bold text-primary leading-[1.1] tracking-[-0.02em]">{copy.listHeading}</h2>
              {deals.length > 1 && (
                <div className="flex gap-2" role="tablist">
                  {(["all", "rent", "sale"] as Deal[]).map((d) => (
                    <button
                      key={d}
                      type="button"
                      role="tab"
                      aria-selected={deal === d}
                      onClick={() => {
                        setDeal(d);
                        setVisible(6);
                      }}
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${deal === d ? "bg-primary text-white" : "bg-background text-primary hover:bg-primary/10"}`}
                    >
                      {d === "all" ? (isAr ? "الكل" : "All") : d === "rent" ? (isAr ? "للإيجار" : "For rent") : isAr ? "للبيع" : "For sale"}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {isLoading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-80 rounded-2xl bg-background animate-pulse" />
                ))}
              </div>
            ) : shown.length ? (
              <>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {shown.slice(0, visible).map((l) => (isAr ? <ListingCardAr key={l.id} listing={l} /> : <ListingCard key={l.id} listing={l} />))}
                </div>
                {shown.length > visible && (
                  <div className="mt-8 text-center">
                    <Button type="button" variant="outline" size="lg" onClick={() => setVisible((v) => v + 6)} className="bg-white text-primary border-primary/20 hover:border-primary/50 font-semibold px-7">
                      {isAr ? "عرض مكاتب أكثر" : "Show more offices"}
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-2xl bg-background p-8 text-center">
                <p className="text-lg font-serif font-bold text-primary">{copy.emptyTitle}</p>
                <p className="mt-2 text-muted-foreground">{copy.emptyText}</p>
              </div>
            )}
          </div>
        </section>

        {/* Keep exploring: developer, area, type, other projects */}
        <section className="py-14 md:py-20">
          <div className="container mx-auto px-6 md:px-10 max-w-6xl">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">{isAr ? "تابع الاستكشاف" : "Keep exploring"}</h2>
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {copy.links.map((l) => (
                <Link key={l.href} href={href(l.href)} className="group flex items-start justify-between gap-3 rounded-2xl bg-white p-5 transition-shadow hover:shadow-[0_12px_32px_-20px_rgba(17,17,17,0.35)]">
                  <span>
                    <span className="block font-serif text-lg font-bold text-primary group-hover:text-accent transition-colors">{l.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{l.desc}</span>
                  </span>
                  <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
                </Link>
              ))}
            </div>
            {related.length > 0 && (
              <>
                <h3 className="mt-12 text-xl font-serif font-bold text-primary">{isAr ? "مشروعات أخرى بها مكاتب متاحة" : "Other projects with offices listed"}</h3>
                <ul className="mt-5 grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                  {related.map((p) => (
                    <li key={p.name}>
                      <Link href={href(`/projects/${projectSlug(p.name)}`)} className="group relative block h-36 md:h-44 overflow-hidden rounded-2xl">
                        <img src={p.image} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <span className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-transparent" />
                        <span className="absolute inset-x-0 bottom-0 p-4">
                          <span className="block font-serif text-base md:text-lg font-bold text-white leading-tight">{isAr ? projectNameAr(p.name) : p.name}</span>
                          <span className="mt-1 flex items-center gap-1 text-xs text-white/80">
                            <MapPin className="h-3 w-3 text-accent" aria-hidden /> {isAr ? projectLocationAr(p.location) : p.location}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>

        <CtaBand
          title={isAr ? `تبحث عن مكتب في ${name}؟` : `Looking for an office in ${project.name}?`}
          text={
            isAr
              ? "أخبرنا بالمساحة والميزانية وموعد الانتقال، وسيرسل لك مستشار من PLACES الخيارات المناسبة في المشروع وما حوله."
              : "Tell us your size, budget and move-in date. A PLACES advisor will send you the options in this project and the ones around it."
          }
          primary={{ label: isAr ? "تحدث مع مستشار" : "Talk to an advisor", href: href("/contact"), form: { intent: "rent", pageName: `Project page: ${project.name}` } }}
        />
      </main>
      <Footer />
    </div>
  );
}
