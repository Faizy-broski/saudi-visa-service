/**
 * Asks Unsplash for a compressed, modern-format variant to keep files small.
 * Any other image URL is returned unchanged.
 */
export function optimizeImage(src: string, width = 600, quality = 35): string {
  if (!src?.startsWith("https://images.unsplash.com/")) return src;
  const url = new URL(src);
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality));
  return url.toString();
}
