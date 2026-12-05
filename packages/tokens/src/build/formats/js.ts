/**
 * ESM + .d.ts output.
 *   tokens       default context (Ujala, light, standard contrast), CSS-ready values
 *   vars         same shape, every leaf is var(--und-...) for runtime theming
 *   getTokens()  any resolver input; built from per-context diffs
 */
import { DEFAULT_THEME } from '../../themes/definitions.js';
import type { Context } from '../../dtcg/engine.js';
import { cssName } from '../css-values.js';
import { fluidClamp, hex8 } from '../css-values.js';
import { materialize } from '../materialize.js';
import type { MatValue } from '../materialize.js';

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
type Tree = Record<string, Json>;

const fmt = (n: number) => String(Math.round(n * 10000) / 10000);

export function jsValue(ctx: Context, path: string, m: MatValue = materialize(ctx, path)): Json {
  switch (m.kind) {
    case 'color':
      return m.alpha < 1 ? hex8(m.hex, m.alpha) : m.hex;
    case 'dimension':
      return m.css;
    case 'number':
      return m.unit ? `${m.value}${m.unit}` : m.value;
    case 'duration':
      return `${m.ms}ms`;
    case 'easing': {
      if (m.spring) {
        const s = materialize(ctx, `spring.${m.spring}`);
        if (s.kind === 'spring') return s.linear;
      }
      const [a, b, c, d] = m.bezier;
      return a === 0 && b === 0 && c === 1 && d === 1
        ? 'linear'
        : `cubic-bezier(${fmt(a)}, ${fmt(b)}, ${fmt(c)}, ${fmt(d)})`;
    }
    case 'fontFamily':
      return m.families
        .map((f) => (/^[a-z-]+$/.test(f) && !/[A-Z]/.test(f) ? f : `"${f}"`))
        .join(', ');
    case 'fontWeight':
      return m.value;
    case 'shadow':
      return m.layers.length === 0
        ? 'none'
        : m.layers
            .map(
              (l) =>
                `${l.inset ? 'inset ' : ''}${l.x ? `${l.x}px` : '0'} ${l.y ? `${l.y}px` : '0'} ${l.blur ? `${l.blur}px` : '0'} ${l.spread ? `${l.spread}px` : '0'} ${l.color.alpha < 1 ? hex8(l.color.hex, l.color.alpha) : l.color.hex}`,
            )
            .join(', ');
    case 'typography':
      return {
        fontFamily: jsValue(ctx, path, { kind: 'fontFamily', families: m.families }),
        fontSize: m.fluid
          ? fluidClamp(m.minSizePx, m.sizePx, 360, 1440)
          : m.sizeEm !== undefined
            ? `${m.sizeEm}em`
            : `${fmt(m.sizePx / 16)}rem`,
        fontWeight: m.weight,
        letterSpacing: m.letterSpacingEm === 0 ? '0' : `${m.letterSpacingEm}em`,
        lineHeight: m.lineHeight,
        lineHeightIndic: m.lineHeightIndic,
      };
    case 'spring':
      return {
        stiffness: m.stiffness,
        damping: m.damping,
        mass: m.mass,
        response: m.response,
        dampingRatio: m.dampingRatio,
        bounce: m.bounce,
        overshoot: m.overshoot,
        settleMs: m.settleMs,
        easing: m.linear,
        fallback: `cubic-bezier(${m.bezier.map(fmt).join(', ')})`,
        duration: `${m.settleMs}ms`,
      };
  }
}

function setDeep(tree: Tree, path: string, value: Json): void {
  const parts = path.split('.');
  let node = tree;
  for (const p of parts.slice(0, -1)) {
    if (typeof node[p] !== 'object' || node[p] === null) node[p] = {};
    node = node[p] as Tree;
  }
  node[parts.at(-1)!] = value;
}

export function jsTree(ctx: Context): Tree {
  const tree: Tree = {};
  for (const path of [...ctx.tokens.keys()].sort()) setDeep(tree, path, jsValue(ctx, path));
  return tree;
}

export function jsFlat(ctx: Context): Map<string, Json> {
  const flat = new Map<string, Json>();
  for (const path of [...ctx.tokens.keys()].sort()) flat.set(path, jsValue(ctx, path));
  return flat;
}

export function varsTree(ctx: Context): Tree {
  const tree: Tree = {};
  for (const path of [...ctx.tokens.keys()].sort()) {
    const t = ctx.tokens.get(path)!;
    const name = cssName(path);
    if (t.type === 'typography') {
      setDeep(tree, path, {
        fontFamily: `var(${name}-family)`,
        fontSize: `var(${name}-size)`,
        fontWeight: `var(${name}-weight)`,
        letterSpacing: `var(${name}-tracking)`,
        lineHeight: `var(${name}-lh)`,
        font: `var(${name}-font)`,
      });
    } else if (t.type === 'transition') {
      setDeep(tree, path, { easing: `var(${name})`, duration: `var(${name}-duration)` });
    } else {
      setDeep(tree, path, `var(${name})`);
    }
  }
  return tree;
}

/** Leaf-level diff of two flat maps (paths whose JSON differs). */
export function diffFlat(base: Map<string, Json>, next: Map<string, Json>): Record<string, Json> {
  const out: Record<string, Json> = {};
  for (const [k, v] of next) if (JSON.stringify(base.get(k)) !== JSON.stringify(v)) out[k] = v;
  return out;
}

// ---------------------------------------------------------------- d.ts

function tsType(value: Json, indent: string): string {
  if (typeof value === 'string') return 'string';
  if (typeof value === 'number') return 'number';
  if (typeof value === 'boolean') return 'boolean';
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'readonly unknown[]';
  const obj = value;
  if ('lineHeightIndic' in obj) return 'UndTypography';
  if ('stiffness' in obj && 'dampingRatio' in obj) return 'UndSpring';
  const inner = Object.entries(obj)
    .map(
      ([k, v]) =>
        `${indent}  readonly ${/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${tsType(v, `${indent}  `)};`,
    )
    .join('\n');
  return `{\n${inner}\n${indent}}`;
}

function varsType(value: Json, indent: string): string {
  if (typeof value === 'string') return 'string';
  const obj = value as Tree;
  if ('font' in obj && 'lineHeight' in obj) return 'UndTypographyVars';
  if ('easing' in obj && 'duration' in obj && Object.keys(obj).length === 2) return 'UndSpringVars';
  const inner = Object.entries(obj)
    .map(
      ([k, v]) =>
        `${indent}  readonly ${/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${varsType(v, `${indent}  `)};`,
    )
    .join('\n');
  return `{\n${inner}\n${indent}}`;
}

export interface JsBuildInput {
  version: string;
  defaultCtx: Context;
  /** theme -> variant -> flat diff from default. */
  contexts: Record<string, Record<string, Record<string, Json>>>;
  /** theme -> variant -> modifier -> context -> flat diff from that variant. */
  modifiers: Record<string, Record<string, Record<string, Record<string, Record<string, Json>>>>>;
  themes: Json;
}

const HEADER = '// Generated by @und-ui/tokens. Do not edit.\n';

export function renderJs(input: JsBuildInput): Record<string, string> {
  const tokens = jsTree(input.defaultCtx);
  const vars = varsTree(input.defaultCtx);
  const files: Record<string, string> = {};

  files['index.js'] = `${HEADER}import { contexts } from './contexts.js';

export const version = ${JSON.stringify(input.version)};

/** Default context: Ujala theme, light mode, standard contrast. */
export const tokens = ${JSON.stringify(tokens, null, 2)};

/** Same shape as tokens; every leaf is the CSS custom property (var(--und-...)). */
export const vars = ${JSON.stringify(vars, null, 2)};

export const themes = ${JSON.stringify(input.themes, null, 2)};

/** CSS custom property name for a token path, for example cssVarName('bg.surface') === '--und-bg-surface'. */
export function cssVarName(path) {
  return '--und-' + path.split('.').join('-');
}

/** var() reference for a token path. */
export function cssVar(path) {
  return 'var(' + cssVarName(path) + ')';
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function apply(tree, diff) {
  for (const [path, value] of Object.entries(diff)) {
    const parts = path.split('.');
    let node = tree;
    for (const p of parts.slice(0, -1)) node = node[p] ??= {};
    node[parts[parts.length - 1]] = clone(value);
  }
}

/**
 * Resolve tokens for any combination of the resolver modifiers.
 * Values match the CSS output for the same attributes (radius and tempo applied).
 */
export function getTokens(input = {}) {
  const theme = input.theme ?? ${JSON.stringify(DEFAULT_THEME)};
  const meta = themes.find((t) => t.name === theme);
  if (!meta) throw new Error('Unknown UND theme: ' + theme);
  const mode = meta.modes.includes(input.mode ?? 'light') ? (input.mode ?? 'light') : meta.modes[0];
  const variant = (input.contrast ?? 'standard') === 'more' ? mode + 'More' : mode;
  const tree = clone(tokens);
  apply(tree, contexts[theme][variant]);
  for (const name of ['density', 'transparency', 'motion']) {
    const ctx = input[name];
    if (ctx && contexts.modifiers[theme][variant][name]?.[ctx]) apply(tree, contexts.modifiers[theme][variant][name][ctx]);
  }
  return tree;
}
`;

  const ctxObj = { ...input.contexts, modifiers: input.modifiers };
  files['contexts.js'] =
    `${HEADER}/** Flat per-context diffs from the default context. Prefer getTokens(). */\nexport const contexts = ${JSON.stringify(ctxObj)};\n`;
  files['contexts.d.ts'] = `${HEADER}export declare const contexts: Record<string, any>;\n`;

  files['index.d.ts'] = `${HEADER}export interface UndTypography {
  readonly fontFamily: string;
  readonly fontSize: string;
  readonly fontWeight: number;
  readonly letterSpacing: string;
  readonly lineHeight: number;
  /** Line height for Devanagari and other Indic scripts. */
  readonly lineHeightIndic: number;
}

export interface UndSpring {
  readonly stiffness: number;
  readonly damping: number;
  readonly mass: number;
  /** Period of the undamped spring, seconds (tempo applied). */
  readonly response: number;
  readonly dampingRatio: number;
  /** SwiftUI bounce (1 - dampingRatio). */
  readonly bounce: number;
  readonly overshoot: number;
  readonly settleMs: number;
  /** CSS linear() approximation. */
  readonly easing: string;
  /** cubic-bezier() fallback. */
  readonly fallback: string;
  readonly duration: string;
}

export interface UndTypographyVars {
  readonly fontFamily: string;
  readonly fontSize: string;
  readonly fontWeight: string;
  readonly letterSpacing: string;
  readonly lineHeight: string;
  readonly font: string;
}

export interface UndSpringVars {
  readonly easing: string;
  readonly duration: string;
}

export type UndTokens = ${tsType(tokens, '')};

export type UndVars = ${varsType(vars, '')};

export type UndThemeName = ${(input.themes as { name: string }[]).map((t) => JSON.stringify(t.name)).join(' | ')};

export interface UndThemeMeta {
  readonly name: UndThemeName;
  readonly label: string;
  readonly personality: string;
  readonly modes: readonly ('light' | 'dark')[];
  readonly radiusFactor: number;
  readonly tempo: number;
  readonly character: 'crisp' | 'standard' | 'expressive';
  readonly density: 'comfortable' | 'compact';
  readonly glass: 'chrome' | 'on' | 'off';
}

export interface UndTokenInput {
  theme?: UndThemeName;
  mode?: 'light' | 'dark';
  contrast?: 'standard' | 'more';
  density?: 'auto' | 'comfortable' | 'compact' | 'touch';
  transparency?: 'full' | 'reduced';
  motion?: 'full' | 'reduced';
}

export declare const version: string;
export declare const tokens: UndTokens;
export declare const vars: UndVars;
export declare const themes: readonly UndThemeMeta[];
export declare function cssVarName(path: string): string;
export declare function cssVar(path: string): string;
export declare function getTokens(input?: UndTokenInput): UndTokens;
`;
  return files;
}
