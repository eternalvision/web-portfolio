// Generated from styles/globals.css by scripts/generate-theme-colors.mjs.
// Do not edit manually.

export const themeColors = {
  bg: '#050405',
  bg1: '#0b090a',
  bg2: '#121010',
  bg3: '#1a1717',
  bgDeep: '#020202',
  ink: '#e8e4e1',
  ink2: '#b2aaa6',
  ink3: '#817873',
  ink4: '#59524f',
  inkBright: '#f7f4f1',
  inkGradientMid: '#cec7c3',
  inkGradientDim: '#8f8580',
  mask: '#000000',
  accent: '#b7aaa5',
  accent2: '#796965',
  iris: '#514542',
  mint: '#667269',
  danger: '#d98989',
  dangerSoft: '#e9b6b3',
  dangerStrong: '#b94d52',
  scrollbar: '#211d1d',
  scrollbarHover: '#342e2d',
  ogBg: '#080607',
  renderBorder: '#292323',
  renderDivider: '#1d1919',
  emailBg: '#070606',
  emailCard: '#0d0b0b',
  emailMessage: '#141111',
  emailCopy: '#e2ddda',
  photoOverlay: '#090708',
  photoCopy: '#f1ece8',
  photoMuted: '#aaa09a',
  photoBadge: '#171414',
  photoBorder: '#3c3533',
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
