// Rule-based Q&A for the chat widget. Intentionally simple and scoped to
// Pavizham products and basic FAQs — no AI backend, no API key, fully
// predictable answers. Grow `productFaqs` / `generalFaqs` below to cover
// more questions; the quick-reply chips stay wired to `answers`.

import { newsletterContent, productsContent } from "./content";

export type ChatAnswerKey = "idli" | "chemical" | "buy" | "story";

export const greeting =
  "Namaskaram! Welcome to Pavizham — ask me about our rice, our story, or where to buy.";

export const quickReplies: { key: ChatAnswerKey; label: string }[] = [
  { key: "idli", label: "Best rice for idli?" },
  { key: "chemical", label: "Is it chemical-free?" },
  { key: "buy", label: "Where can I buy it?" },
  { key: "story", label: "Tell me your story" },
];

export const answers: Record<ChatAnswerKey, string> = {
  idli: "Our Idli & Dosa Rice is milled specifically for soft idlis and crisp dosas — it's one of our most-loved packs.",
  chemical:
    "All our rice is parboiled and processed the traditional way, with no artificial polishing agents. Purity is the whole point of Pavizham.",
  buy: "We currently reach families across the US, UK, Gulf and Australia through partner stores, with more added each quarter. Share your city and our team will follow up.",
  story:
    "Pavizham began as one family's promise to Malayalee households abroad: that the taste of home should never be out of reach. Two decades on, that's still the whole story.",
};

export function fallbackAnswer(): string {
  return "Thanks for asking — for anything this specific, our team can help directly. Share your question under Contact Us and we'll reply within one business day.";
}

type FaqEntry = { keywords: string[]; answer: string };

// One entry per product so "tell me about basmati" or "what's rice flour
// good for" gets a real answer, pulled straight from lib/content.ts so
// there's only one place product copy ever needs to change.
const productKeywords: Record<string, string[]> = {
  "matta-rice": ["matta"],
  "idli-dosa-rice": ["idli", "dosa"],
  basmati: ["basmati"],
  "rice-flour-podi": ["flour", "podi", "puttu", "appam", "idiyappam"],
  "rice-flakes": ["flakes", "aval", "poha"],
  "wellness-blend": ["wellness blend", "grain mix"],
};

const productFaqs: FaqEntry[] = productsContent
  .filter((product) => product.slug !== "idli-dosa-rice") // already covered by the "idli" quick-reply answer above
  .map((product) => ({
    keywords: productKeywords[product.slug] ?? [product.name.toLowerCase()],
    answer: `${product.name} — ${product.description}`,
  }));

const generalFaqs: FaqEntry[] = [
  { keywords: ["idli", "dosa"], answer: answers.idli },
  { keywords: ["chemical", "organic", "pure", "polish"], answer: answers.chemical },
  { keywords: ["buy", "store", "where"], answer: answers.buy },
  { keywords: ["story", "history", "found"], answer: answers.story },
  {
    keywords: ["ship", "shipping", "deliver", "delivery"],
    answer:
      "We ship to the US, UK, Gulf and Australia through partner stores, with more regions added each quarter — share your city and our team will point you to the nearest option.",
  },
  {
    keywords: ["price", "cost", "how much", "rate"],
    answer:
      "Pricing varies by pack size and region. Share your location under Contact Us and we'll point you to current pricing at your nearest store.",
  },
  {
    keywords: ["bulk", "wholesale", "distributor"],
    answer:
      "For bulk or wholesale orders, please reach out through Contact Us with a few details — our team handles those directly.",
  },
  {
    keywords: ["nutrit", "healthy", "fiber", "fibre", "protein"],
    answer:
      "Our rice is parboiled and minimally processed, which helps it retain more fibre and nutrients than polished alternatives — see the Wellness section for more.",
  },
  {
    keywords: ["contact", "phone", "email", "reach", "call"],
    answer: `You can reach us at ${newsletterContent.phone} or ${newsletterContent.email}.`,
  },
  {
    keywords: ["return", "refund", "exchange"],
    answer:
      "For returns or exchanges, please contact the store you purchased from directly, or reach us through Contact Us and we'll help coordinate.",
  },
];

// Product-specific matches are checked first so a named product (e.g.
// "basmati") wins over a loosely-related general keyword.
const allFaqs: FaqEntry[] = [...productFaqs, ...generalFaqs];

export function matchMessage(input: string): string {
  const lower = input.toLowerCase();
  for (const faq of allFaqs) {
    if (faq.keywords.some((keyword) => lower.includes(keyword))) return faq.answer;
  }
  return fallbackAnswer();
}
