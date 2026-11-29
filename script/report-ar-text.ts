// Right-to-left text for the Arabic market report (29 Nov). pdfkit shapes
// Arabic letters (via fontkit) but its own line layout drops or doubles the
// spaces around numbers and Latin words in a right-to-left line. This helper
// wraps lines itself and places each word from the right edge, keeping runs of
// Latin words / numbers ("Mivida Business Park", "183,000") left to right.
import type PDFKit from "pdfkit";

type Doc = PDFKit.PDFDocument;
// Arabic letters only: Arabic punctuation (، ؛ ؟) on a Latin word keeps it left-to-right.
const AR = /[\u0621-\u064A\u0671-\u06D3]/;

// A word is either Arabic, Latin/number (left-to-right) or punctuation split
// off the end of a Latin word ("PLACES." → "PLACES" + "."), which belongs on
// the right-to-left side and sits flush against the word before it.
type Word = { text: string; ltr: boolean; glue: boolean };

function words(para: string): Word[] {
  const out: Word[] = [];
  // Split on normal spaces only: a no-break space keeps a name together ("Water\u00A0Way").
  for (const w of para.split(/[ \t]+/).filter(Boolean)) {
    const ltr = !AR.test(w);
    const m = ltr ? w.match(/^(.*?[A-Za-z0-9%)²])([.,،:;!?؟]+)$/) : null;
    if (m) {
      out.push({ text: m[1], ltr: true, glue: false });
      out.push({ text: m[2], ltr: false, glue: true });
    } else out.push({ text: w, ltr, glue: false });
  }
  return out;
}

const gapBefore = (doc: Doc, w: Word, first: boolean) => (first || w.glue ? 0 : doc.widthOfString(" "));

function lineWidth(doc: Doc, line: Word[]): number {
  return line.reduce((s, w, i) => s + gapBefore(doc, w, i === 0) + doc.widthOfString(w.text), 0);
}

/** Logical lines that fit in `width` at the current font and size. */
function wrap(doc: Doc, text: string, width: number): Word[][] {
  const lines: Word[][] = [];
  for (const para of text.split("\n")) {
    let line: Word[] = [];
    for (const w of words(para)) {
      const next = [...line, w];
      if (line.length && !w.glue && lineWidth(doc, next) > width) {
        lines.push(line);
        line = [w];
      } else line = next;
    }
    lines.push(line);
  }
  return lines;
}

/** Draw one logical line right-to-left with its right edge at `right`. */
function drawLine(doc: Doc, line: Word[], right: number, y: number): void {
  // Runs: consecutive left-to-right words stay together, in reading order.
  const runs: Word[][] = [];
  for (const w of line) {
    const last = runs[runs.length - 1];
    if (last && w.ltr && last[last.length - 1].ltr) last.push(w);
    else runs.push([w]);
  }
  let cursor = right;
  runs.forEach((run, ri) => {
    const gap = ri === 0 || run[0].glue ? 0 : doc.widthOfString(" ");
    cursor -= gap;
    const rw = lineWidth(doc, run);
    let x = cursor - rw;
    run.forEach((w, i) => {
      x += gapBefore(doc, w, i === 0);
      // Brackets inside an Arabic word are drawn reversed with the word, so flip them.
      const t = w.ltr ? w.text : w.text.replace(/[()]/g, (c) => (c === "(" ? ")" : "("));
      doc.text(t, x, y, { lineBreak: false });
      x += doc.widthOfString(w.text);
    });
    cursor -= rw;
  });
}

export type ArOpts = { width: number; align?: "right" | "center" | "left"; lineGap?: number };

/**
 * Draw right-to-left text in a box starting at (x, y). Returns the y below the
 * last line. Uses the current font, size and fill colour.
 */
export function drawAr(doc: Doc, text: string, x: number, y: number, opts: ArOpts): number {
  const { width, align = "right", lineGap = 3 } = opts;
  const lh = doc.currentLineHeight(true) + lineGap;
  let yy = y;
  for (const line of wrap(doc, text, width)) {
    const lw = lineWidth(doc, line);
    const right = align === "right" ? x + width : align === "center" ? x + (width + lw) / 2 : x + lw;
    drawLine(doc, line, right, yy);
    yy += lh;
  }
  return yy;
}

/** Height the text would take (same wrapping as drawAr). */
export function heightOfAr(doc: Doc, text: string, width: number, lineGap = 3): number {
  return wrap(doc, text, width).length * (doc.currentLineHeight(true) + lineGap);
}

/** Width of a single line of text (no wrapping). */
export function widthOfAr(doc: Doc, text: string): number {
  return lineWidth(doc, words(text));
}
