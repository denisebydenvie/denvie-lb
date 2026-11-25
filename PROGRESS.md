# Progress

Status values: `not started` · `in progress` · `done (awaiting review)` · `approved`

| Stage | Scope | Status |
|---|---|---|
| 0 | Project setup: rules, progress, CLAUDE.md, .gitignore | approved |
| 1 | Discovery and brand brief | approved |
| 2 | Design direction (docs/DESIGN-DIRECTION.md) | approved |
| 3 | Scaffold and pages (static, local content) | done (awaiting review) |
| 4 | Scroll motion (Lenis, GSAP, pinned sections, hero sequence) | not started |
| 5 | Payload CMS + Neon + UploadThing (swap lib/data to the CMS) | not started |
| 6 | Accessibility, performance and polish | not started |
---

## Stage 0: Project setup
**Status:** approved

- **Built:** stage workflow files only, no application code.
- **Files:** `docs/STAGE-RULES.md`, `PROGRESS.md`, `CLAUDE.md`, `.gitignore`
  (`docs/CLIENT-PROMPT.md` was added before this stage).
- **Decisions:** split the brief into the six stages below.
- **Known issues:** none.
- **Next step:** Stage 1.

## Stage 1: Discovery and brand brief
**Status:** approved
**CLIENT-PROMPT sections:** Inputs, Asset folder, Discovery step, Rules

**Built**
- Instagram scrape via the Apify MCP over HTTP (approved, about $0.09): 1 profile + 30 posts.
- Google Maps via Playwright: there's **no Denvie listing**. The bio link is a dropped pin
  (8RGW+F2G Bsarma). No reviews or hours on Maps, and no Maps photos downloaded.
- 42 assets in `client-assets/` (logo, store, details, lookbook, video) + 2 cleaned data
  files. `MANIFEST.md` flags people in images, professional shots and rights.
- `brand-brief.md`: summary, audience, feel, Pillow-sampled palette with contrast
  checks, font candidates, tone, 27-item catalog (no prices), hours and contact, motion
  notes, needed footage, open questions.

**Files changed:** `brand-brief.md`, `client-assets/**`, `PROGRESS.md`

**Decisions**
- Reels showing children, and the family comedy skit, were not saved (listed as
  excluded in the manifest).
- Full Reels (432 MB, licensed music) were not kept. Only 4 short silent clips
  (5–12 s, H.264 CRF 26).
- Instagram comments and tagged users were stripped from the stored data (third-party
  personal data).
- No motion patterns proposed (no reference sites, and no design in this stage).
- Font pairing (Fraunces + Manrope/DM Sans) is only a candidate. Final choice in Stage 2.

**Known issues**
- Every asset needs the client's rights confirmation. Almost all show a person. 4 covers
  show women other than the owner.
- Max media resolution is 720×1280 video / 1320×2347 covers, all vertical. Not enough
  for a full-screen desktop hero, so it'll need a placeholder until new footage arrives.
- No prices, sizes or stock anywhere. Every catalog field is [confirm].
- Decided after review (2026-11-25): **English only** for now (no RTL and no CMS
  localisation), and the display name is **"Denvie LB"**.
- Network setup: Instagram CDN and Google Maps hosts were added to the Default
  environment for this stage.

**Next step:** Stage 2 (design direction).

## Stage 2: Design direction
**Status:** approved
**CLIENT-PROMPT sections:** Pages/sections, Keep it extractable, Motion and design

- **Built:** `docs/DESIGN-DIRECTION.md` (no code). It covers the concept, colour, type,
  shape and motion tokens, layout and motion per section, how customers enquire,
  the config structure, image needs per slot, and what's missing from the client.
- **Files:** `docs/DESIGN-DIRECTION.md`, `PROGRESS.md`
- **Decisions:**
  - Concept "The Peach Room". Fraunces + Manrope.
  - The hero is an arched portrait frame around a scroll-scrubbed image sequence,
    because the footage is vertical 720p. Config can switch it to full-bleed later.
  - Pinned sections: About (story beats) and Featured (horizontal track).
  - Enquiry action is per product (WhatsApp default, or Instagram / phone / visit /
    none). No checkout.
  - Each product gets a light `/shop/[slug]` page for shareable links.
  - Stage numbering: this stage was inserted, so the later stages moved up one number.
- **Follow-up (your feedback: extract the missing items from Instagram, mock the rest):**
  - Scraped the latest 80 posts (about $0.22). That found a daylight 3072×4096
    storefront carousel, and real prices and sizes ($35 sets, S–XL; jeans XS–XL), which
    confirms USD.
  - Auto-traced SVG logo in 4 versions, and a landscape hero triptych (2160×1280).
  - 2 more fabric clips and 3 more fabric stills.
  - 9 starter products, 2 photos each, in `content/products.json`.
  - Site content in `content/site.json`.
  - All mock and inferred values are listed in `docs/MOCK-DATA.md` and flagged per field
    in the JSON. The MANIFEST has 35 new rows.
- **Files (follow-up):** `content/products.json`, `content/site.json`,
  `docs/MOCK-DATA.md`, `docs/DESIGN-DIRECTION.md` (sections 6–7, hero row),
  `client-assets/**`, `brand-brief.md`
- **Known issues:**
  - The tagline, story copy, email, opening days and most prices and sizes are mock.
  - Every product photo except the plaid dress is a 720p Reel frame showing a person.
- **Next step:** Stage 3, once you approve this stage. The Stage 4 seed reads
  `content/*.json` and flags products that have mock fields.

## Stage 3: Scaffold and pages
**Status:** done (awaiting review)
**CLIENT-PROMPT sections:** Pages/sections, Tech, Keep it extractable, Code style

**Built**
- Next.js 16.4.6 (App Router, TS, Cache Components on) + Tailwind 4.3. I read the
  bundled docs in `node_modules/next/dist/docs/` and Tailwind's theme docs (from GitHub,
  since tailwindcss.com is blocked here).
- **Tokens:**
  - `app/tokens.css` holds every brand value as Tailwind `@theme` variables (colours,
    type scale, radii, easing), plus spacing, duration and motion-intensity variables.
  - Reduced motion sets the durations and intensity to ~0.
  - The default Tailwind palette is removed, so only brand colours exist.
  - `app/fonts.ts` loads Fraunces and Manrope.
- **Config:** `site.config.ts` is a typed client config: brand, nav, header CTA, enquiry
  defaults and labels, motion settings, footer, and the ordered `sections` list with
  each section's copy.
- **Content:** typed files `content/products.ts` (9), `content/categories.ts` and
  `content/settings.ts` (contact, address, hours, socials). They were generated from the
  Stage 2 JSON, and the JSON was removed.
- **Data layer:** `lib/data/index.ts` (getProducts, getFeaturedProducts, getProduct,
  getCategories, getSiteSettings) is the only reader of `/content`. An ESLint rule fails
  if `app/` or `components/` imports `@/content/*`.
- **Sections** (`components/sections`, generic and prop-driven): SiteHeader (mobile
  menu), Hero (arched frame between split title words), Marquee (CSS), FeaturedProducts
  (scroll-snap row), Story (3 beats + counters), Shop (category filter, dense grid with
  large tiles, quick-view `<dialog>` drawer), FabricMoment (autoplay only when visible
  and motion is allowed), Lookbook (CSS-column collage, hover dims the others),
  Newsletter (consent checkbox, loading/success/error states), Visit (hours, live
  "Open now", contact, map placeholder card), SiteFooter.
- **UI** (`components/ui`): ButtonLink, ProductCard (hover image swap, quick-view pill,
  always visible on touch), ProductDetails (gallery, size and colour pickers, stock
  status, enquiry button), AutoplayVideo, OpenNow.
- **Product page:** `/shop/[slug]`, statically generated, with metadata.
- **Enquiry:** `lib/enquiry.ts` handles per-product WhatsApp (prefilled with product,
  size, colour and URL), Instagram (copies the message, then opens the DM), phone,
  visit and none. Out of stock shows "Ask about restock".
- **Newsletter:** `lib/newsletter.ts` has `subscribeToNewsletter()`, the one stubbed
  function (brand-specific module).
- **Media:** 11 MB of used assets copied to `public/media` (JPEGs over 2400px were
  resized). `app/icon.svg` is the traced logo.

**Checks**
- `tsc`, `eslint` and `next build` all pass. All 14 routes are prerendered.
- Playwright at 390, 768 and 1440px: no horizontal overflow and no console errors.
- axe-core (WCAG 2 A/AA): 0 violations on the home page and the product page.
- Category filter, newsletter success state and the WhatsApp enquiry URL were tested
  in the browser.

**Fixes made during review**
- First featured card was flush to the edge: added `scroll-padding`.
- Holes in the shop grid: large tiles now span two rows, with dense packing.
- Product price now sits under the name on mobile.
- Mobile hero title is centred.
- Lookbook columns balanced.
- VIP form overflowed at 768px.
- Same photo used three times: story beat 2 now shows the sign crop.
- Coral story numbers failed contrast (2.3:1): added a `terracotta` token (4.3:1).

**Decisions**
- Stage order changed at your request: 4 = scroll motion, 5 = Payload/Neon/UploadThing,
  6 = polish.
- Data-layer functions are plain async functions for now. In Stage 5 they gain
  `'use cache'` + `cacheTag` so the CMS afterChange hooks can call `revalidateTag`.
- Quick view uses the native `<dialog>`, which gives focus trapping and Esc for free.
- The header and footer live in the root layout. Home sections render in
  `siteConfig.sections` order.
- `metadataBase` comes from `SITE_URL` (in `.env.example`), with localhost as fallback.
- Demo overrides in the mock data: the plaid dress enquires via Instagram, and the leaf
  set is out of stock (both listed in `docs/MOCK-DATA.md`).

**Known issues**
- No scroll motion yet (Stage 4). The marquee is CSS only. Featured and Story aren't
  pinned yet.
- Product photos are 720p Reel frames (see `docs/MOCK-DATA.md`).
- Media is duplicated: `client-assets/` holds the originals and `public/media` the
  served copies. Stage 5 moves the served copies to UploadThing.
- Hero copy and story copy are mock.

**Next step:** Stage 4, scroll motion. Read the current GSAP and Lenis docs first.

## Stage 4: Scroll motion
**Status:** not started
**CLIENT-PROMPT sections:** Motion and design, Tech

- Lenis + GSAP ScrollTrigger with a reduced-motion fallback. Generic components in
  `/components/motion`: text reveal (word by word / line mask), counter, magnetic
  button, velocity marquee, parallax, image reveal.
- Hero: scroll-scrubbed canvas sequence (framed on mobile, landscape triptych on
  desktop). Pinned Story (image swaps per beat) and pinned Featured (horizontal track).
  Fabric arch mask grows on scroll.

## Stage 5: Payload CMS backend
**Status:** not started
**CLIENT-PROMPT sections:** Product catalog management, Rules

- Payload v3 in the Next.js app, Neon Postgres (pooled connection) via `@payloadcms/db-postgres`.
- `@payloadcms/storage-uploadthing`, with the UploadThing domain in `next.config`.
- Collections: Product, Category, Media; global SiteSettings; restricted editor role.
- Swap `lib/data` to Payload (`use cache` + `cacheTag`). afterChange hooks call
  `revalidateTag`.
- Idempotent seed from `content/*.ts` + `client-assets/`; flag products with `mock`
  fields. `CLIENT-GUIDE.md`.

## Stage 6: Accessibility, performance and polish
**Status:** not started
**CLIENT-PROMPT sections:** Tech, Motion and design

- Keyboard and screen-reader pass, reduced-motion check, Lighthouse/performance
  (lazy video, CLS, 60fps on mobile).
- Final list of placeholders to replace and things that should become configurable.

## Hardcoded values that should become configurable
- **Language:** English only (`siteConfig.locale`). It should become a real option in
  the multi-client starter.
- **UI strings inside components:** "Quick view", "Close", "Material:", "Address",
  "Opening hours", "Contact", "Open now / Closed now", "Joining…", "Show photo N",
  "View full details", the availability labels (`lib/format.ts`) and the hint texts in
  ProductDetails. They're generic, but they should move to a `ui` strings block in the
  config for other languages and clients.
- **Phone number format:** the regex in `Visit.tsx` assumes Lebanese numbers.
- **`formatPrice`:** uses the `en-US` locale.
- **Large-tile rhythm:** every 7th item in `Shop.tsx`.
- **Marquee speed:** 40s, in `globals.css`.
- **Hero:** the arch width (22rem) is fixed in `Hero.tsx`.
