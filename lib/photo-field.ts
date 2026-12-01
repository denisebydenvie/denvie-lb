// Keystatic image field that shrinks photos in the browser as soon as they're picked, so 3-5 MB
// phone originals never reach the repo (Git keeps every version forever). Admin-only.
import { fields } from "@keystatic/core";
import { createElement } from "react";

const MAX_SIDE = 2400; // px, same limit as scripts/compress-photos.mjs
const MAX_BYTES = 1_000_000;

/** Returns a JPEG no larger than MAX_SIDE, or null to keep the original (already small, or undecodable). */
export async function shrinkPhoto(data: Uint8Array): Promise<Uint8Array | null> {
  // createImageBitmap applies the phone's EXIF rotation by default.
  const bitmap = await createImageBitmap(new Blob([data as BlobPart])).catch(() => null);
  if (!bitmap) return null; // e.g. HEIC in Chrome: kept as is; the GitHub Action is the fallback
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && data.length <= MAX_BYTES) return null;
  const canvas = new OffscreenCanvas(Math.round(bitmap.width * scale), Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff"; // JPEG has no transparency
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await canvas.convertToBlob({ type: "image/jpeg", quality: 0.82 });
  return new Uint8Array(await blob.arrayBuffer());
}

export function photoField(options: Parameters<typeof fields.image>[0]) {
  const base = fields.image(options);
  type Props = Parameters<typeof base.Input>[0];
  return {
    ...base,
    Input(props: Props) {
      const onChange: Props["onChange"] = (value) => {
        if (!value) return props.onChange(value);
        shrinkPhoto(value.data).then((small) =>
          props.onChange(small ? { data: small, extension: "jpg", filename: value.filename.replace(/\.[^.]+$/, "") + ".jpg" } : value),
        );
      };
      return createElement(base.Input, { ...props, onChange });
    },
  };
}
