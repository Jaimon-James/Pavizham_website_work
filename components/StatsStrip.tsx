"use client";

import { useState } from "react";
import { statsContent, type Stat } from "@/lib/content";
import Reveal from "./Reveal";

function StatTile({ stat }: { stat: Stat }) {
  const [count, setCount] = useState(0);

  const startCount = () => {
    if (!stat.animate) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setCount(stat.value);
      return;
    }
    let start: number | null = null;
    const duration = 1100;
    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * stat.value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  return (
    <Reveal
      className="rounded-md border border-line bg-surface px-[18px] py-[22px] text-center"
      onVisible={startCount}
    >
      <strong className="block font-display text-[2.4rem] font-extrabold text-brand [font-variant-numeric:tabular-nums]">
        {stat.animate ? count : stat.value}
        {stat.suffix ?? ""}
      </strong>
      <span className="mt-1 block text-[12.5px] font-semibold text-ink-soft">{stat.label}</span>
    </Reveal>
  );
}

export default function StatsStrip() {
  return (
    <section className="mx-auto grid max-w-[1180px] grid-cols-2 gap-5 px-6 pb-2 sm:grid-cols-4">
      {statsContent.map((stat) => (
        <StatTile key={stat.id} stat={stat} />
      ))}
    </section>
  );
}
