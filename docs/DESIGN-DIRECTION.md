# Design Direction: Denvie LB

Stage 2. Based on the approved `brand-brief.md`. Site language: English only.
Display name: **Denvie LB**. No code here. This document is the spec for the build stages.

## 1. Concept: "The Peach Room"

The real shop is the brand: glowing peach walls, burgundy velvet, brass rails, a
warm host. The site should feel like walking into that room, then turning the pages
of a magazine.
- **Layout:** cream paper background, big soft-serif type in wine, coral used as
  bold colour fields, and velvet-dark sections for contrast.
- **Motion:** slow and deliberate, like fabric moving, never bouncy or busy.

## 2. Design tokens

All of these live in one tokens file (CSS variables). Components only reference token names.

### Colour
| Token | Hex | Use | Contrast check |
|---|---|---|---|
| `--color-paper` | `#FAF5EE` | Page background | |
| `--color-cream` | `#FCFCF0` | Logo cream, cards, text on dark | 12.6:1 on velvet |
| `--color-ink` | `#2B1D1F` | Body text | 14.9:1 on paper |
| `--color-wine` | `#701414` | Headings, primary buttons, focus ring | 10.8:1 on paper |
| `--color-coral` | `#F48460` | Colour fields, marquee band, highlights | Only ink or wine text on it (6.4 / 4.6:1); **never light text** |
| `--color-peach` | `#F6D9C4` | Soft section background (lighter shop peach) | wine 8.7:1 |
| `--color-velvet` | `#5A1A24` | Dark sections (VIP list, footer) | |
| `--color-brass` | `#C9A24A` | Hairlines, small details on velvet only | 5.4:1 on velvet |
| `--color-muted` | `#6E5F58` | Captions, meta text | 5.6:1 on paper |
| `--color-line` | ink at 14% | Dividers, input underlines | |

Terracotta `#AB6233` (4.3:1), token `--color-terracotta`, is for decorative large text only (such as the story numbers), never for body text.

### Typography (Google Fonts, self-hosted via `next/font`)
- **Display:** Fraunces (variable: optical size, SOFT axis ~50–100, weights 300–600,
  italic for emphasis words).
- **Body / UI:** Manrope (400, 500, 600).
- **Logo:** the client's logo image (SVG once supplied). It's never typeset.

| Token | Size (fluid) | Font | Notes |
|---|---|---|---|
| `--text-display` | clamp(3.5rem, 11vw, 10rem) | Fraunces 300, tight leading 0.9 | Hero, footer wordmark line |
| `--text-h1` | clamp(2.5rem, 6vw, 5.5rem) | Fraunces 400 | Section titles |
| `--text-h2` | clamp(1.75rem, 3.5vw, 3rem) | Fraunces 400 | Sub-titles, product name in quick-view |
| `--text-h3` | 1.25rem | Manrope 600 | Card titles |
| `--text-body` | 1rem / 1.65 | Manrope 400 | |
| `--text-small` | 0.875rem | Manrope 500 | Meta, prices |
| `--text-eyebrow` | 0.75rem, uppercase, tracking 0.18em | Manrope 600 | Section labels |

### Shape, space, motion
| Token | Value |
|---|---|
| `--radius-image` | 0 (editorial, square crops) |
| `--radius-arch` | 999px 999px 0 0 (arched frames, echoing the shop's niches) |
| `--radius-pill` | 999px (buttons, tags) |
| `--space-section` | clamp(5rem, 12vw, 10rem) |
| `--ease-out` | cubic-bezier(0.16, 1, 0.3, 1) |
| `--ease-in-out` | cubic-bezier(0.65, 0, 0.35, 1) |
| `--dur-fast / base / slow` | 0.35s / 0.8s / 1.4s |
| `--stagger` | 0.06s |
| `--motion-intensity` | 1 (0 = reduced motion; scales parallax distance and scrub lengths) |
| Lenis | lerp ~0.09, smooth wheel on, native touch scroll on mobile |

## 3. Sections: layout and motion

Order is set in config. Each section is a generic component fed by props.

| # | Section | Layout | Motion |
|---|---|---|---|
| — | **Nav** | Slim top bar: logo, links, "Enquire" pill. Mobile: full-screen menu. | Hides on scroll down, returns on scroll up. Menu links stagger in. Magnetic "Enquire" pill. |
| 1 | **Hero** (pinned, ~250vh) | An arched portrait "window" frame in the centre, with the huge words "Denvie" / "LB" split either side. Tagline and "Shop the collection" below. | **Scroll-driven video** (a muted video plays to match the scroll position): a glide through an arched doorway into the boutique (AI mood film). The frame widens as you scroll, the split words drift apart, and the headline animates in **word by word**. The frame suits our vertical 720p footage. On desktop it runs full-bleed using the landscape triptych (section 6). |
| 2 | **Marquee band** | Full-width coral strip with category names in wine Fraunces italic. | Slow, endless marquee that speeds up slightly with scroll velocity and pauses on hover. |
| 3 | **About / story** (pinned #1) | Sticky text on the left, image stack on the right (stacked on mobile). Three beats: "Online, 2 years ago" → "Our little shop in Bsarma" → "Made for you". | As you scroll, the text lines reveal with a mask and the images swap (storefront → interior → owner) through an arch-shaped clip mask. Ends on **number counters** (community 75K+, years, pieces). |
| 4 | **Featured pieces** (pinned #2) | Horizontal row of large product images, each with name and category. | Vertical scroll drives the **horizontal track**. Each image does a slow 1.08 → 1 zoom, and a progress line in brass runs underneath. |
| 5 | **Shop** | Sticky category pills, then a grid (2 columns mobile, 3–4 desktop) with a large tile every ~7 items for rhythm. | Cards reveal in a stagger. **Hover: swap to the second photo** with a slow cross-fade and gentle scale, and a "Quick view" pill slides up. Touch: the pill is always visible. Category change: the grid re-flows with a short fade. |
| 6 | **Quick view** | Side drawer (bottom sheet on mobile): gallery, name, price or "Price on request", sizes, colours, material, availability, enquiry button. | Drawer slides in with `--ease-out`, gallery images cross-fade. Focus is trapped, Esc closes. |
| 7 | **Fabric moment** | Full-width band, mostly empty. | **Texture reveal:** an arch mask grows on scroll to reveal the slow tweed close-up clip, with one line of serif text. |
| 8 | **Lookbook** | Asymmetric editorial collage, mixed sizes, captions in small caps. | Images reveal with a bottom-up clip wipe. Light **parallax** at 2–3 speeds. Hover dims the other images and shows a caption. |
| 9 | **VIP list** | Velvet section, large serif line, one email field and a button. | The input underline draws in on focus. The button **morphs** arrow → spinner → check, and the success text reveals. Front-end only. |
| 10 | **Visit us** | Peach section: hours (with a live "Open now" dot), address, WhatsApp, and a map placeholder card linking to the Maps pin. | Line reveals. The open-now dot pulses gently. |
| 11 | **Footer** | Velvet. Logo, socials (Instagram, WhatsApp), small links. | Big closing line reveals on enter. |

**Global reveal language** (used everywhere, one style only):
- **Headings:** line-by-line mask up.
- **Body text:** 16px fade-up.
- **Images:** clip-path inset wipe plus a 1.1 → 1 settle.

That gives two pinned sections (About and Featured), plus the pinned hero.

**Reduced motion:**
- No Lenis, no pinning and no scrubbing.
- Hero: a static poster frame.
- Marquee: a static row.
- Counters: show final values.
- Reveals: appear instantly.
- Hover image swap: still allowed, as a plain fade.

**Performance:**
- Hero sequence: about 60–80 WebP frames, around 540px wide on mobile and 720px on
  desktop (around 3 MB in total). The first frame loads eagerly, and the rest load
  after first paint.
- Clips: muted MP4 with a poster image, lazy-loaded.
- All images: `next/image` with fixed aspect ratios, so the layout never shifts.

## 4. How a customer buys (no checkout)

Every product has an **Enquire** button. Its action comes from the site default, which
each product can override.

| Action | What happens |
|---|---|
| `whatsapp` (default) | Opens WhatsApp with a prefilled message: "Hi Denvie LB, I'm interested in {product} — size {size}, colour {colour}. {productUrl}" |
| `instagram` | Opens the Instagram DM (it can't be prefilled), and copies the same message to the clipboard first, with a toast saying so. |
| `phone` | Opens a `tel:` link. |
| `visit` | Shows the store hours and address. |
| `none` | Hides the button (display-only items). |

- **Product fields:** `enquiryAction` (default or one of the above), an optional
  `enquiryMessage` override, `priceDisplay` (show price / "Price on request").
- **Out of stock:** the button becomes "Ask about restock", with the same action.
- **Product pages:** each product also gets a light shareable page (`/shop/[slug]`)
  with the same content as quick view, so a WhatsApp link opens the right item.

## 5. Typed client config (structure only)

Structural settings live in the config file. Anything the client edits lives in the CMS
SiteSettings global (Stage 4), seeded from the brief.

**Config file (`site.config`)**
- `brand`: name ("Denvie LB"), logo { src, alt }, tagline, SEO description, OG image
- `locale`: "en". `currency`: "USD" (confirmed by captions such as "35$")
- `nav`: list of { label, href }
- `sections`: ordered list of { id, type, enabled, props }, which sets the section order
- `enquiry`: defaultAction, messageTemplate, button labels
- `motion`: intensity (0–1), hero mode ("sequence" | "video" | "image"),
  hero layout ("framed" | "fullbleed")

**CMS SiteSettings (client-editable)**
- `contact`: whatsapp (E.164 format), phone, email
- `address`: lines, geo { lat, lng }, plus code, mapsUrl
- `hours`: list of { days, open, close }
- `socials`: list of { platform, url }

## 6. Images and footage per slot

Starter content now exists for every slot: real where Instagram had it, mock otherwise.
The full list is in `docs/MOCK-DATA.md`.

| Slot | Using now | Ideal upgrade |
|---|---|---|
| Logo | `logo/denvie-logo-wordmark-on-{light,dark,coral}-traced.svg` (auto-traced) | Designer's original vector |
| Hero (desktop) | `video/hero-triptych-landscape.mp4`: three vertical clips side by side, 2160×1280. This runs the hero in **full-bleed** mode on desktop. | Real 4K landscape walk-through |
| Hero (mobile) | `video/storefront-window` (vertical) in the **framed** arch | Same footage, vertical crop |
| Hero poster / OG / reduced motion | `photos/store/storefront-daylight-4-landscape-crop.jpg` (3072×1728) | — |
| About image stack | Daylight storefront (3072×4096), interior frame, owner Reel cover | Owner portrait, pro interior shot |
| Featured / shop cards + hover swap | `products/<slug>/1.jpg` and `2.jpg` (9 products, 2 angles each) | Clean on-model or flat-lay photos |
| Fabric moment | `video/fabric-black-tweed` (alternatives: satin, shearling, blue tweed) | Tripod macro, 1080p+ |
| Lookbook | Reel covers, plaid-dress carousel, detail stills | 8–12 editorial outfit shots |
| Map card | Stylised placeholder card linking to the pin | Optional Maps embed |

## 7. Still needed from the client

Everything else has a stand-in, listed in `docs/MOCK-DATA.md`. These can't be mocked:
1. **Rights and consent** for the Instagram media and for every person shown (models in
   the red dress, satin dress and jeans photos).
2. **Confirmation of the mock values** before launch: prices, sizes, stock, opening days,
   email and copy. The client can edit all of these in `/admin`.
