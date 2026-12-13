import { defineConfig } from "astro/config";
import path from "node:path";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  base: "/charlie-portfolio/",
  compressHTML: false,
  build: {
    inlineStylesheets: "always",
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      fs: {
        allow: [path.resolve(import.meta.dirname, "../../")],
      },
    },
  },
});
