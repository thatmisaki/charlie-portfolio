export const GALLERY_NAMES = ["gallery", "fan-art", "concept-art"] as const;

export const GALLERY_TITLES: Record<(typeof GALLERY_NAMES)[number], string> = {
  gallery: "Gallery",
  "fan-art": "Fan Art",
  "concept-art": "Concept Art",
};
