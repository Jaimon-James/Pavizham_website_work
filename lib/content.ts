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
    { label: "Our Products", href: "/products" },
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
  // Label for the row of category buttons above the wheel.
  categoriesLabel: "Product categories",
};

// ---- Products ----------------------------------------------------------------
// Categories, products and their wording follow the official catalogue at
// pavizhamrice.com/category-new.html (December 2026), with spelling fixed and
// supplier-style sentences ("available at competitive rates") left out.
// Pack photos are the official ones with the background cut out.

export type PouchColor = "green" | "red" | "purple" | "gold";
export type GrainStyle = "red" | "white" | "long" | "flour" | "flakes" | "mixed";

// How a product's pack is shown by the 3D pack renderer:
//   "photo": a cut-out pack photo (transparent background) in /public.
//            `bodyTop` = fraction of the image height above the bag body
//            (e.g. a carry handle or top seal), which is kept flat.
//            `shape: "box"` keeps a carton nearly flat instead of puffed.
//   "drawn": an illustrated placeholder pouch, drawn in the browser, used
//            until a real photo exists. Switching to a photo only means
//            changing `art`; every page picks it up automatically.
export type PouchArt =
  | { kind: "photo"; src: string; bodyTop: number; shape?: "pouch" | "box" }
  | { kind: "drawn"; color: PouchColor; seal: string; grain: GrainStyle };

export type ProductCategory = {
  slug: string;
  name: string;
  /** Shorter label for the category buttons above the home wheel. */
  shortName: string;
  /** Packs the official catalogue lists in this range without a page of their own. */
  alsoAvailable: string[];
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  nameMl?: string;
  /** Slug of the product's category in `productCategories`. */
  category: string;
  description?: string;
  ingredient?: string;
  /** Pack sizes, smallest first. */
  sizes?: string[];
  art: PouchArt;
};

export type ProductFact = { label: string; value: string };

// In the official catalogue's order.
export const productCategories: ProductCategory[] = [
  {
    slug: "matta-rice",
    name: "Matta Rice",
    shortName: "Matta Rice",
    alsoAvailable: ["Catering Sorted Vadi", "Sorted Unda (Thondi)", "Sorted Single Matta", "Full Bran Rice"],
  },
  {
    slug: "white-rice",
    name: "White Rice",
    shortName: "White Rice",
    alsoAvailable: [
      "Idli Rice",
      "Jeerakasala Rice",
      "Sona Masoori Rice",
      "Kaima Rice",
      "Swarna Rice",
      "Mini Jaya",
      "Raw Rice (Bag)",
      "Raw Rice Broken",
      "Basmathi Rice",
      "Bamboo Rice",
    ],
  },
  { slug: "aval", name: "Aval (Poha)", shortName: "Aval", alsoAvailable: ["Nylon White Aval"] },
  { slug: "wheat", name: "Wheat Products", shortName: "Wheat", alsoAvailable: [] },
  { slug: "rice-products", name: "Rice Products", shortName: "Rice Products", alsoAvailable: [] },
  { slug: "other-products", name: "Other Products", shortName: "Others", alsoAvailable: ["Wheat Palada Mix"] },
  { slug: "pulses", name: "Pulses", shortName: "Pulses", alsoAvailable: [] },
  { slug: "spices", name: "Spice Powders", shortName: "Spices", alsoAvailable: [] },
];

const riceSacks = ["2 kg", "5 kg", "10 kg", "20 kg", "50 kg", "75 kg"];
const whiteRiceSacks = ["2 kg", "5 kg", "10 kg", "20 kg", "50 kg"];
const photo = (slug: string, bodyTop: number, shape?: "box"): PouchArt => ({
  kind: "photo",
  src: `/products/${slug}.webp`,
  bodyTop,
  ...(shape ? { shape } : {}),
});

const sortedWhite = (variety: string) =>
  `Pavizham Sorted ${variety} is a specially processed rice with high nutritional value, known for its high energy content, and processed and packed in hygienic conditions.`;
const avalCopy = (kind: string) =>
  `${kind} made from premium-quality rice to industry standards, and known for their nutrition, taste and flavour. A quick breakfast with milk, or alongside other dishes.`;
const podiCopy = (name: string) =>
  `${name} is processed from a variety of rice, and our quality controllers make sure it is free from impurities. Rich in nutrition, vitamins and iron, and known for its colour, aroma and taste.`;
const blendPodiCopy = (name: string) =>
  `${name} is processed from a balanced combination of rice varieties and packed in a hygienic environment, free from moisture and dirt. Chosen by families across the globe for its aroma, taste, purity and health benefits.`;
const payasamCopy = (dish: string) =>
  `A ready-to-use mix for ${dish}, one of Kerala's festive delicacies, made for Onam and other celebrations. Rich in taste and aroma, and it makes cooking easy.`;

export const productsContent: Product[] = [
  // Matta Rice
  {
    id: "sorted-vadi",
    slug: "sorted-vadi",
    name: "Sorted Vadi",
    category: "matta-rice",
    description:
      "Long-grained Pavizham Sorted Vadi is rich in taste and free from impurities and grime. It is cultivated and processed using natural methods, in line with international norms.",
    ingredient: "Raw rice",
    sizes: riceSacks,
    art: photo("sorted-vadi", 0.12),
  },
  {
    id: "sorted-unda",
    slug: "sorted-unda",
    name: "Sorted Unda",
    nameMl: "ഉണ്ട അരി",
    category: "matta-rice",
    description: "Pavizham Sorted Unda is a superior-quality matta rice, in steady demand for its quality and durability.",
    ingredient: "Raw rice",
    sizes: riceSacks,
    art: photo("sorted-unda", 0.13),
  },
  {
    id: "matta-broken-rice",
    slug: "matta-broken-rice",
    name: "Matta Broken Rice",
    category: "matta-rice",
    description: "Superior-quality Pavizham Matta Broken Rice, in steady demand for its quality and durability.",
    ingredient: "Raw rice",
    sizes: riceSacks,
    art: { kind: "drawn", color: "red", seal: "P", grain: "red" },
  },
  {
    id: "matta-broken-rice-nice",
    slug: "matta-broken-rice-nice",
    name: "Matta Broken Rice (Nice)",
    category: "matta-rice",
    description:
      "Rich in taste and free from impurities and grime, this is the broken rice for kanji (rice gruel). Cultivated and processed using natural methods, in line with international norms.",
    ingredient: "Raw rice",
    sizes: riceSacks,
    art: { kind: "drawn", color: "green", seal: "P", grain: "red" },
  },

  // White Rice
  {
    id: "sorted-jaya",
    slug: "sorted-jaya",
    name: "Sorted Jaya",
    category: "white-rice",
    description: sortedWhite("Jaya"),
    ingredient: "Raw rice",
    sizes: ["2 kg", "5 kg", "10 kg", "20 kg", "25 kg", "50 kg"],
    art: photo("sorted-jaya", 0.12),
  },
  {
    id: "sorted-surekha",
    slug: "sorted-surekha",
    name: "Sorted Surekha",
    category: "white-rice",
    description: sortedWhite("Surekha"),
    ingredient: "Raw rice",
    sizes: whiteRiceSacks,
    art: photo("sorted-surekha", 0.12),
  },
  {
    id: "sorted-kuruva",
    slug: "sorted-kuruva",
    name: "Sorted Kuruva",
    category: "white-rice",
    description: sortedWhite("Kuruva"),
    ingredient: "Raw rice",
    sizes: whiteRiceSacks,
    art: photo("sorted-kuruva", 0.12),
  },
  {
    id: "sorted-kranthi",
    slug: "sorted-kranthi",
    name: "Sorted Kranthi",
    category: "white-rice",
    description: sortedWhite("Kranthi"),
    ingredient: "Raw rice",
    sizes: whiteRiceSacks,
    art: photo("sorted-kranthi", 0.12),
  },
  {
    id: "ponni-rice",
    slug: "ponni-rice",
    name: "Ponni Rice",
    category: "white-rice",
    ingredient: "Raw rice",
    sizes: whiteRiceSacks,
    art: { kind: "drawn", color: "purple", seal: "P", grain: "white" },
  },

  // Aval (Poha)
  {
    id: "roasted-aval",
    slug: "roasted-aval",
    name: "Roasted Aval",
    category: "aval",
    description: avalCopy("Roasted rice flakes"),
    ingredient: "Raw rice",
    sizes: ["500 g"],
    art: photo("roasted-aval", 0.05),
  },
  {
    id: "matta-aval",
    slug: "matta-aval",
    name: "Matta Aval",
    category: "aval",
    description: avalCopy("Matta rice flakes"),
    ingredient: "Raw rice",
    sizes: ["500 g"],
    art: photo("matta-aval", 0.05),
  },
  {
    id: "nylon-matta-aval",
    slug: "nylon-matta-aval",
    name: "Nylon Matta Aval",
    category: "aval",
    description: avalCopy("Matta nylon rice flakes"),
    ingredient: "Raw rice",
    // The official site says 500 g; the nylon pack itself prints 400 g.
    sizes: ["400 g"],
    art: photo("nylon-matta-aval", 0.05),
  },
  {
    id: "white-aval",
    slug: "white-aval",
    name: "White Aval",
    category: "aval",
    description: avalCopy("White rice flakes"),
    ingredient: "Raw rice",
    // The official site says 500 g; the nylon pack itself prints 400 g.
    sizes: ["400 g"],
    art: photo("white-aval", 0.05),
  },

  // Wheat Products
  {
    id: "broken-wheat",
    slug: "broken-wheat",
    name: "Broken Wheat",
    category: "wheat",
    description:
      "Broken (cracked) wheat is made by milling whole raw wheat coarsely: the wheat is cleaned, husked and processed to size. Highly nutritious, with a hearty, warm aroma and a delightful, grainy taste when cooked.",
    ingredient: "Wheat",
    sizes: ["500 g", "10 kg", "25 kg", "50 kg"],
    art: photo("broken-wheat", 0.05),
  },
  {
    id: "wheat-rava",
    slug: "wheat-rava",
    name: "Wheat Rava",
    category: "wheat",
    description: "Made by milling whole raw wheat coarsely. Highly nutritious, and the base for a delicious upma.",
    ingredient: "Wheat",
    sizes: ["500 g", "10 kg", "25 kg", "50 kg"],
    art: photo("wheat-rava", 0.05),
  },
  {
    id: "whole-wheat-atta",
    slug: "whole-wheat-atta",
    name: "Whole Wheat Atta",
    category: "wheat",
    description: "Made by milling whole raw wheat finely. Highly nutritious, and makes soft chapathis with a delightful taste.",
    ingredient: "Wheat",
    sizes: ["1 kg", "5 kg", "25 kg", "50 kg"],
    art: { kind: "drawn", color: "gold", seal: "P", grain: "flour" },
  },

  // Rice Products
  {
    id: "appam-podi",
    slug: "appam-podi",
    name: "Appam Podi",
    category: "rice-products",
    description:
      "Appam is Kerala's favourite breakfast. Pavizham Appam Podi is processed from excellent-quality rice under hygienic conditions, and known for its taste, nutritional value and softness.",
    ingredient: "Raw rice",
    sizes: ["500 g", "1 kg"],
    art: { kind: "drawn", color: "green", seal: "P", grain: "flour" },
  },
  {
    id: "palappam-podi",
    slug: "palappam-podi",
    name: "Palappam Podi",
    category: "rice-products",
    description: podiCopy("Pavizham Palappam Podi"),
    ingredient: "Raw rice",
    sizes: ["500 g", "1 kg"],
    art: photo("palappam-podi", 0.05),
  },
  {
    id: "puttu-podi",
    slug: "puttu-podi",
    name: "Puttu Podi",
    category: "rice-products",
    description: podiCopy("Pavizham Puttu Podi"),
    ingredient: "Raw rice",
    sizes: ["500 g", "1 kg"],
    art: { kind: "drawn", color: "red", seal: "P", grain: "flour" },
  },
  {
    id: "chemba-puttu-podi",
    slug: "chemba-puttu-podi",
    name: "Chemba Puttu Podi",
    category: "rice-products",
    description: blendPodiCopy("Pavizham Chemba Puttu Podi"),
    ingredient: "Raw rice",
    sizes: ["500 g", "1 kg"],
    art: photo("chemba-puttu-podi", 0.05),
  },
  {
    id: "dosa-podi",
    slug: "dosa-podi",
    name: "Dosa Podi",
    category: "rice-products",
    description: blendPodiCopy("Pavizham Dosa Podi"),
    ingredient: "Raw rice",
    sizes: ["500 g", "1 kg"],
    art: photo("dosa-podi", 0.05),
  },
  {
    id: "idli-podi",
    slug: "idli-podi",
    name: "Idli Podi",
    category: "rice-products",
    description:
      "A ready-to-use idli powder processed from high-quality, nutritious dhal and rice, packed free of moisture and germs. Pure and unadulterated, with superb taste.",
    ingredient: "Rice and dhal",
    sizes: ["500 g", "1 kg"],
    art: photo("idli-podi", 0.05),
  },

  // Other Products
  {
    id: "semiya-payasam-mix",
    slug: "semiya-payasam-mix",
    name: "Semiya Payasam Mix",
    category: "other-products",
    description: payasamCopy("semiya payasam"),
    ingredient: "Raw rice",
    sizes: ["200 g"],
    art: photo("semiya-payasam-mix", 0, "box"),
  },
  {
    id: "palada-mix",
    slug: "palada-mix",
    name: "Palada Mix",
    category: "other-products",
    description: payasamCopy("palada payasam"),
    ingredient: "Raw rice",
    sizes: ["200 g"],
    art: photo("palada-mix", 0, "box"),
  },
  {
    id: "iodised-salt",
    slug: "iodised-salt",
    name: "Iodised Salt",
    category: "other-products",
    art: photo("iodised-salt", 0.05),
  },

  // Pulses
  {
    id: "bengal-gram",
    slug: "bengal-gram",
    name: "Bengal Gram",
    category: "pulses",
    description: "Traditionally processed bengal gram, packed by Pavizham.",
    art: { kind: "drawn", color: "gold", seal: "P", grain: "red" },
  },
  {
    id: "green-gram",
    slug: "green-gram",
    name: "Green Gram",
    category: "pulses",
    description: "Traditionally processed green gram, packed by Pavizham.",
    art: photo("green-gram", 0.09),
  },
  {
    id: "lentil",
    slug: "lentil",
    name: "Lentil",
    category: "pulses",
    description: "Traditionally processed lentils, packed by Pavizham.",
    art: photo("lentil", 0.09),
  },

  // Spice Powders
  {
    id: "chilli-powder",
    slug: "chilli-powder",
    name: "Chilli Powder",
    category: "spices",
    art: photo("chilli-powder", 0.05),
  },
  {
    id: "coriander-powder",
    slug: "coriander-powder",
    name: "Coriander Powder",
    category: "spices",
    art: photo("coriander-powder", 0.05),
  },
  {
    id: "turmeric-powder",
    slug: "turmeric-powder",
    name: "Turmeric Powder",
    category: "spices",
    art: photo("turmeric-powder", 0.05),
  },
];

export const productsPageContent = {
  eyebrow: "Rice, grains & more",
  title: "Our products",
  body: "Rice, flakes, flours, pulses and spices from Pavizham, packed the way Kerala kitchens have trusted for generations.",
  detailsComingSoon: "Full details for this pack are coming soon.",
  categoryEyebrow: "Our products",
  alsoAvailableTitle: "Also in this range",
  alsoAvailableNote: "Ask us about these packs",
  moreInCategoryTitle: "More from",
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
  /** Category the main button opens. */
  categorySlug: string;
  productCtaLabel: string;
  /** Link to the full article; hidden while it is still "#". */
  articleCtaLabel: string;
  articleHref: string;
};

export const wellnessContent: WellnessFeature = {
  eyebrow: 'From "All About Rice"',
  title: "Why Matta Rice deserves a place at your table",
  body: "Modern research is finally confirming what ancient Kerala physicians assumed centuries ago — that unpolished, parboiled rice holds onto more fibre and nutrients than its polished cousins. Here's what that means for your next meal.",
  productSlug: "sorted-unda",
  categorySlug: "matta-rice",
  productCtaLabel: "Explore Matta Rice",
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
        { label: "All Products", href: "/products" },
        { label: "Matta Rice", href: "/products/matta-rice" },
        { label: "White Rice", href: "/products/white-rice" },
        { label: "Aval (Poha)", href: "/products/aval" },
        { label: "Rice Products", href: "/products/rice-products" },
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
