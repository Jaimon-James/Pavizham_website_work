// Scripted demo Q&A for the chat widget. Phase 8 replaces the functions
// here with a real Claude-backed API route — the ChatWidget UI itself
// doesn't need to change, only what it calls.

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

const keywordMap: [ChatAnswerKey, string[]][] = [
  ["idli", ["idli", "dosa"]],
  ["chemical", ["chemical", "organic", "pure", "polish"]],
  ["buy", ["buy", "store", "where", "order"]],
  ["story", ["story", "history", "about", "found"]],
];

export function matchMessage(input: string): string {
  const lower = input.toLowerCase();
  for (const [key, keywords] of keywordMap) {
    if (keywords.some((keyword) => lower.includes(keyword))) return answers[key];
  }
  return fallbackAnswer();
}
