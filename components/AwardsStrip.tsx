import { awardsContent } from "@/lib/content";
import Reveal from "./Reveal";

export default function AwardsStrip() {
  return (
    <section className="bg-surface py-[88px]">
      <Reveal>
        <span className="eyebrow mx-auto block text-center">Awards &amp; Recognition</span>
      </Reveal>
      <div
        tabIndex={0}
        role="region"
        aria-label="Awards and recognition, scroll horizontally for more"
        className="mx-auto mt-9 flex max-w-[1180px] gap-5 overflow-x-auto px-6 pb-2 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand sm:grid sm:grid-cols-2 sm:overflow-visible sm:focus-visible:outline-none lg:grid-cols-4"
      >
        {awardsContent.map((award) => (
          <div
            key={award.id}
            className="min-w-[220px] flex-shrink-0 rounded-md border border-line px-3.5 py-6 text-center sm:min-w-0"
          >
            <svg className="mx-auto mb-3 h-[46px] w-[46px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="9" r="6" fill={award.ribbonColor} />
              <path d="M8 14l-2 7 6-3 6 3-2-7" fill={award.ribbonShadeColor} />
            </svg>
            <strong className="block text-[14.5px]">{award.title}</strong>
            <span className="mt-1 block text-[12.5px] text-ink-soft">{award.issuer}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
