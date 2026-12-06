import postcss from 'postcss';
import { describe, expect, it } from 'vitest';
import { compositeOver, wcagContrast } from '../src/color/contrast.js';
import { hexToOklch, hexToRgb } from '../src/color/convert.js';
import { pickLightDark } from '../src/build/formats/css.js';
import { auditExtendedRoles, generateTheme } from '../src/themes/generate.js';
import { paletteColors } from '../src/themes/ported-map.js';
import { auditPalette } from '../src/themes/aa.js';

const hexRgba = (hex: string) => {
  const [r, g, b] = hexToRgb(hex.slice(0, 7));
  return { r, g, b, a: hex.length === 9 ? parseInt(hex.slice(7), 16) / 255 : 1 };
};

const SEEDS = [
  { name: 'teal', accent: '#0f766e' },
  { name: 'lemon', accent: '#facc15' },
  { name: 'pinkish', accent: '#ff66cc', neutral: '#ff66cc', neutralChroma: 0.03 },
  { name: 'cream', accent: '#2563eb', canvas: { light: '#fff7e0', dark: '#1d1a14' } },
  { name: 'night', accent: '#a78bfa', modes: ['dark'] as const },
  { name: 'grey', accent: '#777777', neutralChroma: 0 },
  { name: 'midgrey', accent: '#e11d48', canvas: { light: '#d8d8d8', dark: '#3a3a3a' } },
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

  it.each(SEEDS)('$name: tones, data and syntax come from the seeds, not Nabh', (seed) => {
    const t = generateTheme(seed);
    const tones = [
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
    ];
    for (const h of tones)
      for (const r of ['bg', 'border', 'icon', 'fg'])
        expect(t.colors[`tone.${h}.${r}`], `tone.${h}.${r}`).toBeDefined();
    const categorical = [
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
    ];
    for (const h of categorical) expect(t.colors[`data.categorical.${h}`]).toBeDefined();
    for (const r of [
      'blue',
      'shamrock',
      'orange',
      'pink',
      'purple',
      'red',
      'teal',
      'yellow',
      'gray',
    ])
      for (const n of [1, 2, 3, 4, 5]) expect(t.colors[`data.${r}.${n}`]).toBeDefined();
    expect(t.colors['data.neutral']).toBeDefined();
    for (const r of ['keyword', 'string', 'comment', 'background', 'diff-header', 'added-marker'])
      expect(t.colors[`syntax.${r}`]).toBeDefined();
    // Syntax follows the derived roles; dataviz series follow the categorical colours.
    expect(t.colors['syntax.string']).toEqual(t.colors['tone.green.fg']);
    expect(t.colors['syntax.keyword']).toEqual(t.colors['accent.fg']);
    expect(t.colors['syntax.background']).toEqual(t.colors['bg.subtle']);
    expect(t.properties['--und-dataviz-1']).toBe('var(--und-data-categorical-blue)');
    expect(t.css).toContain('--und-tone-blue-fg:');
    expect(t.css).toContain('--und-data-categorical-indigo:');
    expect(t.css).toContain('--und-syntax-keyword:');
  });

  it.each(SEEDS)('$name: tones, data and syntax pass AA (text 4.5, marks 3)', (seed) => {
    const t = generateTheme(seed);
    const surfaces = ['bg.canvas', 'bg.surface', 'bg.subtle', 'bg.raised'];
    for (const m of ['light', 'dark'] as const) {
      const canvas = t.colors['bg.canvas']![m];
      const flat = (hex: string) =>
        hex.length === 9
          ? compositeOver(hex.slice(0, 7), parseInt(hex.slice(7), 16) / 255, canvas)
          : hex;
      for (const h of ['blue', 'gray', 'yellow', 'pink']) {
        for (const s of surfaces) {
          expect(
            wcagContrast(t.colors[`tone.${h}.fg`]![m], flat(t.colors[s]![m])),
            `${m} tone.${h}.fg/${s}`,
          ).toBeGreaterThanOrEqual(4.5);
          expect(
            wcagContrast(t.colors[`tone.${h}.border`]![m], flat(t.colors[s]![m])),
          ).toBeGreaterThanOrEqual(3);
        }
        expect(
          wcagContrast(t.colors[`tone.${h}.fg`]![m], flat(t.colors[`tone.${h}.bg`]![m])),
        ).toBeGreaterThanOrEqual(4.5);
      }
      for (const h of ['blue', 'orange', 'brown', 'indigo'])
        expect(wcagContrast(t.colors[`data.categorical.${h}`]![m], canvas)).toBeGreaterThanOrEqual(
          3,
        );
      for (const r of ['keyword', 'string', 'comment', 'type'])
        expect(
          wcagContrast(t.colors[`syntax.${r}`]![m], flat(t.colors['syntax.background']![m])),
        ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('tone chroma follows the accent: a grey brand gets quieter tones than a vivid one', () => {
    const chroma = (hex: string) => hexToOklch(hex.slice(0, 7)).c;
    const vivid = generateTheme({ name: 'v', accent: '#e11d48' });
    const grey = generateTheme({ name: 'g', accent: '#777777', neutralChroma: 0 });
    expect(chroma(grey.colors['data.categorical.blue']!.light)).toBeLessThan(
      chroma(vivid.colors['data.categorical.blue']!.light),
    );
    // Sequential ramps run light to dark.
    const l = [1, 2, 3, 4, 5].map((n) => hexToOklch(vivid.colors[`data.blue.${n}`]!.light).l);
    expect([...l].sort((a, b) => b - a)).toEqual(l);
  });

  it('the extended audit reports a failing pair', () => {
    const c = new Map(
      Object.entries(generateTheme({ name: 't', accent: '#0f766e' }).colors).map(([k, v]) => [
        k,
        { ...hexRgba(v.light) },
      ]),
    );
    expect(auditExtendedRoles(c)).toEqual([]);
    c.set('tone.blue.fg', hexRgba('#f0f0f0'));
    expect(auditExtendedRoles(c).some((f) => f.startsWith('tone.blue.fg'))).toBe(true);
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
