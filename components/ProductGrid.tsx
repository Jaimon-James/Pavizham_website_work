import Link from "next/link";
import Pouch from "./Pouch";
import Reveal from "./Reveal";
import { productsContent, productsSectionHead, type CardTint } from "@/lib/content";

const tints: CardTint[] = ["sage", "sand", "clay"];
const tintClass: Record<CardTint, string> = {
  sage: "bg-sage",
  sand: "bg-sand",
  clay: "bg-clay",
};

export default function ProductGrid() {
  return (
    <section id="products" className="py-16 sm:py-[88px]">
      <div className="mx-auto max-w-[1180px] px-6">
        <Reveal className="mx-auto mb-10 max-w-[640px] text-center">
          <span className="eyebrow">{productsSectionHead.eyebrow}</span>
          <h2 className="text-[clamp(1.9rem,4vw,2.8rem)]">{productsSectionHead.title}</h2>
          <p className="mt-3.5 text-base text-ink-soft">{productsSectionHead.body}</p>
        </Reveal>
      </div>

      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-[22px] px-6 sm:grid-cols-2 lg:grid-cols-3">
        {productsContent.map((product, index) => (
          <Reveal
            key={product.id}
            className={`flex flex-col gap-[18px] rounded-lg border border-line p-6 pb-[26px] transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-28px_rgba(30,42,24,0.4)] ${tintClass[tints[index % tints.length]]}`}
          >
            <Pouch color={product.pouchColor} seal={product.seal} size="card" className="self-start" />
            <h3 className="mt-0.5 text-[1.35rem]">{product.name}</h3>
            <p className="flex-1 text-[14.5px] text-ink-soft">{product.description}</p>
            <Link href={`/products/${product.slug}`} className="btn-text self-start">
              Discover →
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
