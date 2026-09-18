import Hero from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";
import ProductGrid from "@/components/ProductGrid";

export default function Home() {
  return (
    <main id="top" className="flex flex-1 flex-col">
      <Hero />
      <StatsStrip />
      <ProductGrid />
    </main>
  );
}
