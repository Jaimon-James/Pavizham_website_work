import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PouchStage from "@/components/showcase/PouchStage";
import { categoryHref, getCategory } from "@/lib/catalog";
import { commitmentsContent, productsContent, wellnessContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Wellness",
  description: wellnessContent.body,
};

export default function WellnessPage() {
  const product = productsContent.find((p) => p.slug === wellnessContent.productSlug);
  const category = getCategory(wellnessContent.categorySlug);
  if (!product || !category) notFound();
  const tradition = commitmentsContent.find((c) => c.id === "wellness");

  return (
    <main>
      <PageHero eyebrow={wellnessContent.eyebrow} title="Wellness" />

      <section className="pv-feature" aria-labelledby="wellness-feature-title">
        <PouchStage product={product} mode="scroll" className="pv-feature-pouch" />
        <Reveal>
          <p className="pv-eyebrow">{category.name}</p>
          <h2 id="wellness-feature-title">{wellnessContent.title}</h2>
          <p>{wellnessContent.body}</p>
          <div className="pv-feature-actions">
            <Link href={categoryHref(category)} className="pv-btn">
              <span aria-hidden="true">◆</span> {wellnessContent.productCtaLabel}
            </Link>
            {wellnessContent.articleHref !== "#" && (
              <Link href={wellnessContent.articleHref} className="pv-btn pv-btn-outline">
                {wellnessContent.articleCtaLabel}
              </Link>
            )}
          </div>
        </Reveal>
      </section>

      {tradition && (
        <section className="pv-band pv-on-dark" aria-labelledby="tradition-title">
          <Reveal className="pv-band-text">
            <h2 id="tradition-title">{tradition.title}</h2>
            <p>{tradition.body}</p>
          </Reveal>
        </section>
      )}
    </main>
  );
}
