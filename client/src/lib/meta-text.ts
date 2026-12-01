// Search-snippet length rule (1 Dec 2026), shared by the browser meta hook
// (use-document-meta.ts) and the server renderer (server/seo/html.ts).
// Keep free of "@/" imports: the server imports it directly.
//
// Google cuts descriptions at ~160 characters. Longer ones are shortened at
// the last full sentence, Arabic/Latin comma or dash that fits, never mid-word.

const MAX = 160;
const MIN_KEEP = 90; // don't shorten to a stub

export function clampDescription(text: string, max = MAX): string {
  const t = (text ?? "").replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const head = t.slice(0, max);
  const ar = /[؀-ۿ]/.test(t);
  // Last sentence end that fits.
  const sentence = Math.max(head.lastIndexOf(". "), head.lastIndexOf("؟ "), head.lastIndexOf("? "));
  if (sentence >= MIN_KEEP) return head.slice(0, sentence + 1).trim();
  // Last clause break (comma, Arabic comma, dash, colon, semicolon).
  const breaks = [", ", "، ", " — ", " – ", ": ", "; ", "؛ "].map((b) => head.lastIndexOf(b));
  const clause = Math.max(...breaks);
  if (clause >= MIN_KEEP) return head.slice(0, clause).replace(/[\s,،:;؛—–-]+$/, "").trim() + ".";
  // Last word that fits.
  const space = head.lastIndexOf(" ");
  return head.slice(0, space > MIN_KEEP ? space : max).replace(/[\s,،:;؛—–-]+$/, "").trim() + (ar ? "…" : "…");
}

/**
 * One brand suffix for titles that come from WordPress (2 Dec): posts ended in
 * " - PLACES", " - Places", " | PLACES" or nothing. Strips any of those and
 * adds " | PLACES" when the result still fits in 60 characters.
 */
export function brandTitle(title: string): string {
  const core = title
    .replace(/ /g, " ")
    .replace(/\s*[-–—|]\s*places\s*$/i, "")
    .trim();
  const branded = `${core} | PLACES`;
  return branded.length <= 60 ? branded : core;
}
