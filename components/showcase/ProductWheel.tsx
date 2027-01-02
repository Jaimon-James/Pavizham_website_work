"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Product } from "@/lib/content";
import { packSizesLine, productHref, productSummary } from "@/lib/catalog";
import type { WheelControls } from "./wheel-engine";

export type WheelCategory = {
  slug: string;
  name: string;
  shortName: string;
  products: Product[];
};

const pad = (n: number) => String(n).padStart(2, "0");
const RING_R = 405;

// The chosen category lives in the URL hash (/#white-rice), so Back from a
// product page returns to the same category. replaceState does not fire
// "hashchange", so setCategoryHash tells the subscribers itself.
const hashListeners = new Set<() => void>();
function subscribeHash(listener: () => void) {
  hashListeners.add(listener);
  window.addEventListener("hashchange", listener);
  return () => {
    hashListeners.delete(listener);
    window.removeEventListener("hashchange", listener);
  };
}
const readHash = () => decodeURIComponent(window.location.hash.slice(1));
const readServerHash = () => "";
function setCategoryHash(slug: string) {
  window.history.replaceState(null, "", `#${slug}`);
  hashListeners.forEach((listener) => listener());
}

// Full-screen homepage showcase: one category's products ride a wheel in
// front of a dark green dome with rotating lettering; the buttons along the top
// switch category. The motion and 3D live in wheel-engine.ts and
// pouch-renderer.ts (loaded after the page shows); this component only owns
// the markup, which stays real links and buttons for keyboard and screen
// reader users.
export default function ProductWheel({
  categories,
  heading,
  ringText,
  hint,
  categoriesLabel,
}: {
  categories: WheelCategory[];
  heading: string;
  ringText: string;
  hint: string;
  categoriesLabel: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const ringRef = useRef<SVGSVGElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const controls = useRef<WheelControls | null>(null);
  const [ready, setReady] = useState(false);

  const hash = useSyncExternalStore(subscribeHash, readHash, readServerHash);
  const category = categories.find((c) => c.slug === hash) ?? categories[0];
  const products = category.products;

  // The front product, remembered per category so switching starts at 01.
  const [activeState, setActiveState] = useState({ slug: category.slug, index: 0 });
  const active = activeState.slug === category.slug ? Math.min(activeState.index, products.length - 1) : 0;

  useEffect(() => {
    let cancelled = false;
    let engine: WheelControls | null = null;
    const slug = category.slug;
    (async () => {
      const [{ startWheel }, { loadPouchSource }] = await Promise.all([
        import("./wheel-engine"),
        import("./pouch-renderer"),
      ]);
      const section = sectionRef.current;
      if (cancelled || !section) return;
      const count = products.length;
      engine = startWheel({
        section,
        items: itemRefs.current.slice(0, count).filter((el): el is HTMLAnchorElement => !!el),
        canvases: canvasRefs.current.slice(0, count).filter((el): el is HTMLCanvasElement => !!el),
        ring: ringRef.current,
        pill: pillRef.current,
        sources: products.map((p) => loadPouchSource(p, section)),
        onActiveChange: (index) => setActiveState({ slug, index }),
        onReady: () => setReady(true),
      });
      controls.current = engine;
    })();
    return () => {
      cancelled = true;
      engine?.destroy();
      controls.current = null;
    };
  }, [category.slug, products]);

  // Keep the chosen category's button in view when the row scrolls (phones).
  useEffect(() => {
    const row = tabsRef.current;
    const button = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !button) return;
    const left = button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2;
    row.scrollTo({ left, behavior: "smooth" });
  }, [category.slug]);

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

      <div ref={tabsRef} className="pv-wheel-tabs" role="group" aria-label={categoriesLabel} data-no-drag>
        {categories.map((c) => (
          <button
            key={c.slug}
            type="button"
            className="pv-wheel-tab"
            aria-pressed={c.slug === category.slug}
            onClick={() => {
              if (c.slug !== category.slug) setCategoryHash(c.slug);
            }}
          >
            {c.shortName}
          </button>
        ))}
      </div>

      {products.map((p, i) => (
        <Link
          key={p.id}
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
          href={productHref(p)}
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

      <div className="pv-caption pv-on-dark" data-no-drag>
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
          <p className="pv-caption-tag">{packSizesLine(current) ?? productSummary(current)}</p>
          <Link href={productHref(current)} className="pv-caption-link">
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
