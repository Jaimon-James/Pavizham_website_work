import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PouchStage from "@/components/showcase/PouchStage";
import ProductCard from "@/components/ProductCard";
import { productsContent, productsPageContent } from "@/lib/content";

export function generateStaticParams() {
  return productsContent.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata(props: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const product = productsContent.find((item) => item.slug === slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      ...(product.art.kind === "photo" ? { images: [product.art.src] } : {}),
    },
  };
}

// Product page: oversized name, the 3D pack pinned while it turns with the
// scroll, then description, facts and the other products.
export default async function ProductPage(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params;
  const product = productsContent.find((item) => item.slug === slug);
  if (!product) notFound();

  const others = productsContent.filter((item) => item.id !== product.id);
  const words = product.name.split(" ");

  return (
    <main>
      <section className="pv-product-hero">
        {product.nameMl ? (
          <p className="pv-eyebrow" lang="ml">
            {product.nameMl}
          </p>
        ) : (
          <p className="pv-eyebrow">{product.category}</p>
        )}
        <h1 className="pv-product-title" data-long={product.name.length > 10}>
          {words.map((word, i) => (
            <span key={`${word}-${i}`}>
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>
        <div className="pv-product-stage">
          <div className="pv-product-sticky">
            <p className="pv-side pv-side-left">{product.category}</p>
            <PouchStage product={product} mode="scroll" className="pv-product-pouch" />
            <p className="pv-side pv-side-right">
              {product.sideNote[0]}
              <br />
              {product.sideNote[1]}
            </p>
          </div>
        </div>
      </section>

      <section className="pv-details" aria-label={`About ${product.name}`}>
        <span className="pv-diamond" aria-hidden="true" />
        <p className="pv-desc">{product.description}</p>
        <span className="pv-diamond" aria-hidden="true" />
        {product.facts ? (
          <dl className="pv-facts">
            {product.facts.map((fact) => (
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

      <section className="pv-others" aria-labelledby="others-title">
        <h2 id="others-title" className="pv-section-title">
          {productsPageContent.otherProductsTitle[0]}
          <br />
          {productsPageContent.otherProductsTitle[1]}
        </h2>
        <ul className="pv-others-row">
          {others.map((item) => (
            <li key={item.id}>
              <ProductCard product={item} compact />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
