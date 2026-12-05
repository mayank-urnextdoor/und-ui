/**
 * Documented foreground/background pairs (report sections 1.3, 1.7, 3.6, 6.1, 6.2)
 * and the contrast matrix evaluated over every theme x mode x contrast context.
 * WCAG 2.2 AA is blocking; APCA is advisory and reported only.
 */
import type { Context } from '../dtcg/engine.js';
import { APCA_TARGETS, WCAG_AA, apcaContrast, compositeOver, wcagContrast } from './contrast.js';

export type PairKind = 'text' | 'large' | 'ui';

export interface Pair {
  fg: string;
  bg: string;
  kind: PairKind;
  /** Composite a translucent bg over these backdrops (glass). */
  backdrops?: string[];
  note?: string;
}

const SURFACES = ['bg.canvas', 'bg.surface', 'bg.subtle'] as const;
/** `color.neutral` is the neutral scale group, so its bridge token is `color.neutral.$root`. */
const bridgeTone = (tone: string): string =>
  tone === 'neutral' ? 'color.neutral.$root' : `color.${tone}`;
const STATUSES = ['success', 'warning', 'danger', 'info'] as const;

function on(fg: string, bgs: readonly string[], kind: PairKind, note?: string): Pair[] {
  return bgs.map((bg) => ({ fg, bg, kind, ...(note ? { note } : {}) }));
}

export const PAIRS: readonly Pair[] = [
  // Text (1.4.3, 4.5:1)
  ...on(
    'fg.default',
    [...SURFACES, 'bg.raised', 'bg.muted', 'bg.muted-hover', 'bg.muted-active'],
    'text',
  ),
  ...on('fg.muted', [...SURFACES, 'bg.raised', 'bg.muted'], 'text', 'secondary text'),
  ...on('fg.on-accent', ['accent.solid', 'accent.solid-hover'], 'text', 'button label'),
  ...on('fg.inverse', ['bg.inverse'], 'text', 'tooltip'),
  // The on-solid scale alias must read on the theme's accent solid band, whatever a
  // theme repoints (Sutra uses neutral-12 solids).
  ...on(
    'scale.accent.contrast',
    ['scale.accent.9', 'scale.accent.10', 'accent.solid', 'accent.solid-hover'],
    'text',
    'on-solid scale alias',
  ),
  ...on(
    'accent.fg',
    [...SURFACES, 'bg.raised', 'accent.bg'],
    'text',
    'links, active nav, selected row',
  ),
  ...on('accent.fg-strong', ['accent.bg', 'accent.bg-hover', 'accent.bg-active'], 'text'),
  ...on('link.default', [...SURFACES], 'text'),
  ...on('link.visited', [...SURFACES], 'text'),
  ...STATUSES.flatMap((s) => [
    ...on(`status.${s}.fg`, [...SURFACES, `status.${s}.bg`], 'text'),
    ...on(`status.${s}.fg-strong`, [`status.${s}.bg`, `status.${s}.bg-hover`], 'text'),
    ...on(
      `status.${s}.on-solid`,
      [`status.${s}.solid`, `status.${s}.solid-hover`],
      'text',
      'badge/button label',
    ),
  ]),
  ...['thin', 'regular', 'thick', 'chrome'].map((m): Pair => ({
    fg: 'fg.default',
    bg: `material.${m}.bg`,
    kind: 'text',
    backdrops: ['#000000', '#ffffff'],
    note: 'glass over worst-case backdrops',
  })),
  // v0 component bridge: the button tone is both a fill and text on the page.
  ...(['accent', 'neutral', 'success', 'warning', 'danger'] as const).flatMap((tone) => [
    ...on(`color.on-${tone}`, [bridgeTone(tone)], 'text', 'v0 button solid'),
    ...on(bridgeTone(tone), [...SURFACES], 'text', 'v0 button outline/ghost/link text'),
  ]),
  // Large text only (3:1)
  ...on(
    'fg.subtle',
    ['bg.canvas', 'bg.surface'],
    'large',
    'placeholder/meta, large or non-essential only',
  ),
  // Non-text UI (1.4.11 and focus, 3:1)
  ...on('border.control', [...SURFACES, 'bg.raised', 'bg.muted'], 'ui', 'input/checkbox boundary'),
  ...on('focus.ring', [...SURFACES, 'bg.raised', 'bg.muted'], 'ui', 'focus indicator'),
  // Invalid inputs draw their boundary with the danger text colour.
  ...on('status.danger.fg', ['bg.canvas', 'bg.surface'], 'ui', 'invalid input border'),
  ...on('fg.on-accent', ['accent.solid'], 'ui', 'checkmark on checked box'),
];

export interface PairResult extends Pair {
  fgHex: string;
  bgHex: string;
  ratio: number;
  apca: number;
  required: number;
  pass: boolean;
  apcaTarget: number;
  apcaPass: boolean;
}

interface ColorValue {
  hex?: string;
  alpha?: number;
}

function color(ctx: Context, path: string): ColorValue {
  const t = ctx.tokens.get(path);
  if (!t) throw new Error(`Pair token ${path} missing`);
  if (t.type !== 'color') throw new Error(`Pair token ${path} is ${t.type}, not color`);
  return t.resolved as ColorValue;
}

export function evaluatePair(ctx: Context, pair: Pair): PairResult[] {
  const fg = color(ctx, pair.fg);
  const bg = color(ctx, pair.bg);
  const required =
    pair.kind === 'text' ? WCAG_AA.text : pair.kind === 'large' ? WCAG_AA.largeText : WCAG_AA.ui;
  const apcaTarget =
    pair.kind === 'text'
      ? APCA_TARGETS.secondary
      : pair.kind === 'large'
        ? APCA_TARGETS.large
        : APCA_TARGETS.nonText;
  const canvas = color(ctx, 'bg.canvas').hex!;
  const backdrops = (bg.alpha ?? 1) < 1 ? (pair.backdrops ?? [canvas]) : [null];
  return backdrops.map((backdrop) => {
    const bgHex = backdrop ? compositeOver(bg.hex!, bg.alpha ?? 1, backdrop) : bg.hex!;
    const fgHex = (fg.alpha ?? 1) < 1 ? compositeOver(fg.hex!, fg.alpha!, bgHex) : fg.hex!;
    const ratio = wcagContrast(fgHex, bgHex);
    const apca = Math.abs(apcaContrast(fgHex, bgHex));
    return {
      ...pair,
      ...(backdrop ? { note: `${pair.note ?? ''} over ${backdrop}`.trim() } : {}),
      fgHex,
      bgHex,
      ratio,
      apca,
      required,
      pass: ratio >= required,
      apcaTarget,
      apcaPass: apca >= apcaTarget,
    };
  });
}

export function evaluateContext(ctx: Context): PairResult[] {
  return PAIRS.flatMap((p) => evaluatePair(ctx, p));
}

export function contextLabel(ctx: Context): string {
  return `${ctx.input.theme}/${ctx.input.mode}${ctx.input.contrast === 'more' ? '/more' : ''}`;
}
