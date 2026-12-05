// Customer Stories (5 Dec): server-rendered HTML for crawlers, same words as
// the React pages (client/src/pages/resources/customer-stor*.tsx).
//   - Only "published" stories exist here (drafts are local-preview only).
//   - No published story → the hub and every story path are a real 404.
//   - Fewer than STORIES_MIN_LIVE published → pages render but are noindex.
import { breadcrumbSchema, itemListSchema } from "../../client/src/lib/schema";
import {
  AREA_NAMES,
  HUB_COPY,
  NEED_LABELS,
  STORIES_HUB,
  type CustomerStory,
  dealLabel,
  publishedStories,
  sizeLabel,
  storiesLive,
  storyBySlug,
  storyPath,
  storySchema,
} from "../../client/src/lib/customer-stories";
import { PROJECTS } from "../../client/src/lib/projects";
import { listingsOfProject, projectPageCounts, projectPath, projectSlug } from "../../client/src/lib/project-pages";
import { arabicSkipNav, esc, injectBody, injectJsonLd, injectMeta } from "./html";
import { getInventory, type SeoListing } from "./data";
import { SITE, listingLinks, listingLinksAr, shell } from "./render";

type Lang = "en" | "ar";
const robots = () => (storiesLive() ? undefined : "noindex, follow");
const pre = (lang: Lang) => (lang === "ar" ? "/ar" : "");

function cardHtml(s: CustomerStory, lang: Lang): string {
  const t = s[lang];
  const client = lang === "ar" ? s.client.nameAr ?? s.client.name : s.client.name;
  const where = [s.project, AREA_NAMES[s.area][lang]].filter(Boolean).join(lang === "ar" ? "، " : ", ");
  return `<li><a href="${pre(lang)}${storyPath(s)}">${esc(client)}</a>: ${esc(`${sizeLabel(s, lang)} · ${where}`)}. ${esc(t.result)}</li>`;
}

export function renderStoriesHub(lang: Lang): string | null {
  const stories = publishedStories();
  if (!stories.length) return null;
  const copy = HUB_COPY[lang];
  const path = `${pre(lang)}${STORIES_HUB}`;
  let html = injectMeta(shell(), { title: copy.title, description: copy.description, url: `${SITE}${path}`, robots: robots() }, lang === "ar" ? { lang: "ar" } : undefined);
  if (lang === "ar") html = arabicSkipNav(html);
  html = injectJsonLd(
    html,
    breadcrumbSchema([
      { name: lang === "ar" ? "الرئيسية" : "Home", url: lang === "ar" ? `${SITE}/ar` : SITE },
      { name: copy.eyebrow, url: `${SITE}${path}` },
    ]),
  );
  html = injectJsonLd(html, itemListSchema({ name: copy.h1, url: path, items: stories.map((s) => ({ name: s[lang].h1, url: `${pre(lang)}${storyPath(s)}` })) }));
  return injectBody(html, `<p>${esc(copy.eyebrow)}</p><h1>${esc(copy.h1)}</h1><p>${esc(copy.intro)}</p><ul>${stories.map((s) => cardHtml(s, lang)).join("")}</ul>`, lang);
}

function similarRows(s: CustomerStory, inventory: SeoListing[]): SeoListing[] {
  const wantSale = s.deal === "purchase";
  const sameDeal = (l: SeoListing) => (wantSale ? l.transaction_type === "sale" : l.transaction_type === "rent") && l.rental_status !== "rented";
  const project = s.project ? PROJECTS.find((p) => p.name === s.project) : undefined;
  const inProject = project ? listingsOfProject(project, inventory).filter(sameDeal) : [];
  const inArea = inventory.filter((l) => sameDeal(l) && l.location === AREA_NAMES[s.area].en && !inProject.includes(l));
  return [...inProject, ...inArea].slice(0, 4);
}

export async function renderStory(slug: string, lang: Lang): Promise<string | null> {
  const s = storyBySlug(slug);
  if (!s) return null;
  const t = s[lang];
  const ar = lang === "ar";
  const client = ar ? s.client.nameAr ?? s.client.name : s.client.name;
  const area = AREA_NAMES[s.area][lang];
  const path = `${pre(lang)}${storyPath(s)}`;
  const inventory = await getInventory();
  const project = s.project ? PROJECTS.find((p) => p.name === s.project) : undefined;
  const projectLive = project ? projectPageCounts(inventory).has(projectSlug(project.name)) : false;

  let html = injectMeta(
    shell(),
    { title: t.title, description: t.description, url: `${SITE}${path}`, image: s.image ? `${SITE}${encodeURI(s.image)}` : undefined, robots: robots() },
    ar ? { lang: "ar" } : undefined,
  );
  if (ar) html = arabicSkipNav(html);
  html = injectJsonLd(
    html,
    breadcrumbSchema([
      { name: ar ? "الرئيسية" : "Home", url: ar ? `${SITE}/ar` : SITE },
      { name: HUB_COPY[lang].eyebrow, url: `${SITE}${pre(lang)}${STORIES_HUB}` },
      { name: client, url: `${SITE}${path}` },
    ]),
  );
  html = injectJsonLd(html, storySchema(s, lang, SITE));

  const L = ar
    ? { glance: "نظرة سريعة", client: "العميل", industry: "القطاع", need: "الهدف", size: "المساحة", location: "الموقع", deal: "نوع الصفقة", timeline: "المدة", result: "النتيجة", situation: "الوضع قبل البحث", needs: "ما كانت تحتاجه الشركة", search: "كيف بحثنا", theDeal: "الصفقة", outcome: "النتيجة", similar: `مكاتب مشابهة متاحة الآن في ${area}`, explore: "تابع الاستكشاف" }
    : { glance: "At a glance", client: "Client", industry: "Industry", need: "Need", size: "Size", location: "Location", deal: "Deal", timeline: "Timeline", result: "Result", situation: "The situation", needs: "What they needed", search: "How we searched", theDeal: "The deal", outcome: "The result", similar: `Similar offices available now in ${area}`, explore: "Keep exploring" };
  const where = [project && projectLive ? `<a href="${pre(lang)}${projectPath(project)}">${esc(project.name)}</a>` : s.project ? esc(s.project) : "", `<a href="${pre(lang)}/locations/${s.area}">${esc(area)}</a>`]
    .filter(Boolean)
    .join(ar ? "، " : ", ");
  const facts: Array<[string, string]> = [
    [L.client, esc(client)],
    [L.industry, esc(t.industry)],
    [L.need, esc(NEED_LABELS[s.need][lang])],
    [L.size, esc(sizeLabel(s, lang))],
    [L.location, where],
    [L.deal, esc(dealLabel(s, lang))],
    [L.timeline, esc(t.timeline)],
    [L.result, esc(t.result)],
  ];
  const rows = similarRows(s, inventory);
  const explore = [
    `<li><a href="${pre(lang)}/locations/${s.area}">${esc(ar ? `دليل منطقة ${area}` : `${area} area guide`)}</a></li>`,
    project && projectLive ? `<li><a href="${pre(lang)}${projectPath(project)}">${esc(ar ? `مكاتب في ${project.name}` : `Offices in ${project.name}`)}</a></li>` : "",
    s.developer ? `<li><a href="${pre(lang)}/developers/${s.developer}">${esc(ar ? "صفحة المطور" : "The developer's projects and offices")}</a></li>` : "",
    `<li><a href="${pre(lang)}/services/tenant-representation">${esc(ar ? "تمثيل المستأجر" : "Tenant representation")}</a></li>`,
    `<li><a href="${pre(lang)}${STORIES_HUB}">${esc(ar ? "كل قصص العملاء" : "All customer stories")}</a></li>`,
  ].join("");

  return injectBody(
    html,
    `<p>${esc(`${HUB_COPY[lang].eyebrow} · ${area}`)}</p><h1>${esc(t.h1)}</h1><p>${esc(t.result)}</p>` +
      `<h2>${esc(L.glance)}</h2><dl>${facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join("")}</dl>` +
      `<h2>${esc(L.situation)}</h2><p>${esc(t.situation)}</p>` +
      `<h2>${esc(L.needs)}</h2><ul>${t.needs.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` +
      `<h2>${esc(L.search)}</h2><p>${esc(t.search)}</p>` +
      `<h2>${esc(L.theDeal)}</h2><p>${esc(t.deal)}</p>` +
      `<h2>${esc(L.outcome)}</h2><p>${esc(t.outcome)}</p>` +
      (t.quote ? `<blockquote><p>${esc(t.quote.text)}</p><footer>${esc(`${t.quote.name}, ${t.quote.role}, ${client}`)}</footer></blockquote>` : "") +
      (s.advisor ? `<p>${esc(`${ar ? "تولّى الصفقة" : "Deal handled by"} ${s.advisor}`)}</p>` : "") +
      (rows.length ? `<h2>${esc(L.similar)}</h2>${ar ? listingLinksAr(rows) : listingLinks(rows)}` : "") +
      `<h2>${esc(L.explore)}</h2><ul>${explore}</ul>`,
    lang,
  );
}
