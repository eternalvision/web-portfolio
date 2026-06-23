// Generated from styles/globals.css by scripts/generate-theme-colors.mjs.
// Do not edit manually.

export const themeColors = {
  bg: '#030303',
  bg1: '#060607',
  bg2: '#0b0b0d',
  bg3: '#0c0c10',
  bgDeep: '#020203',
  ink: '#f4f4f5',
  ink2: '#a1a1aa',
  ink3: '#71717a',
  ink4: '#52525b',
  inkBright: '#ffffff',
  inkGradientMid: '#d6d6dd',
  inkGradientDim: '#8a8a93',
  mask: '#000000',
  accent: '#6fe7ff',
  accent2: '#5b9dff',
  iris: '#9d8cff',
  mint: '#5be7b0',
  danger: '#fca5a5',
  dangerSoft: '#fecaca',
  dangerStrong: '#ef4444',
  scrollbar: '#1c1c20',
  scrollbarHover: '#2a2a30',
  ogBg: '#040405',
  renderBorder: '#1c1c1f',
  renderDivider: '#1a1a1a',
  emailBg: '#050505',
  emailCard: '#0a0a0b',
  emailMessage: '#0f0f11',
  emailCopy: '#e4e4e7',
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
