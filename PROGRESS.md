# Progress

Status values: `not started` · `in progress` · `done (awaiting review)` · `approved`

| Stage | Scope | Status |
|---|---|---|
| 0 | Project setup: rules, progress, CLAUDE.md, .gitignore | approved |
| 1 | Discovery and brand brief | approved |
| 2 | Design direction (docs/DESIGN-DIRECTION.md) | approved |
| 3 | Scaffold and pages (static, local content) | approved |
| 4 | Scroll motion (Lenis, GSAP, pinned sections, hero sequence) | done (awaiting review) |
| 5 | Keystatic CMS (swap lib/data to Keystatic; admin at /keystatic) | done (awaiting review) |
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
**Status:** approved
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
  served copies. (Stage 5 now keeps photos in the repo, managed through Keystatic.)
- Hero copy and story copy are mock.

**Next step:** Stage 4, scroll motion. Read the current GSAP and Lenis docs first.

## Stage 4: Scroll motion
**Status:** done (awaiting review)
**CLIENT-PROMPT sections:** Motion and design, Tech

**Built** (`components/motion`, all generic and prop-driven)
- Libraries: gsap 3.15.1 (ScrollTrigger + SplitText), @gsap/react 2.1.2, lenis 1.3.28.
  The docs sites are blocked here, so I used the Lenis README (GitHub), the @gsap/react
  README and the GSAP type definitions.
- `MotionProvider`: Lenis on the GSAP ticker, synced with ScrollTrigger, with smooth
  anchor links (64px header offset) and `autoToggle` (pauses while the quick-view
  dialog locks scroll). Provides `siteConfig.motion.intensity` through context.
- `useMotion(scope, setup, {query})`: the single entry point for every motion component.
  It wraps `useGSAP` + `gsap.matchMedia`, so animations only run with
  `prefers-reduced-motion: no-preference` and intensity > 0, and everything is reverted
  on unmount or when the media query changes.
- `ScrollSequence`: pinned hero. A canvas draws the image sequence (48 portrait / 42
  landscape WebP frames, chosen by orientation). An arch `clip-path` window opens to
  full screen, `data-seq-drift` words slide apart, and `data-seq-fade` content fades.
  The poster is server-rendered in the same clip shape (static fallback, no layout
  shift). Frames load when the browser is idle; the canvas DPR is capped at 1.5.
- `ScrollSteps`: pinned story from md up (images wipe up and zoom, text panels swap).
  Mobile and static get the alternating list.
- `HorizontalScroll`: pinned featured track from md up, with a brass progress line.
  Mobile and static get a native swipe row.
- `SplitReveal`: SplitText line or word masks with `autoSplit`. Above-the-fold text uses
  `.reveal-hold`, with a 2.5 s CSS safety net if JS fails.
- Also: `Reveal` (clip / fade), `Parallax` (transform only, oversized layer),
  `Marquee` (scroll-velocity boost, pauses on hover and off-screen), `Magnetic` (fine
  pointers only), `Counter`, `ScrubClip` (fabric arch opens), and `useHideOnScroll`
  (header).
- Sections wired up:
  - Hero: sequence, word-by-word tagline, magnetic CTA.
  - Marquee.
  - Featured: horizontal pin.
  - Story: pinned steps and counters.
  - Shop: staggered card reveals.
  - Fabric: arch scrub.
  - Lookbook: clip reveal plus parallax at 3 speeds.
  - VIP: magnetic button that morphs arrow → spinner → success.
  - Visit and footer: heading reveals.
  - The header is now `fixed` and hides on scroll down. The mobile menu links stagger in.
- Product hover: the alternate-angle photo wipes up (`clip-path`) instead of fading
  (also on keyboard focus). The quick-view pill is unchanged (always visible on touch).
- (Superseded: the hero now uses `ScrollVideo`, see below.) Old frame-sequence commands for reference:
  ```bash
  ffmpeg -i client-assets/video/hero_9x16.mp4 -vf "fps=8,scale=600:-2" -c:v libwebp -quality 48 public/media/sequence/<new-name-9x16>/%03d.webp
  ffmpeg -i client-assets/video/hero_16x9.mp4 -vf fps=12 -c:v libwebp -quality 48 public/media/sequence/<new-name-16x9>/%03d.webp
  ```
  Use a **new folder name** each time; reusing file names lets browser and Next.js image caches
  serve the old frames.
  ```text
  ```
- Assets: `public/media/sequence/{flow-9x16,flow-16x9}`. The fabric clip was re-encoded
  from 2.0 MB to 772 KB (540px wide).

**Checks**
- `tsc`, `eslint` and `next build` all pass.
- Playwright, scrolled through the whole page at desktop 1440 (wheel input through Lenis)
  and on a Pixel 7 with 4× CPU throttling:
  - Desktop: p50/p95 frame time 17/17 ms, 1 frame over 33 ms, CLS 0, longest task 63 ms.
  - Mobile at 4×: p50/p95 17/17 ms, 57 of 1,391 frames over 33 ms (~4%), CLS 0, longest
    task 73 ms.
- Reduced motion (desktop and mobile): 0 pins, no Lenis, no hidden text, the full static
  page renders.
- Cleanup: home → product → home twice gives 3 → 0 → 3 pins, with no console errors.
- axe WCAG A/AA with motion on: 0 violations. SplitText now only adds `aria-label` on
  headings.

**Fixes during review**
- The story pin overlapped the next content. ScrollTrigger turns off pin spacing when the
  parent is flex, so `pinSpacing: true` is now set explicitly on every pin.
- The step zoom scaled the arch box instead of the image (`data-step-zoom`).
- `md:order-2` put beat 2 on top of beat 3 while pinned.
- SplitText `aria-label` on a `<p>` was flagged by axe.

**Performance concerns**
- **Hero frames:** 1.9 MB (portrait) or 2.7 MB (landscape), loaded at idle on first visit,
  even if the visitor never scrolls. Options: load on first scroll or interaction, use
  fewer frames, or a short scrubbed `<video>`. Real 4K footage will make this bigger,
  so budget for it.
- **Initial mobile load:** ~2.8 MB (images 1.7 MB incl. frames, JS 637 KB raw / ~240 KB
  gzipped, fonts 288 KB, CSS 40 KB). GSAP + SplitText + Lenis are part of that JS.
- **Fonts (288 KB):** Fraunces with the SOFT and opsz axes plus italic. Option: drop
  italic or one axis, or subset further.
- **Both hero posters preload** (portrait and landscape, ~40 + 76 KB); one is wasted per
  device. Could use `getImageProps` art direction.
- **Mobile jank:** at 4× throttle ~4% of frames are over 33 ms, mainly while the hero
  canvas decodes and draws frames on first scroll. Pins are md+ only, and touch scroll
  stays native (Lenis smooths the wheel only).
- **Lookbook parallax** adds scrubbed transforms on 8 images; light, but it's the next
  candidate to drop if a real device stutters.
- Measured in headless Chromium with CPU throttling, not on a real mid-range phone. Test
  on a device in Stage 6.

**Decisions**
- Pins and the horizontal track are desktop/tablet only. Phones keep native swipe and
  stacked layouts for comfort and performance.
- `siteConfig.motion` is now just `{ intensity }` (0–1). It scales pin lengths, parallax
  distance, zooms and offsets; 0 turns motion off completely. The old `heroMode` and
  `heroLayout` fields were removed: the hero picks its frames by orientation.
- The header became `fixed` (main has `pt-16`, the hero `-mt-16`) so the hero pins from
  the very top.

**Known issues**
- The hero footage is the Instagram stand-in (Christmas window, 720p source).
- The marquee duplicates its items for the loop (the copy is `aria-hidden`).

**Follow-up fixes after your review (in your own browser, ~1400×700 viewport)**
- **Top bar:** when the header hid, the shop's sticky filter bar stayed 64px down, leaving
  a gap where products scrolled through. `useHideOnScroll` now publishes
  `--header-offset`, and the bar sticks at that offset with a smooth transition.
- **Hero overlap on short screens:** "LB" and the tagline were positioned separately and
  collided. Landscape is now a grid around the arch: the words share a row and the
  tagline and CTA sit under "LB". Word size also scales with height (`16svh` cap).
- **Hero lag on slow scroll:**
  - Removed `scrub: 0.6` (it stacked lag on top of Lenis).
  - Frames are `decode()`d before use and load every 4th one first.
  - Adjacent frames crossfade while scrolling slowly. This switches itself off on fast
    scroll, or if draws take more than 8 ms on the device.
  - The canvas is never larger than the frames.
  - Measured, 1400×700, slow scroll: before p95 17 ms (frames visibly stepping);
    after p95 17 ms with the canvas changing almost every frame.
  - At 4× CPU (headless, software canvas): desktop p50/p95 50/100 ms (was 33/67).
    Phone 17/33 ms.
- **Image quality:**
  - The sources are 720p Reel frames. Reel covers turned out *blurrier*, because
    Instagram upscales them (measured on 7 products).
  - The large shop tile is now used only when a photo is ≥1200px wide.
  - Photos are served at quality 85 (`images.qualities: [75, 85]`).
  - Mild unsharp-mask applied to the 28 low-res served copies in `public/media`
    (originals untouched).
  - Photo width and height are recorded in `content/products.ts`.
- **Hero frames:** regenerated at higher resolution. 30 portrait frames at 720px wide
  (1.9 MB) and 30 landscape frames at 1440px (2.7 MB), lightly sharpened.

**Hero: scroll-driven video (replaces the image sequence)**
- **Source:** your Google Flow clips (`client-assets/video/hero_16x9.mp4` and `hero_9x16.mp4`,
  7.9 s at 24 fps). It's an AI mood film, not the real shop; the alt text and MANIFEST say so.
- **Why the change:** you saw the hero "jump in steps" and "freeze then catch up" (Mac
  Chrome and iPhone Safari, production build).
  - Steps: an image sequence can only show as many distinct pictures as it has frames,
    about 10 per second at a slow scroll.
  - Freezes: on the iPhone over the hotspot only 21 of 63 frames had arrived when
    scrolling started (57 after 3.6 s).
- **How it works now** (`components/motion/ScrollVideo.tsx`):
  - A muted `<video>` plays toward the time that matches the scroll position, with
    `playbackRate` 0.5–3× following the scroll. The hardware decoder gives smooth 24 fps.
  - Scrolling back, or a big jump, seeks (throttled to every 60 ms). It pauses when it
    catches up.
  - If `play()` is refused (iOS Low Power Mode, data saver), it falls back to seeking.
  - The arch clip, the words drifting and the fades are unchanged.
  - Reduced motion shows the poster only, and the video isn't downloaded.
- **Files:**
  - `public/media/hero/flow-16x9.mp4` (1.9 MB) and `flow-9x16.mp4` (2.3 MB), H.264
    CRF 28, keyframe every 1 s, faststart, no audio.
  - WebP posters (50 / 42 KB).
  - The frame sequences (7.7 MB, 158 files) and `ScrollSequence.tsx` were removed.
- **Measured** (slow scroll through the hero):
  - Mac-like 1400×700 at 2× density: the picture updated 56×/s (was ~10), 0 frames over
    33 ms, ready to play in 0.4 s.
  - Phone at 4× CPU on a ~4 Mbit/s network: 31 updates/s, p95 17 ms, ready in 2.8 s.
  - It stays in sync with the scroll in both directions.
- **Not tested here:** iOS Safari (WebKit isn't installed in this container). Please test on
  your iPhone. Scrolling *up* is seek-based, so it's slightly less fluid than scrolling down.

**Hero performance pass (animation-performance skill)**
- **Cause 1, arch `clip-path` repainting the full-screen video layer every frame.** Replaced
  with composite-only transforms:
  - the window scales from the arch to full screen
  - the inner layer is counter-scaled by the exact inverse
  - the rounded top is a paper-coloured SVG cap that fades out (opacity)
  - the static fallback keeps the CSS clip-path
  - the start state matches the static render to within 0.2% of pixels on desktop and 0.6%
    on phone
- **Cause 2, video play/pause flip-flop at slow scroll** (a 0.5× minimum rate overtook the
  scroll). It now follows the smoothed scroll speed (0.07–4×), changes the rate in 0.05
  steps, and pauses only after the scroll has been still for 150 ms. Play/pause flips during
  a slow scroll: many → 1–2.
- **Cause 3, `backdrop-filter: blur`** on the header (over the video) and the shop filter bar.
  Removed; both now use opaque paper backgrounds.
- **Cause 4 (phones):** `ScrollTrigger.config({ ignoreMobileResize: true })`, so pins don't
  re-measure when the address bar moves.
- **Measured, then:** `will-change: transform` on the two scaling layers (Chrome was
  re-rasterizing them every frame), and the posters are hidden once the video shows.
- **Trace, slow hero scroll at 2× density:** paint events 620 → 29; raster 1273 → 188 ms;
  layer assembly 1054 → 212 ms.
  **Phone:** raster 438 → 70 ms; layer assembly 1632 → 261 ms.
  No frames over 33 ms; the video updates ~59×/s.
- **Needs a real-device check** on your Mac (Chrome) and iPhone (Safari). These are headless
  Chromium measurements.

**Skills pass (gsap-framer-scroll-animation, design-taste-frontend)**
- **Scroll:**
  - The GSAP global setup is guarded for the server.
  - ScrollTrigger refreshes after the web fonts load.
  - Scroll position is kept per page across client navigation: new pages start at the top,
    and Back/Forward restore exactly. Lenis is resized before restoring; it used to clamp to
    the previous page's height (Back landed at 1,058 px instead of 12,790 px).
- **Hero video:** the playback rate is now clamped to at least 0.1 (Chrome rejected 0.05, which
  threw an error every frame during very slow scrolling).
- **Overflow:** the pinned featured track overflowed the page (1,976 px wide at 1440,
  1,311 px at 768). It's now clipped with `overflow-x: clip` on its wrapper. Every width is
  exact again, and the track still slides.
- **Taste checker** (consistency.mjs, copy-lint; run as a place page):
  - Fixed:
    - Redundant section eyebrows (copy-lint warned 35 labels); only the hero's fact line
      remains.
    - The placeholder email printed in Visit is now hidden until a real one exists.
    - Photo hover is 1.03 over 0.6 s (`--dur-image`).
  - Kept, with reasons:
    - `phone-number`: the real client WhatsApp.
    - `off-viewport` / `cut-text`: the featured track by design.
    - `empty-visual`: lazy images measured before they loaded.
    - `text-contrast`: story panels caught mid-fade.
    - `photo-upscale`: the known 720p Reel frames.
  - Flagged: the VIP form confirms "You're on the list" without storing anything (the
    front-end stub from the brief). Wire it in Stage 5 so the message becomes true.
- **Open decision for you:** the taste skill forbids, for a shop page:
  - Lenis smooth scroll
  - scroll reveals, stagger, parallax, the marquee, counters and magnetic buttons
  - words on photographs (the lookbook captions) and dimming photos on hover
  - an arch-shaped (rounded) photograph

  It also wants the Visit block on screen 2, directly after the hero. Your brief asks for
  most of these, so they're unchanged until you decide.
- **`/review-animations` (run by you): verdict Block. All 13 findings fixed:**
  - Shop filter bar: no more `top` animation. It sits at `top-16`, and an IntersectionObserver
    marks it `data-stuck` so it follows the header with a transform only while stuck.
  - Filtering no longer replays the 800 ms staggered reveal. The reveal plays on first view
    only; filter swaps use a 200 ms opacity fade.
  - Quick-view drawer: keyframes replaced by transitions with `@starting-style`. It opens in
    400 ms on `--ease-drawer` (0.32, 0.72, 0, 1) and closes in 250 ms; the backdrop fades.
  - `--dur-fast` 0.35 s → 0.18 s (all hovers and buttons). Gallery crossfade 800 → 200 ms.
    Alternate-angle wipe 800 → 300 ms. Lookbook dim and map card 800 → 200 ms `ease`.
  - Press feedback `scale(0.97)` on buttons, pills, size and colour options, quick view, close,
    the header CTA and the menu button. On magnetic buttons it sits on the wrapper, because
    GSAP writes inline `scale: none` on the element it moves.
  - Explicit transition properties (no broad `transition`).
  - Magnetic easing `elastic.out` → `power3.out` 0.4 s.
  - "Open now" pulse removed.
  - Mobile menu links: 250 ms with a 40 ms stagger.
  - No hover zoom under reduced motion.
  - Verified in the browser: bar positions (in flow 587 px; stuck at 0 or 65 px with the
    header hidden or shown), cards visible 250 ms after a filter click, drawer settled
    within 450 ms and gone 250 ms after closing, pressed scale 0.97. No overflow at
    390/768/1440, axe clean, hero trace unchanged.

**Hero first-scroll stutter**
- **Cause 1, measured:** when the header hid (~120 px into the hero), `useHideOnScroll` set
  `--header-offset` on `<html>`, an inherited variable, so the whole page was re-styled. It
  then read `offsetHeight`, forcing that work into the frame: a 27 ms forced style and
  layout, giving a 33 ms frame on a 4× slower CPU. The variable is now set only on
  `[data-follow-header]` elements (the shop filter bar), and the height is measured once.
  The forced recalc is gone from the trace.
- **Cause 2, real devices only:** the first `play()` spins up the hardware video decoder. It's
  now warmed when the video loads (play, then pause at frame 0).
- **Lenis + ScrollTrigger on touch:** Lenis `syncTouch: true`, so touch scrolling runs through
  the same frame loop as ScrollTrigger and the hero transforms move in step with the finger
  instead of trailing native iOS scroll. Horizontal rows keep native swipes via
  `data-lenis-prevent-horizontal` (featured track, filter pills).
- **Checks:**
  - Touch swipe through the hero: p95 17 ms, 0 slow frames, video in sync.
  - Featured row still swipes sideways.
  - First second of scrolling: 0 slow frames on Mac at 2× and at 4× CPU; one remaining
    33 ms frame on the phone at 4× CPU.
  - Full regression suite passes.
- **Risk:** Lenis notes `syncTouch` can be unstable on iOS < 16. **Needs an iPhone check.**

**Hero redesign: 3D corridor of arches (replaces the scroll-driven video)**
- **Why:** the scrubbed video still felt laggy on your Mac and iPhone. Tying video playback
  to scroll is fragile on real devices, whatever the tuning. You chose option 1, "walk through
  the arches".
- **How it works** (`components/motion/DepthArches.tsx`, placement CSS in `app/globals.css`
  under `[data-arch]`):
  - Six photo arches line two walls, angled toward the centre (on phones they run along a
    diagonal). A seventh, larger arch at the end loops the Flow film.
  - Scrolling (pinned, 260% × intensity) moves one "world" element along the depth axis,
    and arches fade in from fog and fade out as you pass them. The title layer fades out first.
  - Each arch's 3D position is plain CSS, so the server renders the finished scene. That is
    also the reduced-motion and no-JS version, with no layout shift.
  - On load, the corridor glides in from the distance (1.8 s). On a desktop mouse, the scene
    tilts up to 3° toward the pointer.
  - The film plays normally (`AutoplayVideo`, only while visible); it is never scrubbed.
- **Quality:**
  - Arches are sized at their largest on-screen size and only ever shrink with distance,
    so photos are never upscaled.
  - Photos are the client's 1800px storefront, plaid dress and lookbook shots, alternating
    with three stills from the Flow film (`public/media/hero/arch-*.jpg`, 720×1280).
- **Gotcha:** inside a 3D scene, Chrome can give a picture its own layer, which a parent's
  rounded `overflow: hidden` doesn't clip. The arch shape is therefore a static `clip-path` on
  the picture itself.
- **Measured** (slow scroll through the whole hero):
  - Mac-like 1400×700 at 2×: 0 layouts, 3 ms of paint in total, p95 17 ms, 0 slow frames.
  - Phone at 4× CPU: 0 layouts, 20 ms of paint, p95 17 ms, 1 slow frame.
  - axe clean, no horizontal overflow, reduced motion shows the static scene.
- **Removed:** `ScrollVideo.tsx`, the landscape film and its poster. The hero props are now
  `arches` and `film`.
- **Not tested here:** real-device feel on iPhone Safari and Mac trackpad. Please try it.

**Hero: real shop photos and footage only** (the AI Flow film and its stills are no longer used)
- Arches, nearest first: dusk storefront with the Dénvie sign (`public/media/store/storefront-dusk.jpg`,
  1800×2400 from the 3072×4096 Instagram original), red coat, daylight storefront, leather
  shearling jacket, grey check coat, brown blazer (1320–1800 px wide).
- Film in the last arch: `public/media/hero/shop-walk.mp4`, the owner in the shop interior, from
  `client-assets/video/store-walk-Df96Mh6so7e.mp4` (6 s, H.264 CRF 24, no audio, 1.1 MB) +
  WebP poster.
- All from the client's Instagram: the client must confirm rights (see MANIFEST). The owner
  appears in most of them.

**Pitch prep (client feedback)**
- Removed the "Worn in Koura" lookbook and "Join the VIP list" sections, and the Lookbook nav
  link (config entries only; the generic `Lookbook` / `Newsletter` components stay in the
  starter for other clients).
- Story ("A little shop, full of love") now pins on phones too: picture on top, text below,
  pictures wipe in per step (`ScrollSteps` lost its `min-width: 768px` gate). The zooming
  photo has its own layer: phone at 4x CPU went from 9 slow frames to 0.
- Mobile menu: renders beside the header (it collapsed on iOS inside the transformed header),
  curtain + staggered link animation; closing it no longer hides the header.

- Cut-out "Denvie" letters (`components/sections/CutoutWord.tsx`, section `cutout` before Visit):
  the word is real text, black on a paper box with `mix-blend-mode: lighten` over a photo, so
  the photo only shows inside the letters. The photo drifts via `Parallax` (transform only):
  phone at 4x CPU, 16 ms paint, 0 slow frames. Photo: `public/media/store/storefront-dusk-wide.jpg`,
  a 2880px crop of the 3072px dusk storefront (holiday window: swap it after the season).
  Idea borrowed from a template reel (SmartDuke "HALE"); built from scratch, no code copied.

- Clothing rail for "This season's favourites" (stand-in until Denise shoots pieces on hangers):
  brass rail + SVG hanger per piece (`FeaturedProducts`), pieces sway with the rail's speed and
  spring back (`HorizontalScroll`: `[data-sway]` children, rotation only, ticks only while on
  screen via IntersectionObserver). Desktop 2x: 0 slow frames, 96 ms paint; phone 4x CPU: 0.
  Instagram search for hanger photos: 375 posts scraped (~$0.72); 343 Reels, 32 photo posts that
  are mostly supplier catalogue shots (not usable), so the rail uses the existing product photos.

- The cut-out moved into the hero: "Denvie LB" is filled with the dusk window photo via
  `background-clip: text` under a velvet tint (bright decals can't break the letters; wine text if
  the image fails). The separate cut-out section was removed from the config; the generic
  `CutoutWord` component stays in the starter. Fill: `public/media/hero/title-fill.jpg` (1800px).

- Product page transition (React 19.3 `<ViewTransition>`, no library): the clicked card's photo
  flies into the product page's photo frame (`share="morph"`, 550 ms on the drawer curve) while
  the page crossfades; the details slide up. The card names its photo only once clicked (the
  same product can be on the rail and in the grid; duplicate names cancel a view transition).
  Off under reduced motion. Browsers without the API just navigate normally.

- Fly-back: the product page has a "← Back" link (`data-back`): it returns to the saved scroll
  position and the photo flies back into the card it came from (module-level `lastFlight` in
  `ProductCard` remembers rail vs shop copy). Scroll is now restored in a layout effect
  (`MotionProvider`) so the transition's "after" snapshot is taken at the right position, and
  scrubbed tweens are jumped to the end. Browser Back / iOS swipe-back still return instantly:
  React deliberately skips view transitions for popstate (the browser animates those itself).

- Removed the fabric close-up ("Made to be touched") and Visit ("Come try it on") sections and
  the footer closing line. The footer has `id="visit"` (menu "Visit" and "Visit us" product
  buttons land there) and a "Location" Google Maps link under WhatsApp. Opening hours now appear
  nowhere on the site (they lived in the Visit section).

**Next step:** Stage 5, Keystatic CMS. Read the current Keystatic docs first.

## Stage 5: Keystatic CMS
**Status:** done (awaiting review)
**CLIENT-PROMPT sections:** Product catalog management, Rules

Decided 2026-12-01 (replaces Payload + Neon + UploadThing): free, one account (GitHub),
no database or image service, changes versioned. Changes go live after a rebuild (~2-3 min).

**Built**
- `@keystatic/core` 0.6.10 + `@keystatic/next` 5.0.5 (keystatic.com is blocked here, so I read
  the docs source on GitHub and the package code). `sharp` is now a direct dependency (it was
  already installed through Next).
- `keystatic.config.ts`:
  - **Products** (`content/products/<slug>.json`): name + web address, position, category
    (relationship), description, price, price display, photos, sizes, colours, material,
    stock, featured, enquiry action, custom message, "To confirm" notes (the `mock` flags).
  - **Categories** (`content/categories/<slug>.json`): name, position.
  - **Shop details** singleton (`content/settings.json`): contact, Instagram, address + map
    position, time zone, opening hours (days as checkboxes), social links, "To confirm".
  - Photos: `public/media/products/<slug>/photos/<n>.<ext>` (Keystatic's own naming).
  - Storage: local in `next dev`; GitHub (`denisebydenvie/denvie-lb`) everywhere else, since
    local mode has no login. `NEXT_PUBLIC_KEYSTATIC_STORAGE=github` switches dev to GitHub mode,
    which is needed once to create the GitHub app (Keystatic only allows that in dev).
- Admin: `app/keystatic` (own root layout, no site chrome, `noindex`) and
  `app/api/keystatic/[...params]`. The handler is created on first request, so the site still
  builds without the secrets; only `/api/keystatic` returns 500 until they're set.
- The site moved into the `app/(site)` route group (no code changes) so the admin has its own
  root layout.
- `lib/data`: Keystatic reader, same signatures and `lib/types`. `'use cache'` with
  `cacheLife({ revalidate: Infinity, expire: Infinity })`: pages stay fully static, because
  content only changes through a commit + rebuild. Photo width/height are read with sharp
  (the shop's large tile still needs them). Alt text is generated as before
  ("<name>, front view" / "alternate view"), so there's no alt field to fill in.
- `scripts/migrate-content.mts` (`node scripts/migrate-content.mts`): reads the Stage 3 data,
  now in `scripts/seed/*.ts`, writes the JSON and moves photos to Keystatic's paths. It only
  writes what's missing, so re-running never overwrites edits. Its output is byte-identical
  to what Keystatic writes on save.
- `.github/workflows/compress-photos.yml` + `scripts/compress-photos.mjs`: on a push touching
  product photos, shrinks any photo over 2400px or 1 MB (or with EXIF rotation) to 2400px,
  quality 82, same file name and format, and commits it back. Files that are already small
  are never re-encoded. A 3072×4096 1.5 MB test photo became 0.5 MB.
- `.env.example` (Keystatic's 4 variables + the dev switch, no values), `CLIENT-GUIDE.md`
  (client how-to + developer one-time setup), `next.config.ts` `allowedDevOrigins:
  ["127.0.0.1"]` (Keystatic's GitHub mode redirects there in dev).

**Checks**
- `tsc`, `eslint` and `next build` pass. All site routes are still static (○).
- Before/after, both production builds side by side, at 1440 and 390 with reduced motion,
  home + all 9 product pages: identical visible text, image list (alt, size, loaded), links
  (only the port differs) and page heights, and **0 differing pixels** on all 20 full-page
  screenshots. With motion on: same pins (3 desktop / 2 phone), product click works, no
  console errors.
- Admin (local mode, Playwright): opens, lists products, edits and saves a product, a category
  and the shop details (the diff is just the edited line), uploads a 1.5 MB photo
  (saved as `photos/2.jpg`). Dev pages show edits on refresh. Test edits were reverted.
- GitHub mode in dev reaches "Log in with GitHub" with no errors. The real login, GitHub saves
  and the Action were **not** run (no GitHub app exists yet, and the Action only runs on
  GitHub).

**Decisions**
- Products got a **Position** field (10, 20, 30…). Keystatic lists entries by slug, and the shop
  order matters (the first item gets the large tile).
- The Action commits the compressed photo, which triggers a second build on the host for photo
  saves. Adding `[skip netlify]` to its commit message would avoid that, at the cost of the
  live site keeping the large original until the next save.
- `scripts/seed/*.ts` stays as the migration source; the site no longer reads it.

**Known issues**
- **Setup needed before the client can log in** (CLIENT-GUIDE.md, "For the developer"): repo
  ownership, create the GitHub app, add the callback URL, copy 4 variables to the host.
- The original photo stays in Git history even after the Action shrinks it (the repo still
  grows by the upload size). Fine at this catalog size.
- The category dropdown and photo list show slugs/file names (`dresses`, `photos/0.jpg`), not
  names or thumbnails: Keystatic limitations.
- Stage 4 is still marked "done (awaiting review)".

**Follow-up: catalogue size, hosting and photos (decided with you, 2026-12-01)**
- Denise has about **250 products** (photos on her phone). A 2–3 minute delay after saving is
  fine; budget free or up to $30/month. Decision: **keep Keystatic, move hosting to Vercel Pro
  (about $20/month)**. Netlify's deploy credits run out with frequent saves; Vercel Hobby isn't
  allowed for a shop and its image allowance is too small. Payload + a database is the upgrade
  path past about 500 products or if changes must be instant.
- Admin polish: Denvie logo, "Shop"/"Settings" menu headings, name column in the lists.
- **Photos shrink in the browser** (`lib/photo-field.ts`): when Denise picks a photo, the admin
  resizes it to at most 2400px JPEG q82 (EXIF rotation applied) before it's saved, so phone
  originals never reach Git. Photos already small (≤2400px and ≤1 MB) are kept as is. Tested in
  the admin: 1.5 MB 3072×4096 → 0.63 MB 1800×2400; a rotated photo came out upright. HEIC files
  that the browser can't decode (Chrome) are kept, and the GitHub Action still shrinks them.
- **For Stage 6:** with 250 products the home page can't list the whole shop. Move the full
  shop to its own `/shop` page with "Load more", and keep favourites + a selection on the home
  page. Importing the 250 products from her phone needs a plan (bulk photo hand-over + a
  spreadsheet, or entering them in the admin).

**Follow-up: daily publishing (decided with you)**
- Netlify Personal allows about 60 production deploys a month, and every save was a deploy. Now
  production builds only from a Netlify build hook (`netlify.toml` `ignore` skips all other
  production builds; deploy previews still build). `.github/workflows/publish.yml` calls the hook
  at **20:00 Beirut** (cron at 17:07 and 18:07 UTC, keeps the run that is 20:xx in Beirut, for
  summer and winter time) when `main` has commits from the last 26 hours. **Run workflow** publishes
  right away. About 30 deploys a month at most, however many edits.
- Setup: build hook URL as the repository secret `NETLIFY_BUILD_HOOK` (CLIENT-GUIDE.md, step 8).
- Not verified here (Netlify docs are blocked): that skipped builds use no credits. Check
  Netlify → Usage after the first day. A missed GitHub schedule run (rare) is caught by the next
  day's run only if there is a newer change; otherwise use Run workflow.
- If you move to Vercel: replace `netlify.toml` with Vercel's "Ignored Build Step" and point the
  secret at a Vercel deploy hook.

**Hardcoded, could become configurable:** the repo name and admin brand name in
`keystatic.config.ts`; the 2400px / 1 MB / quality 82 limits in `compress-photos.mjs`; the
generated alt-text wording in `lib/data`.

**Next step:** your review of Stage 5, then the one-time GitHub setup. After that, Stage 6.

## Stage 6: Accessibility, performance and polish
**Status:** not started
**CLIENT-PROMPT sections:** Tech, Motion and design

- Keyboard and screen-reader pass, reduced-motion check, Lighthouse/performance
  (lazy video, CLS, 60fps on mobile).
- Final list of placeholders to replace and things that should become configurable.

## Hardcoded values that should become configurable
- **Language:** English only (`siteConfig.locale`). It should become a real option in
  the multi-client starter.
- **UI strings inside components:** "Back", "Material:", "Opening hours", "Location",
  "Show photo N", the availability labels (`lib/format.ts`) and the hint texts in
  ProductDetails. They're generic, but they should move to a `ui` strings block in the
  config for other languages and clients.
- **Phone number format:** the regex in `Visit.tsx` assumes Lebanese numbers.
- **`formatPrice`:** uses the `en-US` locale.
- **Large-tile rhythm:** every 7th item in `Shop.tsx`.
- **Marquee speed:** default 40 px/s in `components/motion/Marquee.tsx`.
- **Hero arch insets:** ("25% 9% 25% 9%" / "15% 34% 11% 34%") and the pin length (220%)
  are set in `Hero.tsx` / `ScrollSequence`.
- **Motion constants:** easing names and durations inside motion components (e.g.
  `expo.out`, 1.1 s). They could map to the token easings.
- **Header height (4rem):** assumed in the layout padding, the Lenis anchor offset and
  the hero text positions.
