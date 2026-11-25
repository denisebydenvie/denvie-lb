Build a visually stunning, motion-driven marketing website for a women's fashion
clothing shop, with a client-editable product catalog backend. The codebase must
be easy to extract into a reusable multi-client starter later.
 
## Inputs (the only things I provide)
- Name: Denvie LB
- Category: Women's Fashion
- Location: El Koura - Lebanon
- Reference sites I like: none
- Website: none
- Google Maps: done
- Instagram: https://www.instagram.com/denvie_lb?cnvx=MWRpejYyMG5nbmM4aQ%3D%3D
 
Everything else (audience, brand feel, colors, fonts, tone of voice, product
catalog, hours, contact details, photos, logo) must be derived from the sources
above. Do not ask me for it unless discovery fails to find it.
 
## Asset folder
Create ./client-assets/ yourself, with subfolders as needed (for example
photos/, logo/, fonts/, lookbook/, icons/, video/). Download assets automatically
into the matching subfolder and keep a ./client-assets/MANIFEST.md listing every
file with its source URL and whether it is cleared for use or needs the client's
confirmation.
 
## Discovery step
1. Reference sites: use Playwright to load each one. Note layout patterns,
   typography, and what makes them feel premium. Study the MOTION specifically:
   scroll through the full page taking screenshots at several scroll positions
   (or record a video), inspect which libraries and techniques are used
   (smooth scroll, scroll-scrubbed video, pinned sections, text reveals, WebGL,
   marquees, hover effects), and describe each pattern in plain language.
   Use them as inspiration only. Never copy their code, text, video, or images.
2. Website (if provided): use Playwright to load all key pages. Extract the
   product catalog (items, descriptions, prices, sizes, colors/materials),
   about text, store hours, address, phone, and contact details. Inspect the
   CSS and screenshots to identify brand colors, fonts, and tone. Download the
   logo, images, videos, and any self-hosted or Google font files into
   ./client-assets/.
3. Google Maps: use Playwright (the page is JavaScript-rendered, so a plain fetch
   is unreliable). Extract address, hours, phone, category, and recurring themes
   in reviews. Do NOT download user-uploaded photos from Maps.
4. Instagram: use the Apify MCP server (instagram-profile-scraper and
   instagram-post-scraper) to pull the bio, the latest ~30 posts, captions, and
   hashtags. Tell me the estimated cost before running anything large and keep
   result limits low.
   - Download the best outfit, lookbook, detail, and logo images (and any short
     video clips) into ./client-assets/ right away, since Instagram URLs expire.
     Never hotlink them.
   - Mark them in MANIFEST.md as "from Instagram: client must confirm rights".
   - If the scrape fails or returns little, don't retry repeatedly. Tell me and
     continue with the other sources.
5. Derive the missing brand inputs: target audience, brand feel, color palette
   (hex estimates, sampled from real images where possible, e.g. with Pillow),
   font pairing (client's fonts if found, otherwise close Google Fonts matches),
   and tone of voice.
6. Write brand-brief.md: brand summary, colors, fonts, tone, product catalog
   content, hours, contact info, motion patterns found on the reference sites
   and which suit this brand, downloaded assets, and anything uncertain or
   needing client confirmation (prices and stock levels are often outdated).
 
## Pages / sections
1. Hero: full-screen, striking visual or scroll-scrubbed video, brand name,
   tagline, "Shop the collection" CTA
2. About / story
3. Shop: categorized by collection/type, easy to scan, with featured-piece
   highlights (data comes from the CMS)
4. Lookbook: outfit and detail photography, editorial style
5. Newsletter / VIP list signup: email capture form (front-end only for now)
6. Store location, opening hours, contact, map placeholder
7. Footer with socials
 
## Tech
- Next.js (App Router, TypeScript) + Tailwind CSS + GSAP with ScrollTrigger +
  Lenis smooth scroll (Framer Motion is fine for small component transitions).
- Mobile-first, fully responsive, accessible (semantic HTML, contrast, keyboard nav,
  respect prefers-reduced-motion with a static fallback).
- Use images and video from ./client-assets/. Where an asset is missing or too
  low-resolution for its slot (especially the hero), use a clearly marked
  placeholder and list it for replacement.
- Before using Payload, Neon, UploadThing, GSAP, or Lenis, read their current docs
  rather than relying on memory, since APIs change between versions.
 
## Product catalog management
- Use Payload CMS (v3, inside the Next.js app) with Neon Postgres via
  @payloadcms/db-postgres (use the pooled connection string).
- Use @payloadcms/storage-uploadthing for media uploads. Store the UploadThing
  token in an environment variable only.
- Use Next.js <Image> for all CMS images, with the UploadThing domain
  configured in next.config.
- Define collections: Product (name, description, price, category, photos,
  sizes, colors, materials, availability/stock status, featured flag),
  Category (name, order), Media, and a SiteSettings global (hours, contact,
  social links).
- Write a seed script that loads the catalog extracted during discovery and
  uploads the downloaded photos from ./client-assets/ to the media collection.
  Flag uncertain prices or sizes for the client to confirm. It must be safe to
  re-run without creating duplicates.
- Use on-demand revalidation (afterChange hooks) so published changes appear
  within seconds.
- Create a restricted editor role for the client so they can manage product
  content but not system settings or users.
- Create CLIENT-GUIDE.md explaining, in plain language, how to log in,
  add or edit a product, upload a photo, and mark an item out of stock.
- Provide a .env.example listing every required variable with no real values.
 
## Keep it extractable
- Put all brand values (colors, fonts, radii, motion intensity) in CSS
  variables / a single tokens file, never hardcoded in components.
- Put all client-specific content (name, contact, nav, section order) in one
  typed config file or in the CMS, not in components.
- Build sections and motion components as generic, prop-driven components
  in /components/sections and /components/motion, with no brand names or
  copy inside them.
- Keep brand-specific logic (product collections, newsletter form) in
  clearly separated files, so it can become an optional module later.
- Maintain CLAUDE.md and PROGRESS.md as you go, and note in PROGRESS.md
  anything you hardcoded that should become configurable.
 
## Motion and design
- Use the installed skills for motion principles, design taste, and polish.
- Aim for an agency-level scroll experience, not just fade-in reveals, based on
  the patterns in brand-brief.md, adapted to a fashion brand: elegant,
  editorial, sensory (slow outfit close-ups, fabric texture reveals, hover
  reveals on product items), not corporate or technical.
- Hero: a full-screen video (or canvas image sequence) scrubbed by scroll, with a
  headline that animates in word by word. If no footage exists, build the effect
  with the best available photos and list what footage would make it better.
- At least two pinned sections where content changes as the user scrolls.
- Animated text reveals, number counters, a marquee, and magnetic or morphing
  buttons. Optional WebGL shader hero only if it suits the brand and runs
  smoothly on mobile.
- Product grid and lookbook with tasteful hover and transition effects
  (e.g. quick-view on hover, image swap to alternate angle). Micro-interactions
  on buttons, nav, and the newsletter form.
- Refined and intentional, not busy. Avoid generic template looks, default-blue
  buttons, and overused gradients.
- Keep it performant: compressed and lazy-loaded video, no layout shift, smooth
  60fps on mid-range phones, static fallback for reduced-motion users.
 
## Code style
- Follow ponytail's approach: the simplest working solution, reuse existing code and
  libraries, no unnecessary abstractions. Keep components small and the structure flat.
- Ambition in the visuals is fine; the simplicity applies to the code, not the design.
 
## Rules
- Never put API tokens or credentials in the repo, in prompts, or in committed
  files. Use environment variables or the MCP config only, and make sure .env
  is in .gitignore.
- Only download assets from the client's own website and Instagram. Never from
  Google Maps user uploads or from the reference sites.
- Never copy code, text, video, or images from the reference sites.
  Reimplement techniques from scratch with this client's own identity.
- Ask me before making any major decision the sources can't answer.
