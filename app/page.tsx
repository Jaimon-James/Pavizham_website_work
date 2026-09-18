import Hero from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";
import ProductGrid from "@/components/ProductGrid";
import Commitments from "@/components/Commitments";
import StoryQuote from "@/components/StoryQuote";
import WellnessTeaser from "@/components/WellnessTeaser";
import AwardsStrip from "@/components/AwardsStrip";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <main id="top" className="flex flex-1 flex-col">
      <Hero />
      <StatsStrip />
      <ProductGrid />
      <Commitments />
      <StoryQuote />
      <WellnessTeaser />
      <AwardsStrip />
      <Newsletter />
    </main>
  );
}
