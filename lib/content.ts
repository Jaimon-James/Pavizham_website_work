// Single source of truth for all page copy. Every section component reads
// from here instead of hardcoding text, so real content (products, stats,
// awards, etc.) can be swapped in without touching component code.
// Placeholder values below are pulled from docs/design-reference.html and
// are illustrative until confirmed real content is provided.

export type NavLink = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "PAVIZHAM",
  tagline: "പവിഴം · nature's goodness",
  navLinks: [
    { label: "Our Story", href: "#story" },
    { label: "Rice & Grains", href: "#products" },
    { label: "Wellness", href: "#wellness" },
    { label: "Sustainability", href: "#commitments" },
    { label: "Where to Buy", href: "#contact" },
  ] satisfies NavLink[],
  headerCta: { label: "Find a Store", href: "#contact" } satisfies NavLink,
};

export type HeroContent = {
  eyebrow: string;
  headline: [string, string];
  lede: string;
  primaryCta: NavLink;
  secondaryCta: NavLink;
  badge: { value: string; label: string };
};

export const heroContent: HeroContent = {
  eyebrow: "Since the early 2000s",
  headline: ["Grown in Kerala.", "Trusted in kitchens worldwide."],
  lede: "For over two decades, Pavizham has carried the taste of home to Malayalee families across the globe — rice grown with care, processed the traditional way, and packed with nothing to hide.",
  primaryCta: { label: "Explore Our Rice", href: "#products" },
  secondaryCta: { label: "Read Our Story →", href: "#story" },
  badge: { value: "20+", label: "Years of Trust" },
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

export type PouchColor = "green" | "red" | "purple" | "gold";
export type CardTint = "sage" | "sand" | "clay";

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  pouchColor: PouchColor;
  seal: string;
};

// Card background tint (sage/sand/clay) is intentionally not stored here —
// ProductGrid cycles it by index so the pattern stays consistent regardless
// of how many products are added or reordered.
export const productsContent: Product[] = [
  {
    id: "matta-rice",
    slug: "matta-rice",
    name: "Matta Rice",
    description: "Kerala's everyday red parboiled rice — earthy, filling, and milled the traditional way.",
    pouchColor: "green",
    seal: "P",
  },
  {
    id: "idli-dosa-rice",
    slug: "idli-dosa-rice",
    name: "Idli & Dosa Rice",
    description: "Milled to the exact texture that makes idlis soft and dosas perfectly crisp.",
    pouchColor: "red",
    seal: "P",
  },
  {
    id: "basmati",
    slug: "basmati",
    name: "Basmati",
    description: "Long-grain and aromatic — the pack that shows up for celebrations and Sunday sadya.",
    pouchColor: "purple",
    seal: "P",
  },
  {
    id: "rice-flour-podi",
    slug: "rice-flour-podi",
    name: "Rice Flour & Podi",
    description: "Stone-ground flour for puttu, appam and idiyappam, milled fine and even.",
    pouchColor: "gold",
    seal: "P",
  },
  {
    id: "rice-flakes",
    slug: "rice-flakes",
    name: "Rice Flakes (Aval)",
    description: "Light, versatile flakes for a quick breakfast or an evening snack, done right.",
    pouchColor: "green",
    seal: "A",
  },
  {
    id: "wellness-blend",
    slug: "wellness-blend",
    name: "Wellness Blend",
    description: "A nutrient-dense grain mix inspired by ancient wellness traditions, for everyday health.",
    pouchColor: "red",
    seal: "W",
  },
];

export const productsSectionHead = {
  eyebrow: "Our Rice & Grains",
  title: "Thirteen grains. One standard.",
  body: "Every Pavizham pack is parboiled, milled and packed the way Kerala kitchens have trusted for generations.",
};

export type CommitmentPanel = "p1" | "p2" | "p3";

export type Commitment = {
  id: string;
  panel: CommitmentPanel;
  icon: "purity" | "wellness" | "community";
  title: string;
  body: string;
};

export const commitmentsContent: Commitment[] = [
  {
    id: "purity",
    panel: "p1",
    icon: "purity",
    title: "Purity, the traditional way",
    body: "Our rice is parboiled and milled using methods passed down for generations — no shortcuts, no artificial polishing, nothing added to make it look like something it isn't.",
  },
  {
    id: "wellness",
    panel: "p2",
    icon: "wellness",
    title: "Wellness rooted in tradition",
    body: "Long before \"superfood\" was a label, Kerala households trusted rice as medicine. We grow and mill ours to keep that nutrition intact, grain after grain.",
  },
  {
    id: "community",
    panel: "p3",
    icon: "community",
    title: "Community before commerce",
    body: "Two decades of showing up for Malayalee families abroad, and giving back at home through our charity initiatives — long before it was good marketing.",
  },
];

export type StoryContent = {
  avatarLabel: string;
  quote: string;
  citation: string;
};

export const storyContent: StoryContent = {
  avatarLabel: "P",
  quote: "We didn't set out to build a rice company. We set out to make sure that wherever a Malayalee family lives, the taste of home is never far away.",
  citation: "— Managing Director, Pavizham Healthier Diet Pvt. Ltd.",
};

export type WellnessTeaser = {
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
};

export const wellnessContent: WellnessTeaser = {
  eyebrow: 'From "All About Rice"',
  title: "Why Matta Rice deserves a place at your table",
  body: "Modern research is finally confirming what ancient Kerala physicians assumed centuries ago — that unpolished, parboiled rice holds onto more fibre and nutrients than its polished cousins. Here's what that means for your next meal.",
  ctaLabel: "Read the full story →",
  ctaHref: "#",
};

export type Award = {
  id: string;
  title: string;
  issuer: string;
  ribbonColor: string;
  ribbonShadeColor: string;
};

export const awardsContent: Award[] = [
  { id: "export-brand", title: "Best FMCG Export Brand", issuer: "Kerala Trade Council", ribbonColor: "#C79A2E", ribbonShadeColor: "#B1552E" },
  { id: "quality-excellence", title: "Quality Excellence Award", issuer: "Food Safety Board", ribbonColor: "#2E6B3E", ribbonShadeColor: "#1F4A2A" },
  { id: "trusted-diaspora", title: "Trusted Diaspora Brand", issuer: "Global Malayalee Survey", ribbonColor: "#B1552E", ribbonShadeColor: "#7C3A1E" },
  { id: "anniversary", title: "20 Years of Service", issuer: "Anniversary Recognition", ribbonColor: "#7C5AA6", ribbonShadeColor: "#4E3670" },
];

export type NewsletterContent = {
  title: string;
  ctaLabel: string;
  finePrint: string;
  phone: string;
  email: string;
};

export const newsletterContent: NewsletterContent = {
  title: "Recipes, wellness tips & new arrivals — straight to your inbox.",
  ctaLabel: "Subscribe",
  finePrint: "Reach us at {phone} · {email}",
  phone: "+91 0484 2649310",
  email: "info@pavizhamrice.com",
};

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
        { label: "Our Story", href: "#story" },
        { label: "Careers", href: "#" },
        { label: "Awards & Recognition", href: "#" },
        { label: "Charity", href: "#" },
      ],
    },
    {
      title: "Products",
      links: [
        { label: "Rice Varieties", href: "#products" },
        { label: "Flours & Podi", href: "#" },
        { label: "Wellness Blends", href: "#wellness" },
        { label: "Where to Buy", href: "#contact" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Contact Us", href: "#contact" },
        { label: "Enquiry Form", href: "#" },
        { label: "FAQs", href: "#" },
        { label: "Shipping Info", href: "#" },
      ],
    },
  ] satisfies FooterColumn[],
  copyright: "© 2026 Pavizham Healthier Diet Pvt. Ltd. All rights reserved.",
};
