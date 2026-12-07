/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
/**
 * How the ported source values (src/themes/ported.ts, keyed by their original
 * custom property names) land on UND token paths, plus the base definitions of
 * the roles UND did not have before (bg.card, icon.*, tone.*, data.*, syntax.*,
 * type.*, font-size.*, radius.element ...).
 *
 * - Roles UND already had take the ported value in palette themes (an alias):
 *   `background-body` is `bg.canvas`, `text-secondary` is `fg.muted`, and so on.
 * - New roles are defined once in the base layer with the default theme's values
 *   (tokens/semantic/roles.tokens.json for mode-independent ones, tokens/modes/*
 *   for per-mode ones) and overridden by palette themes.
 * - Roles UND has but the source has not (fg.subtle, border.control, accent.fg-strong,
 *   hover steps ...) keep their scale-based definition, or are derived here with the
 *   same arithmetic the source components use (`color-mix(... tint-hover 15%)`).
 */
import { hexToRgb, oklchToHex, rgbToHex } from '../color/convert.js';
import { contrast, mix, over, repairPalette } from './aa.js';
import type { Rgba } from './aa.js';
import { PORTED } from './ported.js';
import type { PortedTheme, PortedValue } from './ported.js';

type Obj = Record<string, unknown>;
export type Mode = 'light' | 'dark';

// ---------------------------------------------------------------- CSS colour parsing

export type { Rgba };

const round4 = (n: number): number => Math.round(n * 10000) / 10000;

/** Parses the colour syntaxes used by the source CSS: hex, rgb()/rgba(), oklch(), keywords. */
export function parseCssColor(input: string): Rgba {
  const s = input.trim().toLowerCase();
  if (s === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
  if (s === 'black') return { r: 0, g: 0, b: 0, a: 1 };
  if (s === 'white') return { r: 1, g: 1, b: 1, a: 1 };
  let m = /^#([0-9a-f]{3,8})$/.exec(s);
  if (m) {
    let h = m[1]!;
    if (h.length <= 4)
      h = h
        .split('')
        .map((c) => c + c)
        .join('');
    const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
    const [r, g, b] = hexToRgb(`#${h.slice(0, 6)}`);
    return { r, g, b, a };
  }
  m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(s);
  if (m) {
    const a = m[4] === undefined ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : +m[4];
    return { r: +m[1]! / 255, g: +m[2]! / 255, b: +m[3]! / 255, a };
  }
  m = /^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/.exec(s);
  if (m) {
    const l = m[1]!.endsWith('%') ? parseFloat(m[1]!) / 100 : +m[1]!;
    const hex = oklchToHex({ l, c: +m[2]!, h: +m[3]! });
    const [r, g, b] = hexToRgb(hex);
    const a = m[4] === undefined ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : +m[4];
    return { r, g, b, a };
  }
  throw new Error(`Unsupported colour "${input}"`);
}

export const hexOfRgba = (c: Rgba): string => rgbToHex([c.r, c.g, c.b]);

/** DTCG sRGB colour value. */
export function colorValue(c: Rgba): Obj {
  const hex = hexOfRgba(c);
  const [r, g, b] = hexToRgb(hex);
  const a = Math.round(c.a * 1000) / 1000;
  return {
    colorSpace: 'srgb',
    components: [round4(r), round4(g), round4(b)],
    ...(a < 1 ? { alpha: a } : {}),
    hex,
  };
}

export { mix, over };

// ---------------------------------------------------------------- shadows

const px = (v: number) => ({ value: v, unit: 'px' });

function splitTop(s: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of s) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

/** Parses a CSS box-shadow list into DTCG shadow layers. */
export function parseShadow(css: string): Obj[] {
  return splitTop(css).map((layer) => {
    let rest = layer.trim();
    const inset = rest.startsWith('inset ');
    if (inset) rest = rest.slice(6).trim();
    const lengths: number[] = [];
    while (true) {
      const m = /^(-?[\d.]+)(px)?(\s+|$)/.exec(rest);
      if (!m) break;
      lengths.push(+m[1]!);
      rest = rest.slice(m[0].length);
    }
    const [x = 0, y = 0, blur = 0, spread = 0] = lengths;
    return {
      color: colorValue(parseCssColor(rest)),
      offsetX: px(x),
      offsetY: px(y),
      blur: px(blur),
      spread: px(spread),
      ...(inset ? { inset: true } : {}),
    };
  });
}

// ---------------------------------------------------------------- mapping tables

export const STATUS_MAP = { info: 'info', success: 'success', warning: 'warning', error: 'danger' };
export const TONES = [
  'blue',
  'cyan',
  'gray',
  'green',
  'orange',
  'pink',
  'purple',
  'red',
  'teal',
  'yellow',
] as const;
export const DATA_CATEGORICAL = [
  'blue',
  'orange',
  'purple',
  'green',
  'pink',
  'cyan',
  'red',
  'teal',
  'brown',
  'indigo',
] as const;
export const DATA_RAMPS = [
  'blue',
  'shamrock',
  'orange',
  'pink',
  'purple',
  'red',
  'teal',
  'yellow',
  'gray',
] as const;
export const SYNTAX_ROLES = [
  'keyword',
  'string',
  'comment',
  'number',
  'function',
  'type',
  'variable',
  'operator',
  'constant',
  'tag',
  'attribute',
  'property',
  'punctuation',
  'background',
] as const;
export const FONT_SIZES = [
  '4xs',
  '3xs',
  '2xs',
  'xs',
  'sm',
  'base',
  'lg',
  'xl',
  '2xl',
  '3xl',
  '4xl',
  '5xl',
] as const;
export const TYPE_ROLES = [
  'heading-1',
  'heading-2',
  'heading-3',
  'heading-4',
  'heading-5',
  'heading-6',
  'display-1',
  'display-2',
  'display-3',
  'body',
  'large',
  'label',
  'code',
  'supporting',
] as const;
export const SPACING = [
  '0',
  '0-5',
  '1',
  '1-5',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
] as const;
const DURATIONS = [
  'fast-min',
  'fast',
  'fast-max',
  'medium-min',
  'medium',
  'medium-max',
  'slow-min',
  'slow',
  'slow-max',
] as const;

/** Source colour key -> UND paths. Roles UND already had are aliases; the rest are new. */
export const COLOR_MAP: readonly (readonly [source: string, paths: readonly string[]])[] = [
  ['color-background-body', ['bg.canvas']],
  ['color-background-surface', ['bg.surface']],
  ['color-background-card', ['bg.card']],
  ['color-background-popover', ['bg.raised']],
  ['color-background-muted', ['bg.subtle']],
  ['color-neutral', ['bg.muted']],
  ['color-overlay', ['bg.overlay']],
  ['color-overlay-hover', ['bg.hover']],
  ['color-overlay-pressed', ['bg.pressed']],
  ['color-background-inverted', ['bg.inverse']],
  ['color-background-error-inverted', ['bg.inverse-danger']],
  ['color-skeleton', ['bg.skeleton']],
  ['color-track', ['bg.track']],
  ['color-text-primary', ['fg.default']],
  ['color-text-secondary', ['fg.muted']],
  ['color-text-disabled', ['fg.disabled']],
  ['color-on-accent', ['fg.on-accent']],
  ['color-on-dark', ['fg.on-dark']],
  ['color-on-light', ['fg.on-light']],
  ['color-icon-primary', ['icon.default']],
  ['color-icon-secondary', ['icon.muted']],
  ['color-icon-disabled', ['icon.disabled']],
  ['color-icon-accent', ['icon.accent']],
  ['color-border', ['border.subtle']],
  ['color-border-emphasized', ['border.default']],
  ['color-accent', ['accent.solid']],
  ['color-accent-muted', ['accent.bg']],
  ['color-text-accent', ['accent.fg', 'link.default']],
  ['color-tint-hover', ['tint.hover']],
  ['color-shadow', ['elevation.shadow-color']],
  ...Object.entries(STATUS_MAP).flatMap(([src, s]) => [
    [`color-${src}`, [`status.${s}.solid`]] as const,
    [`color-${src}-muted`, [`status.${s}.bg`]] as const,
    [`color-on-${src}`, [`status.${s}.on-solid`]] as const,
    [`color-text-${src}`, [`status.${s}.fg`]] as const,
    [`color-on-${src}-muted`, [`status.${s}.fg-strong`]] as const,
    [`color-icon-${src}`, [`status.${s}.icon`]] as const,
    [`color-border-${src}`, [`status.${s}.border`]] as const,
  ]),
  ...TONES.flatMap((h) => [
    [`color-background-${h}`, [`tone.${h}.bg`]] as const,
    [`color-border-${h}`, [`tone.${h}.border`]] as const,
    [`color-icon-${h}`, [`tone.${h}.icon`]] as const,
    [`color-text-${h}`, [`tone.${h}.fg`]] as const,
  ]),
  ...DATA_CATEGORICAL.map(
    (h) => [`color-data-categorical-${h}`, [`data.categorical.${h}`]] as const,
  ),
  ['color-data-neutral', ['data.neutral']],
  ...DATA_RAMPS.flatMap((r) =>
    [1, 2, 3, 4, 5].map((n) => [`color-data-${r}-${n}`, [`data.${r}.${n}`]] as const),
  ),
  ...SYNTAX_ROLES.map((r) => [`color-syntax-${r}`, [`syntax.${r}`]] as const),
];

/** Shadow source key -> UND path. Elevations 4 and 5 reuse `high`. */
export const SHADOW_MAP: readonly (readonly [string, readonly string[]])[] = [
  ['shadow-low', ['shadow.1']],
  ['shadow-med', ['shadow.2']],
  ['shadow-high', ['shadow.3', 'shadow.4', 'shadow.5']],
  ['shadow-inset-hover', ['shadow.inset-hover']],
  ['shadow-inset-selected', ['shadow.inset-selected']],
  ['shadow-inset-success', ['shadow.inset-success']],
  ['shadow-inset-warning', ['shadow.inset-warning']],
  ['shadow-inset-error', ['shadow.inset-error']],
];

/** Paths that are new in this release (their base value is the default theme's value). */
export function isNewRole(path: string): boolean {
  return (
    /^(icon|tone|data|syntax|tint)\./.test(path) ||
    /^status\.[a-z]+\.icon$/.test(path) ||
    [
      'bg.card',
      'bg.hover',
      'bg.pressed',
      'bg.inverse-danger',
      'bg.skeleton',
      'bg.track',
      'fg.on-dark',
      'fg.on-light',
      'elevation.shadow-color',
    ].includes(path) ||
    /^shadow\.inset-/.test(path)
  );
}

// ---------------------------------------------------------------- value access

export function sideOf(v: PortedValue, mode: Mode): string {
  return typeof v === 'string' ? v : mode === 'light' ? v[0] : v[1];
}

/** A theme's own value, falling back to the default look (as the source themes do). */
export function portedValue(theme: string, key: string, mode: Mode): string | undefined {
  const own = (PORTED[theme] as PortedTheme | undefined)?.[key];
  const v = own ?? PORTED.default![key];
  return v === undefined ? undefined : sideOf(v, mode);
}

export function ownsKey(theme: string, key: string): boolean {
  return theme === 'default' || PORTED[theme]?.[key] !== undefined;
}

// ---------------------------------------------------------------- base layer (new roles)

const ref = (p: string) => `{${p}}`;
const tok = (type: string, value: unknown, description?: string): Obj => ({
  $type: type,
  $value: value,
  ...(description ? { $description: description } : {}),
});

function setPath(target: Obj, path: string, value: unknown): void {
  const parts = path.split('.');
  let node = target;
  for (const p of parts.slice(0, -1)) {
    node[p] ??= {};
    node = node[p] as Obj;
  }
  node[parts.at(-1)!] = value;
}

function remDim(css: string): Obj {
  const m = /^(-?[\d.]+)(rem|px)$/.exec(css.trim());
  if (!m) throw new Error(`Bad dimension ${css}`);
  return { value: +m[1]!, unit: m[2]! };
}

function msDur(css: string): Obj {
  const m = /^([\d.]+)ms$/.exec(css.trim());
  if (!m) throw new Error(`Bad duration ${css}`);
  return { value: +m[1]!, unit: 'ms' };
}

/** A type-role size: a step of the font-size scale, or a literal rem size. */
function typeSize(v: string): unknown {
  return /rem$/.test(v) ? remDim(v) : `{font-size.${v}}`;
}

const RADIUS_EXT = { 'com.urnextdoor.und': { radiusScale: true } };

/** Mode-independent base definitions of the new roles: tokens/semantic/roles.tokens.json. */
export function rolesFile(literalConstants: [string, Obj][]): Obj {
  const doc: Obj = {
    $description:
      'Roles added with the default theme (Nabh): cards, hover tints, icons, categorical tones, data colours, syntax, the element type scale, element radii and sizes. Themes with a palette override them; the original themes derive them from their scales.',
  };
  const c = (p: string, v: string, d?: string) => setPath(doc, p, tok('color', v, d));
  c('bg.card', ref('bg.surface'), 'Cards on the page body.');
  c('bg.hover', ref('scale.neutral.a3'), 'Hover tint laid over any surface.');
  c('bg.pressed', ref('scale.neutral.a4'), 'Pressed tint laid over any surface.');
  c('bg.inverse-danger', ref('status.danger.solid'), 'Inverted error surface (error toasts).');
  c('bg.skeleton', ref('scale.neutral.5'), 'Loading placeholders.');
  c('bg.track', ref('scale.neutral.6'), 'Progress, slider and switch tracks.');
  c('fg.on-dark', ref('color.white'), 'Text on dark media.');
  c('fg.on-light', ref('color.black'), 'Text on light media.');
  c('icon.default', ref('fg.default'));
  c('icon.muted', ref('fg.muted'));
  c('icon.disabled', ref('fg.disabled'));
  c('icon.accent', ref('accent.fg'));
  for (const s of Object.values(STATUS_MAP)) c(`status.${s}.icon`, ref(`status.${s}.fg`));
  for (const h of TONES) c(`tone.${h}.icon`, ref(`tone.${h}.fg`));
  const syntax: Record<string, string> = {
    keyword: 'accent.fg',
    string: 'tone.green.fg',
    comment: 'fg.muted',
    number: 'tone.orange.fg',
    function: 'tone.blue.fg',
    type: 'tone.purple.fg',
    variable: 'fg.default',
    operator: 'tone.cyan.fg',
    constant: 'tone.orange.fg',
    tag: 'tone.red.fg',
    attribute: 'tone.teal.fg',
    property: 'tone.cyan.fg',
    punctuation: 'fg.muted',
    background: 'bg.subtle',
  };
  for (const [k, v] of Object.entries(syntax)) c(`syntax.${k}`, ref(v));
  c('syntax.diff-header', ref('bg.subtle'));
  c('syntax.added-marker', ref('tone.green.fg'));
  c('syntax.removed-marker', ref('tone.red.fg'));
  for (const [p, v] of literalConstants) setPath(doc, p, { $type: 'color', $value: v });

  for (const [k, n] of [
    ['low', 1],
    ['med', 2],
    ['high', 3],
  ] as const)
    setPath(doc, `shadow.${k}`, tok('shadow', ref(`shadow.${n}`)));

  const d = portedValue.bind(null, 'default');
  setPath(doc, 'radius.inner', {
    ...tok('dimension', ref('radius.sm')),
    $description: 'Nested elements (4px).',
  });
  setPath(doc, 'radius.element', {
    ...tok('dimension', ref('radius.lg')),
    $description: 'Buttons, inputs, list items (8px).',
  });
  setPath(doc, 'radius.container', {
    ...tok('dimension', ref('radius.xl')),
    $description: 'Cards, popovers, dialogs (12px).',
  });
  setPath(doc, 'radius.page', {
    ...tok('dimension', remDim(d('radius-page', 'light')!)),
    $description: 'Page-level sheets (28px).',
    $extensions: RADIUS_EXT,
  });
  setPath(doc, 'radius.chat', {
    ...tok('dimension', ref('radius.container')),
    $description: 'Chat bubbles and composers.',
  });
  for (const s of ['sm', 'md', 'lg'])
    setPath(doc, `size.element.${s}`, tok('dimension', remDim(d(`size-element-${s}`, 'light')!)));
  for (const s of ['7', '9', '11'])
    setPath(doc, `space.${s}`, tok('dimension', remDim(d(`spacing-${s}`, 'light')!)));
  for (const s of FONT_SIZES)
    setPath(doc, `font-size.${s}`, tok('dimension', remDim(d(`font-size-${s}`, 'light')!)));
  setPath(doc, 'font-weight.normal', tok('fontWeight', ref('font-weight.regular')));
  for (const r of TYPE_ROLES) {
    setPath(
      doc,
      `type.${r}.size`,
      tok('dimension', ref(`font-size.${d(`text-${r}-size`, 'light')}`)),
    );
    setPath(doc, `type.${r}.weight`, tok('fontWeight', +d(`text-${r}-weight`, 'light')!));
    setPath(doc, `type.${r}.leading`, tok('number', +d(`text-${r}-leading`, 'light')!));
  }
  setPath(doc, 'duration.exit', tok('duration', ref('duration.fast'), 'Standard dismissal.'));
  setPath(
    doc,
    'ease.standard',
    tok('cubicBezier', ref('ease.enter'), 'Decelerating standard curve.'),
  );
  return doc;
}

/**
 * New colour and shadow roles with literal default values, split into
 * mode-independent constants (for the roles file) and per-mode values (for the
 * mode files).
 */
export function newLiteralRoles(): {
  constants: [string, Obj][];
  perMode: Record<Mode, [string, Obj, string][]>;
} {
  const constants: [string, Obj][] = [];
  const perMode: Record<Mode, [string, Obj, string][]> = { light: [], dark: [] };
  for (const [key, paths] of COLOR_MAP) {
    for (const path of paths) {
      if (!isNewRole(path) || /^(icon|syntax)\./.test(path) || /\.icon$/.test(path)) continue;
      if (
        [
          'bg.card',
          'bg.hover',
          'bg.pressed',
          'bg.inverse-danger',
          'bg.skeleton',
          'bg.track',
          'fg.on-dark',
          'fg.on-light',
        ].includes(path)
      )
        continue;
      const l = portedValue('default', key, 'light')!;
      const dk = portedValue('default', key, 'dark')!;
      const lv = colorValue(parseCssColor(l));
      const dv = colorValue(parseCssColor(dk));
      if (JSON.stringify(lv) === JSON.stringify(dv)) constants.push([path, lv]);
      else {
        perMode.light.push([path, lv, 'color']);
        perMode.dark.push([path, dv, 'color']);
      }
    }
  }
  for (const [key, paths] of SHADOW_MAP) {
    for (const path of paths) {
      if (!isNewRole(path)) continue;
      for (const mode of ['light', 'dark'] as const)
        perMode[mode].push([
          path,
          parseShadow(portedValue('default', key, mode)!) as never,
          'shadow',
        ]);
    }
  }
  return { constants, perMode };
}

// ---------------------------------------------------------------- palette files

/** New roles whose base value already is the default look (literal or equivalent reference). */
function baseHoldsDefault(path: string): boolean {
  return /^(tone|data|syntax|tint)\./.test(path) || path === 'elevation.shadow-color';
}

/** Roles the AA repair (src/themes/aa.ts) sets or may change; always written as literals. */
const REPAIRED = [
  'bg.muted-hover',
  'bg.muted-active',
  'fg.default',
  'fg.muted',
  'fg.subtle',
  'fg.inverse',
  'accent.solid',
  'accent.solid-hover',
  'accent.bg-hover',
  'accent.bg-active',
  'accent.fg',
  'accent.fg-strong',
  'link.default',
  'border.control',
  'focus.ring',
  ...Object.values(STATUS_MAP).flatMap((s) =>
    ['solid', 'solid-hover', 'bg', 'bg-hover', 'fg', 'fg-strong'].map((r) => `status.${s}.${r}`),
  ),
];

/**
 * The literal colour roles of a palette (per theme, per mode) after WCAG 2.2 AA
 * repair: source values where they pass, the nearest passing lightness where not.
 */
export function paletteColors(theme: string, mode: Mode): Map<string, Rgba> {
  const get = (key: string) => parseCssColor(portedValue(theme, key, mode)!);
  const c = new Map<string, Rgba>();
  for (const [key, paths] of COLOR_MAP) for (const path of paths) c.set(path, get(key));
  c.set('accent.fg-strong', get('color-text-accent'));
  // Text on the inverted surface: whichever of the surface and the primary text reads better.
  const inv = get('color-background-inverted');
  const candidates = [get('color-background-surface'), get('color-text-primary')];
  c.set(
    'fg.inverse',
    candidates.reduce((a, b) => (contrast(b, inv) > contrast(a, inv) ? b : a)),
  );
  repairPalette(c, mode, get('color-overlay-hover'), get('color-overlay-pressed'));
  return c;
}

/** One palette file (per theme, per mode): literal colours and shadows. */
export function paletteEntries(theme: string, mode: Mode): [string, string, unknown][] {
  const out: [string, string, unknown][] = [];
  const isDefault = theme === 'default';
  const colors = paletteColors(theme, mode);
  const written = new Set<string>();
  for (const [key, paths] of COLOR_MAP) {
    for (const path of paths) {
      // New roles already hold the default look in the base layer; restate only real overrides.
      if (
        !REPAIRED.includes(path) &&
        isNewRole(path) &&
        (isDefault ? baseHoldsDefault(path) : !ownsKey(theme, key))
      )
        continue;
      out.push([path, 'color', colorValue(colors.get(path)!)]);
      written.add(path);
    }
  }
  for (const path of REPAIRED)
    if (!written.has(path)) out.push([path, 'color', colorValue(colors.get(path)!)]);
  // References: the on-solid scale band, visited links and the v0 bridge follow the repaired roles.
  out.push(['scale.accent.9', 'color', '{accent.solid}']);
  out.push(['scale.accent.10', 'color', '{accent.solid-hover}']);
  out.push(['scale.accent.contrast', 'color', '{fg.on-accent}']);
  out.push(['link.visited', 'color', '{link.default}']);
  out.push(['color.accent', 'color', '{accent.fg}']);
  DATA_CATEGORICAL.slice(0, 8).forEach((h, i) =>
    out.push([`dataviz.${i + 1}`, 'color', `{data.categorical.${h}}`]),
  );
  for (const [key, paths] of SHADOW_MAP) {
    for (const path of paths) {
      if (isNewRole(path) && (isDefault || !ownsKey(theme, key))) continue;
      out.push([path, 'shadow', parseShadow(portedValue(theme, key, mode)!)]);
    }
  }
  return out;
}

// ---------------------------------------------------------------- theme file (mode-independent)

/** Non-colour overrides of a palette theme: radii, shapes, spacing, sizes, motion, type scale. */
export function portedThemeOverrides(theme: string): [string, Obj][] {
  const out: [string, Obj][] = [];
  const v = (key: string) => portedValue(theme, key, 'light')!;
  const differs = (key: string) => v(key) !== portedValue('default', key, 'light');
  const dim = (path: string, key: string, radius = false) =>
    out.push([
      path,
      {
        $type: 'dimension',
        $value: remDim(v(key)),
        ...(radius ? { $extensions: RADIUS_EXT } : {}),
      },
    ]);
  if (theme !== 'default')
    for (const r of ['inner', 'element', 'container', 'page', 'chat'])
      dim(`radius.${r}`, `radius-${r}`, true);
  if (differs('radius-full')) dim('radius.full', 'radius-full');
  out.push(['shape.control', { $type: 'dimension', $value: '{radius.element}' }]);
  out.push(['shape.card', { $type: 'dimension', $value: '{radius.container}' }]);
  out.push(['shape.dialog', { $type: 'dimension', $value: '{radius.container}' }]);
  out.push(['shape.popover', { $type: 'dimension', $value: '{radius.container}' }]);
  for (const s of SPACING)
    if (differs(`spacing-${s}`)) dim(`space.${s.replace('-', '_')}`, `spacing-${s}`);
  for (const s of ['sm', 'md', 'lg'])
    if (differs(`size-element-${s}`)) dim(`size.element.${s}`, `size-element-${s}`);
  for (const s of FONT_SIZES)
    if (differs(`font-size-${s}`)) dim(`font-size.${s}`, `font-size-${s}`);
  for (const r of TYPE_ROLES) {
    if (differs(`text-${r}-size`))
      out.push([`type.${r}.size`, { $type: 'dimension', $value: typeSize(v(`text-${r}-size`)) }]);
    if (differs(`text-${r}-weight`))
      out.push([`type.${r}.weight`, { $type: 'fontWeight', $value: +v(`text-${r}-weight`) }]);
    if (differs(`text-${r}-leading`))
      out.push([`type.${r}.leading`, { $type: 'number', $value: +v(`text-${r}-leading`) }]);
  }
  for (const k of DURATIONS)
    if (differs(`duration-${k}`))
      out.push([`duration.${k}`, { $type: 'duration', $value: msDur(v(`duration-${k}`)) }]);
  out.push(['focus.offset', { $type: 'dimension', $value: px(3) }]);
  return out;
}

/**
 * The component-facing text roles (`text.*`, read by every component) that palette themes point
 * at their element type scale (`type.*`), so components render the ported 14/20 scale. The Indic
 * line heights keep the base values (taller, for matras and conjuncts).
 */
export const TEXT_ROLE_TYPE: readonly (readonly [
  text: string,
  type: (typeof TYPE_ROLES)[number],
  family: 'body' | 'heading',
  lineHeightIndic: number,
])[] = [
  ['body-md', 'body', 'body', 1.75],
  ['body-sm', 'body', 'body', 1.7],
  ['label-md', 'label', 'body', 1.5],
  ['caption', 'supporting', 'body', 1.6],
  ['heading-sm', 'heading-3', 'heading', 1.55],
  ['heading-md', 'heading-2', 'heading', 1.5],
  ['heading-lg', 'heading-1', 'heading', 1.45],
];

/** `text.*` overrides of a palette theme: typography composites that reference `type.*`. */
export function textRoleOverrides(): [string, Obj][] {
  return TEXT_ROLE_TYPE.map(([text, type, family, lineHeightIndic]) => [
    `text.${text}`,
    {
      $type: 'typography',
      $value: {
        fontFamily: `{typeface.${family}}`,
        fontSize: `{type.${type}.size}`,
        fontWeight: `{type.${type}.weight}`,
        letterSpacing: px(0),
        lineHeight: `{type.${type}.leading}`,
      },
      $extensions: {
        'com.urnextdoor.und': { letterSpacingEm: 0, lineHeightIndic, cssMetricsOnly: true },
      },
    },
  ]);
}

export { DURATIONS };
