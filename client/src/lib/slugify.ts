// Kept in its own file so small modules (lib/listings.ts, used by every
// listing card) can use it without pulling the ~200 KB FAQ bank in lib/faq.ts
// into the main bundle.
export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .substring(0, 80)
    .replace(/-+$/, "");
}
