import {
  GALLERY_NAMES,
  GALLERY_TITLES,
} from "@charlie-portfolio/common-collections/constants/index.ts";

export const PAGE_NAMES = [...GALLERY_NAMES, "about"] as const;

export const PAGE_TITLES: Record<(typeof PAGE_NAMES)[number], string> = {
  about: "About",
  ...GALLERY_TITLES,
};
