import { describe, expect, it } from "vitest";
import { pickAccent, rgbToOklch, toCss } from "@lib/accent";

// A square cover of one colour, as canvas pixels (RGBA).
const cover = (rgb: [number, number, number], size = 32): Uint8ClampedArray => {
  const pixels = new Uint8ClampedArray(size * size * 4);
  for (let index = 0; index < pixels.length; index += 4) {
    pixels.set([...rgb, 255], index);
  }
  return pixels;
};

// Two colours side by side, half of the pixels each.
const split = (
  left: [number, number, number],
  right: [number, number, number],
): Uint8ClampedArray => {
  const pixels = cover(left);
  for (let index = pixels.length / 2; index < pixels.length; index += 4) {
    pixels.set([...right, 255], index);
  }
  return pixels;
};

describe("rgbToOklch", () => {
  it("maps white and black to the ends of lightness with no chroma", () => {
    const [white, whiteChroma] = rgbToOklch([255, 255, 255]);
    const [black] = rgbToOklch([0, 0, 0]);
    expect(white).toBeCloseTo(1, 3);
    expect(whiteChroma).toBeLessThan(0.001);
    expect(black).toBeCloseTo(0, 3);
  });

  it("puts pure red near hue 29", () => {
    const [, , hue] = rgbToOklch([255, 0, 0]);
    expect(hue).toBeGreaterThan(25);
    expect(hue).toBeLessThan(33);
  });
});

describe("pickAccent", () => {
  it("returns null for a grey cover", () => {
    expect(pickAccent(cover([128, 128, 128]))).toBeNull();
  });

  it("returns null for a cover with too few coloured pixels", () => {
    const pixels = cover([20, 20, 20]);
    pixels.set([255, 0, 0, 255], 0);
    expect(pickAccent(pixels)).toBeNull();
  });

  it("skips olive tones and returns null for an olive cover", () => {
    expect(pickAccent(cover([110, 120, 40]))).toBeNull();
  });

  it("takes the other colour of a cover that is half olive", () => {
    const accent = pickAccent(split([110, 120, 40], [30, 90, 230]));
    expect(accent).not.toBeNull();
    const [, , hue] = accent ?? [0, 0, 0];
    expect(hue).toBeGreaterThan(200);
  });

  it("ignores transparent pixels", () => {
    const pixels = cover([0, 120, 255]);
    for (let index = 3; index < pixels.length; index += 4) {
      pixels[index] = 0;
    }
    expect(pickAccent(pixels)).toBeNull();
  });

  it("keeps the hue of a blue cover and clamps lightness and chroma", () => {
    const accent = pickAccent(cover([30, 90, 230]));
    expect(accent).not.toBeNull();
    const [lightness, chroma, hue] = accent ?? [0, 0, 0];
    const [, , sourceHue] = rgbToOklch([30, 90, 230]);
    expect(lightness).toBe(0.78);
    expect(chroma).toBeGreaterThanOrEqual(0.06);
    expect(chroma).toBeLessThanOrEqual(0.14);
    expect(hue).toBeCloseTo(sourceHue, 0);
  });

  it("averages reds on both sides of 0/360 into one red, not a cyan", () => {
    // Magenta-red (hue about 355) and orange-red (hue about 32) sit across the 0/360 seam.
    const accent = pickAccent(split([235, 20, 90], [240, 60, 20]));
    expect(accent).not.toBeNull();
    const [, , hue] = accent ?? [0, 0, 0];
    expect(hue < 45 || hue > 330).toBe(true);
  });
});

describe("toCss", () => {
  it("prints an oklch() colour", () => {
    expect(toCss([0.78, 0.12, 250])).toBe("oklch(0.780 0.120 250.0)");
  });
});
