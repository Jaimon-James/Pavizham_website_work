import Link from "next/link";
import PouchStage from "@/components/showcase/PouchStage";
import { categoryHref, productsIn } from "@/lib/catalog";
import type { ProductCategory } from "@/lib/content";

// One product category on the products overview: a lead pack that turns on
// hover, the category name, and the products inside it.
export default function CategoryCard({ category }: { category: ProductCategory }) {
  const products = productsIn(category.slug);
  const lead = products.find((p) => p.art.kind === "photo") ?? products[0];
  if (!lead) return null;

  return (
    <Link href={categoryHref(category)} className="pv-card">
      <PouchStage product={lead} mode="hover" className="pv-card-pouch" />
      <span className="pv-card-name">{category.name}</span>
      <span className="pv-card-meta">
        {products.length} {products.length === 1 ? "product" : "products"}
      </span>
      <span className="pv-card-tag">{products.map((p) => p.name).join(" · ")}</span>
      <span className="pv-card-more">
        <span aria-hidden="true">◆</span> See the range
      </span>
    </Link>
  );
}
