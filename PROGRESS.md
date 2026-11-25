# Progress

Status values: `not started` · `in progress` · `done (awaiting review)` · `approved`

| Stage | Scope | Status |
|---|---|---|
| 0 | Project setup: rules, progress, CLAUDE.md, .gitignore | done (awaiting review) |
| 1 | Discovery and brand brief | not started |
| 2 | App scaffold, design tokens, site config | not started |
| 3 | Payload CMS backend: collections, roles, storage, seed, revalidation | not started |
| 4 | Motion foundation, hero, about | not started |
| 5 | Shop and lookbook | not started |
| 6 | Remaining sections, accessibility, performance, polish | not started |

---

## Stage 0: Project setup
**Status:** done (awaiting review)

- **Built:** stage workflow files only, no application code.
- **Files:** `docs/STAGE-RULES.md`, `PROGRESS.md`, `CLAUDE.md`, `.gitignore`
  (`docs/CLIENT-PROMPT.md` was added before this stage).
- **Decisions:** split the brief into the six stages below.
- **Known issues:** none.
- **Next step:** Stage 1.

## Stage 1: Discovery and brand brief
**Status:** in progress (blocked on network access, see below)
**CLIENT-PROMPT sections:** Inputs, Asset folder, Discovery step, Rules

**Done so far**
- Apify scrape ran (approved, about $0.09): 1 profile + 30 posts, saved and cleaned to
  `client-assets/data/instagram-profile.json` and `instagram-posts.json`
  (comments and tagged users removed).
- Key facts from the profile: "Dénvie by Denise", owned by @denise.joee, store at
  Bsarma, El Koura (main road, Hazim Center), open 10am–7pm, WhatsApp 71713236
  (+961), delivery available, 75.9k followers, verified. Bio links to a Maps short
  link: https://maps.app.goo.gl/H9Bx5yuFUM8UyumF9
- 29 of the 30 posts are phone-shot Reels (try-ons and rack walkthroughs); 1 is a photo
  of the new shop.

**Blocked:** the network policy denies the Instagram media hosts (`*.cdninstagram.com`,
`*.fbcdn.net`, about 50 random subdomains) and Google Maps (`maps.app.goo.gl`,
`www.google.com`). Wildcards can only be added in the environment's settings.

**Exact next step:** once the hosts are allowed, download the media from the URLs in
`client-assets/data/instagram-posts.json`. If the signed URLs have expired, re-run only
the post scraper (about $0.08). Then: Maps via Playwright, Pillow palette sampling,
MANIFEST.md, brand-brief.md.

- No reference sites or website were given. Sources are Instagram (Apify) and Google Maps
  (Playwright, no user photos).
- Give me the Apify cost estimate before running anything, and keep result limits low.
- Output: `client-assets/` with subfolders, `client-assets/MANIFEST.md`, `brand-brief.md`
  (palette sampled with Pillow, font pairing, tone, catalog, hours, contact, open questions).
- Motion patterns: no reference sites, so propose patterns suited to the brand and mark
  them as proposals.

## Stage 2: App scaffold, design tokens, site config
**Status:** not started
**CLIENT-PROMPT sections:** Tech, Keep it extractable, Code style

- Next.js (App Router, TypeScript) + Tailwind.
- One tokens file (colors, fonts, radii, motion intensity) taken from `brand-brief.md`.
- One typed site config (name, contact, nav, section order).
- Empty `/components/sections` and `/components/motion`; `.env.example`.

## Stage 3: Payload CMS backend
**Status:** not started
**CLIENT-PROMPT sections:** Product catalog management, Rules

- Payload v3 in the Next.js app, Neon Postgres (pooled connection) via `@payloadcms/db-postgres`.
- `@payloadcms/storage-uploadthing`, with the UploadThing domain in `next.config`.
- Collections: Product, Category, Media; global SiteSettings; restricted editor role.
- afterChange revalidation hooks; idempotent seed script from `client-assets/`.
- `CLIENT-GUIDE.md`.

## Stage 4: Motion foundation, hero, about
**Status:** not started
**CLIENT-PROMPT sections:** Pages/sections 1–2, Motion and design, Tech

- Lenis + GSAP ScrollTrigger setup with a reduced-motion fallback.
- Generic motion components: text reveal, counter, marquee, magnetic button.
- Hero: scroll-scrubbed video or canvas image sequence, word-by-word headline,
  "Shop the collection" CTA. About/story section, which may be pinned.

## Stage 5: Shop and lookbook
**Status:** not started
**CLIENT-PROMPT sections:** Pages/sections 3–4, Motion and design

- Shop by category from the CMS, featured pieces, hover quick-view and image swap.
- Editorial lookbook; at least two pinned sections in total across the site.

## Stage 6: Remaining sections, accessibility, performance, polish
**Status:** not started
**CLIENT-PROMPT sections:** Pages/sections 5–7, Tech, Motion and design

- Newsletter/VIP form (front-end only), store location, hours, contact, map placeholder,
  footer with socials.
- Accessibility audit, reduced-motion check, performance pass (lazy video, no layout
  shift, 60fps on mobile).
- Final list of placeholders to replace and things that should become configurable.

---

## Hardcoded values that should become configurable
_None yet._
