// Lookups over the product catalogue in lib/content.ts, shared by the pages,
// the home wheel, the sitemap and the chat widget.
import {
  productCategories,
  productsContent,
  type Product,
  type ProductCategory,
  type ProductFact,
} from "./content";

export function getCategory(slug: string): ProductCategory | undefined {
  return productCategories.find((category) => category.slug === slug);
}

export function productsIn(categorySlug: string): Product[] {
  return productsContent.filter((product) => product.category === categorySlug);
}

/** The product in `categorySlug` called `productSlug`, if both exist. */
export function getProduct(categorySlug: string, productSlug: string): Product | undefined {
  return productsContent.find((product) => product.category === categorySlug && product.slug === productSlug);
}

export const categoryHref = (category: ProductCategory | string) =>
  `/products/${typeof category === "string" ? category : category.slug}`;

export const productHref = (product: Product) => `/products/${product.category}/${product.slug}`;

/** "Packs from 2 kg to 75 kg", "500 g pack", or undefined when sizes are unknown. */
export function packSizesLine(product: Product): string | undefined {
  const sizes = product.sizes;
  if (!sizes?.length) return undefined;
  return sizes.length === 1 ? `${sizes[0]} pack` : `Packs from ${sizes[0]} to ${sizes[sizes.length - 1]}`;
}

/** Facts shown on the product page, from the catalogue fields that are known. */
export function productFacts(product: Product): ProductFact[] {
  const facts: ProductFact[] = [];
  if (product.ingredient) facts.push({ label: "Ingredient", value: product.ingredient });
  if (product.sizes?.length) facts.push({ label: product.sizes.length === 1 ? "Pack size" : "Pack sizes", value: product.sizes.join(", ") });
  return facts;
}

/** Description, or a plain line naming the range while the catalogue has none. */
export function productSummary(product: Product): string {
  if (product.description) return product.description;
  const category = getCategory(product.category);
  return `Pavizham ${product.name}${category ? `, from our ${category.name} range` : ""}.`;
}
