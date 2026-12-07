/** Formats DTCG values as CSS (custom property declarations). */
import { round } from '../color/convert.js';
import type { FlatToken } from '../dtcg/engine.js';
import { isReference, refPath, undExt } from '../dtcg/types.js';
import type { DtcgType } from '../dtcg/types.js';

type Obj = Record<string, unknown>;

export const PREFIX = 'und';

export function cssName(path: string): string {
  return `--${PREFIX}-${path.replace(/\.\$root$/, '').replace(/\./g, '-')}`;
}

export function cssVar(path: string): string {
  return `var(${cssName(path)})`;
}

const GENERIC_FAMILIES = new Set([
  'serif',
  'sans-serif',
  'monospace',
  'cursive',
  'fantasy',
  'system-ui',
  'ui-serif',
  'ui-sans-serif',
  'ui-monospace',
  'ui-rounded',
  'emoji',
  'math',
  'fangsong',
  '-apple-system',
]);

const num = (n: number): string => String(round(n, 4));

export function hex8(hex: string, alpha: number): string {
  const a = Math.round(alpha * 255)
    .toString(16)
    .padStart(2, '0');
  return `${hex}${a}`;
}

export interface ColorLike {
  colorSpace: string;
  components: number[];
  alpha?: number;
  hex?: string;
}

/** sRGB fallback: 6-digit hex, or 8-digit hex with alpha. */
export function colorCss(c: ColorLike): string {
  const alpha = c.alpha ?? 1;
  if (!c.hex) throw new Error(`Colour without hex fallback: ${JSON.stringify(c)}`);
  return alpha < 1 ? hex8(c.hex, alpha) : c.hex;
}

/** Display-P3 value if the token's P3 chroma exceeds its sRGB-safe chroma, else null. */
export function colorP3Css(token: Pick<FlatToken, 'value' | 'extensions'>): string | null {
  if (isReference(token.value)) return null;
  const c = token.value as ColorLike;
  const ext = undExt(token);
  if (c.colorSpace !== 'oklch' || !ext.p3 || ext.srgbChroma === undefined) return null;
  if (!(c.components[1]! > ext.srgbChroma)) return null;
  const [r, g, b] = ext.p3;
  const alpha = c.alpha ?? 1;
  return `color(display-p3 ${num(r)} ${num(g)} ${num(b)}${alpha < 1 ? ` / ${num(alpha)}` : ''})`;
}

export function dimensionCss(v: unknown): string {
  if (isReference(v)) return cssVar(refPath(v));
  const d = v as { value: number; unit: string };
  return d.value === 0 ? '0' : `${num(d.value)}${d.unit}`;
}

export function fontFamilyCss(v: unknown): string {
  if (isReference(v)) return cssVar(refPath(v));
  const list = Array.isArray(v) ? (v as string[]) : [v as string];
  return list.map((f) => (GENERIC_FAMILIES.has(f) ? f : `"${f}"`)).join(', ');
}

export function cubicCss(v: unknown): string {
  if (isReference(v)) return cssVar(refPath(v));
  const [a, b, c, d] = v as number[];
  if (a === 0 && b === 0 && c === 1 && d === 1) return 'linear';
  return `cubic-bezier(${num(a!)}, ${num(b!)}, ${num(c!)}, ${num(d!)})`;
}

function shadowLayerCss(l: Obj): string {
  const color = isReference(l.color) ? cssVar(refPath(l.color)) : colorCss(l.color as ColorLike);
  const parts = [
    dimensionCss(l.offsetX),
    dimensionCss(l.offsetY),
    dimensionCss(l.blur),
    dimensionCss(l.spread),
    color,
  ];
  return `${l.inset ? 'inset ' : ''}${parts.join(' ')}`;
}

export function shadowCss(v: unknown): string {
  if (isReference(v)) return cssVar(refPath(v));
  const layers = (Array.isArray(v) ? v : [v]) as unknown[];
  const css = layers.map((l) => (isReference(l) ? cssVar(refPath(l)) : shadowLayerCss(l as Obj)));
  const visible = layers.filter(
    (l) => isReference(l) || ((l as Obj).color as ColorLike).alpha !== 0,
  );
  return visible.length === 0 ? 'none' : css.join(', ');
}

/** Fluid clamp() between two viewport widths (rem + vw, so zoom still works, WCAG 1.4.4). */
export function fluidClamp(minPx: number, maxPx: number, minVw: number, maxVw: number): string {
  const slope = (maxPx - minPx) / (maxVw - minVw);
  const intercept = minPx - slope * minVw;
  return `clamp(${num(minPx / 16)}rem, ${num(intercept / 16)}rem + ${num(slope * 100)}vw, ${num(maxPx / 16)}rem)`;
}

export interface DeclOptions {
  /** Effective type lookup for referenced paths. */
  typeOf: (path: string) => DtcgType | undefined;
}

/**
 * CSS declarations for one token as written in a source file. Aliases become
 * var() references so the cascade (themes, modes) keeps working at runtime.
 */
export function tokenDeclarations(token: FlatToken, type: DtcgType): [string, string][] {
  const name = cssName(token.path);
  const v = token.value;
  const ext = undExt(token);
  if (isReference(v) && type !== 'typography') {
    // Spring easing semantic aliases keep their spring.
    return [[name, cssVar(refPath(v))]];
  }
  switch (type) {
    case 'color':
      return [[name, colorCss(v as ColorLike)]];
    case 'dimension': {
      const d = v as { value: number; unit: string };
      if (ext.radiusScale)
        return [[name, `calc(${num(d.value)}${d.unit} * var(--${PREFIX}-radius-factor))`]];
      return [[name, dimensionCss(v)]];
    }
    case 'number':
      return [[name, ext.unit ? `${num(v as number)}${ext.unit}` : num(v as number)]];
    case 'fontWeight':
      return [[name, String(v)]];
    case 'fontFamily':
      return [[name, fontFamilyCss(v)]];
    case 'duration': {
      const d = v as { value: number; unit: string };
      const ms = d.unit === 's' ? d.value * 1000 : d.value;
      if (ms === 0) return [[name, '0ms']];
      if (ext.tempo === false) return [[name, `${num(ms)}ms`]];
      return [[name, `calc(${num(ms)}ms * var(--_${PREFIX}-tempo))`]];
    }
    case 'cubicBezier':
      if (typeof ext.spring === 'string') return [[name, cssVar(ext.spring)]];
      return [[name, cubicCss(v)]];
    case 'shadow':
      return [[name, shadowCss(v)]];
    case 'transition': {
      const t = v as { duration: { value: number }; timingFunction: unknown };
      if (ext.kind === 'spring' && typeof ext.linear === 'string') {
        return [
          [name, ext.linear],
          [`${name}-fallback`, cubicCss(t.timingFunction)],
          [`${name}-duration`, `calc(${num(t.duration.value)}ms * var(--_${PREFIX}-tempo))`],
        ];
      }
      return [[name, `${dimensionCss(t.duration)} ${cubicCss(t.timingFunction)}`]];
    }
    case 'typography': {
      const t = v as Obj;
      let size: string;
      if (ext.fluid)
        size = fluidClamp(
          ext.fluid.minPx,
          ext.fluid.maxPx,
          ext.fluid.minViewportPx,
          ext.fluid.maxViewportPx,
        );
      else if (ext.fontSizeEm !== undefined) size = `${num(ext.fontSizeEm)}em`;
      else if (isReference(t.fontSize)) size = cssVar(refPath(t.fontSize));
      else size = dimensionCss(t.fontSize);
      const tracking =
        ext.letterSpacingEm !== undefined
          ? ext.letterSpacingEm === 0
            ? '0'
            : `${num(ext.letterSpacingEm)}em`
          : dimensionCss(t.letterSpacing);
      const weight = isReference(t.fontWeight)
        ? cssVar(refPath(t.fontWeight))
        : String(t.fontWeight);
      const lh = isReference(t.lineHeight)
        ? cssVar(refPath(t.lineHeight))
        : num(t.lineHeight as number);
      const out: [string, string][] = [
        [`${name}-family`, fontFamilyCss(t.fontFamily)],
        [`${name}-size`, size],
        [`${name}-weight`, weight],
        [`${name}-tracking`, tracking],
        [`${name}-lh`, lh],
      ];
      if (ext.cssMetricsOnly) return out.filter(([k]) => !k.endsWith('-family'));
      if (ext.lineHeightIndic !== undefined)
        out.push([`${name}-lh-indic`, num(ext.lineHeightIndic)]);
      out.push([
        `${name}-font`,
        `var(${name}-weight) var(${name}-size)/var(${name}-lh) var(${name}-family)`,
      ]);
      return out;
    }
    default:
      throw new Error(`No CSS format for ${type} (${token.path})`);
  }
}
