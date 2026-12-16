// Generated from styles/globals.css by scripts/generate-theme-colors.mjs.
// Do not edit manually.

export const themeColors = {
  transparent: "#00000000",
  bg: "#030303",
  bg1: "#060606",
  bg2: "#0a0a0a",
  bg3: "#101010",
  bgDeep: "#010101",
  ink: "#efefef",
  ink2: "#a6a6a6",
  ink3: "#727272",
  ink4: "#4d4d4d",
  inkBright: "#ffffff",
  inkGradientStart: "#f5f5f5",
  inkGradientMid: "#d3d3d3",
  inkGradientDim: "#868686",
  mask: "#000000",
  accent: "#82a1f6",
  accent2: "#5ad0e7",
  iris: "#f2c36a",
  mint: "#818181",
  danger: "#e59a9a",
  dangerSoft: "#efc0bd",
  dangerStrong: "#c94d52",
  scrollbarTrack: "#030303",
  scrollbar: "#1b1b1b",
  scrollbarHover: "#2d2d2d",
  glassStart: "#161616",
  glassEnd: "#0a0a0a",
  glassHighlight: "#d3d3d3",
  glassShadow: "#000000",
  glass2Start: "#222222",
  glass2End: "#101010",
  glass2Highlight: "#dedede",
  cardHover: "#151515",
  input: "#0c0c0c",
  inputHover: "#131313",
  ogBg: "#050505",
  renderBorder: "#222222",
  renderDivider: "#171717",
  emailBg: "#050505",
  emailCard: "#090909",
  emailMessage: "#0f0f0f",
  emailCopy: "#e3e3e3",
  photoOverlay: "#070707",
  photoCopy: "#f0f0f0",
  photoMuted: "#a4a4a4",
  photoBadge: "#151515",
  photoBorder: "#363636",
  noiseBlend: "#000000",
} as const;

export const withAlpha = (hex: string, alpha: number): string => {
  const value = hex.replace("#", "");
  const normalized =
    value.length === 3 ? [...value].map((character) => character.repeat(2)).join("") : value;
  const numeric = Number.parseInt(normalized, 16);
  const red = (numeric >> 16) & 255;
  const green = (numeric >> 8) & 255;
  const blue = numeric & 255;
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
};
