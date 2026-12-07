/**
 * DTCG 2025.10 types used by UND UI (Format module + Color module).
 * https://www.designtokens.org/tr/2025.10/format/
 * https://www.designtokens.org/tr/2025.10/color/
 */

export const EXT = 'com.urnextdoor.und' as const;

export const DTCG_TYPES = [
  'color',
  'dimension',
  'fontFamily',
  'fontWeight',
  'duration',
  'cubicBezier',
  'number',
  'strokeStyle',
  'border',
  'transition',
  'shadow',
  'gradient',
  'typography',
] as const;
export type DtcgType = (typeof DTCG_TYPES)[number];

export const COLOR_SPACES = [
  'srgb',
  'srgb-linear',
  'hsl',
  'hwb',
  'lab',
  'lch',
  'oklab',
  'oklch',
  'display-p3',
  'a98-rgb',
  'prophoto-rgb',
  'rec2020',
  'xyz-d65',
  'xyz-d50',
] as const;

export interface DtcgColor {
  colorSpace: (typeof COLOR_SPACES)[number];
  components: (number | 'none')[];
  alpha?: number;
  hex?: string;
}

export interface DtcgDimension {
  value: number;
  unit: 'px' | 'rem';
}

export interface DtcgDuration {
  value: number;
  unit: 'ms' | 's';
}

export type Reference = `{${string}}`;

export interface DtcgShadowLayer {
  color: DtcgColor | Reference;
  offsetX: DtcgDimension | Reference;
  offsetY: DtcgDimension | Reference;
  blur: DtcgDimension | Reference;
  spread: DtcgDimension | Reference;
  inset?: boolean;
}

export interface DtcgTransition {
  duration: DtcgDuration | Reference;
  delay: DtcgDuration | Reference;
  timingFunction: [number, number, number, number] | Reference;
}

export interface DtcgTypography {
  fontFamily: string | string[] | Reference;
  fontSize: DtcgDimension | Reference;
  fontWeight: number | string | Reference;
  letterSpacing: DtcgDimension | Reference;
  lineHeight: number | Reference;
}

export interface DtcgToken {
  $value: unknown;
  $type?: DtcgType;
  $description?: string;
  $extensions?: Record<string, unknown>;
  $deprecated?: boolean | string;
}

export interface DtcgGroup {
  $type?: DtcgType;
  $description?: string;
  $extensions?: Record<string, unknown>;
  $deprecated?: boolean | string;
  [key: string]: unknown;
}

/** UND-specific extension payload (`$extensions["com.urnextdoor.und"]`). */
export interface UndExtension {
  /** P3 components of an oklch colour (display-p3, 0..1). */
  p3?: [number, number, number];
  /** sRGB-safe chroma of an oklch colour. */
  srgbChroma?: number;
  /** Spring parameters (spring tokens). */
  kind?: 'spring';
  response?: number;
  dampingRatio?: number;
  mass?: number;
  stiffness?: number;
  damping?: number;
  bounce?: number;
  overshoot?: number;
  settleMs?: number;
  linear?: string;
  /** Use this spring as the easing (semantic easing tokens). */
  spring?: string;
  /** Duration tokens: false = not scaled by tempo. */
  tempo?: boolean;
  /** Radius tokens: scaled by `radius.factor`. */
  radiusScale?: boolean;
  /** Fluid font size. */
  fluid?: { minPx: number; maxPx: number; minViewportPx: number; maxViewportPx: number };
  /** Letter spacing in em (Latin only). */
  letterSpacingEm?: number;
  /** Font size in em (code). */
  fontSizeEm?: number;
  /** Indic (Devanagari etc.) line height. */
  lineHeightIndic?: number;
  /**
   * Typography overrides: CSS writes only the size, weight, tracking and line height. The family,
   * Indic line height and `font` shorthand are already declared, with the same values, by the
   * token this one overrides.
   */
  cssMetricsOnly?: boolean;
  ios?: { textStyle: string; size: number; weight: string };
  android?: { textStyle: string; size: number; lineHeight: number };
  /** Number tokens with a CSS unit that DTCG dimension cannot express (for example ch). */
  unit?: string;
  /** v0 component bridge name (CSS and JS only). */
  bridge?: boolean;
  /** Hairline at 2dppx. */
  hiDpiPx?: number;
  [key: string]: unknown;
}

export function isBridge(token: {
  $extensions?: Record<string, unknown>;
  extensions?: Record<string, unknown>;
}): boolean {
  return undExt(token).bridge === true;
}

export function isReference(v: unknown): v is Reference {
  return typeof v === 'string' && /^\{[^{}]+\}$/.test(v);
}

export function refPath(ref: string): string {
  return ref.slice(1, -1);
}

export function isToken(node: unknown): node is DtcgToken {
  return typeof node === 'object' && node !== null && '$value' in node;
}

/** UND extension payload of a raw DTCG token (`$extensions`) or a flattened token (`extensions`). */
export function undExt(token: {
  $extensions?: Record<string, unknown>;
  extensions?: Record<string, unknown>;
}): UndExtension {
  const ext = token.$extensions ?? token.extensions;
  return (ext?.[EXT] as UndExtension | undefined) ?? {};
}
