// One shared WebGL renderer for every pouch on the page. Each product's
// artwork (a cut-out photo or the drawn placeholder) is mapped onto a
// "pillow" mesh: a flat sheet pushed forward in the middle like a filled bag,
// so turning it shows real depth and the light moving across it. The
// renderer draws one pouch at a time and copies the frame into that
// product's own <canvas>, so each pouch stays an ordinary page element that
// CSS can position, scale and blur.
import * as THREE from "three";
import type { Product } from "@/lib/content";
import { brandLogo } from "@/lib/brand";
import { drawPouchArt, type BrandLogoImages } from "./pouch-art";

/** Width / height of every pouch canvas. */
export const CANVAS_ASPECT = 0.8;
/** World-space height visible in the canvas (a pouch is 1 unit tall). */
const FRAME_H = 1.24;
const FOV = 20;

export type PouchSource = {
  id: string;
  image: HTMLImageElement | HTMLCanvasElement;
  /** Fraction of the image height above the bag body (kept flat). */
  bodyTop: number;
  /** How far the middle bulges forward: a filled bag, or a nearly flat carton. */
  depth: number;
  roughness: number;
};

type Entry = {
  geometry: THREE.BufferGeometry;
  material: THREE.MeshStandardMaterial;
  texture: THREE.Texture;
  source: PouchSource;
};

const POUCH_DEPTH = 0.085;
const BOX_DEPTH = 0.012;

function pillowGeometry(aspect: number, bodyTop: number, depth: number) {
  const w = aspect;
  const h = 1;
  const geometry = new THREE.PlaneGeometry(w, h, 56, 84);
  const pos = geometry.attributes.position;
  const top = h / 2 - bodyTop * h;
  const bottom = -h / 2;
  const mid = (top + bottom) / 2;
  const half = (top - bottom) / 2;
  for (let i = 0; i < pos.count; i++) {
    const u = Math.abs(pos.getX(i) / (w / 2));
    const v = Math.abs((pos.getY(i) - mid) / half);
    let z = 0;
    if (v < 1 && u < 1) {
      const fu = Math.pow(1 - Math.pow(u, 2.6), 0.55);
      const fv = Math.pow(1 - Math.pow(v, 3.2), 0.5);
      z = depth * fu * fv;
    }
    pos.setZ(i, z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

export class PouchRenderer {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private mesh = new THREE.Mesh();
  private entries = new Map<string, Entry>();
  private contexts = new WeakMap<HTMLCanvasElement, CanvasRenderingContext2D>();
  private width = 0;
  private height = 0;

  constructor() {
    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setClearColor(0x000000, 0);
    this.camera = new THREE.PerspectiveCamera(FOV, CANVAS_ASPECT, 0.1, 30);
    this.camera.position.set(0, 0, FRAME_H / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2)));
    // Light from below picks up the green of the dome.
    const ambient = new THREE.HemisphereLight(0xfff8ef, 0x4f6e55, 2.4);
    const key = new THREE.DirectionalLight(0xffffff, 1.7);
    key.position.set(-1.4, 1.8, 3.2);
    const fill = new THREE.DirectionalLight(0xffe3c8, 0.5);
    fill.position.set(2.5, -0.5, 1.5);
    this.scene.add(ambient, key, fill, this.mesh);
  }

  has(id: string) {
    return this.entries.has(id);
  }

  add(source: PouchSource) {
    if (this.entries.has(source.id)) return;
    const img = source.image;
    const aspect = (img instanceof HTMLImageElement ? img.naturalWidth : img.width) /
      (img instanceof HTMLImageElement ? img.naturalHeight : img.height);
    const texture = img instanceof HTMLCanvasElement ? new THREE.CanvasTexture(img) : new THREE.Texture(img);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    texture.needsUpdate = true;
    const material = new THREE.MeshStandardMaterial({
      map: texture,
      transparent: true,
      alphaTest: 0.02,
      roughness: source.roughness,
      metalness: 0,
    });
    this.entries.set(source.id, {
      geometry: pillowGeometry(aspect, source.bodyTop, source.depth),
      material,
      texture,
      source,
    });
  }

  /** Renders pouch `id` turned by rotX/rotY (degrees) into `target`. */
  draw(id: string, target: HTMLCanvasElement, rotX: number, rotY: number) {
    const entry = this.entries.get(id);
    if (!entry || !target.width || !target.height) return false;
    if (target.width !== this.width || target.height !== this.height) {
      this.width = target.width;
      this.height = target.height;
      this.renderer.setSize(this.width, this.height, false);
      this.camera.aspect = this.width / this.height;
      this.camera.updateProjectionMatrix();
    }
    this.mesh.geometry = entry.geometry;
    this.mesh.material = entry.material;
    this.mesh.rotation.set(THREE.MathUtils.degToRad(rotX), THREE.MathUtils.degToRad(rotY), 0);
    this.renderer.render(this.scene, this.camera);
    const ctx = this.contextFor(target);
    if (!ctx) return false;
    ctx.clearRect(0, 0, target.width, target.height);
    ctx.drawImage(this.renderer.domElement, 0, 0);
    return true;
  }

  private contextFor(target: HTMLCanvasElement) {
    let ctx = this.contexts.get(target);
    if (!ctx) {
      ctx = target.getContext("2d") ?? undefined;
      if (ctx) this.contexts.set(target, ctx);
    }
    return ctx;
  }

  dispose() {
    this.entries.forEach((e) => {
      e.geometry.dispose();
      e.material.dispose();
      e.texture.dispose();
    });
    this.entries.clear();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}

// Shared instance, kept alive briefly after the last user leaves so moving
// between sample pages does not tear down and rebuild the WebGL context.
let shared: PouchRenderer | null = null;
let users = 0;
let disposeTimer: ReturnType<typeof setTimeout> | undefined;

export function acquirePouchRenderer(): PouchRenderer | null {
  clearTimeout(disposeTimer);
  try {
    shared ??= new PouchRenderer();
  } catch {
    return null; // No WebGL: callers fall back to drawing the flat artwork.
  }
  users++;
  return shared;
}

export function releasePouchRenderer() {
  users = Math.max(0, users - 1);
  if (users > 0) return;
  disposeTimer = setTimeout(() => {
    if (users === 0 && shared) {
      shared.dispose();
      shared = null;
    }
  }, 2000);
}

/** Draws the artwork flat (no WebGL), narrowed to suggest a turn. */
export function drawFlat(source: PouchSource, target: HTMLCanvasElement, rotY: number) {
  const ctx = target.getContext("2d");
  if (!ctx) return;
  const img = source.image;
  const iw = img instanceof HTMLImageElement ? img.naturalWidth : img.width;
  const ih = img instanceof HTMLImageElement ? img.naturalHeight : img.height;
  const h = target.height / FRAME_H;
  const w = (h * iw) / ih;
  const squeeze = Math.cos(THREE.MathUtils.degToRad(rotY));
  ctx.clearRect(0, 0, target.width, target.height);
  ctx.drawImage(img, (target.width - w * squeeze) / 2, (target.height - h) / 2, w * squeeze, h);
}

// ---- Artwork loading (cached per product, shared across pages) ----------

const sourceCache = new Map<string, Promise<PouchSource>>();

async function loadImage(src: string) {
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  await img.decode();
  return img;
}

// Loaded once for all drawn packs. A pack is still drawn, without the logo,
// if the files fail to load.
let logoPromise: Promise<BrandLogoImages | null> | null = null;
function loadBrandLogo() {
  logoPromise ??= Promise.all([loadImage(brandLogo.leaf), loadImage(brandLogo.tagline)]).then(
    ([leaf, tagline]) => ({ leaf, tagline }),
    () => {
      logoPromise = null;
      return null;
    },
  );
  return logoPromise;
}

function cssFont(el: Element, variable: string, fallback: string) {
  const value = getComputedStyle(el).getPropertyValue(variable).trim();
  return value || fallback;
}

export function loadPouchSource(product: Product, fontScope: Element): Promise<PouchSource> {
  const cached = sourceCache.get(product.id);
  if (cached) return cached;
  const art = product.art;
  const promise: Promise<PouchSource> =
    art.kind === "photo"
      ? (async () => {
          const img = new Image();
          img.decoding = "async";
          img.src = art.src;
          await img.decode();
          const box = art.shape === "box";
          return {
            id: product.id,
            image: img,
            bodyTop: art.bodyTop,
            depth: box ? BOX_DEPTH : POUCH_DEPTH,
            roughness: box ? 0.5 : 0.62,
          };
        })()
      : (async () => {
          const displayFont = cssFont(fontScope, "--font-marcellus", "Georgia, serif");
          const [logo] = await Promise.all([
            loadBrandLogo(),
            document.fonts.load(`72px ${displayFont}`, product.name.toUpperCase()).catch(() => undefined),
          ]);
          const image = drawPouchArt({
            name: product.name,
            color: art.color,
            seal: art.seal,
            grain: art.grain,
            displayFont,
            logo,
          });
          return { id: product.id, image, bodyTop: 0.09, depth: POUCH_DEPTH, roughness: 0.42 };
        })();
  promise.catch(() => sourceCache.delete(product.id));
  sourceCache.set(product.id, promise);
  return promise;
}
