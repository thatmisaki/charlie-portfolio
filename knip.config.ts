import type { KnipConfig } from "knip";

export default {
  ignoreDependencies: ["@charlie-portfolio/config-tsconfig", "@astrojs/check"],
  compilers: {
    css: (text: string) => {
      // Enable tracking TailwindCSS `@reference` imports.
      const matches = text.matchAll(
        /@(?:import|config|source|plugin|reference)\s+['"]([^'"]+)['"][^;]*;/g,
      );
      return Array.from(matches, ([, match]) => `import "${match}";`).join(
        "\n",
      );
    },
  },
} satisfies KnipConfig;
