// Drives the homepage product wheel: products ride round a large circle whose
// centre sits below the screen, so the active one stands at the top and its
// neighbours tilt away down either side. Mouse wheel, drag/swipe, arrow keys
// and the caption buttons all move one target value; the wheel eases toward
// it, and the speed of that movement makes each pouch swing (a damped spring
// on its 3D turn) and blur, like it has weight.
import {
  CANVAS_ASPECT,
  acquirePouchRenderer,
  drawFlat,
  releasePouchRenderer,
  type PouchSource,
} from "./pouch-renderer";

export type WheelEngineOptions = {
  section: HTMLElement;
  items: HTMLElement[];
  canvases: HTMLCanvasElement[];
  ring: SVGElement | null;
  pill: HTMLElement | null;
  sources: Promise<PouchSource>[];
  onActiveChange: (index: number) => void;
  onReady: () => void;
};

export type WheelControls = {
  step: (delta: number) => void;
  goTo: (index: number) => void;
  destroy: () => void;
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const mod = (v: number, n: number) => ((v % n) + n) % n;

export function startWheel(opts: WheelEngineOptions): WheelControls {
  const { section, items, canvases, ring, pill } = opts;
  const N = items.length;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const renderer = acquirePouchRenderer();
  const loaded: (PouchSource | null)[] = items.map(() => null);

  let p = reduce ? 0 : -2.6; // current position (in products)
  let t = 0; // target position
  let vel = 0;
  let active = 0;
  let started = false;
  let introDone = reduce;
  let raf = 0;
  let last = performance.now();
  const turn = items.map(() => ({ a: 0, v: 0 }));
  const lastDrawn = items.map(() => ({ x: NaN, y: NaN }));
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };

  // ---- Layout -----------------------------------------------------------
  let L = layout();
  function layout() {
    const vw = section.clientWidth;
    const vh = section.clientHeight;
    const mobile = vw < 760;
    const itemH = mobile ? Math.min(vh * 0.52, vw * 1.2) : clamp(vh * 0.58, 300, 600);
    const itemW = itemH * CANVAS_ASPECT;
    const spacing = mobile ? vw * 0.62 : clamp(vw * 0.235, 250, 440);
    const R = mobile ? vw * 2.6 : vw * 1.35;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    return {
      vw,
      vh,
      itemW,
      itemH,
      spacing,
      R,
      step: spacing / R,
      cx: vw / 2,
      cy: mobile ? vh * 0.44 : vh * 0.5,
      dpr,
    };
  }
  function applyLayout() {
    L = layout();
    section.style.setProperty("--item-w", `${L.itemW}px`);
    section.style.setProperty("--item-h", `${L.itemH}px`);
    const cw = Math.round(L.itemW * L.dpr);
    const ch = Math.round(L.itemH * L.dpr);
    canvases.forEach((c, i) => {
      if (c.width !== cw || c.height !== ch) {
        c.width = cw;
        c.height = ch;
        lastDrawn[i].x = NaN;
      }
    });
  }
  applyLayout();

  // ---- Artwork ----------------------------------------------------------
  let pending = opts.sources.length;
  const markLoaded = () => {
    pending--;
    if (pending <= 0) begin();
  };
  opts.sources.forEach((promise, i) =>
    promise.then(
      (source) => {
        loaded[i] = source;
        renderer?.add(source);
        lastDrawn[i].x = NaN;
        markLoaded();
      },
      markLoaded,
    ),
  );
  const fallbackStart = window.setTimeout(begin, 3500);
  function begin() {
    if (started) return;
    started = true;
    window.clearTimeout(fallbackStart);
    opts.onReady();
  }

  // Pouches fade out before they reach the point where the loop wraps round
  // (half the wheel away), so in a short wheel of three or four products none
  // is seen jumping from one end to the other. Resting neighbours stay opaque.
  const edge = Math.min(3.1, N / 2);
  const fadeW = Math.max(0.2, Math.min(0.6, edge - Math.floor((N - 1) / 2)));

  const offsetOf = (i: number) => {
    let o = mod(i - p, N);
    if (o > N / 2) o -= N;
    return o;
  };
  const nearestTarget = (i: number) => i + N * Math.round((t - i) / N);

  // ---- Frame loop -------------------------------------------------------
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const time = now / 1000;
    const prev = p;
    if (started) {
      const ease = dragging ? 16 : reduce ? 9 : 4.6;
      p += (t - p) * (1 - Math.exp(-dt * ease));
      if (Math.abs(t - p) < 0.0004) p = t;
    }
    const instant = dt > 0 ? (p - prev) / dt : 0;
    vel += (instant - vel) * (1 - Math.exp(-dt * 12));
    pointer.sx += (pointer.x - pointer.sx) * (1 - Math.exp(-dt * 5));
    pointer.sy += (pointer.y - pointer.sy) * (1 - Math.exp(-dt * 5));

    // During the opening spin the caption follows the destination, so it
    // does not flick through every product on the way in.
    if (!introDone && started && Math.abs(t - p) < 0.5) introDone = true;
    const nowActive = mod(Math.round(introDone ? p : t), N);
    if (nowActive !== active) {
      active = nowActive;
      opts.onActiveChange(active);
    }
    if (ring) ring.style.transform = `rotate(${(-p * L.step * 180) / Math.PI}deg)`;

    for (let i = 0; i < N; i++) {
      const el = items[i];
      const o = offsetOf(i);
      const ao = Math.abs(o);
      const ang = o * L.step;
      const x = L.cx + L.R * Math.sin(ang);
      const y = L.cy + L.R * (1 - Math.cos(ang));
      const s = 0.6 + 0.4 * Math.exp(-(o * o) / 1.15);
      const bob = reduce ? 0 : Math.sin(time * 1.1 + i * 2.1) * 5 * s;
      const rz = (ang * 180) / Math.PI * 0.85 + (reduce ? 0 : Math.sin(time * 0.8 + i * 1.3) * 1.1);
      const opacity = started ? clamp((edge - ao) / fadeW, 0, 1) : 0;
      const blur = reduce ? 0 : Math.min(7, ao * 1.5 + Math.abs(vel) * 0.8);
      el.style.transform = `translate3d(${x - L.itemW / 2}px, ${y - L.itemH / 2 + bob}px, 0) rotate(${rz.toFixed(2)}deg) scale(${s.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : "none";
      el.style.zIndex = String(100 - Math.round(ao * 10));
      el.style.visibility = opacity > 0 ? "visible" : "hidden";

      // 3D turn: a damped spring chasing the wheel's speed, plus a slow sway
      // and (on desktop) a lean toward the mouse for the front pouch.
      const st = turn[i];
      const target = reduce ? 0 : clamp(vel * 24, -55, 55);
      st.v += (110 * (target - st.a) - 8.5 * st.v) * dt;
      st.a += st.v * dt;
      const near = Math.exp(-(o * o) / 0.45);
      let ry = st.a + (reduce ? 0 : Math.sin(time * 0.65 + i * 1.9) * 8);
      let rx = reduce ? 0 : Math.sin(time * 0.5 + i * 0.8) * 3;
      if (finePointer && !reduce) {
        ry += pointer.sx * 20 * near;
        rx += pointer.sy * 9 * near;
      }
      ry = clamp(ry, -62, 62);
      const source = loaded[i];
      if (!source || opacity <= 0) continue;
      const d = lastDrawn[i];
      if (Math.abs(d.x - rx) < 0.04 && Math.abs(d.y - ry) < 0.04) continue;
      d.x = rx;
      d.y = ry;
      if (!renderer || !renderer.draw(source.id, canvases[i], rx, ry)) drawFlat(source, canvases[i], ry);
    }
  }
  raf = requestAnimationFrame(frame);

  // ---- Input ------------------------------------------------------------
  let wheelTimer = 0;
  let wheelDir = 1;
  const onWheel = (e: WheelEvent) => {
    if (!started) return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? L.vh : 1;
    const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * unit;
    if (!d) return;
    wheelDir = Math.sign(d);
    t = clamp(t + d / 260, p - 3, p + 3);
    window.clearTimeout(wheelTimer);
    wheelTimer = window.setTimeout(() => {
      t = wheelDir > 0 ? Math.ceil(t - 0.08) : Math.floor(t + 0.08);
    }, 140);
  };

  let dragging = false;
  let moved = false;
  let justDragged = false;
  let startX = 0;
  let startT = 0;
  let lastX = 0;
  let lastTime = 0;
  let dragVel = 0;
  let pointerId = -1;
  const onPointerDown = (e: PointerEvent) => {
    if (!started || e.button !== 0) return;
    if ((e.target as Element).closest("[data-no-drag]")) return;
    dragging = true;
    moved = false;
    startX = lastX = e.clientX;
    lastTime = e.timeStamp;
    startT = t;
    dragVel = 0;
    pointerId = e.pointerId;
  };
  const onPointerMove = (e: PointerEvent) => {
    if (finePointer) {
      pointer.x = clamp((e.clientX / L.vw) * 2 - 1, -1, 1);
      pointer.y = clamp((e.clientY / L.vh) * 2 - 1, -1, 1);
      if (pill) {
        const item = (e.target as Element).closest?.("[data-wheel-item]");
        const show = !!item && !dragging && Number(item.getAttribute("data-wheel-item")) === active;
        pill.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        pill.dataset.show = show ? "true" : "false";
      }
    }
    if (!dragging || e.pointerId !== pointerId) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 6) {
      moved = true;
      section.setPointerCapture?.(pointerId);
      section.dataset.dragging = "true";
    }
    if (!moved) return;
    t = startT - dx / L.spacing;
    const span = e.timeStamp - lastTime;
    if (span > 0) dragVel = dragVel * 0.75 + ((e.clientX - lastX) / span) * 0.25;
    lastX = e.clientX;
    lastTime = e.timeStamp;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (!dragging || e.pointerId !== pointerId) return;
    dragging = false;
    delete section.dataset.dragging;
    if (moved) {
      const fling = clamp((-dragVel * 1000 * 0.16) / L.spacing, -3, 3);
      t = Math.round(t + fling);
      justDragged = true;
      window.setTimeout(() => (justDragged = false), 0);
    }
  };
  const onClickCapture = (e: MouseEvent) => {
    if (justDragged) {
      e.preventDefault();
      e.stopPropagation();
      justDragged = false;
    }
  };
  const onKey = (e: KeyboardEvent) => {
    if (!started || document.documentElement.dataset.menu === "open") return;
    const tag = (e.target as HTMLElement).tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else return;
    e.preventDefault();
  };
  const itemHandlers = items.map((el, i) => {
    const onClick = (e: MouseEvent) => {
      if (Math.abs(offsetOf(i)) > 0.5) {
        e.preventDefault();
        t = nearestTarget(i);
      }
    };
    const onFocus = () => {
      if (Math.abs(offsetOf(i)) > 0.5) t = nearestTarget(i);
    };
    el.addEventListener("click", onClick);
    el.addEventListener("focus", onFocus);
    return { el, onClick, onFocus };
  });
  const onResize = () => applyLayout();
  const onLeave = () => {
    pointer.x = pointer.y = 0;
    if (pill) pill.dataset.show = "false";
  };

  section.addEventListener("wheel", onWheel, { passive: false });
  section.addEventListener("pointerdown", onPointerDown);
  section.addEventListener("pointerleave", onLeave);
  section.addEventListener("click", onClickCapture, true);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);
  window.addEventListener("keydown", onKey);
  window.addEventListener("resize", onResize);

  function step(delta: number) {
    t = Math.round(t) + delta;
  }

  return {
    step,
    goTo: (i: number) => {
      t = nearestTarget(i);
    },
    destroy: () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(wheelTimer);
      window.clearTimeout(fallbackStart);
      section.removeEventListener("wheel", onWheel);
      section.removeEventListener("pointerdown", onPointerDown);
      section.removeEventListener("pointerleave", onLeave);
      section.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      itemHandlers.forEach(({ el, onClick, onFocus }) => {
        el.removeEventListener("click", onClick);
        el.removeEventListener("focus", onFocus);
      });
      if (renderer) releasePouchRenderer();
    },
  };
}
