export const GALLERY_NAMES = ["gallery", "fan-art", "concept-art"] as const;

export const PAGE_NAMES = ["about", ...GALLERY_NAMES] as const;

export const PAGE_TITLES: Record<(typeof PAGE_NAMES)[number], string> = {
  about: "About",
  gallery: "Gallery",
  "fan-art": "Fan Art",
  "concept-art": "Concept Art",
};
