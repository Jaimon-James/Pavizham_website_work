import Link from "next/link";
import Pouch from "./Pouch";
import { heroContent } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      {/* Grain-pattern backdrop. Swap for a photograph of paddy fields or
          product packaging by replacing this <svg> with a background image
          on the section — everything below is layout-independent of it. */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-50"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1180 620"
      >
        <defs>
          <pattern
            id="grainPattern"
            width="70"
            height="70"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(8)"
          >
            <line x1="0" y1="70" x2="18" y2="20" stroke="#2E6B3E" strokeWidth="1.4" opacity="0.18" />
            <ellipse cx="18" cy="20" rx="3.6" ry="6" fill="#C79A2E" opacity="0.22" transform="rotate(20 18 20)" />
            <ellipse cx="10" cy="40" rx="3" ry="5" fill="#2E6B3E" opacity="0.14" transform="rotate(20 10 40)" />
          </pattern>
        </defs>
        <rect width="1180" height="620" fill="url(#grainPattern)" />
      </svg>

      <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="[animation:fade-in-up_0.7s_ease_both]">
          <span className="eyebrow">{heroContent.eyebrow}</span>
          <h1 className="text-[clamp(2.4rem,5.4vw,4rem)]">
            {heroContent.headline[0]}
            <br />
            {heroContent.headline[1]}
          </h1>
          <p className="mt-5 max-w-[46ch] text-[17px] text-ink-soft">{heroContent.lede}</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link href={heroContent.primaryCta.href} className="btn btn-primary">
              {heroContent.primaryCta.label}
            </Link>
            <Link href={heroContent.secondaryCta.href} className="btn-text">
              {heroContent.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="relative flex min-h-[320px] items-center justify-center [animation:fade-in-up_0.7s_ease_both] [animation-delay:150ms]">
          {/* Illustrated placeholder pouches — see components/Pouch.tsx for
              how to swap this stack for real product photography. */}
          <div className="relative h-[300px] w-[280px]">
            <Pouch color="gold" seal="P" className="absolute left-0 top-10 -rotate-[9deg]" />
            <Pouch color="green" seal="P" className="absolute left-[88px] top-0 z-[2] rotate-[4deg]" />
            <Pouch
              color="red"
              seal="P"
              size="accent"
              className="absolute left-[118px] top-24 z-[1] rotate-[14deg] opacity-90"
            />
          </div>
          <div className="absolute -right-1.5 bottom-1.5 z-10 flex h-[104px] w-[104px] flex-col items-center justify-center rounded-full border-2 border-dashed border-gold bg-surface text-center font-display text-[19px] font-extrabold leading-[1.1] text-ink shadow-[0_24px_48px_-28px_rgba(30,42,24,0.4)]">
            {heroContent.badge.value}
            <span className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-ink-soft">
              {heroContent.badge.label}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
