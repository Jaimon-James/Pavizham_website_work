import Link from "next/link";
import Pouch from "./Pouch";
import Reveal from "./Reveal";
import SectionHead from "./ui/SectionHead";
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
        <Reveal>
          <SectionHead
            eyebrow={productsSectionHead.eyebrow}
            title={productsSectionHead.title}
            body={productsSectionHead.body}
            className="mb-10"
          />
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
