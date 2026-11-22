import { defineConfig } from "eslint/config";

import config from "@charlie-portfolio/config-eslint";

/** @type {import("eslint").Linter.Config} */
export default defineConfig([
  config,
  {
    languageOptions: {
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
