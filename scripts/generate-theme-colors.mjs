import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const sourcePath = resolve(root, "styles/globals.css");
const outputPath = resolve(root, "constants/theme.generated.ts");
const iconPath = resolve(root, "public/icon.svg");
const source = readFileSync(sourcePath, "utf8");

const toCamelCase = (value) =>
  value.replace(/-([a-z0-9])/g, (_, character) => character.toUpperCase());
const entries = [...source.matchAll(/^\s*--color-([\w-]+):\s*(#[\da-f]{3,8});/gim)].map(
  ([, name, value]) => [toCamelCase(name), value.toLowerCase()],
);

if (entries.length === 0) {
  throw new Error(`No literal --color-* tokens found in ${sourcePath}`);
}

const properties = entries.map(([name, value]) => `  ${name}: "${value}",`).join("\n");
const colors = Object.fromEntries(entries);
const output = `// Generated from styles/globals.css by scripts/generate-theme-colors.mjs.
// Do not edit manually.

export const themeColors = {
${properties}
} as const;

export const withAlpha = (hex: string, alpha: number): string => {
  const value = hex.replace("#", "");
  const normalized =
    value.length === 3 ? [...value].map((character) => character.repeat(2)).join("") : value;
  const numeric = Number.parseInt(normalized, 16);
  const red = (numeric >> 16) & 255;
  const green = (numeric >> 8) & 255;
  const blue = numeric & 255;
  return \`rgba(\${red}, \${green}, \${blue}, \${alpha})\`;
};
`;

writeFileSync(outputPath, output);

const icon = `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Generated from styles/globals.css. Do not edit manually. -->
  <rect width="32" height="32" rx="8" fill="${colors.ogBg}"/>
  <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="7.5" stroke="${colors.ink}" stroke-opacity="0.28"/>
  <text x="16" y="17" text-anchor="middle" dominant-baseline="central" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="16" fill="${colors.ink}">AP</text>
</svg>
`;

writeFileSync(iconPath, icon);
