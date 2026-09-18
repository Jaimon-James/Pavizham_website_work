import { storyContent } from "@/lib/content";
import Reveal from "./Reveal";

export default function StoryQuote() {
  return (
    <section id="story" className="bg-surface py-[88px]">
      <Reveal className="mx-auto max-w-[760px] px-6 text-center">
        <div
          aria-hidden="true"
          className="mx-auto mb-[26px] flex h-[76px] w-[76px] items-center justify-center rounded-full border-2 border-gold bg-sage font-display text-[28px] font-black text-brand-dark"
        >
          {storyContent.avatarLabel}
        </div>
        <blockquote className="m-0">
          <p className="font-display text-[clamp(1.4rem,3.4vw,2.05rem)] font-bold leading-[1.25] tracking-[-0.005em] text-ink">
            &ldquo;{storyContent.quote}&rdquo;
          </p>
          <cite className="mt-[22px] block text-[13.5px] font-bold not-italic uppercase tracking-[0.04em] text-ink-soft">
            {storyContent.citation}
          </cite>
        </blockquote>
      </Reveal>
    </section>
  );
}
