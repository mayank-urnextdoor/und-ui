/**
 * OKLCH 12-step palette generator (port of design-language report section 1.4).
 *
 * Every scale comes from three inputs: hue, peak chroma (Cmax) and the step 9
 * lightness. Steps follow the Radix role contract:
 *   1-2 backgrounds, 3-5 component backgrounds, 6-8 borders (8 = strong),
 *   9-10 solids, 11-12 text.
 * Values are gamut-fitted to Display P3 (the `oklch()` value) and then to sRGB
 * (the hex fallback) by reducing chroma at constant L and h.
 */
import { compositeOver, wcagContrast } from './contrast.js';
import { fitColor, hexToRgb, oklchToHex, rgbToHex, round } from './convert.js';
import type { FittedColor } from './convert.js';

export type Mode = 'light' | 'dark';
export const MODES: readonly Mode[] = ['light', 'dark'];
export const STEPS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;
export type Step = (typeof STEPS)[number];

/** Lightness targets per step (report section 1.4). `null` = derived from the seed. */
export const LIGHTNESS: Record<Mode, readonly (number | null)[]> = {
  light: [0.993, 0.983, 0.962, 0.938, 0.912, 0.882, 0.838, 0.772, null, null, 0.505, 0.265],
  dark: [0.165, 0.198, 0.238, 0.268, 0.298, 0.336, 0.392, 0.47, null, null, 0.8, 0.945],
};

/** Step 10 offset from step 9 (light: seed - 0.04, dark: seed + 0.045). */
export const STEP10_DELTA: Record<Mode, number> = { light: -0.04, dark: 0.045 };

/** Chroma multipliers (x Cmax) for chromatic scales. */
export const CHROMA_FACTORS: Record<Mode, readonly number[]> = {
  light: [0.012, 0.03, 0.07, 0.11, 0.16, 0.22, 0.3, 0.45, 1, 1, 0.85, 0.45],
  dark: [0.1, 0.13, 0.25, 0.33, 0.4, 0.46, 0.54, 0.68, 1, 1, 0.75, 0.25],
};

/**
 * Chroma multipliers for neutral scales, derived from the Slate Dusk table
 * (C 0.002..0.016 for Cmax 0.016), identical in both modes.
 */
export const NEUTRAL_CHROMA_FACTORS: readonly number[] = [
  0.125, 0.1875, 0.3125, 0.375, 0.4375, 0.5, 0.625, 0.8125, 1, 1, 1, 0.875,
];

export interface ScaleSpec {
  /** Token name of the scale (`color.<name>.<step>`). */
  name: string;
  /** Human name used in docs (for example "UND Indigo"). */
  label: string;
  kind: 'chromatic' | 'neutral';
  hue: number;
  /** Peak chroma. */
  cmax: number;
  /**
   * Step 9 lightness. For chromatic scales this is the seed and is the same in
   * both modes. For neutral scales it is solved per mode to give a 3:1
   * control border against steps 1-3 (and white in light mode); a number here
   * overrides the solver.
   */
  seedL?: number;
  /** Optional per-mode lightness overrides (12 entries, `null` keeps the default). */
  lightness?: Partial<Record<Mode, readonly (number | null)[]>>;
  /** Optional chroma factor override (12 entries, both modes). */
  chromaFactors?: readonly number[];
  /** Exact OKLCH values for individual steps (for example Mitti's cream canvas). */
  stepOverrides?: Partial<
    Record<Mode, Partial<Record<number, { l: number; c: number; h: number }>>>
  >;
  description?: string;
}

export interface AlphaColor {
  /** Opaque sRGB colour (6-digit hex). */
  hex: string;
  components: [number, number, number];
  alpha: number;
  /** 8-digit hex (#rrggbbaa) for CSS. */
  hex8: string;
}

export interface OnSolid {
  kind: 'white' | 'dark';
  hex: string;
  fitted: FittedColor;
}

export interface GeneratedStep {
  step: Step;
  light: FittedColor;
  dark: FittedColor;
}

export interface GeneratedScale {
  spec: ScaleSpec;
  steps: GeneratedStep[];
  alpha: Record<Mode, AlphaColor[]>;
  /** Text colour for step 9/10 solids. Same in both modes. */
  onSolid: OnSolid;
  /**
   * The `color.<scale>.contrast` token per mode. Chromatic scales use `onSolid` in both
   * modes (step 9 is shared). Neutral scales solve step 9 per mode, so the readable text
   * differs: dark text on the light-mode step 9, white on the dark-mode step 9.
   */
  onSolidByMode: Record<Mode, OnSolid>;
  /** Notes about solver decisions (for docs and the report). */
  notes: string[];
}

const WHITE_HEX = '#ffffff';

function solveNeutralStep9(spec: ScaleSpec, mode: Mode, backgrounds: string[]): number {
  // Search the step 9 lightness closest to the "mid" point that gives >= 3:1
  // against every background. Light mode searches downwards, dark upwards.
  const start = mode === 'light' ? 0.7 : 0.45;
  const dir = mode === 'light' ? -1 : 1;
  for (let i = 0; i <= 300; i++) {
    const l = round(start + dir * i * 0.001, 3);
    const c = spec.cmax * (spec.chromaFactors ?? NEUTRAL_CHROMA_FACTORS)[8]!;
    const hex = fitColor({ l, c, h: spec.hue }).hex;
    const min = Math.min(...backgrounds.map((bg) => wcagContrast(hex, bg)));
    if (min >= 3.0) return l;
  }
  throw new Error(`Cannot solve neutral step 9 for ${spec.name} (${mode})`);
}

function lightnessFor(spec: ScaleSpec, mode: Mode, index: number): number | null {
  const override = spec.lightness?.[mode]?.[index];
  if (override !== undefined && override !== null) return override;
  return LIGHTNESS[mode][index] ?? null;
}

function chromaFor(spec: ScaleSpec, mode: Mode, index: number): number {
  const factors =
    spec.chromaFactors ?? (spec.kind === 'neutral' ? NEUTRAL_CHROMA_FACTORS : CHROMA_FACTORS[mode]);
  return spec.cmax * factors[index]!;
}

/**
 * Radix-style per-channel alpha solve: find the smallest alpha and an opaque
 * colour F so that F at that alpha over `bg` reproduces `target` exactly
 * (sRGB, gamma space, as browsers composite).
 */
export function solveAlpha(targetHex: string, bgHex: string): AlphaColor {
  const t = hexToRgb(targetHex);
  const b = hexToRgb(bgHex);
  let a = 0;
  for (let i = 0; i < 3; i++) {
    const tc = t[i]!;
    const bc = b[i]!;
    if (tc > bc) a = Math.max(a, (tc - bc) / (1 - bc));
    else if (tc < bc) a = Math.max(a, (bc - tc) / bc);
  }
  a = Math.min(1, Math.ceil(a * 1000) / 1000);
  if (a === 0) a = 0.001;
  const f = [0, 1, 2].map((i) => (t[i]! - (1 - a) * b[i]!) / a) as [number, number, number];
  const hex = rgbToHex(f);
  const comps = hexToRgb(hex).map((v) => round(v, 4)) as [number, number, number];
  const alphaHex = Math.round(a * 255)
    .toString(16)
    .padStart(2, '0');
  return { hex, components: comps, alpha: a, hex8: `${hex}${alphaHex}` };
}

/** Backdrops the alpha twins are solved against: white (light) and black (dark). */
export const ALPHA_BACKDROP: Record<Mode, string> = { light: '#ffffff', dark: '#000000' };

export function generateScale(spec: ScaleSpec): GeneratedScale {
  const notes: string[] = [];
  const perMode = {} as Record<Mode, FittedColor[]>;

  for (const mode of MODES) {
    const lightness: number[] = [];
    // Steps 1-8 and 11-12 from the table.
    for (let i = 0; i < 12; i++) lightness[i] = lightnessFor(spec, mode, i) ?? Number.NaN;

    let l9: number;
    if (
      spec.kind === 'neutral' &&
      spec.seedL === undefined &&
      spec.lightness?.[mode]?.[8] == null
    ) {
      const bgs = [0, 1, 2].map(
        (i) => fitColor({ l: lightness[i]!, c: chromaFor(spec, mode, i), h: spec.hue }).hex,
      );
      if (mode === 'light') bgs.push(WHITE_HEX);
      l9 = solveNeutralStep9(spec, mode, bgs);
      notes.push(
        `${mode} step 9 solved to L ${l9} for >= 3:1 against steps 1-3${mode === 'light' ? ' and white' : ''}`,
      );
    } else {
      l9 = spec.lightness?.[mode]?.[8] ?? spec.seedL ?? Number.NaN;
    }
    if (Number.isNaN(l9)) throw new Error(`Scale ${spec.name} needs seedL`);
    lightness[8] = l9;
    lightness[9] = spec.lightness?.[mode]?.[9] ?? round(l9 + STEP10_DELTA[mode], 3);

    perMode[mode] = lightness.map((l, i) => {
      const exact = spec.stepOverrides?.[mode]?.[i + 1];
      return fitColor(exact ?? { l, c: chromaFor(spec, mode, i), h: spec.hue });
    });
  }

  // On-solid text: white if it reaches 4.5:1 on step 9 (identical in both modes for
  // chromatic scales), otherwise the light-mode step 12 (Radix's choice for amber).
  const light9 = perMode.light[8]!.hex;
  const whiteOk = wcagContrast(WHITE_HEX, light9) >= 4.5;
  const darkText = perMode.light[11]!;
  const white: OnSolid = { kind: 'white', hex: WHITE_HEX, fitted: fitColor({ l: 1, c: 0, h: 0 }) };
  const dark: OnSolid = { kind: 'dark', hex: darkText.hex, fitted: darkText };
  const onSolid = whiteOk ? white : dark;

  // Step 10 (solid hover) must keep on-solid text at >= 4.5:1. If the recipe
  // direction breaks that, the hover moves the other way (away from the text).
  for (const mode of MODES) {
    const s10 = perMode[mode][9]!;
    if (wcagContrast(onSolid.hex, s10.hex) < 4.5 && spec.kind === 'chromatic') {
      const flipped = round(perMode[mode][8]!.p3.l - STEP10_DELTA[mode], 3);
      const refit = fitColor({ l: flipped, c: chromaFor(spec, mode, 9), h: spec.hue });
      notes.push(
        `${mode} step 10 flipped from L ${s10.p3.l} to L ${flipped} so on-solid text keeps 4.5:1 (was ${wcagContrast(onSolid.hex, s10.hex).toFixed(2)}:1)`,
      );
      perMode[mode][9] = refit;
    }
  }

  const steps: GeneratedStep[] = STEPS.map((step, i) => ({
    step,
    light: perMode.light[i]!,
    dark: perMode.dark[i]!,
  }));

  const alpha = {
    light: perMode.light.map((c) => solveAlpha(c.hex, ALPHA_BACKDROP.light)),
    dark: perMode.dark.map((c) => solveAlpha(c.hex, ALPHA_BACKDROP.dark)),
  };

  const onSolidByMode = {} as Record<Mode, OnSolid>;
  for (const mode of MODES) {
    if (spec.kind === 'chromatic') onSolidByMode[mode] = onSolid;
    else {
      const s9 = perMode[mode][8]!.hex;
      onSolidByMode[mode] =
        wcagContrast(WHITE_HEX, s9) >= wcagContrast(dark.hex, s9) ? white : dark;
    }
  }

  return { spec, steps, alpha, onSolid, onSolidByMode, notes };
}

/** Convenience: the sRGB hex of a step in a mode. */
export function hexOf(scale: GeneratedScale, step: Step, mode: Mode): string {
  return scale.steps[step - 1]![mode].hex;
}

export interface CommunityAccentResult {
  scale: GeneratedScale;
  /** Step 9 lightness after auto-correction. */
  seedL: number;
  adjusted: boolean;
}

/**
 * Build an accent scale from a community-supplied brand colour (report section 7):
 * auto-pick the on-solid colour and auto-correct step 9 lightness until the
 * on-solid text reaches 4.5:1. Throws with an explanation if that is impossible.
 */
export function createCommunityAccent(
  name: string,
  hex: string,
  parse: (hex: string) => { l: number; c: number; h: number },
): CommunityAccentResult {
  const seed = parse(hex);
  const base: ScaleSpec = {
    name,
    label: name,
    kind: 'chromatic',
    hue: round(seed.h, 1),
    cmax: Math.max(0.04, round(seed.c, 3)),
    seedL: round(seed.l, 3),
  };
  const tryL = (l: number): GeneratedScale => generateScale({ ...base, seedL: round(l, 3) });
  let scale = tryL(base.seedL!);
  const passes = (s: GeneratedScale): boolean =>
    wcagContrast(s.onSolid.hex, hexOf(s, 9, 'light')) >= 4.5 &&
    wcagContrast(s.onSolid.hex, hexOf(s, 10, 'light')) >= 4.5 &&
    wcagContrast(s.onSolid.hex, hexOf(s, 10, 'dark')) >= 4.5;
  if (passes(scale)) return { scale, seedL: base.seedL!, adjusted: false };
  // Move L away from the mid-tone in small steps, both directions, nearest first.
  for (let d = 0.005; d <= 0.25; d += 0.005) {
    for (const l of [base.seedL! - d, base.seedL! + d]) {
      if (l < 0.3 || l > 0.9) continue;
      scale = tryL(l);
      if (passes(scale)) return { scale, seedL: round(l, 3), adjusted: true };
    }
  }
  throw new Error(
    `Accent ${hex} cannot reach 4.5:1 with white or dark on-solid text at any usable lightness; choose a different colour.`,
  );
}

/** Re-exported for tests and docs. */
export { compositeOver, oklchToHex };
