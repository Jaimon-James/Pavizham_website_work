import Link from "next/link";
import { wellnessContent } from "@/lib/content";
import Reveal from "./Reveal";

export default function WellnessTeaser() {
  return (
    <section id="wellness" className="py-[88px]">
      <Reveal className="mx-auto grid max-w-[920px] grid-cols-1 items-center gap-[30px] px-6 text-center sm:grid-cols-[auto_1fr] sm:text-left">
        <div
          aria-hidden="true"
          className="mx-auto flex h-[104px] w-[104px] flex-shrink-0 items-center justify-center rounded-full bg-sand sm:mx-0"
        >
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#B1552E" strokeWidth="1.5">
            <path d="M12 3c3 3 5 6 5 9a5 5 0 0 1-10 0c0-3 2-6 5-9z" />
          </svg>
        </div>
        <div>
          <span className="eyebrow">{wellnessContent.eyebrow}</span>
          <h3 className="mt-1.5 text-[clamp(1.5rem,3.4vw,2rem)]">{wellnessContent.title}</h3>
          <p className="mt-3 max-w-[60ch] text-ink-soft">{wellnessContent.body}</p>
          <Link href={wellnessContent.ctaHref} className="btn-text mt-3.5 inline-block">
            {wellnessContent.ctaLabel}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
