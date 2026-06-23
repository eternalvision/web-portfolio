// Generated from styles/globals.css by scripts/generate-theme-colors.mjs.
// Do not edit manually.

export const themeColors = {
  transparent: '#00000000',
  bg: '#030303',
  bg1: '#060606',
  bg2: '#0a0a0a',
  bg3: '#10100f',
  bgDeep: '#010101',
  ink: '#f1efed',
  ink2: '#aaa5a1',
  ink3: '#77716d',
  ink4: '#514c49',
  inkBright: '#ffffff',
  inkGradientStart: '#f8f5f2',
  inkGradientMid: '#d7d2ce',
  inkGradientDim: '#8c8580',
  mask: '#000000',
  accent: '#e2ddd8',
  accent2: '#a59d97',
  iris: '#6f6863',
  mint: '#73877a',
  danger: '#e59a9a',
  dangerSoft: '#efc0bd',
  dangerStrong: '#c94d52',
  scrollbarTrack: '#030303',
  scrollbar: '#1d1b1a',
  scrollbarHover: '#302c2a',
  glassStart: '#181615',
  glassEnd: '#0b0a0a',
  glassHighlight: '#d7d2ce',
  glassShadow: '#000000',
  glass2Start: '#24211f',
  glass2End: '#12100f',
  glass2Highlight: '#e2ddd8',
  cardHover: '#171514',
  input: '#0d0c0b',
  inputHover: '#151311',
  ogBg: '#050505',
  renderBorder: '#24211f',
  renderDivider: '#191716',
  emailBg: '#050505',
  emailCard: '#0a0909',
  emailMessage: '#100e0e',
  emailCopy: '#e7e2de',
  photoOverlay: '#080706',
  photoCopy: '#f3efeb',
  photoMuted: '#aaa29c',
  photoBadge: '#171514',
  photoBorder: '#3a3532',
  noiseBlend: '#000000',
} as const

export const withAlpha = (hex: string, alpha: number): string => {
  const value = hex.replace('#', '')
  const normalized =
    value.length === 3 ? [...value].map((character) => character.repeat(2)).join('') : value
  const numeric = Number.parseInt(normalized, 16)
  const red = (numeric >> 16) & 255
  const green = (numeric >> 8) & 255
  const blue = numeric & 255
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`
}
