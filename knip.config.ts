import type { KnipConfig } from "knip";

// Pulled from 'https://github.com/webpro-nl/knip/blob/main/packages/knip/src/compilers/compilers.ts'.
export const scriptExtractor =
  /<script(?=[\s/>])((?:[^>"']|"[^"]*"|'[^']*')*)(?<!\/)>([\s\S]*?)<\/script>/gi;

// Pulled from 'https://github.com/webpro-nl/knip/blob/main/packages/knip/src/compilers/compilers.ts'.
const frontmatterMatcher = /^---\r?\n([\s\S]*?)\r?\n---/;

// Pulled from 'https://github.com/webpro-nl/knip/blob/main/packages/knip/src/plugins/astro/compiler.ts'.
const propsDeclMatcher = /(?:^|[\s;])(?:interface|type)\s+Props\b/;

// Pulled from 'https://github.com/webpro-nl/knip/blob/main/packages/knip/src/compilers/compilers.ts'.
const scriptBodies = (text: string) => {
  const scripts = [];
  scriptExtractor.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = scriptExtractor.exec(text))) {
    const body = match[2];
    if (body) scripts.push(body);
  }
  return scripts.join(";\n");
};

// Enable tracking TailwindCSS `@reference` imports.
const css = (text: string) => {
  const cleanText = text.replace(/\/\*[\s\S]*?\*\//g, "");
  const matches = cleanText.matchAll(
    /@(?:import|config|source|plugin|reference)\s+['"]([^'"]+)['"][^;]*;/g,
  );
  return Array.from(matches, ([, match]) => `import "${match}";`).join("\n");
};

// Pulled from 'https://github.com/webpro-nl/knip/blob/main/packages/knip/src/plugins/astro/compiler.ts'.
const astro = (text: string) => {
  let out = "";

  const frontmatter = text.match(frontmatterMatcher);
  if (frontmatter?.[1]) {
    let fm = frontmatter[1];
    if (propsDeclMatcher.test(fm) && text.includes("Astro.props"))
      fm += "\ntype __knip_astro_props = Props;";
    out = fm;
  }

  const scriptContent = scriptBodies(text);
  if (scriptContent) out = out ? `${out}\n${scriptContent}` : scriptContent;

  const styleImports = css(text);
  if (styleImports) out = out ? `${out}\n${styleImports}` : styleImports;

  return out;
};

export default {
  ignoreDependencies: ["@charlie-portfolio/config-tsconfig", "@astrojs/check"],
  compilers: {
    astro,
    css,
  },
} satisfies KnipConfig;
