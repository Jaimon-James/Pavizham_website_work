import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { productsContent, productsPageContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Rice & Grains",
  description: productsPageContent.body,
};

export default function ProductsPage() {
  return (
    <main>
      <PageHero
        eyebrow={productsPageContent.eyebrow}
        title={productsPageContent.title}
        intro={productsPageContent.body}
      />
      <ul className="pv-grid">
        {productsContent.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </main>
  );
}
