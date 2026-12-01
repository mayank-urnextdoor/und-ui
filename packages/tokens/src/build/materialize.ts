/**
 * Turns a resolved context into platform-neutral values that every non-CSS
 * format (JS, Swift, Kotlin, Dart, React Native) renders. The values match
 * what the CSS computes for the same context: radius x radius.factor,
 * durations and springs x the clamped theme tempo (platform factor excluded).
 */
import { round } from '../color/convert.js';
import type { Context, ResolvedToken } from '../dtcg/engine.js';
import { undExt } from '../dtcg/types.js';
import type { UndExtension } from '../dtcg/types.js';

export interface MatColor {
  kind: 'color';
  hex: string;
  alpha: number;
  /** display-p3 components when the colour is outside sRGB. */
  p3?: [number, number, number];
  /** sRGB components 0..1. */
  rgb: [number, number, number];
}
export interface MatDimension {
  kind: 'dimension';
  /** Value in px (rem x 16). */
  px: number;
  css: string;
}
export interface MatNumber {
  kind: 'number';
  value: number;
  unit?: string;
}
export interface MatDuration {
  kind: 'duration';
  ms: number;
}
export interface MatEasing {
  kind: 'easing';
  bezier: [number, number, number, number];
  /** Spring preset name when the easing is a spring (expressive character). */
  spring?: string;
}
export interface MatFontFamily {
  kind: 'fontFamily';
  families: string[];
}
export interface MatFontWeight {
  kind: 'fontWeight';
  value: number;
}
export interface MatShadowLayer {
  color: MatColor;
  x: number;
  y: number;
  blur: number;
  spread: number;
  inset: boolean;
}
export interface MatShadow {
  kind: 'shadow';
  layers: MatShadowLayer[];
}
export interface MatTypography {
  kind: 'typography';
  families: string[];
  /** Max (desktop) size in px. */
  sizePx: number;
  /** Min (mobile) size in px; equals sizePx when not fluid. */
  minSizePx: number;
  fluid: boolean;
  sizeEm?: number;
  weight: number;
  letterSpacingEm: number;
  lineHeight: number;
  lineHeightIndic: number;
  ios?: { textStyle: string; size: number; weight: string };
  android?: { textStyle: string; size: number; lineHeight: number };
}
export interface MatSpring {
  kind: 'spring';
  response: number;
  dampingRatio: number;
  mass: number;
  stiffness: number;
  damping: number;
  bounce: number;
  overshoot: number;
  settleMs: number;
  linear: string;
  bezier: [number, number, number, number];
}

export type MatValue =
  | MatColor
  | MatDimension
  | MatNumber
  | MatDuration
  | MatEasing
  | MatFontFamily
  | MatFontWeight
  | MatShadow
  | MatTypography
  | MatSpring;

const WEIGHTS: Record<string, number> = {
  thin: 100,
  hairline: 100,
  'extra-light': 200,
  'ultra-light': 200,
  light: 300,
  normal: 400,
  regular: 400,
  book: 400,
  medium: 500,
  'semi-bold': 600,
  'demi-bold': 600,
  bold: 700,
  'extra-bold': 800,
  'ultra-bold': 800,
  black: 900,
  heavy: 900,
  'extra-black': 950,
  'ultra-black': 950,
};

interface RawColor {
  colorSpace: string;
  components: number[];
  alpha?: number;
  hex: string;
}

function hexRgb(hex: string): [number, number, number] {
  const n = Number.parseInt(hex.slice(1), 16);
  return [
    round(((n >> 16) & 255) / 255, 4),
    round(((n >> 8) & 255) / 255, 4),
    round((n & 255) / 255, 4),
  ];
}

/** Follow an alias chain to the token that holds the literal value. */
export function literalToken(ctx: Context, path: string): ResolvedToken {
  let t = ctx.tokens.get(path);
  const seen = new Set<string>();
  while (t?.alias && !seen.has(t.path)) {
    seen.add(t.path);
    t = ctx.tokens.get(t.alias);
  }
  if (!t) throw new Error(`Missing token ${path}`);
  return t;
}

function matColor(raw: RawColor, ext: UndExtension): MatColor {
  const alpha = raw.alpha ?? 1;
  const p3 =
    raw.colorSpace === 'oklch' &&
    ext.p3 &&
    ext.srgbChroma !== undefined &&
    raw.components[1]! > ext.srgbChroma
      ? ext.p3
      : undefined;
  return { kind: 'color', hex: raw.hex, alpha, rgb: hexRgb(raw.hex), ...(p3 ? { p3 } : {}) };
}

function px(d: { value: number; unit: string }): number {
  return d.unit === 'rem' ? d.value * 16 : d.value;
}

export interface MaterializeOptions {
  /** Apply radius.factor and tempo (default true). */
  themed?: boolean;
}

export function contextKnobs(ctx: Context): { radiusFactor: number; tempo: number } {
  const num = (p: string, d: number) => (ctx.tokens.get(p)?.resolved as number | undefined) ?? d;
  const tempo = Math.min(
    num('tempo.max', 1.5),
    Math.max(num('tempo.min', 0.75), num('motion.tempo', 1)),
  );
  return { radiusFactor: num('radius.factor', 1), tempo };
}

export function materialize(ctx: Context, path: string): MatValue {
  const token = ctx.tokens.get(path);
  if (!token) throw new Error(`Missing token ${path}`);
  const lit = literalToken(ctx, path);
  const ext = undExt(lit);
  const v = token.resolved;
  const { radiusFactor, tempo } = contextKnobs(ctx);
  switch (token.type) {
    case 'color':
      return matColor(v as RawColor, ext);
    case 'dimension': {
      const d = v as { value: number; unit: string };
      let value = px(d);
      if (ext.radiusScale) value = round(value * radiusFactor, 2);
      const css = ext.radiusScale
        ? `${value}px`
        : d.value === 0
          ? '0'
          : `${round(d.value, 4)}${d.unit}`;
      return { kind: 'dimension', px: round(value, 3), css };
    }
    case 'number':
      return { kind: 'number', value: v as number, ...(ext.unit ? { unit: ext.unit } : {}) };
    case 'duration': {
      const d = v as { value: number; unit: string };
      const ms = d.unit === 's' ? d.value * 1000 : d.value;
      return { kind: 'duration', ms: ext.tempo === false ? ms : Math.round(ms * tempo) };
    }
    case 'cubicBezier':
      return {
        kind: 'easing',
        bezier: v as [number, number, number, number],
        ...(typeof ext.spring === 'string' ? { spring: ext.spring.replace(/^spring\./, '') } : {}),
      };
    case 'fontFamily':
      return { kind: 'fontFamily', families: Array.isArray(v) ? (v as string[]) : [v as string] };
    case 'fontWeight':
      return { kind: 'fontWeight', value: typeof v === 'number' ? v : WEIGHTS[v as string]! };
    case 'shadow': {
      const layers = (Array.isArray(v) ? v : [v]) as Record<string, unknown>[];
      return {
        kind: 'shadow',
        layers: layers
          .filter((l) => ((l.color as RawColor).alpha ?? 1) > 0)
          .map((l) => ({
            color: matColor(l.color as RawColor, {}),
            x: px(l.offsetX as { value: number; unit: string }),
            y: px(l.offsetY as { value: number; unit: string }),
            blur: px(l.blur as { value: number; unit: string }),
            spread: px(l.spread as { value: number; unit: string }),
            inset: l.inset === true,
          })),
      };
    }
    case 'typography': {
      const t = v as {
        fontFamily: string | string[];
        fontSize: { value: number; unit: string };
        fontWeight: number | string;
        lineHeight: number;
      };
      const sizePx = px(t.fontSize);
      return {
        kind: 'typography',
        families: Array.isArray(t.fontFamily) ? t.fontFamily : [t.fontFamily],
        sizePx,
        minSizePx: ext.fluid ? ext.fluid.minPx : sizePx,
        fluid: Boolean(ext.fluid),
        ...(ext.fontSizeEm !== undefined ? { sizeEm: ext.fontSizeEm } : {}),
        weight: typeof t.fontWeight === 'number' ? t.fontWeight : WEIGHTS[t.fontWeight]!,
        letterSpacingEm: ext.letterSpacingEm ?? 0,
        lineHeight: t.lineHeight,
        lineHeightIndic: ext.lineHeightIndic ?? t.lineHeight,
        ...(ext.ios ? { ios: ext.ios } : {}),
        ...(ext.android ? { android: ext.android } : {}),
      };
    }
    case 'transition': {
      if (ext.kind !== 'spring') throw new Error(`Unsupported transition ${path}`);
      const t = v as { timingFunction: [number, number, number, number] };
      // Tempo scales response: stiffness / tempo^2, damping / tempo, settle x tempo.
      return {
        kind: 'spring',
        response: round(ext.response! * tempo, 4),
        dampingRatio: ext.dampingRatio!,
        mass: 1,
        stiffness: round(ext.stiffness! / tempo ** 2, 1),
        damping: round(ext.damping! / tempo, 2),
        bounce: ext.bounce!,
        overshoot: ext.overshoot!,
        settleMs: Math.round(ext.settleMs! * tempo),
        linear: ext.linear!,
        bezier: t.timingFunction,
      };
    }
    default:
      throw new Error(`Cannot materialize ${token.type} (${path})`);
  }
}

/** All tokens of a context, materialized, in path order. */
export function materializeAll(ctx: Context): Map<string, MatValue> {
  const out = new Map<string, MatValue>();
  for (const path of [...ctx.tokens.keys()].sort()) out.set(path, materialize(ctx, path));
  return out;
}
