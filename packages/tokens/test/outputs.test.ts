import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import postcss from 'postcss';
import { beforeAll, describe, expect, it } from 'vitest';
import { colorCss, cssName } from '../src/build/css-values.js';
import type { ColorLike } from '../src/build/css-values.js';
import type { CssBlock } from '../src/build/formats/css.js';
import { pickLightDark } from '../src/build/formats/css.js';
import { jsTree } from '../src/build/formats/js.js';
import { buildAll } from '../src/build/index.js';
import type { BuildResult } from '../src/build/index.js';
import { materialize } from '../src/build/materialize.js';
import { resolveContext } from '../src/dtcg/engine.js';
import { ROOT, allInputs, files } from './helpers.js';
import type { Input } from './helpers.js';

let result: BuildResult;
beforeAll(async () => {
  result = await buildAll(ROOT);
});

/** Files whose full text is snapshotted; everything else is guarded by a hash manifest. */
const FULL = [
  'css/tokens.css',
  'css/motion.css',
  'tailwind/und.css',
  'scss/_variables.scss',
  'js/index.d.ts',
  'swift/UndTokens.swift',
  'kotlin/UndTokens.kt',
  'dart/und_tokens.dart',
  'react-native/tokens.js',
  'react-native/index.d.ts',
  'android/values/und_colors.xml',
  'android/values-night/und_colors.xml',
  'android/values/und_dimens.xml',
];

describe('output snapshots', () => {
  it('produces every platform output', () => {
    const names = Object.keys(result.files);
    for (const prefix of [
      'css/',
      'scss/',
      'js/',
      'json/flat/',
      'json/nested/',
      'tailwind/',
      'swift/',
      'kotlin/',
      'dart/',
      'react-native/',
      'android/',
    ]) {
      expect(
        names.some((n) => n.startsWith(prefix)),
        prefix,
      ).toBe(true);
    }
    expect(names.filter((n) => n.startsWith('json/flat/'))).toHaveLength(52);
  });

  it.each(FULL)('%s matches its snapshot', async (file) => {
    await expect(result.files[file]).toMatchFileSnapshot(
      join(ROOT, 'test/__snapshots__/outputs', file),
    );
  });

  it('hash manifest of all outputs matches', () => {
    const manifest = Object.fromEntries(
      Object.keys(result.files)
        .sort()
        .map((f) => [f, createHash('sha256').update(result.files[f]!).digest('hex').slice(0, 16)]),
    );
    expect(manifest).toMatchSnapshot();
  });
});

describe('CSS', () => {
  it.each([
    'css/tokens.css',
    'css/base.css',
    'css/motion.css',
    'css/themes/kesar.css',
    'css/themes/raat.css',
    'tailwind/und.css',
  ])('%s parses with postcss', (file) => {
    const root = postcss.parse(result.files[file]!);
    let decls = 0;
    root.walkDecls(() => {
      decls++;
    });
    expect(decls).toBeGreaterThan(10);
  });

  it('every var() reference in tokens.css points at a declared custom property', () => {
    const root = postcss.parse(result.files['css/tokens.css']!);
    const declared = new Set<string>();
    const used = new Set<string>();
    root.walkDecls((d) => {
      if (d.prop.startsWith('--')) declared.add(d.prop);
      for (const m of d.value.matchAll(/var\((--[\w-]+)/g)) used.add(m[1]!);
    });
    expect([...used].filter((u) => !declared.has(u))).toEqual([]);
  });

  it('declares every custom property the v0 components (@und-ui/core, @und-ui/css, @und-ui/tailwind) read', () => {
    const v0 = [
      'color-accent',
      'color-on-accent',
      'color-neutral',
      'color-on-neutral',
      'color-success',
      'color-on-success',
      'color-warning',
      'color-on-warning',
      'color-danger',
      'color-on-danger',
      'radius-control',
      'border-width',
      'focus-ring-color',
      'focus-ring-width',
      'focus-ring-offset',
      'target-min',
      'target-min-coarse',
      'duration-fast',
      'duration-spin',
      'disabled-opacity',
      'line-height-body',
    ];
    const css = result.files['css/tokens.css']!;
    for (const name of v0) expect(css, name).toMatch(new RegExp(`\\n\\s+--und-${name}: `));
  });

  it('has the report blocks: P3, prefers-color-scheme, contrast, forced colours, reduced motion/transparency, Indic', () => {
    const css = result.files['css/tokens.css']!;
    for (const s of [
      '@supports (color: color(display-p3 1 1 1))',
      '@media (prefers-color-scheme: dark)',
      '@media (prefers-contrast: more)',
      '@media (forced-colors: active)',
      '@media (prefers-reduced-motion: reduce)',
      '@media (prefers-reduced-transparency: reduce)',
      '@supports not (transition-timing-function: linear(0, 1))',
      ':lang(hi)',
      '--und-motion-tempo',
      'clamp(2.75rem, 2.1667rem + 2.5926vw, 4.5rem)',
    ]) {
      expect(css, s).toContain(s);
    }
  });

  // Simulate the cascade for attributes on <html> (no media queries) and compare
  // every token with the resolver's value for the same context.
  // Tiny evaluator for calc()/clamp() arithmetic after var() substitution (no eval).
  const evalNum = (input: string): number => {
    const src = input.replace(/calc\(/g, '(').replace(/(\d)(px|ms|rem)/g, '$1');
    let pos = 0;
    const peek = () => src[pos];
    const skip = () => {
      while (peek() === ' ') pos++;
    };
    const expr = (): number => {
      let v = term();
      for (skip(); peek() === '+' || peek() === '-'; skip())
        v = src[pos++] === '+' ? v + term() : v - term();
      return v;
    };
    const term = (): number => {
      let v = factor();
      for (skip(); peek() === '*' || peek() === '/'; skip())
        v = src[pos++] === '*' ? v * factor() : v / factor();
      return v;
    };
    const factor = (): number => {
      skip();
      if (src.startsWith('clamp(', pos)) {
        pos += 6;
        const lo = expr();
        pos++;
        const val = expr();
        pos++;
        const hi = expr();
        pos++;
        return Math.min(Math.max(lo, val), hi);
      }
      if (peek() === '(') {
        pos++;
        const v = expr();
        skip();
        pos++;
        return v;
      }
      const m = /^-?\d+(\.\d+)?/.exec(src.slice(pos));
      if (!m) throw new Error(`Cannot evaluate "${input}" at ${pos}`);
      pos += m[0].length;
      return Number(m[0]);
    };
    return expr();
  };

  function simulate(blocks: CssBlock[], input: Input): Map<string, string> {
    const decls = new Map<string, string>();
    for (const b of blocks) {
      if (b.auto || b.wrappers.length > 0 || b.selector.includes(':lang(')) continue;
      const ok = Object.entries(b.condition).every(([k, v]) => input[k as keyof Input] === v);
      if (ok) for (const [k, v] of b.decls) decls.set(k, v);
    }
    const resolve = (v: string, depth = 0): string =>
      depth > 20
        ? v
        : v.replace(/var\((--[\w-]+)\)/g, (_, name: string) =>
            resolve(decls.get(name) ?? `MISSING(${name})`, depth + 1),
          );
    // light-dark() follows the color-scheme each mode block sets.
    const mode = input.mode as 'light' | 'dark';
    return new Map([...decls].map(([k, v]) => [k, pickLightDark(resolve(v), mode)]));
  }

  it('the CSS cascade equals the resolver for every context (colours, dimensions, durations, numbers)', () => {
    let checked = 0;
    const f = files();
    for (const input of allInputs()) {
      const css = simulate(result.blocks, input);
      const ctx = resolveContext(f, input);
      for (const t of ctx.tokens.values()) {
        const name = cssName(t.path);
        const got = css.get(name);
        if (t.type === 'color') {
          expect(got, `${name} ${JSON.stringify(input)}`).toBe(colorCss(t.resolved as ColorLike));
        } else if (t.type === 'dimension') {
          const m = materialize(ctx, t.path);
          if (m.kind === 'dimension' && !got!.includes('rem'))
            expect(evalNum(got!), name).toBeCloseTo(m.px, 3);
        } else if (t.type === 'duration') {
          const m = materialize(ctx, t.path);
          if (m.kind === 'duration')
            expect(Math.round(evalNum(got!)), `${name} ${JSON.stringify(input)}`).toBe(m.ms);
        } else if (t.type === 'number' && !t.path.startsWith('container.')) {
          expect(Number(got), name).toBe(t.resolved);
        } else continue;
        checked++;
      }
    }
    console.log(`CSS cascade: ${checked} token values checked against the resolver`);
    expect(checked).toBeGreaterThan(100_000);
  });
});

describe('JS', () => {
  it('getTokens() equals the resolver for every context', async () => {
    const mod = (await import(pathToFileURL(join(ROOT, 'dist/js/index.js')).href)) as {
      getTokens: (i: object) => unknown;
      tokens: unknown;
      cssVar: (p: string) => string;
    };
    expect(mod.cssVar('bg.surface')).toBe('var(--und-bg-surface)');
    const f = files();
    for (const input of allInputs()) {
      expect(mod.getTokens(input), JSON.stringify(input)).toEqual(jsTree(resolveContext(f, input)));
    }
  });
});

describe('React Native', () => {
  it('createTheme is platform-aware', async () => {
    const rn = (await import(pathToFileURL(join(ROOT, 'dist/react-native/tokens.js')).href)) as {
      createTheme: (
        os: string,
        o?: object,
      ) => {
        minTarget: number;
        shadows: Record<string, Record<string, unknown>>;
        color: Record<string, string>;
        dark: boolean;
      };
    };
    const ios = rn.createTheme('ios', { theme: 'kesar' });
    const android = rn.createTheme('android', { theme: 'kesar', scheme: 'dark' });
    expect(ios.minTarget).toBe(44);
    expect(android.minTarget).toBe(48);
    expect(ios.shadows['2']).toHaveProperty('shadowRadius');
    expect(android.shadows['2']).toHaveProperty('elevation');
    expect(rn.createTheme('web').shadows['2']).toHaveProperty('boxShadow');
    expect(rn.createTheme('ios', { theme: 'raat' }).dark).toBe(true);
    expect(ios.color.bgCanvas).toMatch(/^#[0-9a-f]{6}$/);
  });
});
