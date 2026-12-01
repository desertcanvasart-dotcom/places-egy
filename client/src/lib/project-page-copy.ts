// Words for the project pages (2 Dec), English and Arabic. Shared by the React
// page and the server renderer, so no "@/" imports. No colons in titles or
// headings, no listing counts anywhere, titles ≤60 characters, "PLACES" in
// Latin letters in Arabic too.

import { DEVELOPER_DISPLAY_NAMES, PROJECT_TYPE_LABELS, type Project, type ProjectType } from "./projects";
import { developerNameAr } from "./developers-ar";
import { areaAr, projectLocationAr, projectNameAr, subtypeAr } from "./listing-text-ar";
import { LOCATION_CONTENT } from "./location-content";
import { projectAreaSlug, projectTypePath } from "./project-pages";

export interface ProjectPageCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  listHeading: string;
  emptyTitle: string;
  emptyText: string;
  /** English paths; callers localise them (localHref). */
  links: Array<{ href: string; title: string; desc: string }>;
}

const TYPE_PHRASE_EN: Record<ProjectType, string> = {
  "business-park": "a business park",
  "business-building": "an office building",
  "mixed-use": "a mixed-use project",
  "mega-mall": "a mall",
  "strip-mall": "a strip mall",
  "drive-through": "a drive-through project",
};

const TYPE_PHRASE_AR: Record<ProjectType, string> = {
  "business-park": "مشروع بيزنس بارك",
  "business-building": "مبنى إداري",
  "mixed-use": "مشروع متعدد الاستخدامات",
  "mega-mall": "مول تجاري",
  "strip-mall": "ستريب مول",
  "drive-through": "مشروع درايف ثرو",
};

const TYPE_PAGE_EN: Partial<Record<ProjectType, string>> = {
  "business-park": "Business parks in Egypt",
  "business-building": "Business buildings in Egypt",
  "mixed-use": "Mixed-use projects in Egypt",
};

const TYPE_PAGE_AR: Partial<Record<ProjectType, string>> = {
  "business-park": "مشروعات البيزنس بارك في القاهرة",
  "business-building": "المباني الإدارية في القاهرة",
  "mixed-use": "المشروعات متعددة الاستخدامات",
};

export function projectPageCopy(
  project: Project,
  rows: Array<{ transaction_type?: string | null }>,
  lang: "en" | "ar",
): ProjectPageCopy {
  const rent = rows.some((r) => r.transaction_type !== "sale");
  const sale = rows.some((r) => r.transaction_type === "sale");
  const dev = DEVELOPER_DISPLAY_NAMES[project.developer] ?? project.developer;
  const areaSlug = projectAreaSlug(project);
  const typePath = projectTypePath(project);
  const areaName = areaSlug ? Object.values(LOCATION_CONTENT).find((l) => l.slug === areaSlug)?.displayName ?? null : null;

  if (lang === "ar") {
    const name = projectNameAr(project.name);
    const devAr = developerNameAr(project.developer, dev);
    const locAr = projectLocationAr(project.location);
    const deal = rent && sale ? "للإيجار والبيع" : sale ? "للبيع" : "للإيجار";
    const links: ProjectPageCopy["links"] = [
      { href: `/developers/${project.developer}`, title: devAr, desc: "كل مشروعات المطور ومكاتبه المتاحة" },
      ...(areaSlug ? [{ href: `/locations/${areaSlug}`, title: `دليل ${areaAr(areaSlug)}`, desc: "المناطق والمطورون والأسعار" }] : []),
      ...(typePath && TYPE_PAGE_AR[project.type] ? [{ href: typePath, title: TYPE_PAGE_AR[project.type]!, desc: "مقارنة بين المشروعات المشابهة" }] : []),
      ...(rent ? [{ href: "/rent", title: "مكاتب إدارية للإيجار في القاهرة", desc: "كل الوحدات المتاحة للإيجار" }] : []),
      ...(sale ? [{ href: "/buy", title: "مكاتب إدارية للبيع في القاهرة", desc: "كل الوحدات المتاحة للبيع" }] : []),
      { href: "/services/tenant-representation", title: "وسيط عقاري للشركات", desc: "نمثل شركتك لا المالك، والخدمة مجانية للمستأجرين" },
    ];
    return {
      title: `مكاتب ${deal} في ${name} | PLACES`,
      description: `مكاتب إدارية ${deal} في ${name}، ${locAr}. ${TYPE_PHRASE_AR[project.type]} من تطوير ${devAr}. شاهد الوحدات المتاحة والأسعار المعتادة وتحدث مع مستشار من PLACES.`,
      eyebrow: `${subtypeAr(project.type)} · ${devAr}`,
      h1: `مكاتب إدارية في ${name}`,
      intro: `${name} ${TYPE_PHRASE_AR[project.type]} من تطوير ${devAr} في ${locAr}. لدى PLACES مكاتب ${deal} في المشروع، ويرتب مستشارونا المعاينات ويقارنون الوحدات ويتفاوضون على الشروط نيابةً عنك.`,
      listHeading: `المكاتب المتاحة في ${name}`,
      emptyTitle: "لا توجد مكاتب معروضة هنا حاليًا",
      emptyText: `أرسل متطلباتك وسنخبرك فور توفر وحدة في ${name}، أو نقترح عليك مشروعات مشابهة قريبة.`,
      links,
    };
  }

  const deal = rent && sale ? "for Rent & Sale" : sale ? "for Sale" : "for Rent";
  const dealLower = rent && sale ? "for rent and for sale" : sale ? "for sale" : "for rent";
  const title = `${project.name} Offices ${deal} | PLACES`;
  const links: ProjectPageCopy["links"] = [
    { href: `/developers/${project.developer}`, title: dev, desc: "All projects and offices by this developer" },
    ...(areaSlug && areaName ? [{ href: `/locations/${areaSlug}`, title: `${areaName} area guide`, desc: "Districts, developers and prices" }] : []),
    ...(typePath && TYPE_PAGE_EN[project.type] ? [{ href: typePath, title: TYPE_PAGE_EN[project.type]!, desc: "Compare similar projects" }] : []),
    ...(rent ? [{ href: "/rent", title: "Offices for rent in Cairo", desc: "Every unit available to rent" }] : []),
    ...(sale ? [{ href: "/buy", title: "Offices for sale in Cairo", desc: "Every unit available to buy" }] : []),
    { href: "/services/tenant-representation", title: "Tenant representation", desc: "We work for your company, not the landlord. Free for tenants" },
  ];
  return {
    title: title.length <= 60 ? title : `${project.name} Offices | PLACES`,
    description: `Offices ${dealLower} in ${project.name}, ${project.location}. ${TYPE_PHRASE_EN[project.type][0].toUpperCase()}${TYPE_PHRASE_EN[project.type].slice(1)} by ${dev}. See available units, typical prices and talk to a PLACES advisor.`,
    eyebrow: `${PROJECT_TYPE_LABELS[project.type]} · ${dev}`,
    h1: `Offices in ${project.name}`,
    intro: `${project.name} is ${TYPE_PHRASE_EN[project.type]} by ${dev} in ${project.location}. PLACES has offices ${dealLower} here, and our advisors can arrange viewings, compare units and negotiate the terms for you.`,
    listHeading: `Offices available in ${project.name}`,
    emptyTitle: "No offices listed here right now",
    emptyText: `Send us your requirements and we'll tell you as soon as a unit in ${project.name} comes up, or suggest similar projects nearby.`,
    links,
  };
}
