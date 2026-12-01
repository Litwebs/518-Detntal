export const MAX_PHOTOS = 10;
export const MAX_TOTAL_BYTES = 8_000_000;
export const MAX_PHOTO_BYTES = MAX_TOTAL_BYTES / MAX_PHOTOS;
export const MAX_SOURCE_BYTES = 25_000_000;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function validatePhoto(file: Pick<File, "type" | "size" | "name">) {
  if (!PHOTO_TYPES.includes(file.type)) return `${file.name}: please choose a JPG, PNG or WebP photo. Convert HEIC photos to JPG first.`;
  if (file.size > MAX_SOURCE_BYTES) return `${file.name}: please choose a photo smaller than 25 MB.`;
  return null;
}

export function formatBytes(bytes: number) {
  if (bytes === 0) return "0 KB";
  return bytes < 1_000_000 ? `${Math.max(1, Math.round(bytes / 1000))} KB` : `${(bytes / 1_000_000).toFixed(1)} MB`;
}

/** Re-encoding strips source metadata; the original File never leaves the browser. */
export async function compressPhoto(file: File): Promise<File> {
  const invalid = validatePhoto(file);
  if (invalid) throw new Error(invalid);
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  try {
    if (bitmap.width * bitmap.height > 60_000_000) throw new Error(`${file.name}: this image is too large to process. Please choose a smaller version.`);
    let edge = 1800;
    let blob: Blob | null = null;
    for (let pass = 0; pass < 4; pass++) {
      const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Photo processing is unavailable in this browser. Please try another browser.");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/jpeg", .88 - pass * .05));
      canvas.width = canvas.height = 0;
      if (blob && blob.size <= MAX_PHOTO_BYTES) break;
      edge = Math.round(edge * .8);
    }
    if (!blob || blob.size > MAX_PHOTO_BYTES) throw new Error(`${file.name}: we couldn't reduce this photo enough. Please choose a smaller copy.`);
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
  } finally {
    bitmap.close();
  }
}
