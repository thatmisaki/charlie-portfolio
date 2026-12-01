import { defineConfig, globalIgnores } from "eslint/config";
import eslintPluginAstro from "eslint-plugin-astro";
import globals from "globals";
import tseslint from "typescript-eslint";

/** @type {import("eslint").Linter.Config} */
export default defineConfig([
  globalIgnores(["dist", ".astro"]),
  {
    files: ["**/*.{js,jsx,ts,tsx,astro}", "**/*.astro/*.{js,ts}"],
    extends: [
      tseslint.configs.stylisticTypeChecked,
      tseslint.configs.strictTypeChecked,
      eslintPluginAstro.configs.recommended,
    ],
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          varsIgnorePattern: "^_",
          argsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/no-empty-object-type": [
        "error",
        {
          allowInterfaces: "with-single-extends",
        },
      ],
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: {
        parser: tseslint.parser,
        extraFileExtensions: [".astro"],
      },
    },
  },
  // typescript-eslint fails to perform type-checking on virtual files.
  {
    files: ["**/*.astro/*.{js,ts}"],
    extends: [tseslint.configs.disableTypeChecked],
  },
]);
