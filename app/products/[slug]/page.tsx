import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { productsContent } from "@/lib/content";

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
    openGraph: { title: product.name, description: product.description },
  };
}

export default async function ProductPage(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params;
  const product = productsContent.find((item) => item.slug === slug);

  if (!product) notFound();

  return (
    <main className="mx-auto flex w-full max-w-[720px] flex-1 flex-col items-start gap-4 px-6 py-20">
      <Link href="/#products" className="btn-text">
        ← Back to Rice & Grains
      </Link>
      <h1 className="text-[clamp(2rem,4.5vw,3rem)]">{product.name}</h1>
      <p className="max-w-[60ch] text-lg text-ink-soft">{product.description}</p>
      <p className="text-sm text-ink-soft">
        Full product details, sizing and nutrition information are coming soon.
      </p>
    </main>
  );
}
