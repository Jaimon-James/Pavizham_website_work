import { awardsContent } from "@/lib/content";
import Reveal from "./Reveal";

// Awards as cards with a ribbon mark.
export default function AwardsStrip({ title }: { title: string }) {
  return (
    <section id="awards" className="pv-awards scroll-mt-24" aria-labelledby="awards-title">
      <h2 id="awards-title" className="pv-section-title">
        {title}
      </h2>
      <ul className="pv-awards-list">
        {awardsContent.map((award) => (
          <li key={award.id}>
            <Reveal className="pv-award">
              <svg className="mx-auto h-[52px] w-[52px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="9" r="6" fill={award.ribbonColor} />
                <path d="M8 14l-2 7 6-3 6 3-2-7" fill={award.ribbonShadeColor} />
              </svg>
              <strong>{award.title}</strong>
              <span>{award.issuer}</span>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
