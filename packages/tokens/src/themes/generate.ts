/**
 * `@und-ui/tokens/generate`: a theme from a few seeds.
 *
 *   import { generateTheme } from '@und-ui/tokens/generate';
 *   const { css } = generateTheme({ name: 'brand', accent: '#0f766e' });
 *   // <style>{css}</style>, then <html data-und-theme="brand">
 *
 * The seeds (accent, optional neutral tint, canvas colours, radius, fonts) become
 * the full colour role set of a palette theme in both modes (including tones, data and syntax
 * colours), repaired to WCAG 2.2 AA
 * (src/themes/aa.ts), and one CSS block whose colours use light-dark(), so the page's
 * data-und-mode (or the OS scheme) picks the side. Load it after @und-ui/tokens/css.
 * Pure functions: no DOM, no file system, safe in browsers, workers and build tools.
 */
import { hexToOklch, oklchToHex } from '../color/convert.js';
import {
  auditPalette,
  contrast,
  flat,
  hexOf,
  minContrast,
  mix,
  nudge,
  over,
  repairPalette,
  rgba,
  soften,
} from './aa.js';
import type { RoleColors, Rgba } from './aa.js';

export interface ThemeSeed {
  /** Attribute value: `data-und-theme="<name>"`. Lowercase letters, digits and hyphens. */
  name: string;
  /** Brand colour (hex). Used for solids, links, focus rings and selected states. */
  accent: string;
  /** Colour that tints the greys (hex). Default: the accent, at a whisper of chroma. */
  neutral?: string;
  /** Grey chroma, 0 (pure grey) to 0.04 (clearly tinted). Default 0.008. */
  neutralChroma?: number;
  /** Page background per mode (hex). Default: derived from the neutral. */
  canvas?: { light?: string; dark?: string };
  /** Modes the theme supports. Default both; one mode makes a single-scheme theme. */
  modes?: readonly ('light' | 'dark')[];
  /** Base corner radius in px for controls (inner, container and page radii follow). Default 10. */
  radius?: number;
  /** Font stacks (CSS font-family lists). Default: the system stack. */
  fonts?: Partial<Record<'body' | 'heading' | 'display' | 'code', string>>;
}

export interface GeneratedTheme {
  name: string;
  /** Final colours per role and mode (hex, `#rrggbbaa` when translucent). */
  colors: Record<string, { light: string; dark: string }>;
  /** Every non-colour custom property the theme sets (radii, fonts). */
  properties: Record<string, string>;
  /** The theme stylesheet. */
  css: string;
  /** AA pairs that still fail after repair (empty for any sensible seed). */
  failures: string[];
}

const SYSTEM_STACK =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, "Noto Sans Devanagari", "Noto Sans", "Nirmala UI", sans-serif';
const MONO_STACK = 'ui-monospace, "SF Mono", Monaco, Consolas, "Liberation Mono", monospace';

/** Status hues (OKLCH degrees): success green, warning amber, danger red, info blue. */
const STATUS_HUES = { success: 150, warning: 75, danger: 27, info: 250 } as const;

/** Categorical tones (badges, tags, avatars): OKLCH hue per name; gray (-1) follows the neutral tint. */
const TONE_HUES = {
  blue: 255,
  cyan: 225,
  gray: -1,
  green: 150,
  orange: 50,
  pink: 350,
  purple: 295,
  red: 25,
  teal: 190,
  yellow: 85,
} as const;

/** Categorical data colours (chart series), in series order; brown is a low-chroma orange. */
const DATA_HUES = {
  blue: 255,
  orange: 50,
  purple: 295,
  green: 145,
  pink: 350,
  cyan: 225,
  red: 25,
  teal: 190,
  brown: 65,
  indigo: 275,
} as const;

/** Sequential data ramps (heatmaps, choropleths): step 1 lightest, 5 darkest; gray follows the neutral. */
const RAMP_HUES = {
  blue: 255,
  shamrock: 155,
  orange: 50,
  pink: 350,
  purple: 295,
  red: 25,
  teal: 190,
  yellow: 90,
  gray: -1,
} as const;
const RAMP_L = [0.95, 0.86, 0.74, 0.56, 0.38] as const;
const RAMP_C = [0.04, 0.1, 0.15, 0.15, 0.11] as const;

/** Syntax highlighting roles and the role each one reads (text on syntax.background). */
const SYNTAX = {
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
  'added-marker': 'tone.green.fg',
  'removed-marker': 'tone.red.fg',
} as const;

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
const NAME = /^[a-z][a-z0-9-]{0,39}$/;

function hex(value: string, what: string): string {
  if (!HEX.test(value))
    throw new TypeError(`${what} must be a #rgb or #rrggbb colour, got "${value}"`);
  return value.length === 4
    ? `#${value
        .slice(1)
        .split('')
        .map((c) => c + c)
        .join('')}`.toLowerCase()
    : value.toLowerCase();
}

/** A font-family list may not close the declaration or open a block. */
function fontStack(value: string, what: string): string {
  if (/[;{}<>\\]|\/\*/.test(value))
    throw new TypeError(`${what} has characters not allowed in font-family`);
  return value.trim();
}

const ok = (l: number, c: number, h: number): Rgba => rgba(oklchToHex({ l, c, h }));
const alpha = (c: Rgba, a: number): Rgba => ({ ...c, a });
const BLACK = rgba('#000000');
const WHITE = rgba('#ffffff');

/** Black or white, whichever reads better on `bg`. */
const labelOn = (bg: Rgba): Rgba => (contrast(WHITE, bg) >= contrast(BLACK, bg) ? WHITE : BLACK);

function modeColors(
  seed: Required<Pick<ThemeSeed, 'accent'>> & ThemeSeed,
  mode: 'light' | 'dark',
): RoleColors {
  const accent = hexToOklch(hex(seed.accent, 'accent'));
  const tint = hexToOklch(hex(seed.neutral ?? seed.accent, 'neutral'));
  const nc = Math.min(Math.max(seed.neutralChroma ?? 0.008, 0), 0.04);
  const g = (l: number) => ok(l, nc, tint.h);
  const light = mode === 'light';
  const canvasSeed = seed.canvas?.[mode];
  const canvas = canvasSeed ? rgba(hex(canvasSeed, `canvas.${mode}`)) : g(light ? 0.975 : 0.17);
  const cl = hexToOklch(hexOf(canvas)).l;
  // Surfaces step away from the canvas: lighter cards in light mode, lifted greys in dark mode.
  const lift = (d: number) => g(Math.min(Math.max(light ? cl + d : cl + d, 0), 1));
  const c: RoleColors = new Map();
  c.set('bg.canvas', canvas);
  c.set('bg.surface', light ? WHITE : lift(0.045));
  c.set('bg.card', c.get('bg.surface')!);
  c.set('bg.raised', light ? WHITE : lift(0.08));
  c.set('bg.subtle', light ? lift(-0.02) : lift(0.02));
  c.set('bg.muted', alpha(light ? g(0.25) : g(0.9), light ? 0.07 : 0.1));
  c.set('bg.overlay', alpha(BLACK, light ? 0.5 : 0.7));
  const hover = alpha(light ? BLACK : WHITE, light ? 0.05 : 0.06);
  const pressed = alpha(light ? BLACK : WHITE, light ? 0.1 : 0.12);
  c.set('bg.hover', hover);
  c.set('bg.pressed', pressed);
  c.set('bg.inverse', light ? g(0.2) : g(0.96));
  c.set('bg.skeleton', light ? g(0.9) : g(0.32));
  c.set('bg.track', light ? g(0.9) : g(0.3));
  c.set('fg.default', light ? g(0.2) : g(0.96));
  c.set('fg.muted', light ? g(0.45) : g(0.75));
  c.set('fg.disabled', light ? g(0.7) : g(0.45));
  c.set('border.subtle', alpha(light ? g(0.3) : g(0.95), 0.1));
  c.set('border.default', light ? g(0.86) : g(0.36));
  // Accent: the seed is the solid; the label is whichever of white and black reads better.
  const solid = rgba(hex(seed.accent, 'accent'));
  c.set('accent.solid', solid);
  c.set('fg.on-accent', labelOn(solid));
  c.set('accent.bg', alpha(solid, light ? 0.14 : 0.24));
  c.set('accent.fg', ok(light ? 0.5 : 0.78, accent.c, accent.h));
  c.set('accent.fg-strong', ok(light ? 0.38 : 0.88, accent.c, accent.h));
  for (const [s, h] of Object.entries(STATUS_HUES)) {
    const sol = ok(light ? 0.56 : 0.68, s === 'warning' ? 0.15 : 0.17, h);
    c.set(`status.${s}.solid`, sol);
    c.set(`status.${s}.on-solid`, labelOn(sol));
    c.set(`status.${s}.bg`, alpha(sol, light ? 0.14 : 0.22));
    c.set(`status.${s}.fg`, ok(light ? 0.47 : 0.8, 0.15, h));
    c.set(`status.${s}.fg-strong`, ok(light ? 0.36 : 0.9, 0.12, h));
  }
  c.set('fg.inverse', c.get('bg.surface')!);
  repairPalette(c, mode, hover, pressed);
  // Roles that follow the repaired ones.
  c.set('icon.default', c.get('fg.default')!);
  c.set('icon.muted', c.get('fg.muted')!);
  c.set('icon.disabled', c.get('fg.disabled')!);
  c.set('icon.accent', c.get('accent.fg')!);
  for (const s of Object.keys(STATUS_HUES)) {
    c.set(`status.${s}.icon`, c.get(`status.${s}.fg`)!);
    c.set(`status.${s}.border`, mix(flat(c.get(`status.${s}.solid`)!, canvas), canvas, 0.35));
  }
  c.set('tint.hover', light ? BLACK : WHITE);
  deriveExtendedRoles(c, mode, accent.c, tint.h, nc);
  return c;
}

/** Text surfaces (canvas, surface, subtle, raised) composited over the canvas. */
const textSurfaces = (c: RoleColors): Rgba[] => {
  const canvas = c.get('bg.canvas')!;
  return ['bg.canvas', 'bg.surface', 'bg.subtle', 'bg.raised'].map((p) => flat(c.get(p)!, canvas));
};

/**
 * Tones, data colours and syntax roles from the seeds: fixed hues (a blue tag stays blue),
 * chroma scaled by the accent's (a muted brand gets muted tones), lightness placed for the
 * repaired canvas and surfaces, then nudged until every pair passes (text 4.5:1 on every
 * surface and on its own tint; borders, icons and chart marks 3:1).
 */
function deriveExtendedRoles(
  c: RoleColors,
  mode: 'light' | 'dark',
  accentChroma: number,
  tintHue: number,
  nc: number,
): void {
  const light = mode === 'light';
  const canvas = c.get('bg.canvas')!;
  const surface = flat(c.get('bg.surface')!, canvas);
  const S = textSurfaces(c);
  const k = Math.min(0.6 + accentChroma * 2.5, 1.15);
  /** [hue, chroma]; a negative hue means the neutral tint at grey chroma. */
  const hc = (h: number, chroma: number): [number, number] =>
    h < 0 ? [tintHue, Math.min(Math.max(nc, 0.01), 0.03)] : [h, chroma * k];

  for (const [name, hue] of Object.entries(TONE_HUES)) {
    const [h, ch] = hc(hue, 0.15);
    const tint = alpha(ok(light ? 0.72 : 0.62, ch, h), light ? 0.2 : 0.28);
    const tints = () => [
      over(c.get(`tone.${name}.bg`)!, canvas),
      over(c.get(`tone.${name}.bg`)!, surface),
    ];
    c.set(`tone.${name}.bg`, tint);
    let fg = nudge(ok(light ? 0.38 : 0.88, ch * 0.85, h), [...S, ...tints()], 4.5);
    if (minContrast(fg, [...S, ...tints()]) < 4.5) {
      // The text cannot pass on both the page and the tint: fade the tint toward the page.
      fg = nudge(fg, S, 4.5);
      c.set(`tone.${name}.bg`, soften(tint, canvas, fg, 4.5));
    }
    c.set(`tone.${name}.fg`, fg);
    c.set(`tone.${name}.icon`, fg);
    c.set(`tone.${name}.border`, nudge(ok(light ? 0.6 : 0.58, ch, h), S, 3));
  }

  for (const [name, hue] of Object.entries(DATA_HUES)) {
    const brown = name === 'brown';
    const [h, ch] = hc(hue, brown ? 0.1 : 0.17);
    const l = light ? (brown ? 0.5 : 0.58) : brown ? 0.64 : 0.7;
    c.set(`data.categorical.${name}`, nudge(ok(l, ch, h), [canvas, surface], 3));
  }
  c.set(
    'data.neutral',
    nudge(
      ok(light ? 0.6 : 0.62, Math.min(Math.max(nc, 0.01), 0.03), tintHue),
      [canvas, surface],
      3,
    ),
  );
  for (const [name, hue] of Object.entries(RAMP_HUES))
    RAMP_L.forEach((l, i) => {
      const [h, ch] = hc(hue, RAMP_C[i]!);
      c.set(`data.${name}.${i + 1}`, ok(l, ch, h));
    });

  for (const [role, source] of Object.entries(SYNTAX)) c.set(`syntax.${role}`, c.get(source)!);
  c.set('syntax.background', c.get('bg.subtle')!);
  c.set('syntax.diff-header', c.get('bg.subtle')!);
}

/**
 * Audits the derived roles (tones, data, syntax) the way auditPalette audits the core
 * ones; returns the failures.
 */
export function auditExtendedRoles(c: RoleColors): string[] {
  const canvas = c.get('bg.canvas')!;
  const surface = flat(c.get('bg.surface')!, canvas);
  const S = textSurfaces(c);
  const out: string[] = [];
  const check = (fg: string, bgs: Rgba[], min: number, what: string) => {
    const r = minContrast(c.get(fg)!, bgs);
    if (r < min) out.push(`${fg} on ${what} = ${r.toFixed(2)} < ${min}`);
  };
  for (const name of Object.keys(TONE_HUES)) {
    const bg = c.get(`tone.${name}.bg`)!;
    check(`tone.${name}.fg`, S, 4.5, 'surfaces');
    check(`tone.${name}.fg`, [over(bg, canvas), over(bg, surface)], 4.5, `tone.${name}.bg`);
    check(`tone.${name}.icon`, S, 3, 'surfaces');
    check(`tone.${name}.border`, S, 3, 'surfaces');
  }
  for (const name of Object.keys(DATA_HUES))
    check(`data.categorical.${name}`, [canvas, surface], 3, 'canvas/surface');
  check('data.neutral', [canvas, surface], 3, 'canvas/surface');
  for (const name of Object.keys(RAMP_HUES))
    for (let i = 1; i < RAMP_L.length; i++) {
      const a = hexToOklch(hexOf(c.get(`data.${name}.${i}`)!)).l;
      const b = hexToOklch(hexOf(c.get(`data.${name}.${i + 1}`)!)).l;
      if (!(a > b)) out.push(`data.${name}.${i + 1} is not darker than step ${i}`);
    }
  const code = flat(c.get('syntax.background')!, canvas);
  for (const role of Object.keys(SYNTAX))
    if (!role.endsWith('-marker')) check(`syntax.${role}`, [code], 4.5, 'syntax.background');
  for (const role of ['added-marker', 'removed-marker'])
    check(`syntax.${role}`, [code], 3, 'syntax.background');
  return out;
}

const hexA = (c: Rgba): string => {
  const h = hexOf(c);
  if (c.a >= 1) return h;
  return (
    h +
    Math.round(c.a * 255)
      .toString(16)
      .padStart(2, '0')
  );
};

const varName = (path: string) => `--und-${path.replace(/\./g, '-')}`;

/** Builds a theme from seeds. Throws a TypeError on malformed seeds. */
export function generateTheme(seed: ThemeSeed): GeneratedTheme {
  if (!NAME.test(seed.name)) throw new TypeError(`name must match ${NAME}, got "${seed.name}"`);
  const modes = seed.modes?.length ? [...new Set(seed.modes)] : (['light', 'dark'] as const);
  const per = {
    light: modeColors(seed, modes.includes('light') ? 'light' : 'dark'),
    dark: modeColors(seed, modes.includes('dark') ? 'dark' : 'light'),
  };
  const colors: GeneratedTheme['colors'] = {};
  for (const [path, l] of per.light)
    colors[path] = { light: hexA(l), dark: hexA(per.dark.get(path)!) };

  const r = seed.radius ?? 10;
  if (!(r >= 0 && r <= 64)) throw new TypeError(`radius must be 0-64 px, got ${seed.radius}`);
  const px = (n: number) => `${Math.round(n * 100) / 100}px`;
  const properties: Record<string, string> = {
    '--und-radius-inner': px(r * 0.6),
    '--und-radius-element': px(r),
    '--und-radius-container': px(r * 1.2),
    '--und-radius-page': px(r * 2.8),
    '--und-shape-control': 'var(--und-radius-element)',
    '--und-shape-card': 'var(--und-radius-container)',
    '--und-shape-dialog': 'var(--und-radius-container)',
    '--und-shape-popover': 'var(--und-radius-container)',
    '--und-typeface-body': fontStack(seed.fonts?.body ?? SYSTEM_STACK, 'fonts.body'),
    '--und-typeface-heading': fontStack(
      seed.fonts?.heading ?? seed.fonts?.body ?? SYSTEM_STACK,
      'fonts.heading',
    ),
    '--und-typeface-display': fontStack(
      seed.fonts?.display ?? seed.fonts?.heading ?? seed.fonts?.body ?? SYSTEM_STACK,
      'fonts.display',
    ),
    '--und-typeface-code': fontStack(seed.fonts?.code ?? MONO_STACK, 'fonts.code'),
    // References that follow the repaired roles (the on-solid scale band, visited links, v0 bridge).
    '--und-scale-accent-9': 'var(--und-accent-solid)',
    '--und-scale-accent-10': 'var(--und-accent-solid-hover)',
    '--und-scale-accent-contrast': 'var(--und-fg-on-accent)',
    '--und-link-visited': 'var(--und-link-default)',
    '--und-color-accent': 'var(--und-accent-fg)',
    // The chart palette follows the derived categorical colours.
    ...Object.fromEntries(
      Object.keys(DATA_HUES)
        .slice(0, 8)
        .map((h, i) => [`--und-dataviz-${i + 1}`, `var(--und-data-categorical-${h})`]),
    ),
  };
  const scheme = modes.length === 1 ? modes[0]! : 'light dark';
  const lines = [
    `  color-scheme: ${scheme};`,
    ...Object.entries(colors).map(([p, v]) =>
      v.light === v.dark || modes.length === 1
        ? `  ${varName(p)}: ${modes[0] === 'dark' && modes.length === 1 ? v.dark : v.light};`
        : `  ${varName(p)}: light-dark(${v.light}, ${v.dark});`,
    ),
    ...Object.entries(properties).map(([k, v]) => `  ${k}: ${v};`),
  ];
  const sel = `[data-und-theme="${seed.name}"]`;
  const css =
    `/* UND UI theme "${seed.name}", generated by @und-ui/tokens/generate. Load after @und-ui/tokens/css. */\n` +
    `:where(${sel}, ${sel} :is([data-und-mode], [data-und-contrast]):not([data-und-theme])) {\n${lines.join('\n')}\n}\n`;
  const failures = [
    ...auditPalette(per.light).map((f) => `light: ${f}`),
    ...auditPalette(per.dark).map((f) => `dark: ${f}`),
    ...auditExtendedRoles(per.light).map((f) => `light: ${f}`),
    ...auditExtendedRoles(per.dark).map((f) => `dark: ${f}`),
  ];
  return { name: seed.name, colors, properties, css, failures };
}

export { auditPalette, repairPalette } from './aa.js';
export type { RoleColors, Rgba } from './aa.js';
// Re-exported for custom pipelines that composite translucent roles.
export { over };
