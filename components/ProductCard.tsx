import Link from "next/link";
import PouchStage from "@/components/showcase/PouchStage";
import { packSizesLine, productHref } from "@/lib/catalog";
import type { Product } from "@/lib/content";

// Product card with a 3D pack that turns to face you on hover or focus.
// `compact` drops the description, for the "more from" row.
export default function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const sizes = packSizesLine(product);
  return (
    <Link href={productHref(product)} className="pv-card">
      <PouchStage product={product} mode="hover" className="pv-card-pouch" />
      <span className="pv-card-name">{product.name}</span>
      {!compact && (
        <>
          {product.nameMl && (
            <span className="pv-card-ml" lang="ml">
              {product.nameMl}
            </span>
          )}
          {sizes && <span className="pv-card-meta">{sizes}</span>}
          {product.description && <span className="pv-card-tag">{product.description}</span>}
          <span className="pv-card-more">
            <span aria-hidden="true">◆</span> Discover the product
          </span>
        </>
      )}
    </Link>
  );
}
