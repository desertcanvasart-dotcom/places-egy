// Short topic names for the /faqs/{topic} <title> tags (29 Nov): the full
// section names pushed titles past 60 characters. No "@/" imports (the build
// scripts import this file too).
export const FAQ_SHORT_TITLES: Record<string, string> = {
  "early-thinking": "Before You Start",
  "admin-vs-commercial": "Admin vs Commercial Space",
  "rent-buy-resale": "Rent vs Buy vs Resale",
  developers: "Developers & Projects",
  "pricing-value": "Pricing & Unit Value",
  "contracts-legal": "Contracts & Due Diligence",
  "investment-income": "Investment & Income",
  "risks-mistakes": "Risks & Mistakes",
};

/** "<topic> — Egypt Office FAQs | PLACES", kept under 60 characters. */
export const faqSectionTitle = (slug: string, title: string) =>
  `${FAQ_SHORT_TITLES[slug] ?? title} — Egypt Office FAQs | PLACES`;
