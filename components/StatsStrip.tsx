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
    <Reveal className="pv-stat" onVisible={startCount}>
      <strong>
        {stat.animate ? count : stat.value}
        {stat.suffix ?? ""}
      </strong>
      <span>{stat.label}</span>
    </Reveal>
  );
}

// Key numbers in a ruled row; animated ones count up when scrolled into view.
export default function StatsStrip() {
  return (
    <section className="pv-stats" aria-label="Pavizham in numbers">
      {statsContent.map((stat) => (
        <StatTile key={stat.id} stat={stat} />
      ))}
    </section>
  );
}
