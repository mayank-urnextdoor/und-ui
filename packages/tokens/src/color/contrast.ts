/**
 * Contrast maths.
 *
 * - WCAG 2.x contrast ratio (blocking in CI): (L1 + 0.05) / (L2 + 0.05) with
 *   sRGB relative luminance.
 * - APCA 0.0.98G (advisory only, see report section 1.3): implemented from the
 *   published constants. APCA is not part of WCAG 2.2 and is never used to fail
 *   the build.
 */
import { hexToRgb } from './convert.js';

function linearize(channel: number): number {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

/** WCAG 2.x relative luminance of a 6-digit sRGB hex colour. */
export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

/** WCAG 2.x contrast ratio between two sRGB hex colours (order-independent). */
export function wcagContrast(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

/** Composite a translucent colour over an opaque backdrop (sRGB, gamma-space, like browsers). */
export function compositeOver(fgHex: string, alpha: number, bgHex: string): string {
  const f = hexToRgb(fgHex);
  const b = hexToRgb(bgHex);
  const mix = (i: 0 | 1 | 2): number => alpha * f[i] + (1 - alpha) * b[i];
  const to = (v: number): string =>
    Math.round(Math.min(1, Math.max(0, v)) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${to(mix(0))}${to(mix(1))}${to(mix(2))}`;
}

// APCA 0.0.98G constants (https://github.com/Myndex/SAPC-APCA, documentation of the formula).
const APCA = {
  mainTRC: 2.4,
  sRco: 0.2126729,
  sGco: 0.7151522,
  sBco: 0.072175,
  normBG: 0.56,
  normTXT: 0.57,
  revTXT: 0.62,
  revBG: 0.65,
  blkThrs: 0.022,
  blkClmp: 1.414,
  scaleBoW: 1.14,
  scaleWoB: 1.14,
  loBoWoffset: 0.027,
  loWoBoffset: 0.027,
  deltaYmin: 0.0005,
  loClip: 0.1,
} as const;

function apcaY(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return (
    APCA.sRco * r ** APCA.mainTRC + APCA.sGco * g ** APCA.mainTRC + APCA.sBco * b ** APCA.mainTRC
  );
}

/** APCA Lc (0.0.98G) for text colour on background colour. Positive = dark on light. */
export function apcaContrast(textHex: string, bgHex: string): number {
  let yTxt = apcaY(textHex);
  let yBg = apcaY(bgHex);
  if (yTxt < APCA.blkThrs) yTxt += (APCA.blkThrs - yTxt) ** APCA.blkClmp;
  if (yBg < APCA.blkThrs) yBg += (APCA.blkThrs - yBg) ** APCA.blkClmp;
  if (Math.abs(yBg - yTxt) < APCA.deltaYmin) return 0;
  let out: number;
  if (yBg > yTxt) {
    const sapc = (yBg ** APCA.normBG - yTxt ** APCA.normTXT) * APCA.scaleBoW;
    out = sapc < APCA.loClip ? 0 : sapc - APCA.loBoWoffset;
  } else {
    const sapc = (yBg ** APCA.revBG - yTxt ** APCA.revTXT) * APCA.scaleWoB;
    out = sapc > -APCA.loClip ? 0 : sapc + APCA.loWoBoffset;
  }
  return out * 100;
}

/** WCAG 2.2 AA thresholds used by the contrast matrix. */
export const WCAG_AA = {
  /** 1.4.3 normal text. */
  text: 4.5,
  /** 1.4.3 large text (>= 24px, or >= 18.66px bold). */
  largeText: 3,
  /** 1.4.11 non-text UI components, graphical objects and focus indicators. */
  ui: 3,
} as const;

/** APCA advisory targets (report section 1.3). */
export const APCA_TARGETS = {
  body: 75,
  secondary: 60,
  large: 45,
  nonText: 30,
} as const;
