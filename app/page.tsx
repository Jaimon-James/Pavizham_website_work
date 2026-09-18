import Hero from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";

export default function Home() {
  return (
    <main id="top" className="flex flex-1 flex-col">
      <Hero />
      <StatsStrip />
    </main>
  );
}
