import { Link, useLocation } from "wouter";
import { useMemo, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRight, Building2, MapPin, Search, X } from "lucide-react";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { STATIC_PAGE_META } from "@/lib/page-meta";
import {
  PROJECTS,
  PROJECT_TYPE_LABELS,
  DEVELOPER_DISPLAY_NAMES,
  type Project,
  type ProjectType,
} from "@/lib/projects";
import { LOCATION_OPTIONS } from "@/lib/enums";
import { useLang } from "@/lib/ui-text";
import { localHref } from "@/lib/i18n";
import { developerNameAr } from "@/lib/developers-ar";
import { areaAr, projectLocationAr, subtypeAr } from "@/lib/listing-text-ar";
import { projectSlug } from "@/lib/project-pages";
import { useProjectPages } from "@/lib/use-project-pages";
import { CtaBand } from "@/components/service-page";

// Arabic copy for /ar/projects (29 Nov). Project and brand names stay in Latin.
const PROJECTS_AR = {
  title: "مشروعات المكاتب الإدارية في القاهرة | PLACES",
  description:
    "تصفح مشروعات المكاتب الإدارية في القاهرة من بيزنس بارك ومبانٍ إدارية ومشروعات متعددة الاستخدامات، مع المطور والموقع لكل مشروع، من اختيار PLACES.",
  home: "الرئيسية",
  crumb: "المشروعات",
  h1: "مشروعات المكاتب الإدارية والتجارية في مصر",
  lead: "تصفح المشروعات التجارية والإدارية لأبرز المطورين في مصر، من مشروعات البيزنس بارك والمباني الإدارية المستقلة إلى الستريب مول والمولات الكبرى والمشروعات متعددة الاستخدامات.",
  search: "ابحث عن مشروع بالاسم...",
  allDevelopers: "كل المطورين",
  allLocations: "كل المناطق",
  allTypes: "كل الأنواع",
  clear: "مسح الكل",
  count: (n: number) => (n === 1 ? "مشروع واحد" : n === 2 ? "مشروعان" : n <= 10 ? `${n} مشروعات` : `${n} مشروعًا`),
  noneTitle: "لا توجد مشروعات تطابق اختياراتك",
  noneText: "جرّب إزالة بعض الفلاتر أو تصفح كل المشروعات.",
  noneButton: "مسح كل الفلاتر",
  ctaTitle: "تبحث عن مكتب في مشروع بعينه؟",
  ctaText: "تحدث مع مستشار من PLACES عن الوحدات المتاحة والأسعار ومدى ملاءمة المشروع لشركتك.",
  ctaButton: "تحدث مع مستشار",
  medicalHub: "مجمع طبي",
};

// Read filter state from URL params on mount so deep-links and back-button
// work. Filter state is mirrored back to the URL on every change.
function getInitialState() {
  if (typeof window === "undefined") {
    return { q: "", subtype: null as ProjectType | null, developer: null as string | null, location: null as string | null };
  }
  const params = new URLSearchParams(window.location.search);
  const subtypeParam = params.get("subtype");
  const validSubtype = (Object.keys(PROJECT_TYPE_LABELS) as ProjectType[]).find(
    (k) => k === subtypeParam,
  );
  return {
    q: params.get("q") ?? "",
    subtype: validSubtype ?? null,
    developer: params.get("developer"),
    location: params.get("location"),
  };
}

export default function ProjectsPage() {
  const { isAr } = useLang();
  const A = isAr ? PROJECTS_AR : null;
  const base = isAr ? "/ar/projects" : "/projects";
  // Projects with offices listed have their own page (2 Dec): those cards link to it.
  const withPages = useProjectPages();
  useDocumentMeta({
    title: A ? A.title : STATIC_PAGE_META["/projects"].title,
    description: A ? A.description : STATIC_PAGE_META["/projects"].description,
    url: `https://places-egy.com${base}`,
  });
  const devName = (slug: string) => {
    const en = DEVELOPER_DISPLAY_NAMES[slug] ?? slug;
    return A ? developerNameAr(slug, en) : en;
  };
  const typeLabel = (t: ProjectType) => (A ? subtypeAr(t) || PROJECT_TYPE_LABELS[t] : PROJECT_TYPE_LABELS[t]);

  const [, setLocation] = useLocation();
  const initial = getInitialState();
  const [q, setQ] = useState(initial.q);
  const [subtype, setSubtype] = useState<ProjectType | null>(initial.subtype);
  const [developer, setDeveloper] = useState<string | null>(initial.developer);
  const [locationFilter, setLocationFilter] = useState<string | null>(initial.location);

  // Mirror current filter state to URL params (replace, not push, so back
  // button doesn't accumulate filter steps).
  const syncUrl = (next: { q?: string; subtype?: ProjectType | null; developer?: string | null; location?: string | null }) => {
    const params = new URLSearchParams();
    const finalQ = next.q !== undefined ? next.q : q;
    const finalSubtype = next.subtype !== undefined ? next.subtype : subtype;
    const finalDev = next.developer !== undefined ? next.developer : developer;
    const finalLoc = next.location !== undefined ? next.location : locationFilter;
    if (finalQ) params.set("q", finalQ);
    if (finalSubtype) params.set("subtype", finalSubtype);
    if (finalDev) params.set("developer", finalDev);
    if (finalLoc) params.set("location", finalLoc);
    const qs = params.toString();
    setLocation(qs ? `${base}?${qs}` : base, { replace: true });
  };

  // Unique developer slugs across all projects, sorted by display name.
  const developerOptions = useMemo(() => {
    const slugs = new Set<string>();
    for (const p of PROJECTS) slugs.add(p.developer);
    return Array.from(slugs).sort((a, b) => {
      const aLabel = devName(a);
      const bLabel = devName(b);
      return aLabel.localeCompare(bLabel, isAr ? "ar" : "en");
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAr]);

  // All 6 subtypes — listed in display order (admin first, then commercial).
  const subtypeOptions: ProjectType[] = [
    "business-park",
    "business-building",
    "mixed-use",
    "mega-mall",
    "strip-mall",
    "drive-through",
  ];

  const filteredProjects = useMemo<Project[]>(() => {
    return PROJECTS.filter((p) => {
      if (q && !p.name.toLowerCase().includes(q.toLowerCase())) return false;
      if (subtype && p.type !== subtype) return false;
      if (developer && p.developer !== developer) return false;
      // Location matching against the canonical prefix — projects' location
      // strings often include sub-area (e.g. "New Cairo · 70 Street"), so we
      // match the start.
      if (locationFilter && !p.location.toLowerCase().startsWith(locationFilter.toLowerCase())) return false;
      return true;
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [q, subtype, developer, locationFilter]);

  const hasActiveFilter = !!(q || subtype || developer || locationFilter);

  // Projects with offices listed come first (4 Dec); the rest start at 8.
  const [showAllOthers, setShowAllOthers] = useState(false);
  const renderCard = (project: Project, i: number) => {
                const slug = projectSlug(project.name);
                const hasPage = withPages.has(slug);
                const card = (
                <div
                  className={`group relative h-56 md:h-60 rounded-2xl overflow-hidden ${hasPage ? "transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5" : ""}`}
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-black/10" />
                  <div className="relative z-10 h-full flex flex-col justify-between p-5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-white bg-accent px-2.5 py-1 rounded-full shadow-sm">
                        {A ? (project.tag === "Medical Hub" ? A.medicalHub : typeLabel(project.type)) : project.tag ?? PROJECT_TYPE_LABELS[project.type]}
                      </span>
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/80">
                        <Building2 className="w-3 h-3" />
                        {A ? devName(project.developer) : (DEVELOPER_DISPLAY_NAMES[project.developer] ?? project.developer).replace(/\s+Developments?$/i, "")}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-serif font-bold text-white mb-1" dir="ltr" style={isAr ? { textAlign: "right" } : undefined}>
                        {project.name}
                      </h3>
                      <div className="flex items-center gap-1.5 text-sm text-white/80">
                        <MapPin className="w-3.5 h-3.5 text-accent" />
                        {A ? projectLocationAr(project.location) : project.location}
                      </div>
                      {hasPage && (
                        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                          {A ? "شاهد المكاتب المتاحة" : "See available offices"}
                          <ArrowRight className="w-3.5 h-3.5 text-accent transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                );
                return hasPage ? (
                  <Link key={`${project.name}-${i}`} href={localHref(`/projects/${slug}`, isAr ? "ar" : "en")} className="block rounded-2xl">
                    {card}
                  </Link>
                ) : (
                  <div key={`${project.name}-${i}`}>{card}</div>
                );
  };
  const available = filteredProjects.filter((p) => withPages.has(projectSlug(p.name)));
  const others = filteredProjects.filter((p) => !withPages.has(projectSlug(p.name)));
  const groups: Array<{ key: string; title?: string; sub?: string; items: Project[]; more?: boolean }> = hasActiveFilter
    ? [{ key: "all", items: filteredProjects }]
    : [
        ...(available.length
          ? [{
              key: "available",
              title: A ? "مشروعات بها مكاتب متاحة الآن" : "Projects with offices available now",
              sub: A ? "افتح المشروع لترى مكاتبه وأسعاره ومطوره." : "Open a project to see its offices, prices and developer.",
              items: available,
            }]
          : []),
        {
          key: "others",
          title: available.length ? (A ? "مشروعات أخرى في القاهرة" : "More office projects in Cairo") : undefined,
          sub: A ? "اسألنا عن الوحدات المتاحة في أي منها." : "Ask us about availability in any of them.",
          items: showAllOthers || !available.length ? others : others.slice(0, 8),
          more: !showAllOthers && available.length > 0 && others.length > 8,
        },
      ];

  const clearAll = () => {
    setQ("");
    setSubtype(null);
    setDeveloper(null);
    setLocationFilter(null);
    setLocation(base, { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background" lang={isAr ? "ar" : undefined}>
      <SchemaMarkup
        schema={breadcrumbSchema([
          { name: A ? A.home : "Home", url: localHref("/", isAr ? "ar" : "en") },
          { name: A ? A.crumb : "Projects", url: base },
        ])}
      />
      <SchemaMarkup
        schema={itemListSchema({
          name: A ? A.h1 : "All Projects",
          url: base,
          items: PROJECTS.slice(0, 100).map((p) => ({
            name: p.name,
            url: `${base}?q=${encodeURIComponent(p.name)}`,
          })),
        })}
      />
      <Navbar />

      {/* Header (4 Dec): label, title, intro and the filters in one block,
          on the page background (no separate grey strip). */}
      <section className="pt-28 md:pt-36 pb-6">
        <div className="container mx-auto px-6 md:px-10 max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">{A ? "مشروعات المكاتب" : "Office projects"}</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-serif font-bold text-primary leading-[1.05] tracking-[-0.03em]">
            {A ? A.h1 : "All Projects"}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            {A
              ? A.lead
              : "Browse projects from Egypt's leading developers, from business parks and standalone office buildings to strip malls, mega malls and mixed-use destinations."}
          </p>
        </div>
      </section>

      {/* Filter bar */}
      <section className="pb-4">
        <div className="container mx-auto px-6 md:px-10 max-w-7xl">
         <div className="rounded-2xl bg-white p-3 md:p-4 ring-1 ring-primary/[0.07] space-y-3">
          {/* Search + clear */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                placeholder={A ? A.search : "Search projects by name..."}
                className="ps-11 h-11 bg-background border-transparent"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  syncUrl({ q: e.target.value });
                }}
              />
            </div>
            <div className="grid grid-cols-2 md:flex md:flex-row gap-3">
              <Select
                value={developer ?? "all"}
                onValueChange={(v) => {
                  const next = v === "all" ? null : v;
                  setDeveloper(next);
                  syncUrl({ developer: next });
                }}
              >
                <SelectTrigger className="bg-background h-11 border-transparent md:w-52">
                  <SelectValue placeholder={A ? A.allDevelopers : "All developers"} />
                </SelectTrigger>
                <SelectContent className="max-h-56">
                  <SelectItem value="all">{A ? A.allDevelopers : "All developers"}</SelectItem>
                  {developerOptions.map((slug) => (
                    <SelectItem key={slug} value={slug}>
                      {devName(slug)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={locationFilter ?? "all"}
                onValueChange={(v) => {
                  const next = v === "all" ? null : v;
                  setLocationFilter(next);
                  syncUrl({ location: next });
                }}
              >
                <SelectTrigger className="bg-background h-11 border-transparent md:w-44">
                  <SelectValue placeholder={A ? A.allLocations : "All locations"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{A ? A.allLocations : "All locations"}</SelectItem>
                  {LOCATION_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {A ? areaAr(opt.value) : opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Subtype pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setSubtype(null);
                syncUrl({ subtype: null });
              }}
              className={`text-xs font-medium px-3.5 py-2 rounded-full border transition-colors ${
                subtype === null
                  ? "bg-primary text-white border-primary"
                  : "bg-background text-foreground/70 border-transparent hover:border-accent hover:text-accent"
              }`}
            >
              {A ? A.allTypes : "All types"}
            </button>
            {subtypeOptions.map((s) => {
              const active = subtype === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    const next = active ? null : s;
                    setSubtype(next);
                    syncUrl({ subtype: next });
                  }}
                  className={`text-xs font-medium px-3.5 py-2 rounded-full border transition-colors ${
                    active
                      ? "bg-primary text-white border-primary"
                      : "bg-background text-foreground/70 border-transparent hover:border-accent hover:text-accent"
                  }`}
                >
                  {typeLabel(s)}
                </button>
              );
            })}
            {hasActiveFilter && (
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-medium px-3 py-2 inline-flex items-center gap-1 text-muted-foreground hover:text-accent transition-colors"
              >
                <X className="w-3.5 h-3.5" /> {A ? A.clear : "Clear all"}
              </button>
            )}
          </div>
         </div>
        </div>
      </section>

      {/* Results (4 Dec): no filter → projects with offices listed first, then
          the rest (8 at first); with a filter → just the matches. */}
      <section className="pt-10 pb-16 md:pb-20 flex-1">
        <div className="container mx-auto px-6 md:px-10 max-w-7xl">
          {filteredProjects.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-serif font-bold text-primary mb-2">{A ? A.noneTitle : "No projects match your filters"}</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                {A ? A.noneText : "Try removing some filters or browse all projects."}
              </p>
              <Button onClick={clearAll} variant="outline">{A ? A.noneButton : "Clear all filters"}</Button>
            </div>
          ) : (
            groups.map((g) => (
              <div key={g.key} className="mb-14 last:mb-0">
                {g.title && (
                  <div className="mb-6">
                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">{g.title}</h2>
                    <p className="mt-1.5 text-muted-foreground">{g.sub}</p>
                  </div>
                )}
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
                  {g.items.map((project, i) => renderCard(project, i))}
                </div>
                {g.more && (
                  <div className="mt-8 text-center">
                    <Button variant="outline" size="lg" onClick={() => setShowAllOthers(true)} className="bg-white border-primary/20 text-primary hover:border-primary/50 px-7">
                      {A ? "عرض كل المشروعات" : "Show all projects"}
                    </Button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </section>

      {/* Closing band (4 Dec): the same dark advisor band as the service pages. */}
      <CtaBand
        title={A ? A.ctaTitle : "Looking for an office in a specific project?"}
        text={A ? A.ctaText : "Talk to a PLACES advisor about availability, pricing, and project fit."}
        primary={{ label: A ? A.ctaButton : "Talk to an advisor", href: localHref("/contact", isAr ? "ar" : "en"), form: { intent: "rent", pageName: isAr ? "Projects (AR)" : "Projects" } }}
      />

      <Footer />
    </div>
  );
}
