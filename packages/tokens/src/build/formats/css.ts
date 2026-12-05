/**
 * CSS custom properties. The cascade mirrors the DTCG resolver: one block per
 * resolver context, emitted in resolution order with zero-specificity
 * :where() selectors, so later contexts win exactly like later sources do.
 *
 *   <html data-und-theme="kesar" data-und-mode="dark|light|system"
 *         data-und-contrast="more|standard|auto" data-und-density="compact|comfortable|touch|auto"
 *         data-und-transparency="reduced|full|auto" data-und-motion="reduced|full|auto">
 *
 * Any element carrying data-und-theme / -mode / -contrast is a scope: semantic
 * aliases are re-declared there so var() chains re-resolve. A nested scope
 * inherits the attributes it does not set from the nearest explicit ancestor
 * (one level of nesting per attribute).
 */
import type { FlatToken, ResolverDoc, TokenFiles } from '../../dtcg/engine.js';
import { flattenFile } from '../../dtcg/engine.js';
import type { DtcgType } from '../../dtcg/types.js';
import { DEFAULT_THEME, THEMES } from '../../themes/definitions.js';
import { PREFIX, colorP3Css, cssName, tokenDeclarations } from '../css-values.js';

export const SCOPE_ATTRS = ['data-und-theme', 'data-und-mode', 'data-und-contrast'] as const;
const S_LIST = [':root', ...SCOPE_ATTRS.map((a) => `[${a}]`)];
const S = S_LIST.join(', ');

export interface Condition {
  theme?: string;
  mode?: string;
  contrast?: string;
  density?: string;
  transparency?: string;
  motion?: string;
}

export interface CssBlock {
  id: string;
  /** Which resolver context(s) this block represents (for cascade simulation). */
  condition: Condition;
  /** true = applies only when the attribute is absent/auto and the media query matches. */
  auto?: boolean;
  selector: string;
  wrappers: string[];
  decls: Map<string, string>;
  /** Group used to split the per-theme / motion files. */
  group: 'base' | 'mode' | 'theme' | 'contrast' | 'density' | 'transparency' | 'motion' | 'extra';
  /** Declarations are motion-related (for motion.css). */
  motionOnly?: boolean;
}

const MODIFIER_ATTR: Record<string, string> = {
  mode: 'data-und-mode',
  theme: 'data-und-theme',
  contrast: 'data-und-contrast',
  density: 'data-und-density',
  transparency: 'data-und-transparency',
  motion: 'data-und-motion',
};

const AUTO_VALUE: Record<string, string> = {
  mode: 'system',
  contrast: 'auto',
  density: 'auto',
  transparency: 'auto',
  motion: 'auto',
};

/** `[A="V"]` plus scope elements below it that do not set A themselves. */
function explicitSelector(modifier: string, value: string, extra: string[] = []): string {
  const attr = MODIFIER_ATTR[modifier]!;
  const others = SCOPE_ATTRS.filter((a) => a !== attr).map((a) => `[${a}]`);
  return `:where([${attr}="${value}"], [${attr}="${value}"] :is(${others.join(', ')}):not([${attr}])${extra.length ? `, ${extra.join(', ')}` : ''})`;
}

/** Scope elements with A absent (or auto) and no explicit ancestor. */
function autoSelector(modifier: string, scope = S): string {
  const attr = MODIFIER_ATTR[modifier]!;
  const explicit = `[${attr}]:not([${attr}="${AUTO_VALUE[modifier]}"])`;
  return `:where(:is(${scope}):not(${explicit}):not(${explicit} *))`;
}

interface Ctx {
  files: TokenFiles;
  typeOf: (path: string) => DtcgType | undefined;
}

function declsForSources(
  ctx: Ctx,
  sources: string[],
): { decls: Map<string, string>; p3: Map<string, string> } {
  const decls = new Map<string, string>();
  const p3 = new Map<string, string>();
  for (const src of sources) {
    for (const t of flattenFile(ctx.files.read(src), src)) {
      const type = t.type ?? ctx.typeOf(t.path);
      if (!type) throw new Error(`No type for ${t.path} in ${src}`);
      for (const [k, v] of tokenDeclarations(t, type)) {
        decls.delete(k);
        decls.set(k, v);
        p3.delete(k);
      }
      if (type === 'color') {
        const pv = colorP3Css(t);
        if (pv) p3.set(cssName(t.path), pv);
      }
    }
  }
  return { decls, p3 };
}

const P3_WRAPPERS = ['@media (color-gamut: p3)', '@supports (color: color(display-p3 1 1 1))'];

function pushWithP3(blocks: CssBlock[], block: CssBlock, p3: Map<string, string>): void {
  blocks.push(block);
  if (p3.size) {
    blocks.push({
      ...block,
      id: `${block.id}:p3`,
      wrappers: [...block.wrappers, ...P3_WRAPPERS],
      decls: p3,
    });
  }
}

function isMotionDecl(name: string): boolean {
  return (
    /^--und-(duration|ease|spring|motion|tempo)-/.test(name) ||
    name === `--_${PREFIX}-tempo` ||
    name === '--und-motion-tempo'
  );
}

export function buildCssBlocks(
  files: TokenFiles,
  resolver: ResolverDoc,
  typeOf: (p: string) => DtcgType | undefined,
): CssBlock[] {
  const ctx: Ctx = { files, typeOf };
  const blocks: CssBlock[] = [];
  const refs = (list: { $ref: string }[]) => list.map((r) => r.$ref);

  // 1. Base set on every scope element.
  const base = declsForSources(
    ctx,
    Object.values(resolver.sets).flatMap((s) => refs(s.sources)),
  );
  base.decls.set(
    `--_${PREFIX}-tempo`,
    `calc(clamp(var(--und-tempo-min), var(--und-motion-tempo), var(--und-tempo-max)) * var(--und-motion-platform-factor))`,
  );
  base.decls.set('--und-motion-platform-factor', 'var(--und-tempo-default)');
  for (const m of ['thin', 'regular', 'thick', 'chrome']) {
    base.decls.set(
      `--und-material-${m}-filter`,
      `blur(var(--und-material-${m}-blur)) saturate(var(--und-material-${m}-saturate))`,
    );
  }
  pushWithP3(
    blocks,
    {
      id: 'base',
      condition: {},
      selector: `:where(${S})`,
      wrappers: [],
      decls: base.decls,
      group: 'base',
    },
    base.p3,
  );

  // Platform tempo factor and linear() fallback (both part of the base layer).
  blocks.push({
    id: 'tempo-desktop',
    condition: {},
    selector: `:where(${S})`,
    wrappers: ['@media (hover: hover) and (pointer: fine)'],
    decls: new Map([['--und-motion-platform-factor', 'var(--und-tempo-desktop)']]),
    group: 'extra',
    motionOnly: true,
  });
  const fallback = new Map<string, string>();
  for (const [k] of base.decls)
    if (/^--und-spring-[a-z]+$/.test(k)) fallback.set(k, `var(${k}-fallback)`);
  blocks.push({
    id: 'spring-fallback',
    condition: {},
    selector: `:where(${S})`,
    wrappers: ['@supports not (transition-timing-function: linear(0, 1))'],
    decls: fallback,
    group: 'extra',
    motionOnly: true,
  });
  blocks.push({
    id: 'hairline-hidpi',
    condition: {},
    selector: `:where(${S})`,
    wrappers: ['@media (min-resolution: 2dppx)'],
    decls: new Map([['--und-border-width-hairline', '0.5px']]),
    group: 'extra',
  });

  // 2. Mode modifier.
  const mode = resolver.modifiers.mode!;
  for (const [name, list] of Object.entries(mode.contexts)) {
    const { decls, p3 } = declsForSources(ctx, refs(list));
    decls.set('color-scheme', name);
    if (name === (mode.default ?? 'light')) {
      // Default mode on every scope element; dark blocks below exclude explicit light scopes.
      pushWithP3(
        blocks,
        {
          id: `mode:${name}`,
          condition: {},
          selector: `:where(${S})`,
          wrappers: [],
          decls,
          group: 'mode',
        },
        p3,
      );
    } else {
      pushWithP3(
        blocks,
        {
          id: `mode:${name}`,
          condition: { mode: name },
          selector: explicitSelector('mode', name),
          wrappers: [],
          decls,
          group: 'mode',
        },
        p3,
      );
      pushWithP3(
        blocks,
        {
          id: `mode:${name}:auto`,
          condition: { mode: name },
          auto: true,
          selector: autoSelector('mode'),
          wrappers: [`@media (prefers-color-scheme: ${name})`],
          decls,
          group: 'mode',
        },
        p3,
      );
    }
  }

  // 3. Themes (with their palette: per-mode literals merged through light-dark(),
  // which follows the color-scheme every mode block sets).
  const theme = resolver.modifiers.theme!;
  const palette = resolver.modifiers.palette;
  for (const [name, list] of Object.entries(theme.contexts)) {
    const { decls, p3 } = declsForSources(ctx, refs(list));
    const def = THEMES.find((t) => t.name === name);
    if (def && def.modes.length === 1) decls.set('color-scheme', def.modes[0]!);
    if (palette) {
      const per = (['light', 'dark'] as const)
        .map((m) => palette.contexts[`${name}-${m}`])
        .filter((c): c is { $ref: string }[] => c !== undefined)
        .map((c) => declsForSources(ctx, refs(c)).decls);
      if (per.length === 1)
        for (const [k, v] of per[0]!) {
          decls.delete(k);
          decls.set(k, v);
        }
      if (per.length === 2) {
        const [light, dark] = per as [Map<string, string>, Map<string, string>];
        for (const [k, l] of light) {
          const d = dark.get(k);
          if (d === undefined) throw new Error(`Palette ${name}: ${k} has no dark value`);
          decls.delete(k);
          decls.set(k, mergeLightDark(l, d));
        }
      }
    }
    if (name === DEFAULT_THEME) {
      // Un-themed scopes (no explicit other theme on them or above them) get the default theme.
      const other = `[data-und-theme]:not([data-und-theme="${name}"])`;
      pushWithP3(
        blocks,
        {
          id: `theme:${name}:default`,
          condition: { theme: name },
          selector: `:where(:is(${S}):not(${other}):not(${other} *))`,
          wrappers: [],
          decls,
          group: 'theme',
        },
        p3,
      );
    }
    pushWithP3(
      blocks,
      {
        id: `theme:${name}`,
        condition: { theme: name },
        selector: explicitSelector('theme', name),
        wrappers: [],
        decls,
        group: 'theme',
      },
      p3,
    );
  }

  // 4-7. User-preference modifiers with media-query auto variants.
  const media: Record<string, Record<string, string>> = {
    contrast: { more: '@media (prefers-contrast: more)' },
    density: { touch: '@media (pointer: coarse)' },
    transparency: { reduced: '@media (prefers-reduced-transparency: reduce)' },
    motion: { reduced: '@media (prefers-reduced-motion: reduce)' },
  };
  for (const modName of ['contrast', 'density', 'transparency', 'motion'] as const) {
    const mod = resolver.modifiers[modName]!;
    for (const [name, list] of Object.entries(mod.contexts)) {
      if (list.length === 0) continue;
      const { decls, p3 } = declsForSources(ctx, refs(list));
      const extra = modName === 'transparency' ? ['[data-und-glass="off"]'] : [];
      const group = modName;
      pushWithP3(
        blocks,
        {
          id: `${modName}:${name}`,
          condition: { [modName]: name },
          selector: explicitSelector(modName, name, extra),
          wrappers: [],
          decls,
          group,
          motionOnly: modName === 'motion',
        },
        p3,
      );
      const m = media[modName]?.[name];
      if (m) {
        pushWithP3(
          blocks,
          {
            id: `${modName}:${name}:auto`,
            condition: { [modName]: name },
            auto: true,
            selector: autoSelector(modName),
            wrappers: [m],
            decls,
            group,
            motionOnly: modName === 'motion',
          },
          p3,
        );
      }
      if (modName === 'transparency' && name === 'reduced') {
        blocks.push({
          id: 'transparency:no-backdrop',
          condition: { transparency: name },
          auto: true,
          selector: `:where(${S})`,
          wrappers: [
            '@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))',
          ],
          decls,
          group,
        });
      }
      if (modName === 'motion' && name === 'reduced') {
        // Touch: opacity-only cross-fade capped at 200ms (report 4.6 rule 1).
        const touch = new Map([['--und-motion-crossfade', 'var(--und-motion-crossfade-touch)']]);
        blocks.push({
          id: 'motion:reduced:touch',
          condition: { motion: name },
          selector: explicitSelector('motion', name),
          wrappers: ['@media (pointer: coarse)'],
          decls: touch,
          group,
          motionOnly: true,
        });
        blocks.push({
          id: 'motion:reduced:touch:auto',
          condition: { motion: name },
          auto: true,
          selector: autoSelector('motion'),
          wrappers: ['@media (prefers-reduced-motion: reduce) and (pointer: coarse)'],
          decls: touch,
          group,
          motionOnly: true,
        });
      }
    }
  }

  // Indic scripts: taller line heights, no tracking, narrower measure (report 2.3).
  const indic = new Map<string, string>();
  for (const [k] of base.decls) {
    const m = /^(--und-text-[a-z0-9-]+)-lh-indic$/.exec(k);
    if (m) {
      indic.set(`${m[1]}-lh`, `var(${k})`);
      indic.set(`${m[1]}-tracking`, '0');
    }
  }
  indic.set('--und-container-prose', 'var(--und-container-prose-indic)');
  if (base.decls.has('--und-line-height-body'))
    indic.set('--und-line-height-body', 'var(--und-text-body-md-lh-indic)');
  const langs = [
    'hi',
    'mr',
    'ne',
    'sa',
    'bn',
    'gu',
    'pa',
    'ta',
    'te',
    'kn',
    'ml',
    'or',
    'as',
    'kok',
    'mai',
  ];
  blocks.push({
    id: 'indic',
    condition: {},
    selector: `:where(${langs.map((l) => `:lang(${l})`).join(', ')})`,
    wrappers: [],
    decls: indic,
    group: 'extra',
  });

  // Forced colours: semantic tokens map to system colours (report 1.8).
  blocks.push({
    id: 'forced-colors',
    condition: {},
    selector: `:where(${S})`,
    wrappers: ['@media (forced-colors: active)'],
    decls: forcedColors(base.decls),
    group: 'extra',
  });
  return blocks;
}

/** Splits at top-level commas (not inside parentheses). */
function splitTop(v: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of v) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  out.push(cur.trim());
  return out;
}

/**
 * One declaration for both modes. light-dark() only takes colours, so shadow
 * lists are merged layer by layer (both modes must share the layer geometry).
 */
export function mergeLightDark(light: string, dark: string): string {
  if (light === dark) return light;
  const single = (v: string) => !/\s/.test(v) || /^var\([^)]*\)$/.test(v);
  if (single(light) && single(dark)) return `light-dark(${light}, ${dark})`;
  const ls = splitTop(light);
  const ds = splitTop(dark);
  if (ls.length !== ds.length) throw new Error(`Cannot merge "${light}" and "${dark}"`);
  return ls
    .map((l, i) => {
      const d = ds[i]!;
      const li = l.lastIndexOf(' ');
      const di = d.lastIndexOf(' ');
      if (l.slice(0, li) !== d.slice(0, di))
        throw new Error(`Shadow layers differ in geometry: "${l}" vs "${d}"`);
      const lc = l.slice(li + 1);
      const dc = d.slice(di + 1);
      return `${l.slice(0, li)} ${lc === dc ? lc : `light-dark(${lc}, ${dc})`}`;
    })
    .join(', ');
}

/** Picks one side of every light-dark() in a value (what the browser does per color-scheme). */
export function pickLightDark(value: string, mode: 'light' | 'dark'): string {
  let v = value;
  for (let i = v.indexOf('light-dark('); i !== -1; i = v.indexOf('light-dark(')) {
    const start = i + 'light-dark('.length;
    let depth = 1;
    let j = start;
    for (; depth > 0; j++) {
      if (v[j] === '(') depth++;
      else if (v[j] === ')') depth--;
    }
    const [l, d] = splitTop(v.slice(start, j - 1));
    v = v.slice(0, i) + (mode === 'light' ? l! : d!) + v.slice(j);
  }
  return v;
}

function forcedColors(baseDecls: Map<string, string>): Map<string, string> {
  const map = new Map<string, string>();
  const set = (k: string, v: string) => map.set(k, v);
  for (const k of ['canvas', 'surface', 'raised', 'subtle', 'muted', 'muted-hover', 'muted-active'])
    set(`--und-bg-${k}`, 'Canvas');
  set('--und-bg-inverse', 'CanvasText');
  set('--und-bg-card', 'Canvas');
  for (const k of ['hover', 'pressed', 'skeleton', 'track']) set(`--und-bg-${k}`, 'GrayText');
  set('--und-bg-hover', 'transparent');
  set('--und-bg-pressed', 'transparent');
  for (const k of ['default', 'muted']) set(`--und-icon-${k}`, 'CanvasText');
  set('--und-icon-disabled', 'GrayText');
  set('--und-icon-accent', 'LinkText');
  set('--und-bg-overlay', 'transparent');
  for (const k of ['default', 'muted', 'subtle']) set(`--und-fg-${k}`, 'CanvasText');
  set('--und-fg-disabled', 'GrayText');
  set('--und-fg-inverse', 'Canvas');
  set('--und-fg-on-accent', 'HighlightText');
  for (const k of ['subtle', 'default', 'strong']) set(`--und-border-${k}`, 'CanvasText');
  set('--und-border-control', 'ButtonText');
  set('--und-border-control-hover', 'Highlight');
  for (const k of ['bg', 'bg-hover', 'bg-active']) set(`--und-accent-${k}`, 'Canvas');
  set('--und-accent-border', 'CanvasText');
  set('--und-accent-solid', 'Highlight');
  set('--und-accent-solid-hover', 'Highlight');
  set('--und-accent-fg', 'LinkText');
  set('--und-accent-fg-strong', 'CanvasText');
  set('--und-focus-ring', 'Highlight');
  set('--und-link-default', 'LinkText');
  set('--und-link-visited', 'VisitedText');
  set('--und-selection-bg', 'Highlight');
  for (const s of ['success', 'warning', 'danger', 'info']) {
    for (const k of ['bg', 'bg-hover']) set(`--und-status-${s}-${k}`, 'Canvas');
    for (const k of ['border', 'fg', 'fg-strong']) set(`--und-status-${s}-${k}`, 'CanvasText');
    for (const k of ['solid', 'solid-hover']) set(`--und-status-${s}-${k}`, 'Highlight');
    set(`--und-status-${s}-on-solid`, 'HighlightText');
    set(`--und-status-${s}-icon`, 'CanvasText');
  }
  for (const m of ['thin', 'regular', 'thick', 'chrome']) {
    set(`--und-material-${m}-bg`, 'Canvas');
    set(`--und-material-${m}-border`, 'CanvasText');
    set(`--und-material-${m}-filter`, 'none');
  }
  set('--und-material-chrome-highlight', 'transparent');
  for (const [k] of baseDecls) if (/^--und-shadow-(\d|inset-[a-z]+)$/.test(k)) set(k, 'none');
  for (let i = 0; i <= 5; i++) set(`--und-shadow-${i}`, 'none');
  set('--und-focus-width', '2px');
  // v0 component bridge.
  for (const tone of ['accent', 'neutral', 'success', 'warning', 'danger']) {
    set(`--und-color-${tone}`, 'ButtonText');
    set(`--und-color-on-${tone}`, 'ButtonFace');
  }
  set('--und-focus-ring-color', 'Highlight');
  return map;
}

// ---------------------------------------------------------------- rendering

export function renderBlocks(blocks: CssBlock[], header: string): string {
  const out: string[] = [header];
  for (const b of blocks) {
    if (b.decls.size === 0) continue;
    const indent = '  '.repeat(b.wrappers.length);
    const lines: string[] = [];
    b.wrappers.forEach((w, i) => lines.push(`${'  '.repeat(i)}${w} {`));
    lines.push(`${indent}${b.selector} {`);
    for (const [k, v] of b.decls) lines.push(`${indent}  ${k}: ${v};`);
    lines.push(`${indent}}`);
    for (let i = b.wrappers.length - 1; i >= 0; i--) lines.push(`${'  '.repeat(i)}}`);
    out.push(`/* ${b.id} */\n${lines.join('\n')}`);
  }
  return `${out.join('\n\n')}\n`;
}

export function filterMotion(blocks: CssBlock[]): CssBlock[] {
  return blocks
    .map((b) => ({
      ...b,
      decls: new Map([...b.decls].filter(([k]) => b.motionOnly || isMotionDecl(k))),
    }))
    .filter((b) => b.decls.size > 0 && !b.id.endsWith(':p3'));
}

export type { FlatToken };
