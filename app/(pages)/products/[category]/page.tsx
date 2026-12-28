import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryNav from "@/components/CategoryNav";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { getCategory, productsIn } from "@/lib/catalog";
import { productCategories, productsPageContent } from "@/lib/content";

export function generateStaticParams() {
  return productCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata(props: PageProps<"/products/[category]">): Promise<Metadata> {
  const { category: slug } = await props.params;
  const category = getCategory(slug);
  if (!category) return {};
  const names = productsIn(slug).map((p) => p.name);
  return {
    title: category.name,
    description: `Pavizham ${category.name}: ${names.join(", ")}.`,
  };
}

// One category: its products as turning packs, plus the packs the catalogue
// lists in this range without a page of their own.
export default async function CategoryPage(props: PageProps<"/products/[category]">) {
  const { category: slug } = await props.params;
  const category = getCategory(slug);
  const products = productsIn(slug);
  if (!category || products.length === 0) notFound();

  return (
    <main>
      <PageHero eyebrow={productsPageContent.categoryEyebrow} title={category.name} />
      <CategoryNav current={category.slug} />
      <ul className="pv-grid" aria-label={`${category.name} products`}>
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>

      {category.alsoAvailable.length > 0 && (
        <section className="pv-also" aria-labelledby="also-title">
          <h2 id="also-title" className="pv-also-title">
            {productsPageContent.alsoAvailableTitle}
          </h2>
          <ul className="pv-also-list">
            {category.alsoAvailable.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <Link href="/contact" className="pv-btn pv-btn-outline">
            {productsPageContent.alsoAvailableNote}
          </Link>
        </section>
      )}
    </main>
  );
}
