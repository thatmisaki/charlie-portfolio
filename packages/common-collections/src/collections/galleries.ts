import { file } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection, reference } from "astro:content";
import { fileURLToPath } from "node:url";

export default defineCollection({
  loader: file(
    fileURLToPath(
      new URL("../assets/metadata/galleries.json", import.meta.url),
    ),
  ),
  schema: z.object({
    images: z.array(reference("images")),
  }),
});
