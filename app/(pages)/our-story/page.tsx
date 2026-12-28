import type { Metadata } from "next";
import AwardsStrip from "@/components/AwardsStrip";
import Commitments from "@/components/Commitments";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import StatsStrip from "@/components/StatsStrip";
import { storyContent, storyPageContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Story",
  description: storyPageContent.intro,
};

export default function OurStoryPage() {
  return (
    <main>
      <PageHero eyebrow={storyPageContent.eyebrow} title={storyPageContent.title} intro={storyPageContent.intro} />

      <Reveal className="pv-quote">
        <span className="pv-diamond" aria-hidden="true" />
        <blockquote>
          <p>&ldquo;{storyContent.quote}&rdquo;</p>
          <cite>{storyContent.citation}</cite>
        </blockquote>
      </Reveal>

      <StatsStrip />
      <Commitments title={storyPageContent.promiseTitle} />
      <AwardsStrip title={storyPageContent.awardsTitle} />
    </main>
  );
}
