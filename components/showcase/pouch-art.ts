// Draws the illustrated placeholder pouch (front face) into a canvas, used as
// the 3D renderer's texture until real product photos exist. Same colours and
// round seal as components/Pouch.tsx, with a product window showing the grain.
import { brandLogo } from "@/lib/brand";
import type { PouchColor } from "@/lib/content";
import type { GrainStyle } from "@/lib/content";

export const ART_W = 720;
export const ART_H = 1100;

const palettes: Record<PouchColor, { light: string; base: string; dark: string; ink: string }> = {
  green: { light: "#58A468", base: "#3E8A4F", dark: "#1D4527", ink: "#FBF3E8" },
  red: { light: "#DE6E47", base: "#C9532F", dark: "#7A2914", ink: "#FBF3E8" },
  purple: { light: "#9273BC", base: "#7C5AA6", dark: "#3C2659", ink: "#FBF3E8" },
  gold: { light: "#EBC560", base: "#D9AE3F", dark: "#8A6115", ink: "#3D1758" },
};

const grainColours: Record<GrainStyle, string[]> = {
  red: ["#B86F55", "#C98468", "#A95F47", "#D49A7E", "#E8C7AE"],
  white: ["#FFFDF6", "#F6EFDD", "#EDE3CB", "#FAF5E8"],
  long: ["#FFFDF7", "#F7F0DF", "#EFE6D0"],
  flour: ["#FBF7EE", "#F1E9D8"],
  flakes: ["#F4E6C8", "#EAD7B0", "#F9F0DC", "#E2CB9C"],
  mixed: ["#B86F55", "#F6EFDD", "#6B4A3A", "#9DB27A", "#D9B26A"],
};

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawGrains(ctx: CanvasRenderingContext2D, style: GrainStyle, x: number, y: number, w: number, h: number, seed: number) {
  const rand = rng(seed);
  const colours = grainColours[style];
  ctx.fillStyle = style === "red" ? "#C88F74" : style === "mixed" ? "#C9A98A" : "#EDE2C8";
  ctx.fillRect(x, y, w, h);
  if (style === "flour") {
    ctx.fillStyle = "#FBF7EE";
    ctx.fillRect(x, y, w, h);
    for (let i = 0; i < 2600; i++) {
      ctx.fillStyle = rand() > 0.5 ? "rgba(170,150,120,0.18)" : "rgba(255,255,255,0.7)";
      ctx.beginPath();
      ctx.arc(x + rand() * w, y + rand() * h, 1 + rand() * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }
  const count = style === "flakes" ? 260 : 900;
  for (let i = 0; i < count; i++) {
    const cx = x + rand() * w;
    const cy = y + rand() * h;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rand() * Math.PI);
    ctx.fillStyle = colours[Math.floor(rand() * colours.length)];
    ctx.strokeStyle = "rgba(60,35,20,0.18)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (style === "flakes") {
      const r = 16 + rand() * 14;
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * Math.PI * 2;
        const rr = r * (0.65 + rand() * 0.45);
        ctx.lineTo(Math.cos(a) * rr * 1.3, Math.sin(a) * rr * 0.8);
      }
      ctx.closePath();
    } else {
      const rx = style === "long" ? 17 : style === "red" ? 12 : 11;
      const ry = style === "long" ? 4.6 : 6.2;
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

// The official logo's two layers (see lib/brand.ts), already loaded.
export type BrandLogoImages = { leaf: HTMLImageElement; tagline: HTMLImageElement };

export type DrawnPouchOptions = {
  name: string;
  color: PouchColor;
  seal: string;
  grain: GrainStyle;
  displayFont: string;
  logo: BrandLogoImages | null;
};

// The logo on a pale label (the page colour), the tagline tinted the leaf's dark green.
function drawLogoLabel(ctx: CanvasRenderingContext2D, logo: BrandLogoImages, centreX: number, top: number) {
  const w = 320;
  const h = Math.round((w * brandLogo.height) / brandLogo.width);
  const padX = 40;
  const padY = 18;
  ctx.fillStyle = "#F4F7EA";
  ctx.beginPath();
  ctx.roundRect(centreX - w / 2 - padX, top, w + padX * 2, h + padY * 2, 36);
  ctx.fill();

  const x = centreX - w / 2;
  const y = top + padY;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(logo.leaf, x, y, w, h);
  const tint = document.createElement("canvas");
  tint.width = w;
  tint.height = h;
  const tctx = tint.getContext("2d");
  if (!tctx) return;
  tctx.imageSmoothingQuality = "high";
  tctx.drawImage(logo.tagline, 0, 0, w, h);
  tctx.globalCompositeOperation = "source-in";
  tctx.fillStyle = brandLogo.green;
  tctx.fillRect(0, 0, w, h);
  ctx.drawImage(tint, x, y);
}

export function drawPouchArt(opts: DrawnPouchOptions): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = ART_W;
  canvas.height = ART_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const pal = palettes[opts.color];
  const W = ART_W;
  const H = ART_H;
  const x0 = 22;
  const y0 = 14;
  const w = W - 44;
  const h = H - 28;

  // Silhouette and clip.
  ctx.beginPath();
  ctx.roundRect(x0, y0, w, h, [20, 20, 70, 70]);
  ctx.save();
  ctx.clip();

  // Body: horizontal gradient for roundness, vertical for depth.
  const body = ctx.createLinearGradient(x0, 0, x0 + w, 0);
  body.addColorStop(0, pal.dark);
  body.addColorStop(0.18, pal.base);
  body.addColorStop(0.42, pal.light);
  body.addColorStop(0.75, pal.base);
  body.addColorStop(1, pal.dark);
  ctx.fillStyle = body;
  ctx.fillRect(x0, y0, w, h);
  const shade = ctx.createLinearGradient(0, y0, 0, y0 + h);
  shade.addColorStop(0, "rgba(255,255,255,0.08)");
  shade.addColorStop(0.7, "rgba(0,0,0,0)");
  shade.addColorStop(1, "rgba(0,0,0,0.22)");
  ctx.fillStyle = shade;
  ctx.fillRect(x0, y0, w, h);

  // Heat-sealed top band.
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(x0, y0, w, 84);
  ctx.fillStyle = "rgba(255,255,255,0.09)";
  for (let y = y0 + 8; y < y0 + 80; y += 8) ctx.fillRect(x0, y, w, 2);

  // Logo, below the sealed band.
  if (opts.logo) drawLogoLabel(ctx, opts.logo, W / 2, 116);
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  // Product window showing the grain.
  const win = { x: 118, y: 330, w: W - 236, h: 320 };
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(win.x, win.y, win.w, win.h, win.h / 2);
  ctx.clip();
  drawGrains(ctx, opts.grain, win.x, win.y, win.w, win.h, hash(opts.name));
  const inner = ctx.createLinearGradient(0, win.y, 0, win.y + win.h);
  inner.addColorStop(0, "rgba(0,0,0,0.28)");
  inner.addColorStop(0.25, "rgba(0,0,0,0)");
  inner.addColorStop(0.8, "rgba(255,255,255,0)");
  inner.addColorStop(1, "rgba(255,255,255,0.22)");
  ctx.fillStyle = inner;
  ctx.fillRect(win.x, win.y, win.w, win.h);
  ctx.restore();
  ctx.lineWidth = 6;
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.beginPath();
  ctx.roundRect(win.x, win.y, win.w, win.h, win.h / 2);
  ctx.stroke();

  // Product name: shrinks until it fits on two lines below the window.
  ctx.fillStyle = pal.ink;
  let size = 86;
  let lines: string[];
  for (;;) {
    ctx.font = `${size}px ${opts.displayFont}`;
    lines = wrapLines(ctx, opts.name.toUpperCase(), W - 150);
    if (lines.length <= 2 || size <= 56) break;
    size -= 6;
  }
  const lineH = Math.round(size * 1.07);
  const nameTop = 770 - ((lines.length - 1) * lineH) / 2;
  lines.forEach((line, i) => ctx.fillText(line, W / 2, nameTop + i * lineH));

  // Round seal.
  const sealY = H - 150;
  ctx.fillStyle = "#F4F7EA";
  ctx.beginPath();
  ctx.arc(W / 2, sealY, 60, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = pal.dark;
  ctx.font = `68px ${opts.displayFont}`;
  ctx.textBaseline = "middle";
  ctx.fillText(opts.seal, W / 2, sealY + 4);

  // Bottom gusset fold.
  ctx.strokeStyle = "rgba(0,0,0,0.18)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x0 + 30, H - 92);
  ctx.quadraticCurveTo(W / 2, H - 52, x0 + w - 30, H - 92);
  ctx.stroke();

  // Gloss sweep across the laminate.
  const gloss = ctx.createLinearGradient(0, 0, W, H);
  gloss.addColorStop(0.12, "rgba(255,255,255,0)");
  gloss.addColorStop(0.24, "rgba(255,255,255,0.16)");
  gloss.addColorStop(0.36, "rgba(255,255,255,0)");
  ctx.fillStyle = gloss;
  ctx.fillRect(x0, y0, w, h);
  ctx.restore();

  // Tear notches.
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.moveTo(x0 - 1, 108);
  ctx.lineTo(x0 + 16, 116);
  ctx.lineTo(x0 - 1, 124);
  ctx.moveTo(x0 + w + 1, 108);
  ctx.lineTo(x0 + w - 16, 116);
  ctx.lineTo(x0 + w + 1, 124);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
  return canvas;
}
