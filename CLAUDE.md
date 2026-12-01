# CLAUDE.md

Marketing website and editable product catalog for **Denvie LB**, a women's fashion shop
in El Koura, Lebanon. It should be easy to extract later into a reusable multi-client starter.

## Read first, every session
1. `docs/STAGE-RULES.md`: how every stage runs. Follow it strictly.
2. `PROGRESS.md`: stage status, what's done, and the exact next step.
3. `docs/CLIENT-PROMPT.md`: the full brief. Read only the sections the current
   stage lists in `PROGRESS.md`.

## Key files (created as stages progress)
- `brand-brief.md`: derived brand, palette, fonts, tone, catalog, open questions (Stage 1)
- `client-assets/` + `client-assets/MANIFEST.md`: downloaded assets and rights status (Stage 1)
- `docs/DESIGN-DIRECTION.md`: tokens, section layouts, motion, config shape, enquiry flow (Stage 2)
- `CLIENT-GUIDE.md`: plain-language Keystatic guide for the client, plus one-time setup (Stage 5)
- `.env.example`: required environment variables, with no values

## Code map (Stage 3)
- `app/tokens.css`: ALL brand values (Tailwind `@theme`). `app/fonts.ts`: brand fonts.
- `site.config.ts`: typed client config (brand, nav, enquiry, motion, ordered sections + copy).
- `keystatic.config.ts`: CMS schema (products, categories, `settings` singleton). Admin at `/keystatic`
  (`app/keystatic`, API `app/api/keystatic`); the site lives in the `app/(site)` route group.
- `content/**/*.json`: Keystatic's files. Read ONLY via `lib/data` (Keystatic reader; an ESLint rule
  enforces this). Photos in `public/media/products/<slug>/photos/<n>.<ext>`.
- `scripts/migrate-content.mts` (+ `scripts/seed/`): re-runnable Stage 3 → Keystatic migration.
  `scripts/compress-photos.mjs` runs in `.github/workflows/compress-photos.yml`.
- `components/sections/*`: generic, prop-driven sections. `components/ui/*`: shared pieces.
- `lib/enquiry.ts` (no-checkout enquiry), `lib/newsletter.ts` (stub, brand module).
- `components/motion/*`: GSAP/Lenis components (Stage 4). Always go through `useMotion()`, which
  handles reduced motion, `siteConfig.motion.intensity` and cleanup. Set `pinSpacing: true` on pins.
- Next.js 16 docs are bundled in `node_modules/next/dist/docs/`; see `AGENTS.md`.

## Stack
Next.js (App Router, TS) · Tailwind · GSAP + ScrollTrigger · Lenis · Keystatic (Git-based
CMS, admin at `/keystatic`, content and photos stored in the repo). Read current docs before
using any of them. (Keystatic replaced Payload + Neon + UploadThing on 2026-12-01.)

## Non-negotiables
- Do one stage per session. Never start the next stage.
- Never commit secrets. `.env` is gitignored.
- Brand values go in the tokens file and client content in the config file or CMS,
  never inside generic components.
- Assets come only from the client's Instagram. Never from Google Maps user uploads.
- Ask before major decisions the sources can't answer.
