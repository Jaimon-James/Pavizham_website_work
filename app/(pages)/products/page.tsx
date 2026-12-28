import type { Metadata } from "next";
import CategoryCard from "@/components/CategoryCard";
import PageHero from "@/components/PageHero";
import { productCategories, productsPageContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Products",
  description: productsPageContent.body,
};

// Every product category, in the official catalogue's order.
export default function ProductsPage() {
  return (
    <main>
      <PageHero
        eyebrow={productsPageContent.eyebrow}
        title={productsPageContent.title}
        intro={productsPageContent.body}
      />
      <ul className="pv-grid" aria-label="Product categories">
        {productCategories.map((category) => (
          <li key={category.slug}>
            <CategoryCard category={category} />
          </li>
        ))}
      </ul>
    </main>
  );
}
