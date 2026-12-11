import type { ImageMetadata } from "astro";

import type { GALLERY_NAMES } from "#constants";

export type GalleryName = (typeof GALLERY_NAMES)[number];

export interface ImageMeta {
  title: string;
  asset: ImageMetadata;
  createdAt: string;
}
