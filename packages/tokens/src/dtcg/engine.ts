/**
 * Minimal, strict DTCG 2025.10 engine: load files through the resolver
 * document, merge sources in resolution order, validate, and resolve
 * references (including references nested inside composite values).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DEFAULT_THEME } from '../themes/definitions.js';
import { COLOR_SPACES, DTCG_TYPES, isReference, refPath } from './types.js';
import type { DtcgType } from './types.js';

type Obj = Record<string, unknown>;

export interface FlatToken {
  /** Dot path, for example `bg.surface`. */
  path: string;
  /** Effective type (own, inherited from a group, or from the referenced token). */
  type: DtcgType | undefined;
  /** Raw `$value` as written. */
  value: unknown;
  description?: string;
  extensions?: Obj;
  deprecated?: boolean | string;
  /** Source file (relative to tokens/). */
  source: string;
}

export interface ResolvedToken extends FlatToken {
  type: DtcgType;
  /** Fully resolved value (no references left). */
  resolved: unknown;
  /** If `$value` is a pure alias, the target path. */
  alias?: string;
}

export interface ResolverDoc {
  version: string;
  sets: Record<string, { sources: { $ref: string }[]; description?: string }>;
  modifiers: Record<
    string,
    { contexts: Record<string, { $ref: string }[]>; default?: string; description?: string }
  >;
  resolutionOrder: { $ref: string }[];
}

export type ResolverInput = Partial<Record<string, string>>;

const NAME_FORBIDDEN = /[{}.]/;

export class TokenError extends Error {}

// ---------------------------------------------------------------- files

export class TokenFiles {
  readonly dir: string;
  private cache = new Map<string, Obj>();
  constructor(dir: string) {
    this.dir = dir;
  }
  read(rel: string): Obj {
    let doc = this.cache.get(rel);
    if (!doc) {
      doc = JSON.parse(readFileSync(join(this.dir, rel), 'utf8')) as Obj;
      this.cache.set(rel, doc);
    }
    return doc;
  }
  private flatCache = new Map<string, { tokens: FlatToken[]; errors: string[] }>();
  /** Flattened tokens of a file (cached; parse errors are re-reported on every call). */
  flat(rel: string, errors: string[] = []): FlatToken[] {
    let entry = this.flatCache.get(rel);
    if (!entry) {
      const errs: string[] = [];
      entry = { tokens: flattenFile(this.read(rel), rel, errs), errors: errs };
      this.flatCache.set(rel, entry);
    }
    errors.push(...entry.errors);
    return entry.tokens;
  }
  resolver(path = 'und.resolver.json'): ResolverDoc {
    return this.read(path) as unknown as ResolverDoc;
  }
}

// ---------------------------------------------------------------- flatten

/** Flattens one file into tokens, applying group `$type` inheritance. */
export function flattenFile(doc: Obj, source: string, errors: string[] = []): FlatToken[] {
  const out: FlatToken[] = [];
  const walk = (node: Obj, path: string[], inheritedType: DtcgType | undefined): void => {
    for (const [key, child] of Object.entries(node)) {
      // `$root` is the DTCG reserved name for a group's base token.
      if (key.startsWith('$') && key !== '$root') continue;
      if (NAME_FORBIDDEN.test(key))
        errors.push(
          `${source}: invalid name "${[...path, key].join('.')}" (must not contain { } .)`,
        );
      if (typeof child !== 'object' || child === null || Array.isArray(child)) {
        errors.push(`${source}: "${[...path, key].join('.')}" is not a token or group`);
        continue;
      }
      const c = child as Obj;
      const ownType = c.$type as string | undefined;
      if (ownType !== undefined && !(DTCG_TYPES as readonly string[]).includes(ownType)) {
        errors.push(`${source}: "${[...path, key].join('.')}" has unknown $type "${ownType}"`);
      }
      const type = (ownType as DtcgType | undefined) ?? inheritedType;
      if ('$value' in c) {
        for (const k of Object.keys(c)) {
          if (!k.startsWith('$'))
            errors.push(`${source}: token "${[...path, key].join('.')}" has child "${k}"`);
          else if (!['$value', '$type', '$description', '$extensions', '$deprecated'].includes(k)) {
            errors.push(
              `${source}: token "${[...path, key].join('.')}" has unknown property "${k}"`,
            );
          }
        }
        out.push({
          path: [...path, key].join('.'),
          type,
          value: c.$value,
          ...(typeof c.$description === 'string' ? { description: c.$description } : {}),
          ...(c.$extensions ? { extensions: c.$extensions as Obj } : {}),
          ...(c.$deprecated !== undefined ? { deprecated: c.$deprecated as boolean | string } : {}),
          source,
        });
      } else {
        walk(c, [...path, key], type);
      }
    }
  };
  walk(doc, [], doc.$type as DtcgType | undefined);
  return out;
}

// ---------------------------------------------------------------- resolver

/**
 * The `palette` modifier is derived, never chosen: `<theme>-<mode>` when that
 * context exists, else the theme's only palette context (dark-only themes),
 * else `none`.
 */
export function derivePalette(resolver: ResolverDoc, input: ResolverInput): string | undefined {
  const mod = resolver.modifiers.palette;
  if (!mod) return undefined;
  const theme = input.theme ?? resolver.modifiers.theme?.default;
  const mode = input.mode ?? resolver.modifiers.mode?.default;
  const exact = `${theme}-${mode}`;
  if (mod.contexts[exact]) return exact;
  const own = Object.keys(mod.contexts).filter((k) => k.startsWith(`${theme}-`));
  return own.length === 1 ? own[0] : (mod.default ?? 'none');
}

export function contextSources(resolver: ResolverDoc, input: ResolverInput = {}): string[] {
  if (resolver.version !== '2025.10')
    throw new TokenError(`Unsupported resolver version ${resolver.version}`);
  if (input.palette === undefined && resolver.modifiers.palette)
    input = { ...input, palette: derivePalette(resolver, input) };
  const files: string[] = [];
  for (const entry of resolver.resolutionOrder) {
    const ref = entry.$ref;
    const setMatch = /^#\/sets\/(.+)$/.exec(ref);
    const modMatch = /^#\/modifiers\/(.+)$/.exec(ref);
    if (setMatch) {
      const set = resolver.sets[setMatch[1]!];
      if (!set) throw new TokenError(`Unknown set ${ref}`);
      files.push(...set.sources.map((s) => s.$ref));
    } else if (modMatch) {
      const name = modMatch[1]!;
      const mod = resolver.modifiers[name];
      if (!mod) throw new TokenError(`Unknown modifier ${ref}`);
      const ctx = input[name] ?? mod.default;
      if (ctx === undefined) throw new TokenError(`Modifier ${name} needs an input`);
      const sources = mod.contexts[ctx];
      if (!sources) throw new TokenError(`Modifier ${name} has no context "${ctx}"`);
      files.push(...sources.map((s) => s.$ref));
    } else {
      throw new TokenError(`Unsupported resolutionOrder entry ${ref}`);
    }
  }
  return files;
}

/** Merge files in order; a later token replaces an earlier one with the same path. */
export function mergeFiles(
  files: TokenFiles,
  sources: string[],
  errors: string[] = [],
): Map<string, FlatToken> {
  const merged = new Map<string, FlatToken>();
  for (const src of sources) {
    for (const t of files.flat(src, errors)) {
      const prev = merged.get(t.path);
      // A token that omits $type in an override inherits the earlier token's type.
      merged.set(t.path, t.type === undefined && prev?.type ? { ...t, type: prev.type } : t);
    }
  }
  return merged;
}

// ---------------------------------------------------------------- value validation

const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

function checkDimension(v: unknown): string | null {
  if (isReference(v)) return null;
  const d = v as Obj;
  if (
    typeof d !== 'object' ||
    d === null ||
    !isNum(d.value) ||
    !['px', 'rem'].includes(d.unit as string)
  ) {
    return 'dimension must be { value: number, unit: "px" | "rem" }';
  }
  return null;
}

function checkDuration(v: unknown): string | null {
  if (isReference(v)) return null;
  const d = v as Obj;
  if (
    typeof d !== 'object' ||
    d === null ||
    !isNum(d.value) ||
    !['ms', 's'].includes(d.unit as string)
  ) {
    return 'duration must be { value: number, unit: "ms" | "s" }';
  }
  return null;
}

function checkColor(v: unknown): string | null {
  if (isReference(v)) return null;
  const c = v as Obj;
  if (typeof c !== 'object' || c === null) return 'color must be an object';
  if (!(COLOR_SPACES as readonly string[]).includes(c.colorSpace as string))
    return `unknown colorSpace ${String(c.colorSpace)}`;
  if (!Array.isArray(c.components) || c.components.length !== 3) return 'color needs 3 components';
  if (!c.components.every((x) => isNum(x) || x === 'none'))
    return 'components must be numbers or "none"';
  if (c.alpha !== undefined && (!isNum(c.alpha) || c.alpha < 0 || c.alpha > 1))
    return 'alpha must be 0..1';
  if (c.hex !== undefined && !/^#[0-9a-f]{6}$/i.test(c.hex as string))
    return 'hex must be 6-digit CSS hex';
  if (c.colorSpace === 'oklch') {
    const [l, ch, h] = c.components as number[];
    if (l! < 0 || l! > 1) return 'oklch L must be 0..1';
    if (ch! < 0) return 'oklch C must be >= 0';
    if (h! < 0 || h! >= 360) return 'oklch h must be 0..<360';
  }
  if (c.colorSpace === 'srgb' && !(c.components as number[]).every((x) => x >= 0 && x <= 1))
    return 'srgb components must be 0..1';
  return null;
}

function checkCubic(v: unknown): string | null {
  if (isReference(v)) return null;
  if (!Array.isArray(v) || v.length !== 4 || !v.every(isNum))
    return 'cubicBezier must be 4 numbers';
  const [x1, , x2] = v as number[];
  if (x1! < 0 || x1! > 1 || x2! < 0 || x2! > 1) return 'cubicBezier x values must be 0..1';
  return null;
}

const FONT_WEIGHT_NAMES = [
  'thin',
  'hairline',
  'extra-light',
  'ultra-light',
  'light',
  'normal',
  'regular',
  'book',
  'medium',
  'semi-bold',
  'demi-bold',
  'bold',
  'extra-bold',
  'ultra-bold',
  'black',
  'heavy',
  'extra-black',
  'ultra-black',
];

export function checkValue(type: DtcgType, v: unknown): string | null {
  if (isReference(v)) return null;
  switch (type) {
    case 'color':
      return checkColor(v);
    case 'dimension':
      return checkDimension(v);
    case 'duration':
      return checkDuration(v);
    case 'cubicBezier':
      return checkCubic(v);
    case 'number':
      return isNum(v) ? null : 'number must be a JSON number';
    case 'fontFamily':
      return typeof v === 'string' ||
        (Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === 'string'))
        ? null
        : 'fontFamily must be a string or string[]';
    case 'fontWeight':
      return (isNum(v) && v >= 1 && v <= 1000) || FONT_WEIGHT_NAMES.includes(v as string)
        ? null
        : 'invalid fontWeight';
    case 'shadow': {
      const layers = Array.isArray(v) ? v : [v];
      for (const l of layers) {
        if (isReference(l)) continue;
        const s = l as Obj;
        const e =
          checkColor(s.color) ??
          checkDimension(s.offsetX) ??
          checkDimension(s.offsetY) ??
          checkDimension(s.blur) ??
          checkDimension(s.spread);
        if (e) return `shadow: ${e}`;
        if (s.inset !== undefined && typeof s.inset !== 'boolean')
          return 'shadow inset must be boolean';
      }
      return null;
    }
    case 'transition': {
      const t = v as Obj;
      return checkDuration(t.duration) ?? checkDuration(t.delay) ?? checkCubic(t.timingFunction);
    }
    case 'typography': {
      const t = v as Obj;
      const fam = t.fontFamily;
      if (!isReference(fam) && checkValue('fontFamily', fam))
        return 'typography.fontFamily invalid';
      return (
        checkDimension(t.fontSize) ??
        (isReference(t.fontWeight) ? null : checkValue('fontWeight', t.fontWeight)) ??
        checkDimension(t.letterSpacing) ??
        (isReference(t.lineHeight) || isNum(t.lineHeight)
          ? null
          : 'typography.lineHeight must be a number')
      );
    }
    case 'border': {
      const b = v as Obj;
      return checkColor(b.color) ?? checkDimension(b.width);
    }
    case 'strokeStyle':
    case 'gradient':
      return null;
    default:
      return `unsupported type ${String(type)}`;
  }
}

// ---------------------------------------------------------------- resolution

export interface ResolveResult {
  tokens: Map<string, ResolvedToken>;
  errors: string[];
}

export function resolveTokens(merged: Map<string, FlatToken>): ResolveResult {
  const errors: string[] = [];
  const out = new Map<string, ResolvedToken>();
  const visiting = new Set<string>();

  const typeOf = (path: string, chain: string[] = []): DtcgType | undefined => {
    const t = merged.get(path);
    if (!t) return undefined;
    if (t.type) return t.type;
    if (isReference(t.value) && !chain.includes(path))
      return typeOf(refPath(t.value), [...chain, path]);
    return undefined;
  };

  const resolveDeep = (value: unknown, from: string): unknown => {
    if (isReference(value)) return resolvePath(refPath(value), from);
    if (Array.isArray(value)) return value.map((v) => resolveDeep(v, from));
    if (typeof value === 'object' && value !== null) {
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolveDeep(v, from)]));
    }
    return value;
  };

  const resolvePath = (path: string, from: string): unknown => {
    const target = merged.get(path);
    if (!target) {
      errors.push(`${from}: reference {${path}} does not resolve`);
      return undefined;
    }
    const done = out.get(path);
    if (done) return done.resolved;
    if (visiting.has(path)) {
      errors.push(`${from}: reference cycle through {${path}}`);
      return undefined;
    }
    visiting.add(path);
    const resolved = resolveDeep(target.value, path);
    visiting.delete(path);
    const type = typeOf(path);
    if (!type) errors.push(`${target.source}: token "${path}" has no determinable $type`);
    out.set(path, {
      ...target,
      type: type ?? 'number',
      resolved,
      ...(isReference(target.value) ? { alias: refPath(target.value) } : {}),
    });
    return resolved;
  };

  // A node is either a token or a group (DTCG); `$root` is how a group carries its own token.
  const groups = new Set<string>();
  for (const path of merged.keys()) {
    const parts = path.split('.');
    for (let i = 1; i < parts.length; i++) groups.add(parts.slice(0, i).join('.'));
  }
  for (const path of merged.keys()) {
    if (groups.has(path))
      errors.push(`${merged.get(path)?.source}: "${path}" is both a token and a group (use $root)`);
  }

  for (const path of merged.keys()) resolvePath(path, path);

  for (const t of out.values()) {
    const err = checkValue(t.type, t.value);
    if (err) errors.push(`${t.source}: "${t.path}": ${err}`);
    if (t.alias) {
      const targetType = out.get(t.alias)?.type;
      if (targetType && targetType !== t.type)
        errors.push(`${t.source}: "${t.path}" (${t.type}) aliases {${t.alias}} (${targetType})`);
    }
  }
  return { tokens: out, errors };
}

export interface Context {
  input: Required<
    Record<'mode' | 'theme' | 'contrast' | 'density' | 'transparency' | 'motion', string>
  >;
  sources: string[];
  tokens: Map<string, ResolvedToken>;
}

export const DEFAULT_INPUT: Context['input'] = {
  mode: 'light',
  theme: DEFAULT_THEME,
  contrast: 'standard',
  density: 'auto',
  transparency: 'full',
  motion: 'full',
};

export function resolveContext(files: TokenFiles, input: Partial<Context['input']> = {}): Context {
  const full = { ...DEFAULT_INPUT, ...input };
  const sources = contextSources(files.resolver(), full);
  const errors: string[] = [];
  const merged = mergeFiles(files, sources, errors);
  const res = resolveTokens(merged);
  errors.push(...res.errors);
  if (errors.length)
    throw new TokenError(
      `Token errors in context ${JSON.stringify(full)}:\n  ${errors.join('\n  ')}`,
    );
  return { input: full, sources, tokens: res.tokens };
}

/** Every source file referenced by the resolver. */
export function allSources(resolver: ResolverDoc): string[] {
  const set = new Set<string>();
  for (const s of Object.values(resolver.sets)) for (const r of s.sources) set.add(r.$ref);
  for (const m of Object.values(resolver.modifiers))
    for (const c of Object.values(m.contexts)) for (const r of c) set.add(r.$ref);
  return [...set];
}
