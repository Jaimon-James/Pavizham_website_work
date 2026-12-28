"use client";

import { useEffect, useRef } from "react";
import type { Product } from "@/lib/content";

// One 3D pouch in its own canvas, sized by the wrapper's CSS.
//   mode "scroll": product-page hero; turns as the page scrolls, sways gently
//                  and leans toward the mouse.
//   mode "hover":  product cards; rests at an angle and turns to face you
//                  when its card (nearest link) is hovered or focused.
export default function PouchStage({
  product,
  mode,
  className,
}: {
  product: Product;
  mode: "scroll" | "hover";
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};
    (async () => {
      const mod = await import("./pouch-renderer");
      const wrap = wrapRef.current;
      const canvas = canvasRef.current;
      if (cancelled || !wrap || !canvas) return;
      const renderer = mod.acquirePouchRenderer();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      let source: Awaited<ReturnType<typeof mod.loadPouchSource>> | null = null;
      let dirty = true;
      let visible = true;
      let hovered = false;
      let raf = 0;
      let last = performance.now();
      let rx = mode === "hover" ? 3 : 0;
      let ry = mode === "hover" ? -18 : 0;
      const pointer = { x: 0, y: 0 };

      const size = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.round(canvas.clientWidth * dpr);
        const h = Math.round(canvas.clientHeight * dpr);
        if (w && h && (canvas.width !== w || canvas.height !== h)) {
          canvas.width = w;
          canvas.height = h;
          dirty = true;
          wake();
        }
      };

      const tick = (now: number) => {
        raf = 0;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const time = now / 1000;
        let tx: number;
        let ty: number;
        if (mode === "scroll") {
          const rect = wrap.getBoundingClientRect();
          const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
          ty = reduce ? 0 : Math.sin(progress * Math.PI * 2.4 - 1.2) * 34 + Math.sin(time * 0.6) * 4;
          tx = reduce ? 0 : Math.sin(time * 0.45) * 2.5 + (progress - 0.5) * 6;
          if (finePointer && !reduce) {
            ty += pointer.x * 16;
            tx += pointer.y * 8;
          }
          wrap.style.rotate = reduce ? "" : `${(Math.sin(progress * Math.PI * 1.6) * -4).toFixed(2)}deg`;
        } else {
          // With reduced motion the pouch keeps its resting angle on hover.
          const turned = hovered && !reduce;
          ty = turned ? 10 : -18;
          tx = turned ? -2 : 3;
        }
        const k = 1 - Math.exp(-dt * (mode === "hover" ? 7 : 5));
        const prevX = rx;
        const prevY = ry;
        rx += (tx - rx) * k;
        ry += (ty - ry) * k;
        const changed = Math.abs(rx - prevX) > 0.02 || Math.abs(ry - prevY) > 0.02;
        if (source && (changed || dirty)) {
          dirty = false;
          if (!renderer || !renderer.draw(source.id, canvas, rx, ry)) mod.drawFlat(source, canvas, ry);
        }
        const settled = mode === "hover" && !changed && !dirty;
        if (visible && !settled) raf = requestAnimationFrame(tick);
      };
      function wake() {
        if (!raf && visible) {
          last = performance.now();
          raf = requestAnimationFrame(tick);
        }
      }

      mod.loadPouchSource(product, wrap).then(
        (s) => {
          if (cancelled) return;
          source = s;
          renderer?.add(s);
          dirty = true;
          wrap.dataset.ready = "true";
          wake();
        },
        () => undefined,
      );

      const ro = new ResizeObserver(size);
      ro.observe(canvas);
      size();
      const io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible) wake();
        },
        { rootMargin: "120px" },
      );
      io.observe(wrap);

      const hoverRoot = wrap.closest("a") ?? wrap;
      const enter = () => {
        hovered = true;
        wake();
      };
      const leave = () => {
        hovered = false;
        wake();
      };
      const onPointer = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      };
      if (mode === "hover") {
        hoverRoot.addEventListener("pointerenter", enter);
        hoverRoot.addEventListener("pointerleave", leave);
        hoverRoot.addEventListener("focusin", enter);
        hoverRoot.addEventListener("focusout", leave);
      } else {
        window.addEventListener("pointermove", onPointer, { passive: true });
      }
      wake();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        hoverRoot.removeEventListener("pointerenter", enter);
        hoverRoot.removeEventListener("pointerleave", leave);
        hoverRoot.removeEventListener("focusin", enter);
        hoverRoot.removeEventListener("focusout", leave);
        window.removeEventListener("pointermove", onPointer);
        if (renderer) mod.releasePouchRenderer();
      };
    })();
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [product, mode]);

  return (
    <div ref={wrapRef} className={className}>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
