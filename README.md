# Pavizham Website

Next.js (App Router) + TypeScript + Tailwind CSS rebuild of pavizhamrice.com.

The current design is an approved redesign: a cream, plum and orange palette, with the products shown as turning 3D pouches. It **replaces** the original design in `docs/design-reference.html` and the phase plan in `pavizham-website-prompts.md`. Both files are kept for history only; don't match the site against them.

## Pages

| Route | What it shows |
| --- | --- |
| `/` | The product wheel only: pouches on a turning arc. Scroll, drag, use the arrow keys or the round buttons to turn it. Click the front pouch to open its page. |
| `/products` | Every product as a card. Hovering a card turns its pouch. |
| `/products/[slug]` | One product: a pouch that turns as you scroll, its details, then the other products. |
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

## Product pouches

Each product in `lib/content.ts` has an `art` field that sets how its pouch is drawn:

- **Photo**: `{ kind: "photo", src, bodyTop }`. A cut-out photo of the real pack with a transparent background, saved in `public/products/`. `bodyTop` is the share of the image height, from the top, taken up by the handle or seal; that part stays flat while the rest of the pack bulges. Matta Rice uses `public/products/matta-rice.webp`.
- **Drawn**: `{ kind: "drawn", color, seal, grain }`. A placeholder pouch the browser paints itself. Use it until a product has a real photo.

To give a product a real photo:

1. Photograph the front of the pack straight on, on a plain background.
2. Cut the background out and save the result as a transparent WebP in `public/products/`.
3. Switch the product's `art` to `kind: "photo"`.

The 3D effect uses [three.js](https://threejs.org). Each pouch is a curved sheet with the image laid over it. Visitors who have asked their device for reduced motion get a still image with no blur or spin.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
