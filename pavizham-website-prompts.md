# Pavizham Website Rebuild — Claude Code Prompt Pack

This is the prompt sequence for rebuilding pavizhamrice.com in VS Code with Claude Code, based on the interactive example built in this conversation. Stack: **Next.js (App Router) + TypeScript + Tailwind CSS**, deployed as a static/SSR site, with a chatbot widget that starts as a scripted demo and later connects to a real AI backend.

Work through the prompts **in order, one at a time**, in a Claude Code session opened at the root of a fresh (or existing) repo. Review what it builds after each prompt — run `npm run dev` and look at the page — before moving to the next one. Commit after each phase so you can roll back easily.

`pavizham-design-reference.html` (in this same download) is the actual working mockup — open it in a browser to click through the chatbot and animations, and keep it in your repo (e.g. `docs/design-reference.html`) so you can point Claude Code at it directly for exact colors, spacing and copy.

---

## Before you start: replace the placeholders

Everything in the example is real in *structure* but illustrative in *content*. Before (or while) you run these prompts, gather the real versions of:

- Product names, real photography, and actual descriptions for each rice/grain variety (the example invented 6 categories based on the packaging visible on your current site — Matta Rice, Idli & Dosa Rice, Basmati, Rice Flour/Podi, Rice Flakes, Wellness Blend).
- Real stats for the "20+ years / 13 varieties / countries shipped to" strip — the example used placeholder numbers.
- The actual MD's message / founder quote, and a real photo or approved likeness if you want one.
- Real award/recognition names and years (the example invented generic badge names).
- Confirmed founding year, so "20+ years" is accurate rather than approximate.
- Logo files (SVG/PNG) and brand guidelines if they exist, since the example rebuilt the wordmark from scratch.

None of this blocks starting the build — Claude Code can scaffold everything with the placeholder copy first and you swap in real content as it arrives (Prompt 1 sets up a single content file specifically to make that swap easy).

---

## Phase 1 — Project setup

```
Set up a new Next.js 14+ project using the App Router, TypeScript, and Tailwind CSS,
for a company website rebuild called "Pavizham" (a Kerala FMCG rice brand).

- Use `create-next-app` conventions: /app router, /components, /lib, /public folders.
- Add a /docs folder and note in the README that docs/design-reference.html is the
  approved visual reference for this rebuild — colors, type, spacing, and section
  content all come from that file.
- Configure Tailwind with a custom theme extension matching these design tokens
  (extracted from docs/design-reference.html):
  - Colors: brand green #2E6B3E (dark #1F4A2A), gold #C79A2E, terracotta accent
    #B1552E, warm cream background #F7F3E6, ink text #1E2A18, soft ink #4C5A44,
    card tints sage #E7EFDD / sand #F3E7C9 / clay #F4E0D2.
  - Fonts: "Big Shoulders Display" (headings, weight 700-900) and "Karla" (body,
    400-700), both loaded via next/font/google.
  - Border radii: lg 28px, md 18px, sm 12px.
- Set up dark mode support using Tailwind's `dark:` variant driven by
  `prefers-color-scheme`, matching the light/dark palette swap in the reference file.
- Create a single `/lib/content.ts` file exporting typed content objects for every
  section (hero copy, stats, products array, commitments, story quote, wellness tip,
  awards, footer links) so all page copy lives in one editable place, not scattered
  across components.
- Do not build any page sections yet — just the scaffold, theme config, fonts, and
  the content file populated with the placeholder copy from the reference file.
```

## Phase 2 — Layout shell: header, mobile nav, footer

```
Build the site shell as reusable components:

- `components/SiteHeader.tsx`: sticky header, centered logo ("PAVIZHAM" wordmark in
  brand green + small Malayalam "പവിഴം · nature's goodness" caption underneath),
  hamburger button on the left that opens a slide-in mobile nav panel, nav links
  (Our Story, Rice & Grains, Wellness, Sustainability, Where to Buy) centered on
  desktop, and a "Find a Store" ghost button on the right. Header background should
  go from transparent-ish to a blurred cream (or dark, in dark mode) bar with a
  subtle shadow once the user scrolls past ~10px — use a scroll listener or
  IntersectionObserver, not a library.
- `components/SiteFooter.tsx`: a footer that is *always* dark (independent of
  light/dark site theme — this is a deliberate design choice, not a theme bug),
  four columns (Brand blurb + social icons, Company, Products, Support), and a
  bottom bar with copyright and a "concept redesign" note removed (this is the real
  site now, not a demo).
- Both components should be fully keyboard-navigable (visible focus states) and
  work down to 360px wide.
- Wire them into `app/layout.tsx` around the page content.
```

## Phase 3 — Hero section

```
Build `components/Hero.tsx` matching docs/design-reference.html's hero:

- Eyebrow label ("Since the early 2000s" — pull real founding year from content.ts
  once available), a large two-line headline using the display font, a supporting
  paragraph, and two CTAs (primary "Explore Our Rice" linking to #products, and a
  text link "Read Our Story →" linking to #story).
- A subtle background pattern suggesting rice grains/stalks (recreate the SVG
  pattern from the reference file, or replace with a real photograph of paddy
  fields / product packaging once available — build it so swapping in a photo
  later is a one-line change).
- A visual on the right: for now, recreate the illustrated overlapping "pouch"
  cards from the reference file (CSS clip-path shapes, no image assets needed).
  Leave a clear comment marking this as the spot to swap in real product photography.
- A floating circular badge ("20+ / Years of Trust") overlapping the visual.
- Animate the hero content in on page load (fade + slight rise), respecting
  `prefers-reduced-motion`.
```

## Phase 4 — Stats strip + scroll-reveal system

```
Build a small reusable `components/Reveal.tsx` wrapper (or a `useReveal` hook) that
fades and slides content up into view using IntersectionObserver, matching the
".reveal" behavior in docs/design-reference.html, and skips the animation entirely
when the user has `prefers-reduced-motion` set. Use this wrapper for every section
from here on instead of duplicating scroll logic.

Then build `components/StatsStrip.tsx`: four stat tiles (years serving, number of
rice/grain varieties, countries shipped to, "100% traditionally processed") with
the numbers counting up from 0 when they scroll into view. Pull the numeric values
from content.ts, not hardcoded JSX, since these will need to change once you have
verified figures.
```

## Phase 5 — Product grid

```
Build `components/ProductGrid.tsx`, reading an array of products from
`lib/content.ts` (id, name, description, accent color/category, image). Render a
responsive grid (3 columns desktop, 2 tablet, 1 mobile) of cards with alternating
sage/sand/clay backgrounds (cycle through the three, don't hardcode per card), each
showing:
- The illustrated "pouch" placeholder (reuse the Hero's pouch component, parameterized
  by color and a one-letter/short seal label) OR a real product photo once available
  — the component should accept either.
- Product name, one-line description, and a "Discover →" link to a future product
  detail page (stub the route as /products/[slug] returning a simple placeholder
  page for now).
Cards lift slightly on hover with a soft shadow.
```

## Phase 6 — Commitments, story, wellness, awards, newsletter

```
Build the remaining marketing sections as separate components, each reading its
copy from lib/content.ts:

1. `components/Commitments.tsx` — three full-width alternating panels (brand green,
   gold, terracotta) each with an icon, a bold headline, and a paragraph. Content:
   "Purity, the traditional way" / "Wellness rooted in tradition" / "Community
   before commerce" (edit copy once real messaging/approval is confirmed).
2. `components/StoryQuote.tsx` — centered editorial pull-quote section with a
   monogram avatar placeholder, styled like an MD's-message callout.
3. `components/WellnessTeaser.tsx` — a single feature card previewing a health/rice
   -education article, linking out to a future /wellness article list.
4. `components/AwardsStrip.tsx` — a row of 3-4 badge tiles (name + issuing body),
   horizontally scrollable on mobile instead of wrapping awkwardly.
5. `components/Newsletter.tsx` — an email capture form (client-side validation only
   for now; wire to a real provider in a later prompt) plus the real contact
   phone/email in fine print.

Keep each component under ~120 lines; extract shared bits (section headings,
eyebrow labels) into a small `components/ui/` folder rather than repeating markup.
```

## Phase 7 — Chatbot widget (working demo, matching the mockup)

```
Build `components/ChatWidget.tsx`: a floating circular launcher button (bottom
right, respecting safe-area insets on mobile) that opens a chat panel with:
- A header ("Pavizham Assistant" + "Usually replies in a few seconds") and a close
  button.
- A scrollable message list, starting with a greeting message from the bot.
- Four quick-reply chips (best rice for idli, is it chemical-free, where to buy,
  brand story) that each post a user bubble and trigger a scripted bot reply after
  a short "typing…" delay.
- A text input + send button that free-text-matches against the same set of
  keywords (idli/dosa, chemical/organic/pure, buy/store/where, story/history/about)
  and falls back to a generic "our team will follow up" message otherwise.
This should be a faithful rebuild of the chat widget in docs/design-reference.html,
including keyboard accessibility (focus-visible states, Escape closes the panel)
and the `hidden` attribute (not inline style toggling) for open/close state.
Keep all the scripted Q&A logic in one `lib/chatbot-demo.ts` file so it's easy to
find and replace in the next phase.
```

## Phase 8 — Chatbot: from scripted demo to a real backend

```
Replace the scripted chatbot logic with a real backend, while keeping the same
ChatWidget UI:

1. Add an API route `app/api/chat/route.ts` that accepts a message + short
   conversation history and calls the Claude API (Anthropic SDK) with a system
   prompt restricting it to Pavizham-relevant topics: rice/grain products, the
   company's story, wellness/health angle, and how to buy. Load the API key from
   an environment variable (ANTHROPIC_API_KEY), never hardcode it, and add
   .env.local to .gitignore if it isn't already there.
2. Ground its answers in a small `lib/knowledge.ts` (or a JSON/markdown file) of
   real facts: product list and descriptions, contact details, shipping regions,
   and 5-10 real FAQ answers — pass this as context in the system prompt so the
   bot doesn't invent claims about the company.
3. Add basic guardrails: cap message length, rate-limit by IP or session
   (in-memory is fine to start), and a clear fallback reply if the API call fails
   or times out, so the widget never shows a raw error to a visitor.
4. Update ChatWidget.tsx to call `/api/chat` instead of the scripted logic in
   lib/chatbot-demo.ts, keep the same typing-indicator UX, and keep the quick-reply
   chips as pre-filled prompts sent through the real endpoint rather than canned
   answers.
5. Log conversations (redacting anything sensitive) somewhere you can review weekly
   for the first month, so you can catch bad answers early.
```

## Phase 9 — Responsiveness, accessibility, and performance pass

```
Do a full pass over the site:
- Test at 360px, 768px, and 1440px widths; fix any overflow, cramped touch targets
  (minimum 44x44px), or broken layouts.
- Run an accessibility check (axe or Lighthouse): verify color contrast on every
  text/background combination in both light and dark mode, alt text on every image,
  a visible focus ring on every interactive element, and correct heading order
  (one h1 per page).
- Optimize images (next/image, proper sizes/formats) once real photography is in
  place; audit font loading (only load the weights actually used).
- Run Lighthouse and fix anything scoring under 90 on Performance and Accessibility.
```

## Phase 10 — Deployment

```
Prepare this Next.js app for deployment on Vercel (or [your preferred host] — name
it if different):
- Add a production build check (npm run build) to catch type errors before deploy.
- Set up environment variables for the chatbot's ANTHROPIC_API_KEY in the hosting
  dashboard, not in the repo.
- Add basic SEO: metadata (title/description per page), Open Graph tags, a
  sitemap.xml and robots.txt, and a favicon set based on the Pavizham logo.
- Set up a staging environment/preview deployments so new content changes can be
  reviewed before they go live on pavizhamrice.com.
```

---

## Tips while running these in Claude Code

- Paste one phase at a time and let it finish before pasting the next — later
  phases assume earlier components/files already exist.
- If a phase's output drifts from `docs/design-reference.html`, just tell Claude
  Code: *"compare this against docs/design-reference.html and match the colors/
  spacing/copy exactly"* — it can read that file directly.
- Ask for a short summary and a list of files changed after each phase, and commit
  with a message matching the phase (e.g. `feat: hero section`).
- It's fine to reorder Phases 5-6 (marketing sections) if you want to prioritize
  the product grid or the story section first — they don't depend on each other.
