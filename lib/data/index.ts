// The ONLY way the app reads content. Pages call these, then pass plain props to components.
// Source: Keystatic's files in /content (edited at /keystatic). A save commits to the repo and
// the host rebuilds, so results are cached for the build ('use cache').
import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import sharp from "sharp";
import keystaticConfig from "@/keystatic.config";
import type { Category, Product, SiteSettings } from "@/lib/types";

const reader = createReader(process.cwd(), keystaticConfig);
// Content only changes through a commit + rebuild, so never revalidate at runtime
// (the server function would not have the content files to re-read).
const build = { revalidate: Infinity, expire: Infinity };

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife(build);
  const all = await reader.collections.categories.all();
  return all.map(({ slug, entry }) => ({ slug, name: entry.name, order: entry.order ?? 0 })).sort((a, b) => a.order - b.order);
}

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife(build);
  const all = await reader.collections.products.all();
  const sorted = all.sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0) || a.entry.name.localeCompare(b.entry.name));
  return Promise.all(
    sorted.map(async ({ slug, entry: { photos, sizes, colors, materials, enquiryMessage, mock, ...e } }) => ({
      ...e,
      sizes: [...sizes],
      colors: [...colors],
      slug,
      category: e.category ?? "",
      materials: materials || undefined,
      enquiryMessage: enquiryMessage || undefined,
      mock: mock.length ? [...mock] : undefined,
      photos: await Promise.all(
        photos.filter((src): src is string => !!src).map(async (src, i) => {
          // Pixel size lets the shop avoid upscaling small photos into the large tile.
          const { width, height } = await sharp(`public${src}`).metadata().catch(() => ({ width: undefined, height: undefined }));
          return { src, width, height, alt: `${e.name}, ${i === 0 ? "front view" : "alternate view"}` };
        }),
      ),
    })),
  );
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return (await getProducts()).filter((p) => p.featured);
}

export async function getProduct(slug: string): Promise<Product | null> {
  return (await getProducts()).find((p) => p.slug === slug) ?? null;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife(build);
  const s = await reader.singletons.settings.readOrThrow();
  return {
    ...s,
    address: { ...s.address, lines: [...s.address.lines], geo: { lat: s.address.geo.lat ?? 0, lng: s.address.geo.lng ?? 0 }, mapsUrl: s.address.mapsUrl ?? "" },
    hours: s.hours.map((h) => ({ label: h.label, days: h.days.map(Number), open: h.open || null, close: h.close || null })),
    socials: s.socials.map((x) => ({ ...x, url: x.url ?? "" })),
    mock: s.mock.length ? [...s.mock] : undefined,
  };
}
