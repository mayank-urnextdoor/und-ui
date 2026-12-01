/**
 * Colour-space helpers built on culori (MIT).
 *
 * All palette maths happens in OKLCH. Gamut fitting reduces chroma at constant
 * lightness and hue (culori `clampChroma`, a binary search on chroma), first to
 * Display P3 and then to sRGB, exactly as section 1.4 of the design-language
 * report describes.
 */
import { clampChroma, converter, formatHex, inGamut, parse } from 'culori';
import type { Oklch, P3, Rgb } from 'culori';

const toOklch = converter('oklch');
const toRgb = converter('rgb');
const toP3 = converter('p3');
const inSrgb = inGamut('rgb');
const inP3 = inGamut('p3');

export interface OklchTriple {
  /** Lightness, 0..1 (DTCG oklch convention). */
  l: number;
  /** Chroma, >= 0. */
  c: number;
  /** Hue in degrees, 0..360. */
  h: number;
}

/** Rounds to a fixed number of decimals, avoiding `-0`. */
export function round(value: number, decimals: number): number {
  const f = 10 ** decimals;
  const r = Math.round(value * f) / f;
  return Object.is(r, -0) ? 0 : r;
}

function oklch({ l, c, h }: OklchTriple): Oklch {
  return { mode: 'oklch', l, c, h };
}

/** Largest chroma (<= c) that fits the gamut, at the same L and h. */
function fitChroma(color: OklchTriple, gamut: 'rgb' | 'p3'): number {
  const fits = gamut === 'rgb' ? inSrgb : inP3;
  const candidate = oklch(color);
  if (fits(candidate)) return color.c;
  const clamped = clampChroma(candidate, 'oklch', gamut) as Oklch;
  return clamped.c ?? 0;
}

export interface FittedColor {
  /** The OKLCH value with P3-fitted chroma (rounded to 3 decimals). */
  p3: OklchTriple;
  /** The OKLCH value with sRGB-fitted chroma (rounded to 3 decimals). */
  srgb: OklchTriple;
  /** 6-digit sRGB hex of the sRGB-fitted colour. */
  hex: string;
  /** display-p3 components (0..1) of the P3-fitted colour, rounded to 4 decimals. */
  p3Components: [number, number, number];
  /** sRGB components (0..1) of the sRGB-fitted colour, rounded to 4 decimals. */
  srgbComponents: [number, number, number];
}

/**
 * Fit an OKLCH colour into Display P3 and then sRGB.
 * Rounds L to 3 decimals, C to 3 decimals and h to 1 decimal *before*
 * fitting, so the published token values are the exact inputs to conversion.
 */
export function fitColor(input: OklchTriple): FittedColor {
  const base: OklchTriple = { l: round(input.l, 3), c: round(input.c, 3), h: round(input.h, 1) };
  // Round the fitted chroma *down* so the rounded value is still in gamut.
  const p3c = Math.floor(fitChroma(base, 'p3') * 1000) / 1000;
  const p3: OklchTriple = { ...base, c: p3c };
  const srgbC = Math.floor(fitChroma(p3, 'rgb') * 1000) / 1000;
  const srgb: OklchTriple = { ...base, c: srgbC };
  const rgb = toRgb(oklch(srgb));
  const p3rgb = toP3(oklch(p3));
  return {
    p3,
    srgb,
    hex: formatHex(clampRgb(rgb)),
    p3Components: [
      round(clamp01(p3rgb.r), 4),
      round(clamp01(p3rgb.g), 4),
      round(clamp01(p3rgb.b), 4),
    ],
    srgbComponents: [round(clamp01(rgb.r), 4), round(clamp01(rgb.g), 4), round(clamp01(rgb.b), 4)],
  };
}

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function clampRgb(c: Rgb): Rgb {
  return { mode: 'rgb', r: clamp01(c.r), g: clamp01(c.g), b: clamp01(c.b) };
}

/** Parse any CSS colour string into an OKLCH triple. */
export function parseOklch(css: string): OklchTriple {
  const parsed = parse(css);
  if (!parsed) throw new Error(`Cannot parse colour "${css}"`);
  const o = toOklch(parsed);
  return { l: o.l, c: o.c, h: o.h ?? 0 };
}

/** sRGB hex (6-digit) to OKLCH. */
export function hexToOklch(hex: string): OklchTriple {
  return parseOklch(hex);
}

/** OKLCH to sRGB hex, clipping out-of-gamut values. */
export function oklchToHex(color: OklchTriple): string {
  return formatHex(clampRgb(toRgb(oklch(color))));
}

/** Hex string to sRGB components in 0..1. */
export function hexToRgb(hex: string): [number, number, number] {
  const p = parse(hex);
  if (!p) throw new Error(`Bad hex ${hex}`);
  const c = toRgb(p);
  return [c.r, c.g, c.b];
}

export function rgbToHex([r, g, b]: [number, number, number]): string {
  return formatHex({ mode: 'rgb', r: clamp01(r), g: clamp01(g), b: clamp01(b) });
}

export type { Oklch, P3, Rgb };
