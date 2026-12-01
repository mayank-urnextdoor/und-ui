/**
 * Compiles the generated web outputs with the real toolchains: Sass for SCSS,
 * Tailwind CSS v4 for the preset, JSON.parse for JSON, and the TypeScript
 * compiler for the .d.ts files. Native outputs (Dart, Swift, Kotlin) are
 * compiled by scripts/verify-native.ts (needs Flutter / Docker).
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import * as sass from 'sass';
import { compile } from 'tailwindcss';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { ROOT } from './helpers.js';

const DIST = join(ROOT, 'dist');
const read = (f: string) => readFileSync(join(DIST, f), 'utf8');

describe.runIf(existsSync(join(DIST, 'css/tokens.css')))('platform outputs compile', () => {
  it('SCSS compiles with Dart Sass', () => {
    const scss = readdirSync(join(DIST, 'scss')).filter((f) => f.endsWith('.scss'));
    expect(scss.length).toBeGreaterThanOrEqual(24);
    for (const f of scss) {
      const out = sass.compileString(
        `${read(`scss/${f}`)}\n.probe { color: $und-fg-default; padding: $und-space-4; }`,
        { style: 'compressed' },
      );
      expect(out.css, f).toMatch(/\.probe\{color:/);
    }
  });

  it('JSON outputs parse and agree between flat and nested', () => {
    const flatDir = join(DIST, 'json/flat');
    for (const f of readdirSync(flatDir)) {
      const flat = JSON.parse(read(`json/flat/${f}`)) as Record<string, unknown>;
      const nested = JSON.parse(read(`json/nested/${f}`)) as Record<
        string,
        Record<string, unknown>
      >;
      expect(flat['bg-canvas'], f).toBe(nested.bg!.canvas);
    }
  });

  it('Tailwind v4 compiles the preset and generates UND utilities', async () => {
    const css = `@import "tailwindcss/theme.css" layer(theme);\n@import "tailwindcss/utilities.css" layer(utilities);\n${read('tailwind/und.css')}`;
    const compiler = await compile(css, {
      base: ROOT,
      loadStylesheet: async (id: string) => {
        const path = join(ROOT, 'node_modules', id.replace(/^tailwindcss\//, 'tailwindcss/'));
        return { path, base: ROOT, content: readFileSync(path, 'utf8') };
      },
    });
    const out = compiler.build([
      'bg-bg-surface',
      'text-fg-muted',
      'border-border-control',
      'rounded-control',
      'shadow-2',
      'font-heading',
      'text-body-md',
      'ease-enter',
      'p-4',
      'md:p-6',
      'bg-accent-solid',
      'theme-kesar:bg-accent-bg',
    ]);
    expect(out).toContain('background-color: var(--und-bg-surface)');
    expect(out).toContain('color: var(--und-fg-muted)');
    expect(out).toContain('border-radius: var(--und-shape-control)');
    expect(out).toContain('var(--und-text-body-md-size)');
    expect(out).toContain('[data-und-theme="kesar"]');
    expect(out).toMatch(/@media \(width >= 48rem\)/);
  });

  it('the .d.ts files type-check', () => {
    const program = ts.createProgram(
      [
        join(DIST, 'js/index.d.ts'),
        join(DIST, 'react-native/index.d.ts'),
        join(DIST, 'lib/index.d.ts'),
      ],
      {
        strict: true,
        noEmit: true,
        skipLibCheck: false,
        module: ts.ModuleKind.NodeNext,
        moduleResolution: ts.ModuleResolutionKind.NodeNext,
        target: ts.ScriptTarget.ES2022,
        types: [],
      },
    );
    const diags = ts
      .getPreEmitDiagnostics(program)
      .filter((d) => !d.file?.fileName.includes('node_modules'));
    expect(diags.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n'))).toEqual([]);
  });

  it('Android resources are well-formed XML with values-night overrides', () => {
    for (const f of [
      'android/values/und_colors.xml',
      'android/values-night/und_colors.xml',
      'android/values/und_dimens.xml',
    ]) {
      const xml = read(f);
      expect(xml).toMatch(/^<\?xml/);
      expect(xml.match(/<(color|dimen) /g)?.length ?? 0, f).toBeGreaterThan(20);
      expect(xml).toContain('</resources>');
    }
    expect(read('android/values/und_colors.xml')).not.toBe(
      read('android/values-night/und_colors.xml'),
    );
  });
});
