import { file } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";
import { fileURLToPath } from "node:url";

export default defineCollection({
  loader: file(
    fileURLToPath(new URL("../assets/metadata/images.json", import.meta.url)),
  ),
  schema: ({ image }) =>
    z
      .object({
        path: image(),
      })
      .transform(({ path }) => ({ asset: path })),
});
