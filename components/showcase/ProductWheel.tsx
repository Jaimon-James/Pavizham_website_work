"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/content";
import type { WheelControls } from "./wheel-engine";

const pad = (n: number) => String(n).padStart(2, "0");
const RING_R = 405;

// Full-screen homepage showcase: the products ride a wheel in front of a plum
// dome with rotating lettering. The motion and 3D live in wheel-engine.ts and
// pouch-renderer.ts (loaded after the page shows); this component only owns
// the markup, which stays real links and buttons for keyboard and screen
// reader users.
export default function ProductWheel({
  products,
  heading,
  ringText,
  hint,
}: {
  products: Product[];
  heading: string;
  ringText: string;
  hint: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const ringRef = useRef<SVGSVGElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const controls = useRef<WheelControls | null>(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let engine: WheelControls | null = null;
    (async () => {
      const [{ startWheel }, { loadPouchSource }] = await Promise.all([
        import("./wheel-engine"),
        import("./pouch-renderer"),
      ]);
      const section = sectionRef.current;
      if (cancelled || !section) return;
      engine = startWheel({
        section,
        items: itemRefs.current.filter((el): el is HTMLAnchorElement => !!el),
        canvases: canvasRefs.current.filter((el): el is HTMLCanvasElement => !!el),
        ring: ringRef.current,
        pill: pillRef.current,
        sources: products.map((p) => loadPouchSource(p, section)),
        onActiveChange: setActive,
        onReady: () => setReady(true),
      });
      controls.current = engine;
    })();
    return () => {
      cancelled = true;
      engine?.destroy();
      controls.current = null;
    };
  }, [products]);

  const current = products[active];

  return (
    <section
      ref={sectionRef}
      className="pv-wheel"
      data-ready={ready}
      aria-roledescription="carousel"
      aria-label="Pavizham products"
    >
      <h1 className="sr-only">{heading}</h1>

      <div className="pv-dome" aria-hidden="true">
        <svg ref={ringRef} className="pv-ring" viewBox="0 0 1000 1000">
          <defs>
            <path
              id="pv-ring-path"
              d={`M 500 500 m -${RING_R} 0 a ${RING_R} ${RING_R} 0 1 1 ${RING_R * 2} 0 a ${RING_R} ${RING_R} 0 1 1 -${RING_R * 2} 0`}
            />
          </defs>
          <text>
            <textPath href="#pv-ring-path" textLength={Math.floor(2 * Math.PI * RING_R) - 6} lengthAdjust="spacing">
              {ringText}
            </textPath>
          </text>
        </svg>
      </div>

      {products.map((p, i) => (
        <Link
          key={p.id}
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
          href={`/products/${p.slug}`}
          className="pv-wheel-item"
          data-wheel-item={i}
          draggable={false}
          aria-current={i === active ? "true" : undefined}
        >
          <canvas
            ref={(el) => {
              canvasRefs.current[i] = el;
            }}
            className="pv-wheel-canvas"
            aria-hidden="true"
          />
          <span className="sr-only">{p.name}</span>
        </Link>
      ))}

      <div ref={pillRef} className="pv-cursor-pill" aria-hidden="true">
        <span>◆</span> Discover the product
      </div>

      <div className="pv-caption pv-on-plum" data-no-drag>
        <button
          type="button"
          className="pv-round-btn"
          aria-label="Previous product"
          onClick={() => controls.current?.step(-1)}
        >
          ←
        </button>
        <div className="pv-caption-text">
          <p className="pv-counter">
            {pad(active + 1)} / {pad(products.length)}
          </p>
          <div aria-live="polite">
            <p key={current.id} className="pv-caption-name">
              {current.name}
              {current.nameMl && (
                <span className="pv-caption-ml" lang="ml">
                  {current.nameMl}
                </span>
              )}
            </p>
          </div>
          <p className="pv-caption-tag">{current.tagline ?? current.description}</p>
          <Link href={`/products/${current.slug}`} className="pv-caption-link">
            <span aria-hidden="true">◆</span> Discover the product
          </Link>
        </div>
        <button
          type="button"
          className="pv-round-btn"
          aria-label="Next product"
          onClick={() => controls.current?.step(1)}
        >
          →
        </button>
      </div>

      <p className="pv-hint" aria-hidden="true">
        {hint}
      </p>
    </section>
  );
}
