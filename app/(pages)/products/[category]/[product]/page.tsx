import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PouchStage from "@/components/showcase/PouchStage";
import ProductCard from "@/components/ProductCard";
import { categoryHref, getCategory, getProduct, productFacts, productsIn, productSummary } from "@/lib/catalog";
import { productsContent, productsPageContent, type Product } from "@/lib/content";

export function generateStaticParams() {
  return productsContent.map((product) => ({ category: product.category, product: product.slug }));
}

export async function generateMetadata(props: PageProps<"/products/[category]/[product]">): Promise<Metadata> {
  const { category, product: slug } = await props.params;
  const product = getProduct(category, slug);
  if (!product) return {};
  const description = productSummary(product);

  return {
    title: product.name,
    description,
    openGraph: {
      title: product.name,
      description,
      ...(product.art.kind === "photo" ? { images: [product.art.src] } : {}),
    },
  };
}

/** Two short lines for the label to the right of the pack. */
function sideNote(product: Product): [string, string] {
  const sizes = product.sizes ?? [];
  if (sizes.length > 1) return ["Packs from", `${sizes[0]} to ${sizes[sizes.length - 1]}`];
  if (sizes.length === 1) return ["Pack size", sizes[0]];
  return ["Traditionally", "processed"];
}

// Product page: oversized name, the 3D pack pinned while it turns with the
// scroll, then description, facts and the rest of the category.
export default async function ProductPage(props: PageProps<"/products/[category]/[product]">) {
  const { category: categorySlug, product: slug } = await props.params;
  const product = getProduct(categorySlug, slug);
  const category = getCategory(categorySlug);
  if (!product || !category) notFound();

  const facts = productFacts(product);
  const others = productsIn(category.slug).filter((item) => item.id !== product.id);
  const words = product.name.split(" ");
  const titleSize = product.name.length > 18 ? "xl" : product.name.length > 10 ? "l" : undefined;
  const [noteTop, noteBottom] = sideNote(product);

  return (
    <main>
      <section className="pv-product-hero">
        <nav aria-label="Breadcrumb" className="pv-crumbs">
          <ol>
            <li>
              <Link href="/products">{productsPageContent.categoryEyebrow}</Link>
            </li>
            <li>
              <Link href={categoryHref(category)}>{category.name}</Link>
            </li>
          </ol>
        </nav>
        {product.nameMl && (
          <p className="pv-eyebrow pv-product-ml" lang="ml">
            {product.nameMl}
          </p>
        )}
        <h1 className="pv-product-title" data-size={titleSize}>
          {words.map((word, i) => (
            <span key={`${word}-${i}`}>
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>
        <div className="pv-product-stage">
          <div className="pv-product-sticky">
            <p className="pv-side pv-side-left">{category.name}</p>
            <PouchStage product={product} mode="scroll" className="pv-product-pouch" />
            <p className="pv-side pv-side-right">
              {noteTop}
              <br />
              {noteBottom}
            </p>
          </div>
        </div>
      </section>

      <section className="pv-details" aria-label={`About ${product.name}`}>
        <span className="pv-diamond" aria-hidden="true" />
        {product.description && (
          <>
            <p className="pv-desc">{product.description}</p>
            <span className="pv-diamond" aria-hidden="true" />
          </>
        )}
        {facts.length > 0 ? (
          <dl className="pv-facts">
            {facts.map((fact) => (
              <div key={fact.label} className="pv-fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="pv-note">{productsPageContent.detailsComingSoon}</p>
        )}
      </section>

      {others.length > 0 && (
        <section className="pv-others" aria-labelledby="others-title">
          <h2 id="others-title" className="pv-section-title">
            {productsPageContent.moreInCategoryTitle}
            <br />
            {category.name}
          </h2>
          <ul className="pv-others-row">
            {others.map((item) => (
              <li key={item.id}>
                <ProductCard product={item} compact />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
