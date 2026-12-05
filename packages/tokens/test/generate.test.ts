import postcss from 'postcss';
import { describe, expect, it } from 'vitest';
import { wcagContrast } from '../src/color/contrast.js';
import { pickLightDark } from '../src/build/formats/css.js';
import { generateTheme } from '../src/themes/generate.js';
import { paletteColors } from '../src/themes/ported-map.js';
import { auditPalette } from '../src/themes/aa.js';

const SEEDS = [
  { name: 'teal', accent: '#0f766e' },
  { name: 'lemon', accent: '#facc15' },
  { name: 'pinkish', accent: '#ff66cc', neutral: '#ff66cc', neutralChroma: 0.03 },
  { name: 'cream', accent: '#2563eb', canvas: { light: '#fff7e0', dark: '#1d1a14' } },
  { name: 'night', accent: '#a78bfa', modes: ['dark'] as const },
  { name: 'grey', accent: '#777777', neutralChroma: 0 },
];

describe('theme generator (@und-ui/tokens/generate)', () => {
  it.each(SEEDS)('$name: every documented pair passes AA in both modes', (seed) => {
    const t = generateTheme(seed);
    expect(t.failures).toEqual([]);
    const solid = t.colors['accent.solid']!;
    const on = t.colors['fg.on-accent']!;
    for (const m of ['light', 'dark'] as const)
      expect(wcagContrast(on[m], solid[m])).toBeGreaterThanOrEqual(4.5);
  });

  it('emits one scoped block of valid CSS with light-dark() colours', () => {
    const { css } = generateTheme({ name: 'teal', accent: '#0f766e', radius: 6 });
    const root = postcss.parse(css);
    const rules: string[] = [];
    root.walkRules((r) => {
      rules.push(r.selector);
    });
    expect(rules).toHaveLength(1);
    expect(rules[0]).toContain('[data-und-theme="teal"]');
    expect(css).toContain('color-scheme: light dark;');
    expect(css).toMatch(
      /--und-accent-solid: light-dark\(#0f766e, #0f766e\)|--und-accent-solid: #0f766e;/,
    );
    expect(css).toContain('--und-radius-element: 6px;');
    expect(css).toContain('--und-scale-accent-contrast: var(--und-fg-on-accent);');
    const decls = new Map<string, string>();
    root.walkDecls((d) => {
      decls.set(d.prop, d.value);
    });
    for (const k of [
      '--und-bg-canvas',
      '--und-fg-default',
      '--und-border-control',
      '--und-focus-ring',
    ])
      expect(pickLightDark(decls.get(k)!, 'dark')).toMatch(/^#[0-9a-f]{6}([0-9a-f]{2})?$/);
  });

  it('keeps the seed where it already passes and nudges it where not', () => {
    expect(generateTheme({ name: 'a', accent: '#0f766e' }).colors['accent.solid']!.light).toBe(
      '#0f766e',
    );
    // Mid yellow carries a black label, so it stays; links are darkened to read on white.
    const lemon = generateTheme({ name: 'b', accent: '#facc15' });
    expect(lemon.colors['fg.on-accent']!.light).toBe('#000000');
    expect(
      wcagContrast(lemon.colors['accent.fg']!.light, lemon.colors['bg.surface']!.light),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it('single-mode themes pin color-scheme and use one value', () => {
    const { css } = generateTheme({ name: 'night', accent: '#a78bfa', modes: ['dark'] });
    expect(css).toContain('color-scheme: dark;');
    expect(css).not.toContain('light-dark(');
  });

  it('rejects malformed seeds (no CSS injection)', () => {
    expect(() => generateTheme({ name: 'Bad Name', accent: '#000' })).toThrow(TypeError);
    expect(() => generateTheme({ name: 'x', accent: 'red' })).toThrow(TypeError);
    expect(() =>
      generateTheme({ name: 'x', accent: '#000', fonts: { body: 'a; } body { color: red' } }),
    ).toThrow(TypeError);
    expect(() => generateTheme({ name: 'x', accent: '#000', radius: -1 })).toThrow(TypeError);
  });
});

describe('ported palettes after AA repair', () => {
  it.each(['default', 'neutral', 'stone', 'butter', 'chocolate', 'gothic', 'matcha', 'y2k'])(
    '%s passes every repaired pair in both modes',
    (theme) => {
      for (const mode of ['light', 'dark'] as const)
        expect(auditPalette(paletteColors(theme, mode)), `${theme}/${mode}`).toEqual([]);
    },
  );
});
