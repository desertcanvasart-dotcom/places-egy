import Anthropic from "@anthropic-ai/sdk";
import { supabaseAdmin } from "./supabase";

// Arabic title + description for listings (29 Nov 2026).
//
// After the admin creates or edits a listing, the English title/description
// are translated in the background and stored in title_ar / description_ar
// (description_ar_source = "auto"). A save never waits for this and never fails
// because of it: no key, an API error or a bad response is logged and skipped.
// Text the team corrected in the admin (description_ar_source = "edited") is
// never overwritten.

export const MODEL = "claude-opus-5-5";

export const SYSTEM = `You translate office real estate listings from English to Arabic for PLACES, an administrative-office advisory firm in Cairo, Egypt. Readers are Egyptian companies looking to rent or buy offices.

Write professional Modern Standard Arabic (not Egyptian colloquial). Translate faithfully: keep every fact, number, size, price, floor, date and condition exactly as in the English, and do not add, remove or soften anything.

Rules:
- The brand is always "PLACES" in Latin letters.
- Project, compound, mall, building and developer names stay exactly as written in Latin (e.g. Mivida Business Park, The Waterway, Cairo Festival City, SODIC, Emaar).
- Areas and streets: New Cairo / Fifth Settlement = التجمع الخامس; Sheikh Zayed = الشيخ زايد; 6th October / October = 6 أكتوبر; Downtown Cairo = وسط البلد; Maadi = المعادي; New Maadi = المعادي الجديدة; Sheraton = شيراتون; Heliopolis = مصر الجديدة; Nasr City = مدينة نصر; Katameya = القطامية; New Administrative Capital = العاصمة الإدارية الجديدة; North 90th Street = شارع التسعين الشمالي; South 90th Street = شارع التسعين الجنوبي; Ring Road = الطريق الدائري.
- Terms: administrative office = مكتب إداري; office building / administrative building = مبنى إداري; business park = بيزنس بارك; mixed-use = متعدد الاستخدامات; strip mall = ستريب مول; mall = مول; medical = طبي; clinic = عيادة; core and shell = كور آند شل; fully finished = تشطيب كامل; semi-finished = نصف تشطيب; finished = متشطب; furnished = مفروش; fit-out = تشطيب; for rent = للإيجار; for sale = للبيع; leased / income-generating = مؤجر / مدر للدخل; maintenance = الصيانة; loading = نسبة التحميل; terrace = تراس; roof = روف; parking = موقف سيارات / أماكن انتظار.
- Units: sqm / SQM / m2 / m² = م²; EGP = ج.م; USD / $ = دولار. Use Western digits (0-9), never Arabic-Indic digits.
- Never use the words سمسار or ريسيل.
- Keep the structure of the description: same paragraphs, line breaks, bullet points and Markdown markers (#, -, *, **).
- The title: translate it as a short listing title in the same order of information as the English, without a colon.

Return only the JSON object.`;

export const OUTPUT_SCHEMA = {
  type: "object",
  properties: {
    title_ar: { type: "string" },
    description_ar: { type: "string" },
  },
  required: ["title_ar", "description_ar"],
  additionalProperties: false,
} as const;

let client: Anthropic | null = null;
function getClient(): Anthropic | null {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  client ??= new Anthropic();
  return client;
}

export type ListingText = { title?: string | null; description?: string | null };
export type ArabicText = { title_ar: string; description_ar: string };

/** Translate one listing's title + description. Throws on any failure. */
export async function translateListing(l: ListingText): Promise<ArabicText & { inputTokens: number; outputTokens: number }> {
  const c = getClient();
  if (!c) throw new Error("ANTHROPIC_API_KEY not set");
  const title = (l.title ?? "").trim();
  const description = (l.description ?? "").trim();
  const response = await c.beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    // Server-side fallback if the model declines (rare for this content).
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    // Translation is routine work: low effort keeps it fast and cheap.
    output_config: { effort: "low", format: { type: "json_schema", schema: OUTPUT_SCHEMA } },
    system: SYSTEM,
    messages: [
      {
        role: "user",
        content: userMessage(title, description),
      },
    ],
  });
  if (response.stop_reason === "refusal") throw new Error("translation declined");
  if (response.stop_reason === "max_tokens") throw new Error("translation cut off (max_tokens)");
  const text = response.content.map((b) => (b.type === "text" ? b.text : "")).join("");
  const parsed = JSON.parse(text) as ArabicText;
  if (!parsed.title_ar?.trim()) throw new Error("empty Arabic title");
  return {
    ...cleanArabic(parsed, description),
    inputTokens: response.usage.input_tokens,
    outputTokens: response.usage.output_tokens,
  };
}

/** Western digits, trimmed, empty description when the English has none. */
export function cleanArabic(parsed: ArabicText, englishDescription: string): ArabicText {
  const west = (s: string) => s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
  return {
    title_ar: west(parsed.title_ar).trim(),
    description_ar: englishDescription ? west(parsed.description_ar).trim() : "",
  };
}

/** The user message for one listing (shared with the batch backfill). */
export const userMessage = (title: string, description: string) =>
  `Title:\n${title}\n\nDescription:\n${description || "(no description)"}`;

// ── Background queue: one translation at a time, never blocks a save ────────
const queued = new Set<number>();
let chain: Promise<void> = Promise.resolve();

/**
 * Translate a listing in the background and store the result. `onDone` runs
 * after a successful write (e.g. to refresh cached pages).
 */
export function queueListingTranslation(id: number, onDone?: () => void): void {
  if (!getClient() || !supabaseAdmin || queued.has(id)) return;
  queued.add(id);
  chain = chain
    .then(async () => {
      const { data: row, error } = await supabaseAdmin!
        .from("listings")
        .select("id,title,description,description_ar_source")
        .eq("id", id)
        .single();
      if (error || !row) return;
      if (row.description_ar_source === "edited") return; // the team's Arabic wins
      const ar = await translateListing(row);
      const { error: upErr } = await supabaseAdmin!
        .from("listings")
        .update({
          title_ar: ar.title_ar,
          description_ar: ar.description_ar,
          description_ar_source: "auto",
          description_ar_updated_at: new Date().toISOString(),
        })
        .eq("id", id)
        // NULL-safe: a plain "<> 'edited'" would skip new listings (source is NULL).
        .or("description_ar_source.is.null,description_ar_source.neq.edited");
      if (upErr) throw upErr;
      console.log(`[translate] listing ${id} → Arabic (${ar.inputTokens} in / ${ar.outputTokens} out tokens)`);
      onDone?.();
    })
    .catch((err) => console.error(`[translate] listing ${id} failed:`, (err as Error).message))
    .finally(() => queued.delete(id));
}
