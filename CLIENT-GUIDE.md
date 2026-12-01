# Editing your shop: a guide for Denise

You change products, prices, photos and your shop details yourself, on the website's
editing page. No coding needed, and nothing can break the design.

## How it works, in one minute
- Press **Save** as often as you like: your changes are stored straight away.
- **The website updates once a day, at 20:00 (Beirut time)**, with everything you saved that
  day. Check the site after 20:05.
- **Need a change live right now?** Use "Publish now" (section 7).
- Every change is kept in history, so any mistake can be undone. Just tell your developer
  what you changed and when.

## 1. Log in
1. Go to **your website address + `/keystatic`** (for example `denvie-lb.com/keystatic`).
   Save it as a bookmark on your phone and computer.
2. Press **Log in with GitHub** and sign in with your GitHub account.
   (The first time, GitHub asks you to authorise the app: press **Authorize**.)
3. You'll see three areas on the left:
   - **Products**: everything in the shop
   - **Categories**: the filters above the shop (Dresses, Sets…)
   - **Shop details**: phone, WhatsApp, address, opening hours, Instagram

## 2. Edit a product
1. Open **Products** and tap the product.
2. Change what you need: name, price, description, sizes, colours, material…
3. Press **Save** (top right).

Good to know:
- **Price:** leave it empty, or set **Price display** to *Price on request*, if you don't
  want to show a price.
- **Sizes and colours:** press **Add** for each one, the bin icon to remove one. Drag to
  reorder.
- **Show in "This season's favourites":** tick it to put the item on the clothes rail near
  the top of the page.
- **Position:** lower numbers show first in the shop. The current items are 10, 20, 30…, so
  to place a new item between the first two, give it 15.
- **To confirm:** notes on things we guessed (for example "price"). Check the item, then
  delete the note.
- **Web address:** don't change it for an existing product: links people already shared would
  stop working.

## 3. Add a new product
1. Open **Products** and press **Add** (top right).
2. Fill in at least the **Name**, **Category**, **Price** and one **Photo**.
3. Press **Create**.

## 4. Add or change photos
1. In the product, under **Photos**, press **Add**, then **Choose file** and pick the photo.
2. **The first photo is the main one. The second one shows when someone points at the
   product.** Drag them to change the order.
3. Press **Save**.

Tips:
- Use **portrait** photos (taller than wide) and good light. Upload photos straight from your
  phone: they are made smaller automatically the moment you pick them, so there's no need to
  resize anything yourself.
- Keep the clothes in the centre of the photo: the shop crops the edges a little.

## 5. Mark an item out of stock
1. Open the product.
2. Set **Stock** to **Out of stock** (or *Only a few left*).
3. Press **Save**.

The item stays on the site, labelled out of stock, and its button becomes "Ask about
restock". To remove an item completely, open it and press the **bin icon** at the top.

## 6. Change your shop details
Open **Shop details** to change your WhatsApp or phone number, delivery note, address,
Instagram username, social links and opening hours. Press **Save**.

- WhatsApp number: write it with the country code, for example `+96171713236`.
- Opening hours: times are in 24-hour format (`10:00`, `19:00`). Leave both empty for a
  closed day.
- Email: it stays hidden on the site until you add one.

## 7. Publish now (for urgent changes)
1. Go to **github.com/denisebydenvie/denvie-lb** (logged in), and open the **Actions** tab.
   In the GitHub phone app: open the repository, then **Actions**.
2. Choose **Publish site** on the left, then **Run workflow** → **Run workflow**.
3. Your changes are live about 3 minutes later.

Please only use it when it really can't wait: each publish uses part of the website's monthly
allowance, which the evening publish keeps low.

## If something looks wrong
- **Your change isn't showing:** it will appear after 20:00. If it can't wait, use "Publish now"
  (section 7), wait 3 minutes, then refresh the page.
- **Save fails or you're logged out:** log in again at `/keystatic`.
- Anything else: message your developer with a screenshot. Every change can be undone.

---

## For the developer: one-time setup
Do this once, after the repository has moved to a GitHub account or organisation Denise owns.
Never paste these values into chat, commits or code; they live only in `.env` (git-ignored)
and the host's environment settings.

1. Invite Denise's GitHub account to the repository with **write** access (needed to save).
2. Locally: `npm install`, then `NEXT_PUBLIC_KEYSTATIC_STORAGE=github npm run dev` and open
   `http://127.0.0.1:3000/keystatic`. Keystatic walks you through creating its GitHub app
   (for an organisation, fill in the organisation name) and writes `KEYSTATIC_GITHUB_CLIENT_ID`,
   `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` and
   `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` to `.env`.
3. Install the new GitHub app on the repository.
4. In the GitHub app's settings, add the callback URL
   `https://<live domain>/api/keystatic/github/oauth/callback`.
5. Copy the four variables (and `SITE_URL`) into the host's environment settings, then redeploy.
6. If the repository moved, update `repo` in `keystatic.config.ts`.
7. Without these variables the site still builds and works; only `/keystatic` fails.
8. Daily publishing: production only builds from the build hook (`netlify.toml`), triggered at
   20:00 Beirut by `.github/workflows/publish.yml`. In Netlify, create a build hook for `main`
   (Site configuration → Build & deploy → Build hooks) and save its URL as the GitHub repository
   secret `NETLIFY_BUILD_HOOK` (Settings → Secrets and variables → Actions). Developer merges
   also wait for 20:00: use **Actions → Publish site → Run workflow** to publish them sooner.

Day to day, `npm run dev` uses local mode: `/keystatic` edits the files on your disk, no login.
Re-run the Stage 3 import with `node scripts/migrate-content.mts` (it only adds what's missing).
