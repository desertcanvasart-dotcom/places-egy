import PDFDocument from "pdfkit";
import { PDFDocument as PdfLibDocument } from "pdf-lib";
import { join } from "path";
import {
  BRAND,
  CITYWIDE,
  DISTRICT_RESEARCH,
  fetchListings,
  normalizeLoc,
} from "./generate-market-report";
import { drawAr, heightOfAr } from "./report-ar-text";

// Arabic edition of the Cairo Office Market Report (29 Nov). Same pages, data
// and live PLACES figures as the English report, laid out right to left in
// formal Arabic. Built alongside the English PDF by the monthly job
// (server/regenerate-report.ts) and uploaded as
// cairo-office-market-report-2026-ar.pdf; Arabic sign-ups get this one.
//
// Font: IBM Plex Sans Arabic (SIL Open Font License, script/fonts), the same
// Arabic font as the website. It also has Latin glyphs, so project names,
// "PLACES" and numbers use it too.

export const AR_REPORT_FILENAME = "cairo-office-market-report-2026-ar.pdf";

type Doc = PDFKit.PDFDocument;
const FONT_DIR = join(process.cwd(), "script", "fonts");
const M = 48; // page margin

// Arabic text for each researched district (same order and figures as the
// English DISTRICT_RESEARCH, keyed by its slug).
const DISTRICT_AR: Record<
  string,
  { name: string; positioning: string; projects: string; developers: string; drivers: string }
> = {
  "New Cairo": {
    name: "التجمع الخامس",
    positioning:
      "أنشط سوق للمكاتب في القاهرة. يضم 44 من أصل 77 مشروعًا إداريًا نشطًا في المدينة، ونحو 90% من مكاتب الفئة A. انتقلت إليه الشركات الكبرى والشركات متعددة الجنسيات تدريجيًا من وسط القاهرة خلال العقد الماضي.",
    projects:
      "Mivida Business Park من إعمار مصر، The Ark من وادي دجلة، Cairo Festival City من الفطيم، Eastown من سوديك، Water\u00A0Way و 5A",
    developers: "إعمار مصر، سوديك، الفطيم، بالم هيلز، وادي دجلة",
    drivers:
      "تركّز معروض الفئة A، والقرب من مطار القاهرة، وتوسع القاعدة السكنية لأصحاب القرار، وتسجيل العقارات الرقمي الذي يسهّل عقود إيجار الشركات.",
  },
  "Sheikh Zayed": {
    name: "الشيخ زايد",
    positioning:
      "السوق الرئيسي للشركات في غرب القاهرة، والوجهة التقليدية للشركات متعددة الجنسيات المنتقلة من المهندسين ووسط البلد. تتركز مشروعات البيزنس بارك حول القرية الذكية و Capital Business Park و Arkan Plaza.",
    projects: "Smart Village، Capital Business Park، Arkan Plaza، Westown Hub من سوديك، مشروعات زايد الجديدة",
    developers: "سوديك، بالم هيلز، مراكز، مجموعة طلعت مصطفى",
    drivers:
      "وجود شركات التكنولوجيا والاتصالات في القرية الذكية، وقاعدة راسخة من الشركات متعددة الجنسيات، ونمو قطاع التكنولوجيا، وسهولة التنقل لسكان غرب القاهرة.",
  },
  "6th October": {
    name: "6 أكتوبر",
    positioning:
      "أوسع نطاق أسعار في المدينة، من 70 ألف إلى 325 ألف ج.م للمتر عند البيع، والجودة فيه أكثر تفاوتًا من التجمع الخامس والشيخ زايد. كانت تاريخيًا مركزًا صناعيًا ولوجستيًا، وتتجه الآن نحو مشروعات بيزنس بارك متعددة الاستخدامات.",
    projects: "Palm Hills October، مشروعات مراكز، SODIC West",
    developers: "بالم هيلز، مراكز، سوديك، هايد بارك",
    drivers:
      "القرب من المناطق الصناعية واللوجستية، وأسعار أقل من الشيخ زايد، ومكاتب من الفئة B بقيمة أفضل للشركات الصغيرة والمتوسطة ولأقسام الدعم.",
  },
  "Downtown Cairo": {
    name: "وسط البلد",
    positioning:
      "مركز الأعمال التاريخي في القاهرة. مبانٍ قديمة من الفئتين B و C بأسعار في المتناول. تظل المصالح الحكومية والسفارات والشركات المصرية العريقة أهم المستأجرين.",
    projects: "مباني كورنيش النيل، طلعت حرب، قصر النيل",
    developers: "ملاك مستقلون، شركة طلعت حرب",
    drivers:
      "القرب من المصالح الحكومية والسفارات، ومستأجرون يدفعون نقدًا، ومبانٍ تراثية مميزة. معروض الفئة A محدود، ويتجه معظم الطلب الحديث إلى التجمع الخامس أو الشيخ زايد.",
  },
  Sheraton: {
    name: "شيراتون ومصر الجديدة",
    positioning:
      "بديل شرق القاهرة للتجمع الخامس، بالقرب من مطار القاهرة الدولي وقاعدة الشركات التاريخية في مصر الجديدة. تغلب عليه مكاتب الفئة B، مع مشروعات جديدة من الفئة A قيد التنفيذ.",
    projects: "Airport City، مشروعات شركة مصر الجديدة للإسكان والتعمير",
    developers: "مصر الجديدة للإسكان والتعمير، ملاك مستقلون",
    drivers:
      "القرب من المطار لشركات الطيران واللوجستيات والسياحة، ومنظومة الشركات القائمة في مصر الجديدة، وأسعار دخول أقل من التجمع الخامس.",
  },
  Maadi: {
    name: "المعادي",
    positioning:
      "أكثر أحياء القاهرة طلبًا للسكن بين الأجانب والدبلوماسيين، وهو ما يجذب المنظمات غير الحكومية والسفارات والشركات متعددة الجنسيات الصغيرة والمكاتب المتخصصة إلى مبانٍ سكنية محولة ومبانٍ تجارية صغيرة.",
    projects: "مباني دجلة وكورنيش المعادي، الشوارع التجارية في المعادي الجديدة",
    developers: "ملاك مستقلون، وادي دجلة",
    drivers:
      "تجمع السفارات والمنظمات غير الحكومية، وكثافة سكن الأجانب، ومستأجرون يفضلون المكاتب المتخصصة، وبيئة أهدأ من الشيخ زايد والتجمع الخامس.",
  },
};

// "183 ألف" / "2.8 مليون" (Western digits).
function short(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)} مليون`;
  if (n >= 1_000) return `${Math.round(n / 1_000)} ألف`;
  return `${Math.round(n)}`;
}

// Arabic number agreement for "unit(s)".
function units(n: number): string {
  if (n === 1) return "وحدة واحدة";
  if (n === 2) return "وحدتان";
  if (n >= 3 && n <= 10) return `${n} وحدات`;
  return `${n} وحدة`;
}

const pw = (doc: Doc) => doc.page.width - 2 * M;

function fonts(doc: Doc) {
  doc.registerFont("ar", join(FONT_DIR, "IBMPlexSansArabic_400Regular.ttf"));
  doc.registerFont("arS", join(FONT_DIR, "IBMPlexSansArabic_600SemiBold.ttf"));
  doc.registerFont("arB", join(FONT_DIR, "IBMPlexSansArabic_700Bold.ttf"));
}

function drawCover(doc: Doc, monthYear: string) {
  doc.rect(0, 0, doc.page.width, doc.page.height).fill(BRAND.primary);
  doc.fillColor(BRAND.accent).fontSize(12).font("arB");
  drawAr(doc, "PLACES", M, 58, { width: pw(doc) });
  doc.fillColor("#8B8B8B").fontSize(10).font("ar");
  drawAr(doc, "شريكك المتخصص في العقارات الإدارية في مصر", M, 78, { width: pw(doc) });

  doc.fillColor(BRAND.accent).fontSize(12).font("arB");
  drawAr(doc, `تقرير بحثي · ${monthYear}`, M, 250, { width: pw(doc) });

  doc.fillColor(BRAND.white).fontSize(42).font("arB");
  let y = drawAr(doc, "تقرير سوق المكاتب", M, 280, { width: pw(doc), lineGap: 0 });
  y = drawAr(doc, "في القاهرة", M, y, { width: pw(doc), lineGap: 0 });

  doc.fillColor("#B7B7B7").fontSize(14).font("ar");
  drawAr(
    doc,
    "أرقام ومؤشرات عن الأسعار والمعروض والعائد الإيجاري في أنشط ست مناطق للمكاتب الإدارية في القاهرة.",
    M,
    y + 20,
    { width: pw(doc), lineGap: 6 },
  );

  doc.fillColor("#6F6F6F").fontSize(9).font("ar");
  drawAr(doc, `إعداد فريق مستشاري PLACES · ${monthYear} · places-egy.com`, M, doc.page.height - 84, {
    width: pw(doc),
  });
}

function drawPageHeader(doc: Doc, section: string, title: string) {
  doc.rect(0, 0, doc.page.width, 80).fill(BRAND.softBg);
  doc.fillColor(BRAND.accent).fontSize(9).font("arB");
  drawAr(doc, section, M, 22, { width: pw(doc) });
  doc.fillColor(BRAND.primary).fontSize(20).font("arB");
  drawAr(doc, title, M, 38, { width: pw(doc), lineGap: 0 });
  doc.fillColor(BRAND.primary);
}

function drawStatCard(doc: Doc, x: number, y: number, w: number, label: string, value: string, sub?: string) {
  doc.roundedRect(x, y, w, 95, 10).fill(BRAND.softBg);
  doc.fillColor(BRAND.accent).fontSize(9).font("arB");
  drawAr(doc, label, x + 16, y + 12, { width: w - 32, lineGap: 0 });
  doc.fillColor(BRAND.primary).fontSize(21).font("arB");
  drawAr(doc, value, x + 16, y + 32, { width: w - 32, lineGap: 0 });
  if (sub) {
    doc.fillColor(BRAND.muted).fontSize(8.5).font("ar");
    drawAr(doc, sub, x + 16, y + 68, { width: w - 32, lineGap: 0 });
  }
}

/** Mirrored horizontal bar chart: labels on the right, bars grow to the left. */
function drawBarChart(
  doc: Doc,
  x: number,
  y: number,
  w: number,
  h: number,
  data: Array<{ label: string; value: number }>,
  opts: { fmt?: (n: number) => string; barColor?: string } = {},
): number {
  const labelW = 130;
  const valueW = 90;
  const chartRight = x + w - labelW;
  const chartW = w - labelW - valueW;
  const max = Math.max(...data.map((d) => d.value));
  const rowH = (h - 10) / data.length;
  const barH = Math.min(rowH * 0.6, 18);
  data.forEach((d, i) => {
    const rowY = y + i * rowH + (rowH - barH) / 2;
    doc.fillColor(BRAND.primary).fontSize(10).font("ar");
    drawAr(doc, d.label, chartRight + 10, rowY - 2, { width: labelW - 10, lineGap: 0 });
    const barLen = (d.value / max) * chartW;
    doc.rect(chartRight - barLen, rowY, barLen, barH).fill(opts.barColor ?? BRAND.accent);
    doc.fillColor(BRAND.muted).fontSize(9).font("ar");
    drawAr(doc, opts.fmt ? opts.fmt(d.value) : String(d.value), chartRight - barLen - valueW - 6, rowY - 1, {
      width: valueW,
      lineGap: 0,
    });
  });
  return y + h;
}

function drawPageFooter(doc: Doc, pageIndex: number, monthYear: string) {
  if (pageIndex === 0) return;
  doc.fillColor(BRAND.muted).fontSize(8).font("ar");
  drawAr(doc, `تقرير سوق المكاتب في القاهرة · ${monthYear} · PLACES · places-egy.com`, M, doc.page.height - 34, {
    width: pw(doc),
    align: "center",
    lineGap: 0,
  });
  doc.text(String(pageIndex + 1), 20, doc.page.height - 34, { width: 30, align: "left", lineBreak: false });
}

/** Section title + paragraph helpers that return the next y. */
function h2(doc: Doc, text: string, y: number, size = 14): number {
  doc.fillColor(BRAND.primary).fontSize(size).font("arB");
  return drawAr(doc, text, M, y, { width: pw(doc), lineGap: 2 });
}
function para(doc: Doc, text: string, y: number, size = 10.5, color: string = BRAND.muted): number {
  doc.fillColor(color).fontSize(size).font("ar");
  return drawAr(doc, text, M, y, { width: pw(doc), lineGap: 4 });
}

export async function buildPdfAr(): Promise<Buffer> {
  const listings = (await fetchListings()).filter((l) => l.price != null);
  const enriched = DISTRICT_RESEARCH.map((d) => {
    const local = listings.filter((l) => normalizeLoc(l.location) === d.slug);
    const withPsm = local.filter((l) => l.price! > 0 && (l.area_sqm ?? 0) > 0);
    const avgPsm = withPsm.length > 0 ? withPsm.reduce((s, l) => s + l.price! / l.area_sqm!, 0) / withPsm.length : null;
    return { ...d, ar: DISTRICT_AR[d.slug], placesListings: local.length, placesAvgEgpPerSqm: avgPsm };
  });
  const totalActive = listings.length;
  const forRent = listings.filter((l) => l.transaction_type?.toLowerCase() === "rent").length;
  const forSale = listings.filter((l) => l.transaction_type?.toLowerCase() === "sale").length;
  const monthYear = new Date().toLocaleDateString("ar-EG-u-nu-latn", { month: "long", year: "numeric", timeZone: "Africa/Cairo" });

  const doc = new PDFDocument({
    size: "A4",
    margin: M,
    bufferPages: true,
    lang: "ar",
    info: {
      Title: "تقرير سوق المكاتب في القاهرة 2026",
      Author: "PLACES",
      Subject: "تحليل سوق المكاتب الإدارية في القاهرة",
      Keywords: "القاهرة، مكاتب إدارية، عقارات، تقرير السوق، مصر، PLACES",
      Creator: "PLACES Website",
    },
  });
  fonts(doc);
  const chunks: Buffer[] = [];
  doc.on("data", (c) => chunks.push(c));
  const done = new Promise<Buffer>((resolve) => doc.on("end", () => resolve(Buffer.concat(chunks))));

  // COVER
  drawCover(doc, monthYear);

  // PAGE 2 — Executive summary
  doc.addPage();
  drawPageHeader(doc, "القسم 01", "الملخص التنفيذي");
  const cardW = (pw(doc) - 24) / 3;
  const sy = 112;
  // Right to left: the first card sits on the right.
  drawStatCard(doc, M + 2 * (cardW + 12), sy, cardW, "إجمالي مخزون المكاتب في القاهرة", "2.8 مليون م²", "JLL، الربع الأول 2026");
  drawStatCard(doc, M + cardW + 12, sy, cardW, "نمو إيجارات الفئة A سنويًا", "+20%", "بالجنيه، الربع الثاني 2026");
  drawStatCard(doc, M, sy, cardW, "نسبة الشغور في القاهرة", "9%", "مستقرة، الربع الأول 2026");

  let y = h2(doc, "ثلاثة اتجاهات كبرى تشكّل سوق المكاتب في القاهرة في 2026", sy + 125);
  const trends = [
    {
      title: "1. ندرة مكاتب الفئة A حقيقية",
      body: "يضم التجمع الخامس 44 من أصل 77 مشروعًا إداريًا نشطًا في المدينة ونحو 90% من معروض الفئة A. هذا التركز مع بطء التسليمات، إذ لا يتجاوز المخطط تسليمه في 2026 نحو 426,500 م²، يمنح الملاك نموًا في الإيجارات يبلغ 20% سنويًا بالجنيه.",
    },
    {
      title: "2. استمرار انتقال الشركات غربًا وشرقًا",
      body: "تواصل الشركات متعددة الجنسيات مغادرة وسط القاهرة إلى مشروعات البيزنس بارك في الشيخ زايد، مثل القرية الذكية و Capital Business Park و Arkan، وإلى The Ark و Mivida و Cairo Festival City في التجمع الخامس. وتواجه مكاتب الفئة B في وسط البلد والمهندسين ضغطًا هيكليًا على الطلب.",
    },
    {
      title: "3. المكاتب المرنة هي الأسرع نموًا",
      body: "تصنّف IWG مصر كأسرع أسواق المكاتب المرنة نموًا في المنطقة، بنمو 300% في 2025 و 30 مركزًا إضافيًا مخططًا في 2026. ومن أبرز الالتزامات Spaces بمساحة 16,000 م² في The Ark، و Eastmain بمساحة 7,000 م² في Mobco، و UBL بمساحة 7,000 م² في Tameer.",
    },
  ];
  y += 8;
  for (const t of trends) {
    doc.fillColor(BRAND.accent).fontSize(11.5).font("arB");
    y = drawAr(doc, t.title, M, y, { width: pw(doc), lineGap: 2 });
    y = para(doc, t.body, y + 2, 10) + 14;
  }

  // PAGE 3 — Market overview
  doc.addPage();
  drawPageHeader(doc, "القسم 02", "نظرة عامة على سوق المكاتب في القاهرة");
  const gap = CITYWIDE.supplyDemandGap;
  y = para(
    doc,
    `بلغ إجمالي مخزون المكاتب من الفئتين A و B في القاهرة الكبرى ${(CITYWIDE.totalStockSqm / 1_000_000).toFixed(1)} مليون م² في الربع الأول من 2026، بعد تسليم ${(CITYWIDE.q1DeliveriesSqm / 1000).toFixed(0)},000 م² جديدة. واستقرت نسبة الشغور عند ${CITYWIDE.vacancyPct}%. ويتركز معظم المعروض المخطط تسليمه حتى نهاية 2026، وقدره ${(CITYWIDE.pipeline2026Sqm / 1000).toFixed(0)},000 م²، في العاصمة الإدارية الجديدة والتجمع الخامس، فلن يحصل غرب القاهرة على متنفس كبير.`,
    112,
    11,
  );
  y = h2(doc, "الفجوة بين العرض والطلب", y + 16);
  y = para(
    doc,
    `يقدَّر الطلب السنوي على المكاتب في القاهرة بنحو ${(gap.demandAnnualSqm / 1_000_000).toFixed(1)} مليون م² مقابل معروض حالي يقارب ${(gap.supplyAnnualSqm / 1_000_000).toFixed(1)} مليون م²، وهو نقص هيكلي ينعكس في قوة تسعير الملاك، وإطالة خطط السداد، وتقليل مساهمات التشطيب.`,
    y + 4,
  );
  y = drawBarChart(
    doc,
    M,
    y + 14,
    pw(doc),
    80,
    [
      { label: "الطلب السنوي المقدَّر", value: gap.demandAnnualSqm },
      { label: "المعروض السنوي المقدَّر", value: gap.supplyAnnualSqm },
    ],
    { fmt: (n) => `${(n / 1_000_000).toFixed(1)} مليون م²` },
  );
  y = h2(doc, "نطاقات الإيجار حسب الفئة بالدولار للمتر سنويًا", y + 24);
  y = drawBarChart(
    doc,
    M,
    y + 8,
    pw(doc),
    75,
    [
      { label: "الفئة A", value: CITYWIDE.gradeARentUsd },
      { label: "متوسط السوق", value: CITYWIDE.averageRentUsd },
      { label: "الفئة B", value: CITYWIDE.gradeBRentUsd },
    ],
    { fmt: (n) => `$${n.toFixed(0)}`, barColor: BRAND.primary },
  );
  doc.fillColor(BRAND.muted).fontSize(9).font("ar");
  drawAr(
    doc,
    `تتفوق مكاتب الفئة A بعلاوة سعرية قدرها ${CITYWIDE.gradeAPremiumPct}% على الفئة B. المصادر تقرير JLL لسوق العقارات في القاهرة للربع الأول 2026، و Enterprise MENA عن ارتفاع إيجارات المكاتب في القاهرة 20% مع تجاوز الطلب لمعروض الفئة A، يوليو 2026.`,
    M,
    y + 22,
    { width: pw(doc), lineGap: 3 },
  );

  // PAGES 4–9 — District profiles
  for (const d of enriched) {
    doc.addPage();
    drawPageHeader(doc, "ملف المنطقة", d.ar.name);
    y = para(doc, d.ar.positioning, 112, 11);
    const statY = y + 16;
    const smallW = (pw(doc) - 16) / 2;
    drawStatCard(
      doc,
      M + smallW + 16,
      statY,
      smallW,
      "متوسط سعر البيع بالجنيه للمتر",
      d.saleAvgEgpPerSqm ? `${short(d.saleAvgEgpPerSqm)} ج.م` : "—",
      "إعلانات منشورة وبيانات PLACES",
    );
    drawStatCard(
      doc,
      M,
      statY,
      smallW,
      "متوسط الإيجار بالدولار للمتر سنويًا",
      d.rentAvgUsdPerSqmYr ? `$${d.rentAvgUsdPerSqmYr}` : "—",
      "Enterprise MENA، الربع الثاني 2026",
    );
    y = statY + 112;
    y = h2(doc, "أبرز المشروعات", y, 12);
    y = para(doc, d.ar.projects, y + 2, 10) + 10;
    y = h2(doc, "المطورون النشطون", y, 12);
    y = para(doc, d.ar.developers, y + 2, 10) + 10;
    y = h2(doc, "محركات الطلب", y, 12);
    y = para(doc, d.ar.drivers, y + 2, 10);

    if (d.placesListings > 0) {
      const boxY = y + 18;
      doc.fillColor(BRAND.primary).fontSize(10.5).font("ar");
      const psm = d.placesAvgEgpPerSqm ? `، بمتوسط ${short(d.placesAvgEgpPerSqm)} ج.م للمتر في وحداتنا المعروضة` : "";
      const text = `نمثل حاليًا ${units(d.placesListings)} نشطة في ${d.ar.name}${psm}.`;
      const boxH = 34 + heightOfAr(doc, text, pw(doc) - 32, 2);
      doc.rect(M, boxY, pw(doc), boxH).fill(BRAND.softBg);
      doc.fillColor(BRAND.accent).fontSize(9).font("arB");
      drawAr(doc, "بيانات PLACES", M + 16, boxY + 10, { width: pw(doc) - 32, lineGap: 0 });
      doc.fillColor(BRAND.primary).fontSize(10.5).font("ar");
      drawAr(doc, text, M + 16, boxY + 28, { width: pw(doc) - 32, lineGap: 2 });
    }
  }

  // Comparative pricing
  doc.addPage();
  drawPageHeader(doc, "القسم 03", "مقارنة الأسعار بين المناطق");
  y = para(
    doc,
    "متوسط سعر بيع المتر في المناطق الست. الأرقام من بيانات السوق للربعين الأول والثاني من 2026، مع مراجعتها على الوحدات النشطة لدى PLACES.",
    112,
  );
  y = drawBarChart(
    doc,
    M,
    y + 16,
    pw(doc),
    170,
    enriched.filter((d) => d.saleAvgEgpPerSqm != null).map((d) => ({ label: d.ar.name, value: d.saleAvgEgpPerSqm ?? 0 })),
    { fmt: (n) => `${short(n)} ج.م` },
  );
  y = h2(doc, "متوسط الإيجار بالدولار للمتر سنويًا", y + 20);
  drawBarChart(
    doc,
    M,
    y + 8,
    pw(doc),
    170,
    enriched.filter((d) => d.rentAvgUsdPerSqmYr != null).map((d) => ({ label: d.ar.name, value: d.rentAvgUsdPerSqmYr ?? 0 })),
    { fmt: (n) => `$${n}`, barColor: BRAND.primary },
  );

  // PLACES pipeline
  doc.addPage();
  drawPageHeader(doc, "القسم 04", "الوحدات النشطة لدى PLACES");
  y = para(
    doc,
    `تمثل PLACES حاليًا ${units(totalActive)} نشطة في القاهرة الكبرى، منها ${forRent} للإيجار و ${forSale} للبيع. هذه وحداتنا الفعلية، وتوزيعها على المناطق أدناه مؤشر لحظي على أماكن الصفقات الآن.`,
    112,
  );
  drawBarChart(
    doc,
    M,
    y + 16,
    pw(doc),
    170,
    enriched
      .filter((d) => d.placesListings > 0)
      .sort((a, b) => b.placesListings - a.placesListings)
      .map((d) => ({ label: d.ar.name, value: d.placesListings })),
    { fmt: (n) => `${n}`, barColor: BRAND.chart.c },
  );

  // Outlook
  doc.addPage();
  drawPageHeader(doc, "القسم 05", "التوقعات 2026-2027");
  y = para(doc, "ما نتابعه خلال الأشهر الثمانية عشر المقبلة، بناءً على صفقاتنا وعلى أبحاث جهات أخرى.", 112, 11);
  const outlook = [
    {
      n: "01",
      title: "استمرار ندرة الفئة A طوال 2026",
      body: "رغم تسليم نحو 426,500 م² مخططة في 2026، يتركز معظمها في العاصمة الإدارية الجديدة والتجمع الخامس، فستبقى مكاتب الفئة A نادرة في غرب القاهرة. نتوقع استمرار قوة تسعير الملاك وإطالة خطط السداد.",
    },
    {
      n: "02",
      title: "المكاتب المرنة تتحول من خيار محدود إلى خيار أساسي",
      body: "تمثل المراكز الثلاثون التي تخطط IWG لافتتاحها في القاهرة أكبر توسع لها في المنطقة هذا العام. نتوقع أن تنافس المكاتب المجهزة بعقود شهرية الشريحة الصغيرة من سوق الإيجار التقليدي.",
    },
    {
      n: "03",
      title: "تقلبات الجنيه تدفع العقود بالدولار إلى الصدارة",
      body: "أدى انخفاض الجنيه في مارس 2026 إلى إعادة تسعير من الملاك. أصبحت عقود الإيجار بالدولار، التي يقدمها غالبًا ملاك المباني ذات المستوى الدولي، معتادة في المكاتب المميزة، ويسعى المستأجرون المصريون بشكل متزايد إلى سقف للسعر بالجنيه أو تسعير مختلط.",
    },
    {
      n: "04",
      title: "العاصمة الإدارية الجديدة تدخل قائمة المقارنة",
      body: "بعد أن كان يُنظر إليها كمشروع سكني في الأساس، بدأ حي الأعمال في العاصمة الإدارية يسلّم مساحات مكتبية صالحة للاستخدام. نتوقع أن تظهر في قوائم الشركات المختصرة لاختيار المقر إلى جانب التجمع الخامس بحلول نهاية 2026.",
    },
  ];
  y += 16;
  for (const o of outlook) {
    doc.fillColor(BRAND.accent).fontSize(22).font("arB");
    drawAr(doc, o.n, doc.page.width - M - 34, y - 4, { width: 34, lineGap: 0 });
    doc.fillColor(BRAND.primary).fontSize(12).font("arB");
    const yy = drawAr(doc, o.title, M, y, { width: pw(doc) - 44, lineGap: 2 });
    doc.fillColor(BRAND.muted).fontSize(10).font("ar");
    y = drawAr(doc, o.body, M, yy + 2, { width: pw(doc) - 44, lineGap: 4 }) + 16;
  }

  // About + CTA + sources
  doc.addPage();
  drawPageHeader(doc, "عن PLACES", "تواصل معنا");
  y = para(
    doc,
    "PLACES شريك عقاري متخصص في المكاتب الإدارية في مصر. نعمل مع المشترين والمستأجرين والمستثمرين في القاهرة الكبرى، بعلاقات قوية مع المطورين وخدمة استشارية متكاملة تشمل الإيجار والشراء من المطور وإعادة البيع والاستشارات الاستثمارية والعقارات المدرة للدخل.",
    112,
    11,
  );
  const ctaY = y + 24;
  doc.rect(M, ctaY, pw(doc), 160).fill(BRAND.primary);
  doc.fillColor(BRAND.accent).fontSize(10).font("arB");
  drawAr(doc, "هل تريد قراءة مخصصة لاحتياجك؟", M + 24, ctaY + 22, { width: pw(doc) - 48, lineGap: 0 });
  doc.fillColor(BRAND.white).fontSize(21).font("arB");
  drawAr(doc, "احجز مكالمة لمدة 15 دقيقة", M + 24, ctaY + 42, { width: pw(doc) - 48, lineGap: 0 });
  doc.fillColor("#B2B2B2").fontSize(11).font("ar");
  drawAr(
    doc,
    "يشرح لك مستشار من PLACES المناطق ونطاقات الأسعار التي تهمك، دون أي ضغط أو عرض بيع.",
    M + 24,
    ctaY + 82,
    { width: pw(doc) - 48, lineGap: 3 },
  );
  doc.fillColor(BRAND.accent).fontSize(11).font("arB");
  drawAr(doc, "places-egy.com/ar/contact", M + 24, ctaY + 124, { width: pw(doc) - 48, lineGap: 0 });

  y = h2(doc, "المصادر", ctaY + 186, 11);
  const sources = [
    "JLL، ديناميكيات سوق العقارات في القاهرة، الربع الأول 2026 (jll.com).",
    "Enterprise MENA، ارتفاع إيجارات المكاتب في القاهرة 20% مع تجاوز الطلب لمعروض الفئة A، يوليو 2026 (enterpriseam.com).",
    "Invest-Gate، تقرير JLL عن تكيّف سوق العقارات في القاهرة خلال الربع الأول 2026 (invest-gate.me).",
    "Global Property Guide، أحدث بيانات العائد الإيجاري في القاهرة 2026 (globalpropertyguide.com).",
    "Sands of Wealth، الإيجارات المحدثة في القاهرة وتحليل سوق العقارات في مصر 2026 (sandsofwealth.com).",
    "قاعدة بيانات الوحدات النشطة لدى PLACES حتى تاريخ التقرير.",
  ];
  doc.fontSize(9).font("ar");
  y += 2;
  for (const s of sources) {
    doc.fillColor(BRAND.muted);
    doc.text("•", doc.page.width - M - 6, y, { lineBreak: false });
    y = drawAr(doc, s, M, y, { width: pw(doc) - 14, lineGap: 2 }) + 2;
  }
  doc.fillColor(BRAND.muted).fontSize(8).font("ar");
  drawAr(
    doc,
    "هذا التقرير لأغراض المعلومات فقط. الأرقام مستمدة من مصادر عامة ومتخصصة ومن قاعدة بيانات الوحدات النشطة لدى PLACES. ظروف السوق تتغير بسرعة، فتواصل مع مستشار من PLACES للحصول على أحدث البيانات عن أي منطقة أو صفقة.",
    M,
    y + 10,
    { width: pw(doc), lineGap: 3 },
  );

  // Footers: same 13 intentional pages as the English report.
  const INTENTIONAL_PAGES = 13;
  for (let i = 0; i < INTENTIONAL_PAGES; i++) {
    doc.switchToPage(i);
    drawPageFooter(doc, i, monthYear);
  }
  doc.end();
  const raw = await done;

  // Same phantom-page trim as the English report.
  try {
    const pdf = await PdfLibDocument.load(raw);
    const count = pdf.getPageCount();
    if (count > INTENTIONAL_PAGES) {
      for (let i = count - 1; i >= INTENTIONAL_PAGES; i--) pdf.removePage(i);
      return Buffer.from(await pdf.save());
    }
    return raw;
  } catch (err) {
    console.warn("[market-report-ar] pdf-lib trim failed, returning raw output:", err);
    return raw;
  }
}

