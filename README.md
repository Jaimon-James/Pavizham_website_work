# Pavizham Website

Next.js (App Router) + TypeScript + Tailwind CSS rebuild of pavizhamrice.com.

**`docs/design-reference.html` is the approved visual reference for this rebuild** — open it directly in a browser to click through the chatbot and animations. Colors, type, spacing and section content across the site all come from that file; when a section's output drifts from it, compare against it and match exactly.

See `pavizham-website-prompts.md` for the phase-by-phase build plan this project follows.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

All page copy (hero, stats, products, commitments, story quote, wellness teaser, awards, footer links) lives in `lib/content.ts` so it can be edited in one place without touching component code — swap in real product names, stats and copy there as they're confirmed.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to load **Big Shoulders Display** (headings) and **Karla** (body), matching the design reference.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
