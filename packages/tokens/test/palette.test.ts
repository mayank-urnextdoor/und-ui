import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { compositeOver, wcagContrast } from '../src/color/contrast.js';
import { hexToRgb, parseOklch } from '../src/color/convert.js';
import { MODES, STEPS, createCommunityAccent, generateScale, hexOf } from '../src/color/palette.js';
import { ALL_SCALES, CORE_SCALES } from '../src/color/scales.js';
import { ROOT } from './helpers.js';

const scales = ALL_SCALES.map((s) => generateScale(s));
const report = JSON.parse(
  readFileSync(join(ROOT, 'test/fixtures/report-palettes.json'), 'utf8'),
) as {
  scales: Record<
    string,
    Record<string, Record<'light' | 'dark', { l: number; c: number; hex: string }>>
  >;
};

/** Cells the generator deliberately changes (documented in the README). */
const CHANGED = (scale: string, step: number, mode: string): boolean =>
  (scale === 'neutral' && (step === 9 || step === 10)) ||
  (mode === 'dark' &&
    step === 10 &&
    ['green', 'red', 'blue', 'teal', 'terracotta', 'pink'].includes(scale));

describe('palette generator', () => {
  it('reproduces the report tables (sRGB hex within 3/255 per channel)', () => {
    let checked = 0;
    for (const spec of CORE_SCALES) {
      const g = scales.find((s) => s.spec.name === spec.name)!;
      for (const step of STEPS) {
        for (const mode of MODES) {
          if (CHANGED(spec.name, step, mode)) continue;
          const want = report.scales[spec.name]![String(step)]![mode];
          const got = g.steps[step - 1]![mode];
          const a = hexToRgb(got.hex);
          const b = hexToRgb(want.hex);
          for (let i = 0; i < 3; i++)
            expect(
              Math.round(Math.abs(a[i]! - b[i]!) * 255),
              `${spec.name}-${step} ${mode} ${got.hex} vs ${want.hex}`,
            ).toBeLessThanOrEqual(3);
          // The report's light step-10 rows for indigo, saffron and amber are 0.005 off its own
          // recipe (seed - 0.04); the generator follows the recipe.
          expect(Math.abs(got.p3.l - want.l), `${spec.name}-${step} ${mode} L`).toBeLessThanOrEqual(
            0.0051,
          );
          expect(Math.abs(got.p3.c - want.c), `${spec.name}-${step} ${mode} C`).toBeLessThanOrEqual(
            0.0031,
          );
          checked++;
        }
      }
    }
    expect(checked).toBeGreaterThan(225);
  });

  it('lightness is monotonic across backgrounds, borders and text (steps 1-8, then 11-12)', () => {
    // Steps 9-10 are the solid band and are exempt, as in Radix (amber 9 is lighter than 8).
    const order = [1, 2, 3, 4, 5, 6, 7, 8, 11, 12];
    for (const s of scales) {
      for (const mode of MODES) {
        const ls = order.map((st) => s.steps[st - 1]![mode].p3.l);
        for (let i = 1; i < ls.length; i++) {
          if (mode === 'light')
            expect(ls[i]!, `${s.spec.name} ${mode} step ${order[i]}`).toBeLessThan(ls[i - 1]!);
          else
            expect(ls[i]!, `${s.spec.name} ${mode} step ${order[i]}`).toBeGreaterThan(ls[i - 1]!);
        }
      }
    }
  });

  it('P3 chroma >= sRGB chroma, hue held constant', () => {
    for (const s of scales)
      for (const st of s.steps)
        for (const mode of MODES) {
          expect(st[mode].p3.c).toBeGreaterThanOrEqual(st[mode].srgb.c);
          expect(st[mode].p3.h).toBe(st[mode].srgb.h);
        }
  });

  it('keeps the report 1.3 guarantees in both modes', () => {
    for (const s of scales) {
      for (const mode of MODES) {
        for (const bg of [1, 2])
          expect(wcagContrast(hexOf(s, 12, mode), hexOf(s, bg as 1, mode))).toBeGreaterThanOrEqual(
            13,
          );
        for (const bg of [1, 2, 3])
          expect(
            wcagContrast(hexOf(s, 11, mode), hexOf(s, bg as 1, mode)),
            `${s.spec.name} 11 on ${bg} ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
        if (s.spec.kind === 'chromatic') {
          for (const solid of [9, 10])
            expect(
              wcagContrast(s.onSolid.hex, hexOf(s, solid as 9, mode)),
              `${s.spec.name} on-solid/${solid} ${mode}`,
            ).toBeGreaterThanOrEqual(4.5);
        } else {
          for (const bg of [1, 2, 3])
            expect(
              wcagContrast(hexOf(s, 9, mode), hexOf(s, bg as 1, mode)),
              `${s.spec.name} control border ${mode}`,
            ).toBeGreaterThanOrEqual(3);
        }
      }
    }
    // Every primitive contrast token reads on step 9 in its own mode (neutrals solve
    // step 9 per mode, so their contrast colour differs between modes).
    for (const s of scales) {
      for (const mode of MODES) {
        expect(
          wcagContrast(s.onSolidByMode[mode].hex, hexOf(s, 9, mode)),
          `${s.spec.name} contrast on 9 (${mode})`,
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
    const saffron = scales.find((s) => s.spec.name === 'saffron')!;
    const amber = scales.find((s) => s.spec.name === 'amber')!;
    expect(saffron.onSolid.kind).toBe('dark');
    expect(amber.onSolid.kind).toBe('dark');
  });

  it('alpha twins composite back to the solid step within 1/255', () => {
    for (const s of scales)
      for (const mode of MODES)
        STEPS.forEach((step, i) => {
          const a = s.alpha[mode][i]!;
          const back = hexToRgb(
            compositeOver(a.hex, a.alpha, mode === 'light' ? '#ffffff' : '#000000'),
          );
          const want = hexToRgb(hexOf(s, step, mode));
          for (let c = 0; c < 3; c++)
            expect(Math.abs(back[c]! - want[c]!) * 255).toBeLessThanOrEqual(1.01);
        });
  });

  it('community accents auto-correct step 9 or are rejected', () => {
    const ok = createCommunityAccent('brand', '#504fec', parseOklch);
    expect(ok.adjusted).toBe(false);
    const yellow = createCommunityAccent('brand', '#ffe600', parseOklch);
    expect(yellow.scale.onSolid.kind).toBe('dark');
    const mid = createCommunityAccent('brand', '#3fa34d', parseOklch); // mid green: white fails, so it is corrected
    expect(
      wcagContrast(mid.scale.onSolid.hex, hexOf(mid.scale, 9, 'light')),
    ).toBeGreaterThanOrEqual(4.5);
  });
});
