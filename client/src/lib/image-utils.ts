const PLACEHOLDER_MARKERS = [
  "PASTE_CLOUDINARY_URL",
  "YOUR_CLOUD_NAME",
  "<cloud_name>",
];

/**
 * Returns a trimmed image URL when configured, or undefined when empty or still a placeholder.
 */
export function resolveImageUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  if (PLACEHOLDER_MARKERS.some((marker) => trimmed.includes(marker))) {
    return undefined;
  }
  return trimmed;
}
