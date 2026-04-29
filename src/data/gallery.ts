/**
 * Hero swipe-deck images (sk01–sk05).
 * All photos are from the shop's own portfolio — no stock or third-party images.
 * Kept separate from MENS_HAIRCUT_IMAGES so no image appears twice site-wide.
 */
export const GALLERY_IMAGES = [
  "/skillz/sk01.jpeg", // fade + taper, side profile
  "/skillz/sk02.jpeg", // bald head + sharp beard
  "/skillz/sk03.jpeg", // waves, fade, beard blend
  "/skillz/sk04.jpeg", // artistic design cut
  "/skillz/sk05.jpg",  // curly top with skin fade
] as const;

export type GalleryImage = (typeof GALLERY_IMAGES)[number];
