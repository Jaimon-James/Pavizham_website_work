"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Fades + slides children up into view the first time they cross the
// viewport, matching the ".reveal" behavior in docs/design-reference.html.
// Skips straight to the visible state for prefers-reduced-motion. Use this
// for every section below the hero instead of duplicating scroll logic.
export default function Reveal({
  children,
  className = "",
  onVisible,
}: {
  children: ReactNode;
  className?: string;
  onVisible?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = () => {
      setVisible(true);
      onVisible?.();
    };
    if (reduceMotion || !el || !("IntersectionObserver" in window)) {
      reveal();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal();
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
    // Intentionally run once: re-observing on every onVisible identity
    // change would re-trigger the observer setup for no benefit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[22px]"
      } ${className}`}
    >
      {children}
    </div>
  );
}
