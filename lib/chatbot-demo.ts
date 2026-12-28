// Rule-based Q&A for the chat widget. Intentionally simple and scoped to
// Pavizham products and basic FAQs — no AI backend, no API key, fully
// predictable answers. Grow `productFaqs` / `generalFaqs` below to cover
// more questions; the quick-reply chips stay wired to `answers`.

import { getCategory, packSizesLine, productsIn } from "./catalog";
import { newsletterContent, productCategories, productsContent, whereToBuyContent } from "./content";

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
  idli: "For idlis, Pavizham Idli Rice is part of our White Rice range, and our ready-to-use Idli Podi is made from rice and dhal. For dosas, try our Dosa Podi.",
  chemical:
    "All our rice is parboiled and processed the traditional way, with no artificial polishing agents. Purity is the whole point of Pavizham.",
  buy: whereToBuyContent.body,
  story:
    "Pavizham began as one family's promise to Malayalee households abroad: that the taste of home should never be out of reach. Two decades on, that's still the whole story.",
};

export function fallbackAnswer(): string {
  return "Thanks for asking — for anything this specific, our team can help directly. Share your question under Contact Us and we'll reply within one business day.";
}

type FaqEntry = { keywords: string[]; answer: string };

// Extra words people use for a product, beyond its own name. Everything is
// pulled from lib/content.ts, so product copy only ever changes there.
const productKeywords: Record<string, string[]> = {
  "sorted-vadi": ["vadi"],
  "sorted-unda": ["unda"],
  "matta-broken-rice": ["matta broken", "broken rice"],
  "matta-broken-rice-nice": ["broken rice (nice)", "broken rice nice", "kanji", "gruel"],
  "sorted-jaya": ["jaya"],
  "sorted-surekha": ["surekha"],
  "sorted-kuruva": ["kuruva"],
  "sorted-kranthi": ["kranthi"],
  "ponni-rice": ["ponni"],
  "roasted-aval": ["roasted flakes"],
  "matta-aval": ["matta flakes"],
  "nylon-matta-aval": ["nylon"],
  "white-aval": ["white flakes"],
  "broken-wheat": ["cracked wheat"],
  "wheat-rava": ["rava", "upma"],
  "whole-wheat-atta": ["atta", "chapathi", "chapati"],
  "appam-podi": ["appam"],
  "palappam-podi": ["palappam"],
  "puttu-podi": ["puttu"],
  "chemba-puttu-podi": ["chemba"],
  "dosa-podi": ["dosa"],
  "idli-podi": ["idly podi"],
  "semiya-payasam-mix": ["semiya", "vermicelli"],
  "palada-mix": ["palada"],
  "iodised-salt": ["salt"],
  "bengal-gram": ["chana", "kadala"],
  "green-gram": ["cherupayar", "moong"],
  lentil: ["masoor"],
  "chilli-powder": ["chilli", "chili"],
  "coriander-powder": ["coriander"],
  "turmeric-powder": ["turmeric"],
};

const productFaqs: FaqEntry[] = productsContent.map((product) => {
  const category = getCategory(product.category);
  const range = category ? `our ${category.name} range` : "our range";
  const sizes = packSizesLine(product);
  const sizesText = sizes ? ` ${sizes}.` : "";
  return {
    keywords: [product.name.toLowerCase(), ...(productKeywords[product.slug] ?? [])],
    answer: product.description
      ? `${product.name}, from ${range}: ${product.description}${sizesText}`
      : `${product.name} is part of ${range}.${sizesText} Ask our team through Contact Us for more details.`,
  };
});

// Packs the catalogue lists without a page of their own.
const alsoAvailableFaqs: FaqEntry[] = productCategories.flatMap((category) =>
  category.alsoAvailable.map((name) => ({
    keywords: [name.toLowerCase(), ...(name === "Basmathi Rice" ? ["basmati", "basmathi"] : [])],
    answer: `${name} is part of our ${category.name} range. Ask our team through Contact Us for pack sizes and availability.`,
  })),
);

const categoryKeywords: Record<string, string[]> = {
  "matta-rice": ["matta", "red rice"],
  "white-rice": ["white rice"],
  aval: ["aval", "poha", "rice flakes", "flakes"],
  wheat: ["wheat"],
  "rice-products": ["podi", "rice flour", "flour"],
  "other-products": ["payasam"],
  pulses: ["pulses", "gram"],
  spices: ["spice", "masala"],
};

const categoryFaqs: FaqEntry[] = productCategories
  .map((category) => ({ category, products: productsIn(category.slug) }))
  .filter(({ products }) => products.length > 0)
  .map(({ category, products }) => ({
    keywords: [category.name.toLowerCase(), ...(categoryKeywords[category.slug] ?? [])],
    answer:
      `Our ${category.name} range: ${products.map((p) => p.name).join(", ")}.` +
      (category.alsoAvailable.length ? ` We also pack ${category.alsoAvailable.join(", ")}.` : ""),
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
      "Our rice is parboiled and minimally processed, which helps it retain more fibre and nutrients than polished alternatives — see our Wellness page for more.",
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

// The longest matching keyword wins, so "matta aval" finds Matta Aval rather
// than the Matta Rice range; on a tie, catalogue entries (listed first) win.
const allFaqs: FaqEntry[] = [...productFaqs, ...alsoAvailableFaqs, ...categoryFaqs, ...generalFaqs];

export function matchMessage(input: string): string {
  const lower = input.toLowerCase();
  let best: { answer: string; length: number } | null = null;
  for (const faq of allFaqs) {
    for (const keyword of faq.keywords) {
      if (lower.includes(keyword) && (!best || keyword.length > best.length)) best = { answer: faq.answer, length: keyword.length };
    }
  }
  return best?.answer ?? fallbackAnswer();
}
