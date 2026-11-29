import Anthropic from "@anthropic-ai/sdk";
import { createClient } from "@supabase/supabase-js";
import { MODEL, OUTPUT_SCHEMA, SYSTEM, cleanArabic, userMessage, type ArabicText } from "../server/listing-translate";

// One-off backfill (29 Nov 2026): Arabic title + description for every listing
// that has none yet, through the Message Batches API (half price, usually done
// within an hour). Listings the team edited in Arabic are never touched.
//
//   railway run npx tsx script/translate-listings-backfill.ts --dry-run   # count + cost, sends nothing
//   railway run npx tsx script/translate-listings-backfill.ts             # submit, wait, write results
//   railway run npx tsx script/translate-listings-backfill.ts --resume msgbatch_…   # write results of a batch
//
// Run with `railway run` so ANTHROPIC_API_KEY and the Supabase service key come
// from Railway and are never printed.

const sb = createClient(process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const anthropic = new Anthropic();
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const resumeId = args.includes("--resume") ? args[args.indexOf("--resume") + 1] : null;

type Row = { id: number; title: string; description: string | null };

async function pending(): Promise<Row[]> {
  const out: Row[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb
      .from("listings")
      .select("id,title,description,title_ar,description_ar_source")
      .order("id")
      .range(from, from + 999);
    if (error) throw error;
    for (const r of data ?? []) if (!r.title_ar && r.description_ar_source !== "edited") out.push(r);
    if (!data || data.length < 1000) break;
  }
  return out;
}

async function apply(batchId: string, byId: Map<number, Row>) {
  let ok = 0;
  let failed = 0;
  let inTok = 0;
  let outTok = 0;
  for await (const result of await anthropic.messages.batches.results(batchId)) {
    const id = Number(result.custom_id.replace("listing-", ""));
    if (result.result.type !== "succeeded") {
      failed++;
      console.warn(`  #${id}: ${result.result.type}`);
      continue;
    }
    const msg = result.result.message;
    inTok += msg.usage.input_tokens;
    outTok += msg.usage.output_tokens;
    try {
      if (msg.stop_reason !== "end_turn") throw new Error(`stop_reason ${msg.stop_reason}`);
      const text = msg.content.map((b) => (b.type === "text" ? b.text : "")).join("");
      const parsed = JSON.parse(text) as ArabicText;
      if (!parsed.title_ar?.trim()) throw new Error("empty title");
      const ar = cleanArabic(parsed, (byId.get(id)?.description ?? "").trim());
      const { error } = await sb
        .from("listings")
        .update({
          title_ar: ar.title_ar,
          description_ar: ar.description_ar,
          description_ar_source: "auto",
          description_ar_updated_at: new Date().toISOString(),
        })
        .eq("id", id)
        .or("description_ar_source.is.null,description_ar_source.neq.edited");
      if (error) throw error;
      ok++;
    } catch (err) {
      failed++;
      console.warn(`  #${id}: ${(err as Error).message}`);
    }
  }
  const cost = (inTok * 4 + outTok * 20) / 1e6 / 2;
  console.log(`\nWritten ${ok}, failed ${failed}. Tokens ${inTok} in / ${outTok} out ≈ $${cost.toFixed(2)} (batch price).`);
}

async function main() {
  const rows = await pending();
  const byId = new Map(rows.map((r) => [r.id, r]));
  console.log(`${rows.length} listings without Arabic text.`);

  if (resumeId) return apply(resumeId, byId);

  if (dryRun) {
    // Estimate from the test run: ~1,800 input + ~460 output tokens per listing.
    const est = (rows.length * (1800 * 4 + 460 * 20)) / 1e6 / 2;
    console.log(`Estimated cost at batch price: about $${est.toFixed(2)}. Nothing sent.`);
    return;
  }
  if (!rows.length) return;

  const batch = await anthropic.messages.batches.create({
    requests: rows.map((r) => ({
      custom_id: `listing-${r.id}`,
      params: {
        model: MODEL,
        max_tokens: 16000,
        output_config: { effort: "low", format: { type: "json_schema", schema: OUTPUT_SCHEMA } },
        system: SYSTEM,
        messages: [{ role: "user", content: userMessage((r.title ?? "").trim(), (r.description ?? "").trim()) }],
      },
    })),
  });
  console.log(`Batch ${batch.id} submitted (${rows.length} listings). Waiting…`);
  for (;;) {
    const b = await anthropic.messages.batches.retrieve(batch.id);
    if (b.processing_status === "ended") break;
    console.log(`  ${new Date().toISOString().slice(11, 19)} processing ${b.request_counts.processing}, done ${b.request_counts.succeeded}`);
    await new Promise((r) => setTimeout(r, 60_000));
  }
  await apply(batch.id, byId);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
