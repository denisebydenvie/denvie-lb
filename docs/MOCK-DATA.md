# Mock and placeholder data to replace

Everything here is temporary. Replace it with real data from the client, mostly through
`/admin` once the CMS exists (Stage 5). Per-field markers also live in
`content/products.ts` and `content/settings.ts` (`mock` arrays). Mock copy in
`site.config.ts` is marked `// MOCK`.

Legend:
- **Real:** taken from Instagram as is.
- **Inferred:** a guess from photos or captions.
- **Mock:** invented placeholder.

## Products (`content/products.ts`): 9 starter items

| Product | Real | Inferred | Mock |
|---|---|---|---|
| Plaid Shirt Dress | Photos, colour | Material, description | Price, sizes, stock |
| Ribbed Knit Mini Dress | Photos, red, "three colours" | Material | Price, sizes, stock, 2 of the 3 colours |
| Black Satin Maxi Dress | Photos, name, colour, material | | Price, sizes, stock |
| Sparkle Tweed Jacket & Skirt Set | Photos, colour | Material | Price, sizes, stock |
| Zip Hoodie Tracksuit Set | Photos, **price $35**, **sizes S–XL** (October caption) | Material, colours | Stock |
| Leaf Print Sweatshirt Set | Photos, "big size", cotton | Price $35 (caption may refer to another item) | Exact sizes, stock |
| Red Double-Breasted Coat | Photos, colour | | Price, sizes, material, stock |
| Faux Leather Jacket with Shearling Collar | Photos, colour | Material | Price, sizes, stock |
| Wide-Leg Jeans | Photos, colours, **sizes XS–XL** (sticker) | | Price, stock |

- **Applies to every product:**
  - Descriptions are draft copy written from the photos.
  - Product names are descriptive placeholders.
  - Every item is set to "in stock".
  - Every enquiry action uses the site default (WhatsApp).
- **Demo overrides (Stage 3):**
  - Plaid Shirt Dress: `enquiryAction` is `instagram`, to show a per-product override.
  - Leaf Print Sweatshirt Set: `out_of_stock`, to show the "Ask about restock" state.
  - Reset both once real data arrives.
- **Currency is USD:** confirmed by captions such as "35$".
- **Categories:** the seven categories are derived from the Instagram content and need
  the client's confirmation.

## Site content (`content/settings.ts` + `site.config.ts`)

| Field | Status |
|---|---|
| Name "Denvie LB" | Real (decided) |
| WhatsApp / phone +961 71 713 236 | Real (bio) |
| Address, map pin, plus code | Real (caption + bio link) |
| Instagram link | Real |
| Counter "75K+ community" | Real (75.9k followers) |
| Counter "2 years" | Inferred (caption "two years", founding year not confirmed) |
| Hours 10:00–19:00 | Real (bio). **Days are mock** (Mon–Sat open, Sunday closed) |
| Delivery "across Lebanon" | Mock (bio only says "Delivery available") |
| Email | **Unknown**: hidden on the site until the client gives one (`content/settings.ts`) |
| Tagline | **Mock** draft |
| Brand description, story beats | **Mock** draft copy based on real captions |
| VIP list title and text | **Mock** draft |
| Footer closing line, fabric-section line | **Mock** draft (`site.config.ts`) |

## Media (`client-assets/`)

| Need | What we have now | Status |
|---|---|---|
| Vector logo | `logo/*-traced.svg`, auto-traced from the 1080px Instagram logo in on-light, on-dark, on-coral and square versions | **Stand-in.** Fine at UI sizes. Replace with the designer's original file for print or very large use |
| Hero film and arch stills | `public/media/hero/flow-9x16.mp4` (film in the last arch) and `arch-interior.jpg`, `arch-rails.jpg`, `arch-tweed.jpg` (stills from it), from the AI-generated Google Flow clip `client-assets/video/hero_9x16.mp4` | **AI mood film**, not the real shop. Replace with real shop photos/footage when available (edit `arches` and `film` in `site.config.ts`) |
| Landscape hero footage | `video/hero-triptych-landscape.mp4`: three vertical Reels side by side, 2160×1280, 6 s, silent | **Stand-in.** Real landscape 4K footage would still be better |
| Hero / OG still | `photos/store/storefront-daylight-4-landscape-crop.jpg`, 3072×1728 sign crop from a 3072×4096 photo | Real (Instagram photo) |
| Non-seasonal storefront | `photos/store/storefront-daylight-1..4-*.jpg`, 3072×4096 daylight carousel | Real (Instagram photo) |
| Fabric close-ups | Video: `fabric-black-tweed`, `fabric-blue-tweed`, `fabric-black-satin`, `fabric-shearling`. Stills: tweed, satin, shearling lining, coat buttons | Real, but 720p handheld |
| Product photos (2 angles each) | `products/<slug>/1.jpg, 2.jpg` | Real, but most are 720×1280 Reel frames with a person. Plaid dress is 3072×4096 |

## Still needs the client (can't be extracted or mocked)
- **Rights and consent** for the Instagram media, and for every person shown,
  especially the models in the red dress, satin dress and jeans photos.
- Confirmation of the **real prices, sizes and stock** before launch.
