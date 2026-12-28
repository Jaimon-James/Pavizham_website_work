// Single source of truth for all page copy. Every page and component reads
// from here instead of hardcoding text, so real content (products, stats,
// awards, etc.) can be swapped in without touching component code.
// Values marked "placeholder" are illustrative until confirmed real content
// is provided.

export type NavLink = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "PAVIZHAM",
  nameMl: "പവിഴം",
  description:
    "Pavizham rice, grains and wellness foods for Malayalee kitchens, wherever in the world they are.",
  // Big links in the full-screen menu, in order.
  menuLinks: [
    { label: "Home", href: "/" },
    { label: "Our Rice", href: "/products" },
    { label: "Our Story", href: "/our-story" },
    { label: "Wellness", href: "/wellness" },
  ] satisfies NavLink[],
  // Small links along the bottom of the menu.
  menuFootLinks: [
    { label: "Our Promise", href: "/our-story#promise" },
    { label: "Where to Buy", href: "/contact" },
    { label: "Contact", href: "/contact#contact-details" },
  ] satisfies NavLink[],
  headerCta: { label: "Where to buy", href: "/contact" } satisfies NavLink,
};

// ---- Home (product wheel) ------------------------------------------------

export const homeContent = {
  // Visually hidden page heading, read by screen readers and search engines.
  heading: "Pavizham: rice and grains from Kerala",
  // Lettering that turns round the dome behind the products.
  ringText: "GROWN IN KERALA ✦ PACKED WITH CARE ✦ TRUSTED IN KITCHENS WORLDWIDE ✦ ",
  hint: "Scroll or drag to discover",
};

// ---- Products --------------------------------------------------------------

export type PouchColor = "green" | "red" | "purple" | "gold";
export type GrainStyle = "red" | "white" | "long" | "flour" | "flakes" | "mixed";

// How a product's pack is shown by the 3D pouch renderer:
//   "photo": a cut-out pack photo (transparent background) in /public.
//            `bodyTop` = fraction of the image height above the bag body
//            (e.g. a carry handle), which is kept flat instead of puffed.
//   "drawn": an illustrated placeholder pouch, drawn in the browser, used
//            until a real photo exists. Switching to a photo only means
//            changing `art`; every page picks it up automatically.
export type PouchArt =
  | { kind: "photo"; src: string; bodyTop: number }
  | { kind: "drawn"; color: PouchColor; seal: string; grain: GrainStyle };

export type ProductFact = { label: string; value: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  nameMl?: string;
  /** Short line under the name in the home wheel; falls back to `description`. */
  tagline?: string;
  description: string;
  /** Left-hand label beside the pack on the product page. */
  category: string;
  /** Right-hand label beside the pack on the product page (two lines). */
  sideNote: [string, string];
  facts?: ProductFact[];
  art: PouchArt;
};

export const productsContent: Product[] = [
  {
    id: "matta-rice",
    slug: "matta-rice",
    name: "Matta Rice",
    nameMl: "ഉണ്ട അരി",
    tagline: "Nutri Sorted · 10 kg",
    description: "Kerala's everyday red parboiled rice — earthy, filling, and milled the traditional way.",
    category: "Nutri Sorted",
    sideNote: ["Net weight", "10 kg"],
    // Printed on the 10 kg pack.
    facts: [
      { label: "Net weight", value: "10 kg" },
      { label: "Serves", value: "120 healthy meals" },
      { label: "Process", value: "Nutri-fresh" },
      { label: "Quality", value: "ISO 9001:2000 certified company" },
    ],
    art: { kind: "photo", src: "/products/matta-rice.webp", bodyTop: 0.13 },
  },
  {
    id: "idli-dosa-rice",
    slug: "idli-dosa-rice",
    name: "Idli & Dosa Rice",
    description: "Milled to the exact texture that makes idlis soft and dosas perfectly crisp.",
    category: "Breakfast rice",
    sideNote: ["Traditionally", "processed"],
    art: { kind: "drawn", color: "red", seal: "P", grain: "white" },
  },
  {
    id: "basmati",
    slug: "basmati",
    name: "Basmati",
    description: "Long-grain and aromatic — the pack that shows up for celebrations and Sunday sadya.",
    category: "Aromatic rice",
    sideNote: ["Traditionally", "processed"],
    art: { kind: "drawn", color: "purple", seal: "P", grain: "long" },
  },
  {
    id: "rice-flour-podi",
    slug: "rice-flour-podi",
    name: "Rice Flour & Podi",
    description: "Stone-ground flour for puttu, appam and idiyappam, milled fine and even.",
    category: "Flour & podi",
    sideNote: ["Traditionally", "processed"],
    art: { kind: "drawn", color: "gold", seal: "P", grain: "flour" },
  },
  {
    id: "rice-flakes",
    slug: "rice-flakes",
    name: "Rice Flakes (Aval)",
    description: "Light, versatile flakes for a quick breakfast or an evening snack, done right.",
    category: "Rice flakes",
    sideNote: ["Traditionally", "processed"],
    art: { kind: "drawn", color: "green", seal: "A", grain: "flakes" },
  },
  {
    id: "wellness-blend",
    slug: "wellness-blend",
    name: "Wellness Blend",
    description: "A nutrient-dense grain mix inspired by ancient wellness traditions, for everyday health.",
    category: "Grain blend",
    sideNote: ["Traditionally", "processed"],
    art: { kind: "drawn", color: "red", seal: "W", grain: "mixed" },
  },
];

export const productsPageContent = {
  eyebrow: "Our Rice & Grains",
  title: "Our rice",
  body: "Every Pavizham pack is parboiled, milled and packed the way Kerala kitchens have trusted for generations.",
  detailsComingSoon: "Full sizing and nutrition details for this pack are coming soon.",
  otherProductsTitle: ["The other", "products"],
};

// ---- Our story ----------------------------------------------------------------

export const storyPageContent = {
  eyebrow: "Since the early 2000s",
  title: "Our story",
  intro:
    "For over two decades, Pavizham has carried the taste of home to Malayalee families across the globe — rice grown with care, processed the traditional way, and packed with nothing to hide.",
  promiseTitle: "Our promise",
  awardsTitle: "Awards & recognition",
};

export type StoryContent = {
  quote: string;
  citation: string;
};

export const storyContent: StoryContent = {
  quote:
    "We didn't set out to build a rice company. We set out to make sure that wherever a Malayalee family lives, the taste of home is never far away.",
  citation: "— Managing Director, Pavizham Healthier Diet Pvt. Ltd.",
};

export type Stat = {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  animate: boolean;
};

export const statsContent: Stat[] = [
  { id: "years", value: 20, suffix: "+", label: "Years Serving Diaspora Kitchens", animate: true },
  { id: "varieties", value: 13, label: "Rice & Grain Varieties", animate: true },
  { id: "countries", value: 45, label: "Countries We Ship To", animate: true },
  { id: "purity", value: 100, suffix: "%", label: "Traditionally Processed", animate: false },
];

export type Commitment = {
  id: string;
  icon: "purity" | "wellness" | "community";
  title: string;
  body: string;
};

export const commitmentsContent: Commitment[] = [
  {
    id: "purity",
    icon: "purity",
    title: "Purity, the traditional way",
    body: "Our rice is parboiled and milled using methods passed down for generations — no shortcuts, no artificial polishing, nothing added to make it look like something it isn't.",
  },
  {
    id: "wellness",
    icon: "wellness",
    title: "Wellness rooted in tradition",
    body: "Long before \"superfood\" was a label, Kerala households trusted rice as medicine. We grow and mill ours to keep that nutrition intact, grain after grain.",
  },
  {
    id: "community",
    icon: "community",
    title: "Community before commerce",
    body: "Two decades of showing up for Malayalee families abroad, and giving back at home through our charity initiatives — long before it was good marketing.",
  },
];

export type Award = {
  id: string;
  title: string;
  issuer: string;
  ribbonColor: string;
  ribbonShadeColor: string;
};

export const awardsContent: Award[] = [
  { id: "export-brand", title: "Best FMCG Export Brand", issuer: "Kerala Trade Council", ribbonColor: "#F26B1D", ribbonShadeColor: "#C2470C" },
  { id: "quality-excellence", title: "Quality Excellence Award", issuer: "Food Safety Board", ribbonColor: "#7C5AA6", ribbonShadeColor: "#3D1758" },
  { id: "trusted-diaspora", title: "Trusted Diaspora Brand", issuer: "Global Malayalee Survey", ribbonColor: "#D9AE3F", ribbonShadeColor: "#A67A1F" },
  { id: "anniversary", title: "20 Years of Service", issuer: "Anniversary Recognition", ribbonColor: "#3E8A4F", ribbonShadeColor: "#245430" },
];

// ---- Wellness ------------------------------------------------------------------

export type WellnessFeature = {
  eyebrow: string;
  title: string;
  body: string;
  /** Product shown (as a turning 3D pack) beside the article. */
  productSlug: string;
  productCtaLabel: string;
  /** Link to the full article; hidden while it is still "#". */
  articleCtaLabel: string;
  articleHref: string;
};

export const wellnessContent: WellnessFeature = {
  eyebrow: 'From "All About Rice"',
  title: "Why Matta Rice deserves a place at your table",
  body: "Modern research is finally confirming what ancient Kerala physicians assumed centuries ago — that unpolished, parboiled rice holds onto more fibre and nutrients than its polished cousins. Here's what that means for your next meal.",
  productSlug: "matta-rice",
  productCtaLabel: "Meet Matta Rice",
  articleCtaLabel: "Read the full story",
  articleHref: "#",
};

// ---- Where to buy & contact --------------------------------------------------

export const whereToBuyContent = {
  eyebrow: "Where to buy",
  title: "Find Pavizham",
  body: "We currently reach families across the US, UK, Gulf and Australia through partner stores, with more added each quarter. Share your city and our team will follow up.",
  detailsTitle: "Talk to us",
};

export type NewsletterContent = {
  title: string;
  ctaLabel: string;
  phone: string;
  email: string;
};

export const newsletterContent: NewsletterContent = {
  title: "Recipes, wellness tips & new arrivals — straight to your inbox.",
  ctaLabel: "Subscribe",
  phone: "+91 0484 2649310",
  email: "info@pavizhamrice.com",
};

// ---- Footer ----------------------------------------------------------------------

export type FooterColumn = {
  title: string;
  links: NavLink[];
};

export const footerContent = {
  brandBlurb: "Rice and wellness foods for Malayalee kitchens, wherever in the world they are.",
  social: [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "LinkedIn", href: "#" },
  ] satisfies NavLink[],
  columns: [
    {
      title: "Company",
      links: [
        { label: "Our Story", href: "/our-story" },
        { label: "Our Promise", href: "/our-story#promise" },
        { label: "Awards & Recognition", href: "/our-story#awards" },
        { label: "Wellness", href: "/wellness" },
      ],
    },
    {
      title: "Products",
      links: [
        { label: "All Rice & Grains", href: "/products" },
        { label: "Matta Rice", href: "/products/matta-rice" },
        { label: "Flours & Podi", href: "/products/rice-flour-podi" },
        { label: "Wellness Blend", href: "/products/wellness-blend" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Where to Buy", href: "/contact" },
        { label: "Contact Us", href: "/contact#contact-details" },
        { label: "Newsletter", href: "/contact#newsletter" },
      ],
    },
  ] satisfies FooterColumn[],
  copyright: "© 2026 Pavizham Healthier Diet Pvt. Ltd. All rights reserved.",
};
