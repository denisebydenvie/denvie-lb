// Shrinks oversized product photos in place (phone photos are 3-5 MB). Run by
// .github/workflows/compress-photos.yml after a save in /keystatic; also: node scripts/compress-photos.mjs
// Keeps file names and formats, because the content files point at them.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import sharp from "sharp";

const DIR = process.argv[2] ?? "public/media/products";
const MAX_SIDE = 2400; // px, longest side: enough for the largest slot on a 2x screen
const MAX_BYTES = 1_000_000;
const formats = { ".jpg": "jpeg", ".jpeg": "jpeg", ".png": "png", ".webp": "webp" };

for (const file of readdirSync(DIR, { recursive: true }).map((f) => join(DIR, f))) {
  const format = formats[extname(file).toLowerCase()];
  if (!format) continue;
  const input = readFileSync(file);
  const { width = 0, height = 0, orientation = 1 } = await sharp(input).metadata();
  if (Math.max(width, height) <= MAX_SIDE && input.length <= MAX_BYTES && orientation === 1) continue;
  const output = await sharp(input)
    .rotate() // bake in the phone's EXIF rotation (metadata is dropped)
    .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: "inside", withoutEnlargement: true })
    [format]({ quality: 82, mozjpeg: true })
    .toBuffer();
  // Re-encoding a file that is already compressed loses quality for little gain: skip it.
  if (output.length > input.length * 0.9 && Math.max(width, height) <= MAX_SIDE && orientation === 1) continue;
  writeFileSync(file, output);
  console.log(`${file}: ${(input.length / 1e6).toFixed(1)} MB -> ${(output.length / 1e6).toFixed(1)} MB`);
}
