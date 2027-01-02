# Pavizham Website

Next.js (App Router) + TypeScript + Tailwind CSS rebuild of pavizhamrice.com.

The current design is an approved redesign: a palette taken from the company logo's greens, with the products shown as turning 3D pouches. It **replaces** the original design in `docs/design-reference.html` and the phase plan in `pavizham-website-prompts.md`. Both files are kept for history only; don't match the site against them.

## Pages

| Route | What it shows |
| --- | --- |
| `/` | The product wheel only, one category at a time: buttons along the top switch category, and the choice is kept in the address (`/#white-rice`). Scroll, drag, use the arrow keys or the round buttons to turn the wheel. Click the front pack to open its page. |
| `/products` | The product categories as cards. Hovering a card turns its pack. |
| `/products/[category]` | One category, e.g. `/products/matta-rice`: its products as cards, plus packs the catalogue lists without a page ("Also in this range"). |
| `/products/[category]/[product]` | One product, e.g. `/products/matta-rice/sorted-unda`: a pack that turns as you scroll, ingredient and pack sizes, then the rest of its category. |
| `/our-story` | Intro, founder quote, stats, Our Promise (`#promise`), Awards (`#awards`). |
| `/wellness` | The Matta Rice wellness feature. |
| `/contact` | Where to buy, phone and email (`#contact-details`), and the newsletter (`#newsletter`). |

The header, menu and chat widget appear on every page. The footer appears on every page except the home page.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

All page copy lives in `lib/content.ts`: menu, products, story, stats, promise, awards, wellness, contact and footer. Edit it there, not in the components. Colours and layout live in `app/globals.css`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to load **Marcellus** (headings), **Noto Serif Malayalam** (Malayalam text) and **Karla** (body).

## Product catalogue

The categories, products, descriptions, ingredients and pack sizes follow the official catalogue at [pavizhamrice.com/category-new.html](https://www.pavizhamrice.com/category-new.html). They live in `lib/content.ts`:

- `productCategories`: the 8 categories, in the official order. `alsoAvailable` lists packs the catalogue names without a page of their own.
- `productsContent`: each product, with `category` set to its category's `slug`.

Lookups shared by the pages, the wheel, the sitemap and the chat widget are in `lib/catalog.ts`. To add a product, add an entry to `productsContent`; its page, its card, its place in the home wheel and its chat answer all follow from that.

## Product packs

Each product has an `art` field that sets how its 3D pack is drawn:

- **Photo**: `{ kind: "photo", src, bodyTop, shape? }`. A cut-out photo of the real pack with a transparent background, saved in `public/products/`. `bodyTop` is the share of the image height, from the top, taken up by the handle or seal; that part stays flat while the rest of the pack bulges. Use `shape: "box"` for cartons, which stay nearly flat. Most photos are the official ones from pavizhamrice.com. Sorted Unda uses the sharper photo supplied separately.
- **Drawn**: `{ kind: "drawn", color, seal, grain }`. A placeholder pouch the browser paints itself, with the company logo on a pale label. Use it until a product has a real photo.

To give a product a real photo:

1. Photograph the front of the pack straight on, on a plain background.
2. Cut the background out and save the result as a transparent WebP in `public/products/`.
3. Switch the product's `art` to `kind: "photo"`.

The 3D effect uses [three.js](https://threejs.org). Each pouch is a curved sheet with the image laid over it. Visitors who have asked their device for reduced motion get a still image with no blur or spin.

## Logo

The header, footer, drawn packs and browser icons use the official logo from [pavizhamrice.com](https://www.pavizhamrice.com/images/logo.png). It is kept in `public/brand/` as two images of the same size:

- `pavizham-leaf.png`: the green leaf with the "Pavizham" script.
- `pavizham-tagline.png`: "nature's goodness." and the TM, in white. The site paints it in the text colour of where it sits: the leaf's dark green on the pale page colour, deep forest green on the lime menu, and the page colour on the dark green footer.

`components/BrandLogo.tsx` stacks the two, and `lib/brand.ts` holds their paths and size. `app/icon.png` (the leaf) and `app/apple-icon.png` (the full logo on the page colour) are made from the same files.

The official file is only 210 × 118 px, so the logo looks slightly soft on high-resolution screens. With a larger PNG or a vector (SVG) file of the logo from the company, replace the two images (same layout, same split) and update the size in `lib/brand.ts`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
