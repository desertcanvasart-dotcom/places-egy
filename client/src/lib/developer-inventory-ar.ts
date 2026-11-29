// Arabic "available now" summary + FAQs for /ar/developers/{slug} (29 Nov).
// Same live figures as developerInventory(); Arabic sentences around them.
// Shared by the React block and the server render. No "@/" imports.
import {
  developerInventory,
  developerRows,
  developersWithStock,
  round,
  summarise,
  type DealSummary,
  type DeveloperListing,
} from "./developer-inventory";
import { getProjectsByDeveloper } from "./projects";
import { DEALS, eligibleLandingPages } from "./landing-pages";
import { OFFICES, countAr, dealHeadingAr } from "./landing-pages-ar";
import { areaAr, projectLocationAr } from "./listing-text-ar";
import { developerNameAr } from "./developers-ar";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const listAr = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join("، ")} و${items[items.length - 1]}`;
const units = (n: number) => (n === 1 ? "وحدة واحدة" : n === 2 ? "وحدتان" : n <= 10 ? `${n} وحدات` : `${n} وحدة`);
const sizes = (s: DealSummary) => (s.areaMin ? `، بمساحات من ${fmt(s.areaMin)} إلى ${fmt(s.areaMax)} م²` : "");
const places = (locs: string[]) => listAr(locs.map((l) => areaAr(l)));

export interface DeveloperInventoryAr {
  name: string;
  count: number;
  summary: string;
  landingLinks: Array<{ path: string; heading: string }>;
  faqs: Array<{ question: string; answer: string }>;
  others: Array<{ slug: string; name: string; count: number }>;
}

export function developerInventoryAr(slug: string, all: DeveloperListing[]): DeveloperInventoryAr {
  const en = developerInventory(slug, all);
  const name = developerNameAr(slug, en.name);
  const rows = developerRows(all, slug);
  const { rent, sale, income } = en;

  const parts: string[] = [];
  if (rent.count) parts.push(`${countAr(rent.count, OFFICES)} للإيجار`);
  if (sale.count) parts.push(`${units(sale.count)} للبيع`);
  if (income.count) parts.push(`${units(income.count)} مؤجرة مدرة للدخل`);
  const allLocations = summarise(rows).locations;
  const summary = rows.length
    ? `تعرض PLACES حاليًا ${listAr(parts)} في مشروعات ${name}${allLocations.length ? ` في ${places(allLocations)}` : ""}. كل الوحدات أدناه متاحة الآن؛ احجز معاينة لأي وحدة أو اطلب منا قائمة مختصرة.`
    : `لا توجد وحدات من ${name} معروضة على PLACES حاليًا. نتعامل مع مشروعات ${name} باستمرار، فأخبرنا بالمساحة والميزانية وسنتحقق لك من المتاح الآن.`;

  const landingLinks = eligibleLandingPages(all)
    .filter((p) => rows.some((r) => r.location === p.loc.name && r.transaction_type === DEALS[p.deal].tx))
    .map((p) => ({ path: p.path, heading: dealHeadingAr(p.deal, areaAr(p.loc.slug)) }));

  const faqs: DeveloperInventoryAr["faqs"] = [];
  const projects = getProjectsByDeveloper(slug);
  if (projects.length) {
    faqs.push({
      question: `أين تقع المشروعات الإدارية والتجارية لـ ${name}؟`,
      answer: `مشروعات ${name} التي تتابعها PLACES هي ${listAr(projects.map((p) => `${p.name} (${projectLocationAr(p.location)})`))}.`,
    });
  }
  if (rent.count) {
    faqs.push({
      question: `هل توجد مكاتب للإيجار من ${name}؟`,
      answer:
        `نعم. تعرض PLACES حاليًا ${countAr(rent.count, OFFICES)} للإيجار في مشروعات ${name}${rent.locations.length ? ` في ${places(rent.locations)}` : ""}${sizes(rent)}.` +
        (rent.medianPerSqm ? ` ويبلغ متوسط الإيجار المطلوب حوالي ${fmt(round(rent.medianPerSqm))} ج.م للمتر شهريًا.` : ""),
    });
  }
  if (sale.count || income.count) {
    const n = sale.count + income.count;
    const s = summarise(rows.filter((r) => r.transaction_type === "sale" || r.transaction_type === "income-property"));
    faqs.push({
      question: `هل يمكنني شراء مكتب في أحد مشروعات ${name}؟`,
      answer:
        `نعم. تعرض PLACES حاليًا ${units(n)} للبيع في مشروعات ${name}${income.count ? ` (منها ${units(income.count)} مؤجرة بالفعل كعقارات مدرة للدخل)` : ""}${s.locations.length ? ` في ${places(s.locations)}` : ""}${sizes(s)}.` +
        (s.medianPerSqm ? ` ويبلغ متوسط السعر المطلوب حوالي ${fmt(round(s.medianPerSqm))} ج.م للمتر.` : ""),
    });
  }
  faqs.push({
    question: `كيف أستأجر أو أشتري مكتبًا في أحد مشروعات ${name}؟`,
    answer: rows.length
      ? `افتح أي وحدة من ${name} على PLACES واختر «احجز معاينة»، أو تواصل مع PLACES بالمساحة والميزانية والتوقيت وسنرسل لك قائمة مختصرة بالوحدات المناسبة.`
      : `تواصل مع PLACES بالمساحة والميزانية والتوقيت، وسنتحقق من المتاح حاليًا في مشروعات ${name} ونرسل لك قائمة مختصرة.`,
  });

  const others = rows.length ? [] : developersWithStock(all, slug).map((d) => ({ ...d, name: developerNameAr(d.slug, d.name) }));
  return { name, count: rows.length, summary, landingLinks, faqs, others };
}
