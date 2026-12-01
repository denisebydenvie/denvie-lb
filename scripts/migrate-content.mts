// One-time migration of the Stage 3 catalog (scripts/seed/*.ts) into Keystatic's files.
// Safe to re-run: it only writes entries and moves photos that don't exist yet, so edits
// made in /keystatic are never overwritten. Run: node scripts/migrate-content.mts
import { existsSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { dirname, extname } from "node:path";
import { categories } from "./seed/categories.ts";
import { products } from "./seed/products.ts";
import { settings } from "./seed/settings.ts";

let written = 0;
function write(file: string, data: unknown) {
  if (existsSync(file)) return console.log(`skip  ${file} (exists)`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
  written++;
  console.log(`write ${file}`);
}

categories.forEach((c) => write(`content/categories/${c.slug}.json`, { name: c.name, order: c.order }));

products.forEach((p, i) => {
  // Keystatic names array images "<slug>/photos/<index>.<ext>"; move the Stage 3 files there.
  const photos = p.photos.map((photo, n) => {
    const src = `/media/products/${p.slug}/photos/${n}${extname(photo.src)}`;
    if (!existsSync(`public${src}`) && existsSync(`public${photo.src}`)) {
      mkdirSync(dirname(`public${src}`), { recursive: true });
      renameSync(`public${photo.src}`, `public${src}`);
      console.log(`move  public${photo.src} -> public${src}`);
    }
    return src;
  });
  write(`content/products/${p.slug}.json`, {
    name: p.name,
    order: (i + 1) * 10, // keeps the Stage 3 order, with gaps for new items
    category: p.category,
    description: p.description,
    price: p.price ?? undefined,
    priceDisplay: p.priceDisplay,
    photos,
    sizes: p.sizes,
    colors: p.colors,
    materials: p.materials || undefined, // Keystatic omits empty text
    availability: p.availability,
    featured: p.featured,
    enquiryAction: p.enquiryAction,
    enquiryMessage: p.enquiryMessage || undefined,
    mock: p.mock ?? [],
  });
});

const s = settings;
write("content/settings.json", {
  contact: { ...s.contact, email: s.contact.email || undefined },
  instagramHandle: s.instagramHandle,
  address: s.address,
  timezone: s.timezone,
  hours: s.hours.map((h) => ({ label: h.label, days: h.days.map(String), open: h.open ?? undefined, close: h.close ?? undefined })),
  socials: s.socials,
  mock: s.mock ?? [],
});

console.log(`${written} file(s) written.`);
