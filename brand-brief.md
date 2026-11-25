# Brand Brief: Dénvie (Denvie LB)

Written in Stage 1 (Discovery), 2026-11-25. Everything here comes from the client's
Instagram (@denvie_lb) and Google Maps. Items marked **[confirm]** need the client's
confirmation. Design decisions are deliberately left for later stages.

## 1. Sources used

| Source | Result |
|---|---|
| Reference sites | None provided, so no motion or layout study was done |
| Client website | None |
| Google Maps | No business listing exists for Denvie. The bio's Maps link is a dropped pin only (no reviews, hours or phone on Maps). No Maps photos downloaded. |
| Instagram (Apify, ~$0.09) | Profile + latest 30 posts (29 Reels, 1 photo). Raw data in `client-assets/data/` |

## 2. Brand summary

- **Display name on the site: Denvie LB** (decided 2026-11-25). The logo artwork reads
  "Dénvie boutique", the Instagram display name is "Dénvie by Denise" and the handle is
  `@denvie_lb`. The logo image stays as is; text uses "Denvie LB".
- **What it is:** a women's fashion boutique selling online and in store, with delivery
  available. Run by its owner, Denise (`@denise.joee`), who presents every Reel herself.
- **Story signals:** a caption on the new-shop photo (19 Nov 2026) thanks followers for
  "two years" of support. The brand started online about two years ago and has just
  opened a physical shop ("my little shop… cute and small but full of love and
  gratitude"). She thanks God, her family and her husband. The bio link is titled
  "New location 😌". **[confirm]** the founding year and the shop's opening date.
- **Reach:** 75.9k followers, verified account, 375 posts.
- **Engagement pattern:** humorous and family Reels get 2k–9.7k likes. Product
  try-on Reels get roughly 60–900. The shop-decoration reveal got 4.5k likes. The
  audience follows Denise's personality as much as the clothes.

## 3. Target audience (derived)

- Women in North Lebanon (El Koura, Tripoli, Batroun, Chekka area) who also order online
  for delivery around Lebanon.
- Roughly 20–45. Clothes range from trend pieces (cargo pants, crop tops, mini dresses)
  to polished workwear and occasion wear (tweed sets, blazer dresses, long coats).
- Size-inclusive: there are "Sets big size" posts.
- Arabic-first. Captions are Lebanese Arabic in Arabic script mixed with short English
  phrases ("Order now", "Black dress 🔥", "Blazer dresses 😍").
- Values: trendy pieces at boutique prices, personal service over WhatsApp, frequent
  promotions ("30% discount for two days only").

## 4. Brand feel (derived)

- **Warm, personal, joyful.** A family-run boutique with a recognisable host, not a
  faceless label.
- **Feminine and polished, not minimal.** The shop has peach and orange walls, burgundy
  velvet balls hanging from the ceiling, gold-brass rails, a round dusty-plum ottoman
  and warm arched niches. It feels cosy, glowing and a little theatrical.
- **Seasonal and festive.** Christmas window decals in maroon and white (bows, houses,
  snowflakes), and nutcracker décor.
- **Products:** tailored outerwear, textured fabrics (sparkle tweed, bouclé, knits,
  shearling), deep autumn colours (burgundy, brown, camel, navy, black) with red accents.

## 5. Colour palette (sampled with Pillow)

| Role (suggested) | Hex | Sampled from | Notes |
|---|---|---|---|
| Brand coral | `#F48460` | Logo background (exact pixels, 97% of image) | Signature colour |
| Brand maroon / wine | `#701414` | Logo "Dén" letters (exact pixels) | Deep primary |
| Brand cream | `#FCFCF0` | Logo "vie" script (exact pixels) | Light base |
| Shop peach | `#E79D69` | Storefront photo, lit interior | Estimate under warm light |
| Shop terracotta | `#AB6233` | Back wall of shop interior (frame) | Estimate under warm light |
| Velvet burgundy | ~`#5A1A24` | Hanging velvet balls | Photo sample reads brown (`#3F2719`–`#77583D`) because of warm light. Visually deep burgundy close to the logo maroon. **Estimate** |
| Ottoman plum-taupe | `#44323E` / `#937A6E` | Round ottoman (shadow / highlight) | Estimate |
| Brass gold | ~`#C9A24A` | Rails and hangers | Not reliably sampled, **estimate** |
| Tweed charcoal | `#4B464A` | Black sparkle-tweed close-up | Product neutral |
| Warm grey | `#C6B7B1` | Tweed highlights | Product neutral |

**Contrast checks (WCAG):**
- maroon `#701414` on cream `#FCFCF0`: **11.3:1** (passes AAA)
- maroon on coral: **4.62:1** (passes AA for body text, just)
- cream or white on coral: **2.4–2.5:1**. **Fails**, so don't put light text on coral
  except very large display type, and even that is risky.
- dark ink `#2B1D1F` on coral: **6.4:1** (passes AA)

## 6. Fonts

- **Client fonts found:** none as files. The logo is a raster image (1080×1080 JPEG).
  - "Dén" is a heavy, rounded, slightly flared humanist sans.
  - "vie" is a thick monoline connected script.
  - "boutique" is a thin handwritten script.
  - **[confirm]** ask the client or their designer for the font names and a vector logo
    (SVG/PDF).
- **Recommended approach:** use the logo as an image or SVG, and don't rebuild it with
  look-alike fonts.
- **Candidate Google Fonts pairing** (to be finalised in Stage 2, when tokens are made):
  - Headings: **Fraunces**, a warm soft serif whose "SOFT" axis echoes the logo's
    rounded strokes and gives an editorial fashion tone.
  - Body / UI: **Manrope** or **DM Sans**, clean and friendly.
  - Script accent, if ever needed: something light like **Sacramento**, used sparingly.
    The logo itself already carries the script.
  - Arabic is not needed for now (the site is English only). If Arabic is added later:
    **IBM Plex Sans Arabic** or **Readex Pro**.

## 7. Tone of voice (derived)

- Conversational and warm, like a friend in the shop. Denise speaks to camera in
  Lebanese Arabic.
- Playful humour and family moments (mother-in-law skits, sister, daughter).
- Short, excited English product callouts with emojis: "Cargo 🔥🔥🔥", "Blazer dresses 😍".
- Direct calls to action: "Order now at 71713236", "Order now or visit our store 🔥",
  "Dm for orders or WhatsApp".
- Proud and grateful about the new shop.
- **For the website:** keep the warmth and directness, use fewer emojis and a more
  polished editorial voice, and keep WhatsApp as the main way to order.

## 8. Product catalog (derived from Reels; no prices published anywhere)

No prices, sizes, materials or stock levels appear in the captions or the shop. Every
item below is identified visually from Reels. **Prices, sizes, colours, materials and
availability are all [confirm].** A later scrape (Stage 2) found real prices and sizes for a few items: see `content/products.json` and `docs/MOCK-DATA.md`. Names are descriptive placeholders. Items show
season Autumn/Winter 2026.

| # | Suggested category | Item | Colours seen | Source Reel |
|---|---|---|---|---|
| 1 | Sets | Sparkle-tweed jacket + mini skirt set with red bustier top | Black / red | DgAUzS7svnK |
| 2 | Sets | Tweed jacket + skirt set, gold shell buttons, rounded collar | Blue-grey | DgAUzS7svnK |
| 3 | Sets | Embellished tweed set | Burgundy | DgAUzS7svnK |
| 4 | Sets | Blazer + mini skirt set | Black | DgFdIN3grWZ |
| 5 | Sets | Big-size tracksuit / hoodie sets (plus size) | Black, olive, leopard trim | Df96Lf4sMVb |
| 6 | Dresses | Blazer dresses | Dark brown / black | DgFfNK6gmNS |
| 7 | Dresses | Satin mini dress | Black | DgFhm8rAwo2 |
| 8 | Dresses | Sleeveless sparkle-tweed dress | Black | DgAUzS7svnK |
| 9 | Coats & Jackets | Double-breasted coat, gold buttons | Red | Df96qh-MNNv |
| 10 | Coats & Jackets | Long check coat | Grey | Df96o_oMrK6, Df44DLdsmJz |
| 11 | Coats & Jackets | Long coats | White, brown, burgundy, black, red, navy | Dfr3exZsRZJ, Dfr3PHesvr4, Dfr3OOKMABh |
| 12 | Coats & Jackets | Faux-leather jacket with shearling collar | Black | DfrWP0xMQZQ |
| 13 | Coats & Jackets | Oversized bomber | Olive | Df96fPlsz0y |
| 14 | Coats & Jackets | Studded denim jacket | Navy | Df96IwhsuLB |
| 15 | Coats & Jackets | Leopard-print jacket | Leopard | Dfr3g_asToG |
| 16 | Blazers | Double-breasted blazer | Brown | Df96qC-syhb |
| 17 | Knitwear | Cardigan with gold buttons | Cream | Dfr3L6Ms0pr (and others) |
| 18 | Knitwear | Cardigan | Navy | Df96L_JMCxH |
| 19 | Knitwear | Oversized embellished sweater / sweater dress | Cream | Df96Mh6so7e |
| 20 | Knitwear | Knit top with printed scarf tie | Brown | Df96Mh6so7e |
| 21 | Knitwear | V-neck knit with choker collar | Brown, grey | DgFfNK6gmNS, DgAUzS7svnK |
| 22 | Knitwear | Short-sleeve knit top | Black | Df962ltMXwT |
| 23 | Tops & Sweatshirts | Embroidered sweatshirt | Navy | Df96LAEMm-9 |
| 24 | Tops & Sweatshirts | Teddy-bear graphic sweater | Red | DfriD28M_h6 |
| 25 | Trousers & Denim | Camo cargo pants | Grey camo | DgFjTSugTXC |
| 26 | Trousers & Denim | Jeans and denim jackets | Mid / dark blue | Dfr3gV_MS66 |
| 27 | Trousers & Denim | Tailored trousers | Black, brown, grey | Dfr3QOJsXTr |

Also seen: boots (DgFdIN3grWZ), and one Reel with a child in a sweatshirt captioned
"Boutique Denvie". **[confirm]** whether they sell shoes, accessories or kidswear.

**Suggested categories:** Sets · Dresses · Coats & Jackets · Blazers · Knitwear ·
Tops & Sweatshirts · Trousers & Denim. **[confirm]**

**Featured-piece candidates** (most visual, fit the shop palette): red double-breasted
coat, black sparkle-tweed set, blue tweed set, leather shearling jacket, cream
cardigan.

## 9. Hours and contact

| Field | Value | Status |
|---|---|---|
| Hours | **10:00–19:00** (bio: "Open 10 am-7pm") | **[confirm]** which days, and Sunday or holiday hours |
| Phone / WhatsApp | **+961 71 713 236** (`https://wa.me/96171713236`) | From bio |
| Instagram | https://www.instagram.com/denvie_lb | |
| Owner Instagram | @denise.joee | **[confirm]** whether to show it on the site |
| Address | **Hazim Center, main road, Bsarma, El Koura, Lebanon** (caption: "bsarma el koura main road Hazim center") | **[confirm]** floor or shop number |
| Map pin | 34.326194, 35.845083 · Plus code **8RGW+F2G Bsarma** · https://maps.app.goo.gl/H9Bx5yuFUM8UyumF9 | From the client's bio link |
| Email | Not found | **[confirm]** |
| Delivery | "Delivery available" | **[confirm]** areas, fees, payment methods |

**Maps discrepancy:** Google Maps has a separate "Hazim center" listing in *Kfaraakka*
(plus code 8R7M+PW5), which is not the pin in the bio. Use the client's pin. Also
recommend the client creates a Google Business Profile, since Denvie currently has none
(no reviews, hours or map listing).

## 10. Reviews

There's no Google Maps listing, so there are no reviews to analyse. Instagram comments
were not stored (third-party data). From the comment counts alone, the audience reacts
most to personality and family content.

## 11. Motion patterns

No reference sites were provided, so none were studied and none are copied. Motion
choices are deferred to Stage 4, using the required effects listed in the brief
("Motion and design" section).

Facts from discovery that affect motion:
- All source footage is **vertical 9:16 and at most 720×1280**, handheld phone video.
  A full-screen desktop scroll-scrubbed hero would need new landscape or high-res
  footage. Existing clips fit a portrait or mobile frame.
- There are good slow fabric close-ups (sparkle tweed, blue tweed), but they're
  handheld and only 5–6 s long.

**Footage that would make the site much better** (for the client or a shoot):
1. A slow, steady landscape (16:9) walk-through of the shop interior at 1080p or 4K:
   velvet balls, brass rails, arched niches.
2. Macro fabric close-ups on a tripod (tweed, knit, shearling, satin) at 1080p or higher.
3. On-model outfit shots against the peach wall, 2 angles per featured product.
4. A storefront exterior in daylight without seasonal decals, plus a dusk version.

## 12. Downloaded assets (summary; full list in `client-assets/MANIFEST.md`)

| Folder | Count | Content | Max resolution |
|---|---|---|---|
| `logo/` | 1 | Instagram profile logo | 1080×1080 JPEG |
| `photos/store/` | 6 | Storefront photo, window and rack frames, interior frame | 3072×4096 (storefront), others 720×1280 |
| `photos/details/` | 6 | Fabric and garment close-up frames | 720×1280 |
| `lookbook/` | 25 | Reel covers of outfits / products | 1320×2347 (2 at 720×1280) |
| `video/` | 4 | Silent clips of 5–12 s (storefront, 2 fabric close-ups, shop walk) | 720×1280 |
| `data/` | 2 | Cleaned Instagram profile and post data | |

- **Every file is from Instagram, so the client must confirm rights.**
- **Almost every image shows a person.** Mostly the owner, but 4 covers show other
  young women (model, staff or customer?). Consent is needed.
- No images look professionally shot. The logo is a designed graphic, so confirm the
  designer's rights.
- Reels showing young children were reviewed and **not saved**.

## 13. Open questions for the client

1. ~~Language~~: **decided: English only for now** (2026-11-25). No RTL and no CMS
   localisation. Arabic may come later.
2. ~~Display name~~: **decided: "Denvie LB"** (2026-11-25).
3. **Vector logo** and font names from the designer.
4. **Prices, sizes, materials and stock** for every catalog item (none are published).
   Should the site show prices at all, or "DM / WhatsApp for price"?
5. **Opening days** (hours 10–7 known, days unknown) and delivery areas, fees and
   payment.
6. **Rights and consent:** can we use the Reel images? Who are the other women shown,
   and do we have their consent? Is the owner happy to appear on the site?
7. **Do they sell shoes, accessories or kidswear?**
8. **Email address** for the contact section and future newsletter.
9. **New footage or photos** for the hero and product grid (see section 11).
10. **Seasonal décor:** use the Christmas-window imagery now, or prefer timeless shots?
