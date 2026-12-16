// Turns a cover image into one accent colour that is safe on the dark theme.

type Rgb = [number, number, number];

const toLinear = (channel: number): number => {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

// sRGB -> OKLCH (lightness 0-1, chroma, hue in degrees).
export const rgbToOklch = ([r, g, b]: Rgb): [number, number, number] => {
  const lr = toLinear(r);
  const lg = toLinear(g);
  const lb = toLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const lightness = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const chroma = Math.hypot(a, bb);
  const hue = (Math.atan2(bb, a) * 180) / Math.PI;
  return [lightness, chroma, hue < 0 ? hue + 360 : hue];
};

// The most colourful frequent tone of the image: pixels are grouped by hue,
// and every group is weighted by how saturated its pixels are.
export const pickAccent = (pixels: Uint8ClampedArray): [number, number, number] | null => {
  const buckets = new Map<number, { weight: number; chroma: number; x: number; y: number }>();
  for (let index = 0; index < pixels.length; index += 4) {
    if ((pixels[index + 3] ?? 0) < 128) {
      continue;
    }
    const [lightness, chroma, hue] = rgbToOklch([
      pixels[index] ?? 0,
      pixels[index + 1] ?? 0,
      pixels[index + 2] ?? 0,
    ]);
    // Olive and yellow-green tones (hue 85-150) look muddy on the dark theme, so they never win.
    if (chroma < 0.04 || lightness < 0.2 || lightness > 0.95 || (hue > 85 && hue < 150)) {
      continue;
    }
    // 24 buckets of 15 degrees; the modulo keeps reds at 0 and 360 in one bucket.
    const key = Math.round(hue / 15) % 24;
    const bucket = buckets.get(key) ?? { weight: 0, chroma: 0, x: 0, y: 0 };
    const radians = (hue * Math.PI) / 180;
    bucket.weight += chroma;
    bucket.chroma += chroma * chroma;
    bucket.x += Math.cos(radians) * chroma;
    bucket.y += Math.sin(radians) * chroma;
    buckets.set(key, bucket);
  }
  let best: { weight: number; chroma: number; x: number; y: number } | null = null;
  for (const bucket of buckets.values()) {
    if (!best || bucket.weight > best.weight) {
      best = bucket;
    }
  }
  if (!best || best.weight < 2) {
    return null;
  }
  // Circular mean of the hue and the chroma-weighted mean chroma of the winning bucket.
  const hue = (Math.atan2(best.y, best.x) * 180) / Math.PI;
  const meanChroma = best.chroma / best.weight;
  // Lightness and chroma are clamped so text and borders in the accent stay readable on #030303.
  const lightness = 0.78;
  const chroma = Math.min(0.14, Math.max(0.06, meanChroma));
  return [lightness, chroma, hue < 0 ? hue + 360 : hue];
};

export const toCss = ([lightness, chroma, hue]: [number, number, number]): string =>
  `oklch(${lightness.toFixed(3)} ${chroma.toFixed(3)} ${hue.toFixed(1)})`;
