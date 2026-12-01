/**
 * Compiles the preset with @tailwindcss/node (the same compiler the Tailwind CLI,
 * Vite and PostCSS integrations use, including its node_modules resolver) and
 * asserts the generated utilities.
 */
import { compile } from '@tailwindcss/node';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const PKG = join(dirname(fileURLToPath(import.meta.url)), '..');
const TOKENS_DIST = join(PKG, 'node_modules/@und-ui/tokens/dist/css/tokens.css');

async function build(entry: string, candidates: string[]): Promise<string> {
  const css = `@import 'tailwindcss';\n${entry}\n`;
  const compiler = await compile(css, { base: PKG, onDependency: () => undefined });
  // Normalise quotes and the whitespace Prettier leaves in multi-line selectors.
  return compiler.build(candidates).replaceAll("'", '"').replace(/\s+\)/g, ')');
}

/** var() for a token name; built at runtime so the tokens consumer check skips it. */
const tokenVar = (name: string) => `var(--und-${name})`;

/** The CSS rule (or nested block) that contains a selector, for focused assertions. */
function ruleFor(out: string, selector: string): string {
  const start = out.indexOf(selector);
  expect(start, `${selector} not generated`).toBeGreaterThanOrEqual(0);
  let depth = 0;
  for (let i = out.indexOf('{', start); i < out.length; i++) {
    if (out[i] === '{') depth++;
    else if (out[i] === '}' && --depth === 0) return out.slice(start, i + 1);
  }
  return out.slice(start);
}

describe('@und-ui/tailwind', () => {
  it('runs after @und-ui/tokens is built', () => {
    expect(existsSync(TOKENS_DIST), 'run pnpm build first').toBe(true);
  });

  it('index.css loads token values and the theme mapping', async () => {
    const out = await build(`@import '@und-ui/tailwind';`, ['bg-bg-surface', 'p-4']);
    // Token values from @und-ui/tokens/css are inlined.
    expect(out).toMatch(/--und-bg-surface:/);
    expect(out).toMatch(/\[data-und-theme="kesar"\]/);
    // Utilities from the @und-ui/tokens/tailwind @theme mapping.
    expect(ruleFor(out, '.bg-bg-surface')).toContain('background-color: var(--und-bg-surface)');
    expect(ruleFor(out, '.p-4')).toContain('padding: calc(0.25rem * 4)');
  });

  it('theme.css maps tokens without emitting token values', async () => {
    const out = await build(`@import '@und-ui/tailwind/theme.css';`, [
      'text-fg-muted',
      'rounded-control',
      'shadow-2',
      'font-heading',
      'text-body-md',
      'ease-spring-snappy',
    ]);
    expect(out).not.toMatch(/--und-bg-surface:/);
    expect(ruleFor(out, '.text-fg-muted')).toContain('color: var(--und-fg-muted)');
    expect(ruleFor(out, '.rounded-control')).toContain('border-radius: var(--und-shape-control)');
    expect(ruleFor(out, '.font-heading')).toContain('var(--und-typeface-heading)');
    expect(ruleFor(out, '.text-body-md')).toContain('var(--und-text-body-md-size)');
    expect(ruleFor(out, '.ease-spring-snappy')).toContain('var(--und-spring-snappy)');
  });

  it('adds text-accent-on-solid for content on bg-accent-solid', async () => {
    const out = await build(`@import '@und-ui/tailwind/theme.css';`, ['text-accent-on-solid']);
    expect(ruleFor(out, '.text-accent-on-solid')).toContain(
      'color: var(--und-scale-accent-contrast)',
    );
  });

  it('keeps the 0.0.0 placeholder names working', async () => {
    const out = await build(`@import '@und-ui/tailwind/theme.css';`, [
      'bg-und-accent',
      'rounded-und-control',
    ]);
    expect(ruleFor(out, '.bg-und-accent')).toContain('background-color: var(--und-color-accent)');
    expect(ruleFor(out, '.rounded-und-control')).toContain(
      'border-radius: var(--und-radius-control)',
    );
  });

  describe('variants', () => {
    it('dark: follows data-und-mode, the dark-only Raat theme and the OS fallback', async () => {
      const out = await build(`@import '@und-ui/tailwind/theme.css';`, ['dark:bg-bg-inverse']);
      const rule = ruleFor(out, '.dark\\:bg-bg-inverse');
      expect(rule).toContain('[data-und-mode="dark"]');
      expect(rule).toContain('[data-und-theme="raat"]');
      expect(out).toMatch(/@media \(prefers-color-scheme: dark\)/);
      expect(out).toMatch(/:not\(\[data-und-mode\]:not\(\[data-und-mode="system"\]\)/);
    });

    it('und-light: matches explicit light and the OS light fallback', async () => {
      const out = await build(`@import '@und-ui/tailwind/theme.css';`, ['und-light:bg-bg-canvas']);
      expect(out).toContain('[data-und-mode="light"]');
      expect(out).toMatch(/@media \(prefers-color-scheme: light\)/);
    });

    it('contrast-more:, motion-reduce:, motion-safe:', async () => {
      const out = await build(`@import '@und-ui/tailwind/theme.css';`, [
        'contrast-more:border-border-strong',
        'motion-reduce:transition-none',
        'motion-safe:transition',
      ]);
      expect(out).toContain('[data-und-contrast="more"]');
      expect(out).toMatch(/@media \(prefers-contrast: more\)/);
      expect(out).toContain('[data-und-motion="reduced"]');
      expect(out).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
      expect(out).toMatch(/@media \(prefers-reduced-motion: no-preference\)/);
    });

    it('und-reduced-transparency:, und-touch:, und-indic:, und-rtl:', async () => {
      const out = await build(`@import '@und-ui/tailwind/theme.css';`, [
        'und-reduced-transparency:bg-bg-surface',
        'und-touch:p-3',
        'und-indic:leading-loose',
        'und-rtl:-scale-x-100',
      ]);
      expect(out).toContain('[data-und-transparency="reduced"]');
      expect(out).toContain('[data-und-glass="off"]');
      expect(out).toMatch(/@media \(pointer: coarse\)/);
      expect(out).toContain('[data-und-density="touch"]');
      expect(out).toMatch(/:lang\(hi, mr, ne/);
      expect(out).toContain(':dir(rtl)');
    });

    it('theme-<name>: and und-dark: from the tokens preset still work', async () => {
      const out = await build(`@import '@und-ui/tailwind/theme.css';`, [
        'theme-kesar:bg-accent-bg',
        'und-dark:text-fg-default',
        'und-compact:p-2',
      ]);
      expect(out).toContain('[data-und-theme="kesar"]');
      expect(out).toContain('[data-und-density="compact"]');
    });
  });

  describe('und-* utilities', () => {
    it('und-focus-ring draws an outline on :focus-visible from the focus tokens', async () => {
      const out = await build(`@import '@und-ui/tailwind/theme.css';`, [
        'und-focus-ring',
        'und-focus-ring-inset',
        'und-focus-ring-within',
      ]);
      const ring = ruleFor(out, '.und-focus-ring:focus-visible');
      expect(ring).toContain(
        'outline: var(--und-focus-ring-width) solid var(--und-focus-ring-color)',
      );
      expect(ring).toContain('outline-offset: var(--und-focus-ring-offset)');
      expect(ruleFor(out, '.und-focus-ring-inset')).toContain(
        'outline-offset: calc(var(--und-focus-ring-width) * -1)',
      );
      expect(ruleFor(out, '.und-focus-ring-within')).toContain(':has(:focus-visible)');
    });

    it('surfaces pair a background with its foreground', async () => {
      const names = ['canvas', 'subtle', 'muted', 'raised', 'overlay', 'inverse'];
      const out = await build(`@import '@und-ui/tailwind/theme.css';`, [
        'und-surface',
        ...names.map((n) => `und-surface-${n}`),
      ]);
      expect(ruleFor(out, '.und-surface {')).toContain('background-color: var(--und-bg-surface)');
      for (const n of names) {
        expect(ruleFor(out, `.und-surface-${n}`)).toContain(
          `background-color: ${tokenVar(`bg-${n}`)}`,
        );
      }
      expect(ruleFor(out, '.und-surface-inverse')).toContain('color: var(--und-fg-inverse)');
      expect(ruleFor(out, '.und-surface-raised')).toContain('box-shadow: var(--und-shadow-2)');
    });

    it('glass materials use the material tokens', async () => {
      const out = await build(`@import '@und-ui/tailwind/theme.css';`, ['und-material-regular']);
      const rule = ruleFor(out, '.und-material-regular');
      expect(rule).toContain('background-color: var(--und-material-regular-bg)');
      expect(rule).toContain('backdrop-filter: var(--und-material-regular-filter)');
    });

    it('springs set the linear() curve and the tempo-scaled duration', async () => {
      const springs = ['snappy', 'smooth', 'gentle', 'bouncy', 'expressive', 'snap'];
      const out = await build(
        `@import '@und-ui/tailwind/theme.css';`,
        springs.map((s) => `und-spring-${s}`),
      );
      for (const s of springs) {
        const rule = ruleFor(out, `.und-spring-${s} {`);
        expect(rule).toContain(`transition-timing-function: ${tokenVar(`spring-${s}`)}`);
        expect(rule).toContain(`transition-duration: ${tokenVar(`spring-${s}-duration`)}`);
      }
    });

    it('und-press scales on :active unless disabled', async () => {
      const out = await build(`@import '@und-ui/tailwind/theme.css';`, [
        'und-press',
        'und-press-card',
      ]);
      const rule = ruleFor(out, '.und-press {');
      expect(rule).toContain('scale: var(--und-motion-press-scale)');
      expect(rule).toContain(':active:not(:disabled, [aria-disabled="true"])');
      expect(ruleFor(out, '.und-press-card')).toContain('var(--und-motion-press-scale-card)');
    });

    it('utilities compose with variants', async () => {
      const out = await build(`@import '@und-ui/tailwind/theme.css';`, [
        'hover:und-surface-raised',
        'md:und-spring-gentle',
      ]);
      expect(out).toContain('.hover\\:und-surface-raised');
      expect(out).toMatch(/@media \(width >= 48rem\)/);
    });
  });

  it('every --und-* variable the preset reads is declared by the tokens', () => {
    const declared = new Set(
      [...readFileSync(TOKENS_DIST, 'utf8').matchAll(/^\s+(--und-[\w-]+):/gm)].map((m) => m[1]),
    );
    const sources = ['src', '.']
      .flatMap((d) =>
        readdirSync(join(PKG, d))
          .filter((f) => f.endsWith('.css'))
          .map((f) => join(PKG, d, f)),
      )
      .map((f) => readFileSync(f, 'utf8'));
    const used = new Set(
      sources.flatMap((s) => [...s.matchAll(/var\((--und-[\w-]+)/g)].map((m) => m[1])),
    );
    expect(used.size).toBeGreaterThan(30);
    expect([...used].filter((u) => !declared.has(u))).toEqual([]);
  });
});
