# Progress

Status values: `not started` · `in progress` · `done (awaiting review)` · `approved`

| Stage | Scope | Status |
|---|---|---|
| 0 | Project setup: rules, progress, CLAUDE.md, .gitignore | approved |
| 1 | Discovery and brand brief | approved |
| 2 | Design direction (docs/DESIGN-DIRECTION.md) | done (awaiting review) |
| 3 | App scaffold, design tokens, site config | not started |
| 4 | Payload CMS backend: collections, roles, storage, seed, revalidation | not started |
| 5 | Motion foundation, hero, about | not started |
| 6 | Shop and lookbook | not started |
| 7 | Remaining sections, accessibility, performance, polish | not started |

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
**Status:** done (awaiting review)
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

## Stage 3: App scaffold, design tokens, site config
**Status:** not started
**CLIENT-PROMPT sections:** Tech, Keep it extractable, Code style

- Next.js (App Router, TypeScript) + Tailwind.
- One tokens file (colors, fonts, radii, motion intensity) taken from `docs/DESIGN-DIRECTION.md`.
- One typed site config following section 5 of `docs/DESIGN-DIRECTION.md`.
- Empty `/components/sections` and `/components/motion`; `.env.example`.

## Stage 4: Payload CMS backend
**Status:** not started
**CLIENT-PROMPT sections:** Product catalog management, Rules

- Payload v3 in the Next.js app, Neon Postgres (pooled connection) via `@payloadcms/db-postgres`.
- `@payloadcms/storage-uploadthing`, with the UploadThing domain in `next.config`.
- Collections: Product, Category, Media; global SiteSettings; restricted editor role.
- afterChange revalidation hooks; idempotent seed script from `client-assets/`.
- `CLIENT-GUIDE.md`.

## Stage 5: Motion foundation, hero, about
**Status:** not started
**CLIENT-PROMPT sections:** Pages/sections 1–2, Motion and design, Tech

- Lenis + GSAP ScrollTrigger setup with a reduced-motion fallback.
- Generic motion components: text reveal, counter, marquee, magnetic button.
- Hero: scroll-scrubbed video or canvas image sequence, word-by-word headline,
  "Shop the collection" CTA. About/story section, which may be pinned.

## Stage 6: Shop and lookbook
**Status:** not started
**CLIENT-PROMPT sections:** Pages/sections 3–4, Motion and design

- Shop by category from the CMS, featured pieces, hover quick-view and image swap.
- Editorial lookbook; at least two pinned sections in total across the site.

## Stage 7: Remaining sections, accessibility, performance, polish
**Status:** not started
**CLIENT-PROMPT sections:** Pages/sections 5–7, Tech, Motion and design

- Newsletter/VIP form (front-end only), store location, hours, contact, map placeholder,
  footer with socials.
- Accessibility audit, reduced-motion check, performance pass (lazy video, no layout
  shift, 60fps on mobile).
- Final list of placeholders to replace and things that should become configurable.

---

## Hardcoded values that should become configurable
_None yet._ Note for later: the single language (English) should become a config option
when the starter is made multi-client.
