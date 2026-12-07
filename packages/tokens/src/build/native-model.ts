/**
 * Platform-neutral model for native code generation. Native wrappers expose
 * semantic roles only (report 1.4/8.2): no hue names, no primitive scales.
 */
import { resolveContext } from '../dtcg/engine.js';
import type { Context, TokenFiles } from '../dtcg/engine.js';
import { isBridge } from '../dtcg/types.js';
import { THEMES } from '../themes/definitions.js';
import type { ThemeDefinition } from '../themes/definitions.js';
import { materialize } from './materialize.js';
import type { MatColor, MatEasing, MatShadow, MatSpring, MatTypography } from './materialize.js';

export type Variant = 'light' | 'dark' | 'lightMore' | 'darkMore';
export const VARIANTS: readonly Variant[] = ['light', 'dark', 'lightMore', 'darkMore'];

/** `status.success.on-solid` -> `statusSuccessOnSolid`; `space.0_5` -> `0p5`. */
export function camel(path: string): string {
  const parts = path.split(/[.-]/).map((p) => p.replace(/_/g, 'p'));
  return parts
    .map((p, i) => (i === 0 ? p : p.charAt(0).toUpperCase() + p.slice(1)))
    .join('')
    .replace(/^(\d)/, 'n$1');
}

/** Identifier-safe key for scale steps: `2xl` -> `xxl`, `3xl` -> `xxxl`, `0_5` -> `s0p5`. */
export function stepName(key: string, numericPrefix = 's'): string {
  if (key === '2xl') return 'xxl';
  if (key === '3xl') return 'xxxl';
  if (/^\d/.test(key)) return `${numericPrefix}${key.replace(/_/g, 'p')}`;
  return camel(key);
}

/** One colour role inside a role group: `bg.surface` -> group `bg`, member `surface`, flat `bgSurface`. */
export interface GroupedRole {
  flat: string;
  member: string;
  path: string;
}

/**
 * Most roles one group may hold. Kotlin `Color` is a `long` (2 JVM parameter slots) and a JVM method
 * takes at most 255 slots, so a data class constructor must stay well below 127 colour parameters.
 */
export const MAX_ROLES_PER_GROUP = 100;

/**
 * Colour roles grouped by the first token path segment (bg, fg, status, data, ...). Native outputs
 * store roles per group so no generated class or method grows with the total role count.
 */
export function colorRoleGroups(roles: [string, string][]): [string, GroupedRole[]][] {
  const groups = new Map<string, GroupedRole[]>();
  for (const [flat, path] of roles) {
    const [head, ...rest] = path.split('.');
    if (!head || rest.length === 0) throw new Error(`Colour role ${path} needs a group segment`);
    const member = camel(rest.join('.'));
    const list = groups.get(head) ?? [];
    if (list.some((r) => r.member === member)) throw new Error(`Duplicate colour member ${path}`);
    list.push({ flat, member, path });
    groups.set(head, list);
  }
  for (const [g, list] of groups)
    if (list.length > MAX_ROLES_PER_GROUP)
      throw new Error(`Colour group ${g} has ${list.length} roles (max ${MAX_ROLES_PER_GROUP})`);
  return [...groups];
}

export interface NativeTheme {
  def: ThemeDefinition;
  colors: Record<Variant, Map<string, MatColor>>;
  shadows: Record<'light' | 'dark', Map<string, MatShadow>>;
  radius: Map<string, number>;
  durations: Map<string, number>;
  springs: Map<string, MatSpring>;
  easings: Map<string, MatEasing>;
  typeface: Record<'body' | 'heading' | 'display' | 'code', string[]>;
  tempo: number;
}

export interface NativeModel {
  version: string;
  /** Semantic colour roles: camel name -> token path. */
  colorRoles: [string, string][];
  themes: NativeTheme[];
  spacing: Map<string, number>;
  control: Record<'comfortable' | 'compact' | 'touch', Map<string, number>>;
  iconSize: Map<string, number>;
  borderWidth: Map<string, number>;
  breakpoint: Map<string, number>;
  zIndex: Map<string, number>;
  typography: Map<string, MatTypography>;
  reducedDurations: Map<string, number>;
  focus: { width: number; offset: number; widthMore: number };
  target: { fine: number; touch: number; android: number };
}

const COLOR_ROOTS = [
  'bg',
  'fg',
  'border',
  'accent',
  'focus',
  'status',
  'link',
  'dataviz',
  'selection',
  'material',
  'icon',
  'tone',
  'data',
  'syntax',
  'tint',
  'elevation',
];

function colorRoles(ctx: Context): [string, string][] {
  return [...ctx.tokens.values()]
    .filter(
      (t) => t.type === 'color' && !isBridge(t) && COLOR_ROOTS.includes(t.path.split('.')[0]!),
    )
    .map((t) => [camel(t.path), t.path] as [string, string])
    .sort((a, b) => a[1].localeCompare(b[1]));
}

function group(ctx: Context, prefix: string, map: (path: string) => number): Map<string, number> {
  const out = new Map<string, number>();
  for (const t of ctx.tokens.values()) {
    const key = t.path.slice(prefix.length + 1);
    if (
      t.path.startsWith(`${prefix}.`) &&
      !key.includes('.') &&
      !key.startsWith('$') &&
      !isBridge(t)
    ) {
      out.set(t.path.slice(prefix.length + 1), map(t.path));
    }
  }
  return out;
}

const pxOf = (ctx: Context) => (path: string) => {
  const m = materialize(ctx, path);
  if (m.kind === 'dimension') return m.px;
  if (m.kind === 'number') return m.value;
  throw new Error(`${path} is not a dimension`);
};

const msOf = (ctx: Context) => (path: string) => {
  const m = materialize(ctx, path);
  if (m.kind !== 'duration') throw new Error(`${path} is not a duration`);
  return m.ms;
};

export function buildNativeModel(files: TokenFiles, version: string): NativeModel {
  const base = resolveContext(files);
  const roles = colorRoles(base);
  const themes: NativeTheme[] = THEMES.map((def) => {
    const ctxFor = (v: Variant): Context => {
      // Dark-only themes (Raat) use their single mode for the light variants too.
      const mode = def.modes.length === 1 ? def.modes[0]! : v.startsWith('dark') ? 'dark' : 'light';
      return resolveContext(files, {
        theme: def.name,
        mode,
        contrast: v.endsWith('More') ? 'more' : 'standard',
      });
    };
    const ctxs = Object.fromEntries(VARIANTS.map((v) => [v, ctxFor(v)])) as Record<
      Variant,
      Context
    >;
    const colors = Object.fromEntries(
      VARIANTS.map((v) => [
        v,
        new Map(roles.map(([name, path]) => [name, materialize(ctxs[v], path) as MatColor])),
      ]),
    ) as Record<Variant, Map<string, MatColor>>;
    const shadowMap = (c: Context) => {
      const m = new Map<string, MatShadow>();
      for (const t of c.tokens.values())
        if (t.path.startsWith('shadow.'))
          m.set(t.path.slice(7), materialize(c, t.path) as MatShadow);
      return m;
    };
    const c = ctxs.light;
    const durations = new Map<string, number>();
    for (const t of c.tokens.values()) {
      if (
        t.type === 'duration' &&
        !isBridge(t) &&
        (t.path.startsWith('motion.') || t.path.startsWith('duration.'))
      )
        durations.set(t.path, msOf(c)(t.path));
    }
    const springs = new Map<string, MatSpring>();
    for (const t of c.tokens.values())
      if (t.path.startsWith('spring.'))
        springs.set(t.path.slice(7), materialize(c, t.path) as MatSpring);
    const easings = new Map<string, MatEasing>();
    for (const t of c.tokens.values())
      if (t.type === 'cubicBezier') easings.set(t.path, materialize(c, t.path) as MatEasing);
    // Metric-matched "* Fallback" faces are web-only @font-face rules (local() + size-adjust).
    const fam = (p: string) =>
      (materialize(c, p) as { families: string[] }).families.filter(
        (f) => !f.endsWith(' Fallback'),
      );
    return {
      def,
      colors,
      shadows: {
        light: shadowMap(resolveContext(files, { theme: def.name, mode: def.modes[0] })),
        dark: shadowMap(resolveContext(files, { theme: def.name, mode: def.modes.at(-1) })),
      },
      radius: group(c, 'radius', pxOf(c)),
      durations,
      springs,
      easings,
      typeface: {
        body: fam('typeface.body'),
        heading: fam('typeface.heading'),
        display: fam('typeface.display'),
        code: fam('typeface.code'),
      },
      tempo: def.tempo,
    };
  });

  const ctl = (density: string) => {
    const c = resolveContext(files, { density });
    const m = group(c, 'control.height', pxOf(c));
    m.set('paddingX', pxOf(c)('control.padding-x'));
    m.set('gap', pxOf(c)('control.gap'));
    m.set('targetMin', pxOf(c)('target.min'));
    return m;
  };
  // Native text styles follow the platform type ramps (Dynamic Type, Material type scale), which
  // the web element type scale of the palette themes (text.* -> type.*) does not change: they are
  // read from the first theme without a palette, whose text roles are the base definitions.
  const typeCtx = resolveContext(files, { theme: THEMES.find((t) => !t.palette)!.name });
  const typography = new Map<string, MatTypography>();
  for (const t of typeCtx.tokens.values())
    if (t.type === 'typography')
      typography.set(t.path.slice(5), materialize(typeCtx, t.path) as MatTypography);
  const reduced = resolveContext(files, { motion: 'reduced' });
  const reducedDurations = new Map<string, number>();
  for (const t of reduced.tokens.values())
    if (t.type === 'duration' && t.path.startsWith('motion.'))
      reducedDurations.set(t.path, msOf(reduced)(t.path));
  const more = resolveContext(files, { contrast: 'more' });

  return {
    version,
    colorRoles: roles,
    themes,
    spacing: group(base, 'space', pxOf(base)),
    control: { comfortable: ctl('comfortable'), compact: ctl('compact'), touch: ctl('touch') },
    iconSize: group(base, 'size.icon', pxOf(base)),
    borderWidth: group(base, 'border-width', pxOf(base)),
    breakpoint: group(base, 'breakpoint', pxOf(base)),
    zIndex: group(base, 'z', pxOf(base)),
    typography,
    reducedDurations,
    focus: {
      width: pxOf(base)('focus.width'),
      offset: pxOf(base)('focus.offset'),
      widthMore: pxOf(more)('focus.width'),
    },
    target: {
      fine: pxOf(base)('size.target.fine'),
      touch: pxOf(base)('size.target.touch'),
      android: pxOf(base)('size.target.android'),
    },
  };
}

export type { MatColor, MatShadow, MatSpring, MatTypography, MatEasing };
