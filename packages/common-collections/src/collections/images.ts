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
        createdAt: z
          .string()
          .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Expected date format 'YYYY-MM'"),
      })
      .transform(({ path, ...rest }) => ({ asset: path, ...rest })),
});
