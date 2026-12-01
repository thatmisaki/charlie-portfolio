import type { Config } from "prettier";
import type { PluginOptions } from "prettier-plugin-tailwindcss";

export default {
  tailwindStylesheet: "./packages/config-tailwindcss/src/tailwind.css",
  tailwindFunctions: ["clsx", "cn", "cva", "twMerge"],

  plugins: [
    "prettier-plugin-astro",
    "prettier-plugin-classnames",
    "prettier-plugin-merge",
    "prettier-plugin-tailwindcss",
  ],
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
      },
    },
  ],

  semi: true,
  tabWidth: 2,
  singleQuote: false,
} satisfies Config & PluginOptions;
