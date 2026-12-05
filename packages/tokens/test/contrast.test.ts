import { describe, expect, it } from 'vitest';
import { resolveColorContexts } from '../src/build/contexts.js';
import { apcaContrast, wcagContrast } from '../src/color/contrast.js';
import { contextLabel, evaluateContext } from '../src/color/pairs.js';
import { resolveContext } from '../src/dtcg/engine.js';
import { files } from './helpers.js';

describe('contrast maths', () => {
  it('WCAG 2 ratios match known values', () => {
    expect(wcagContrast('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(wcagContrast('#777777', '#ffffff')).toBeCloseTo(4.48, 2);
  });
  it('APCA 0.0.98G matches reference values', () => {
    expect(apcaContrast('#000000', '#ffffff')).toBeCloseTo(106.04, 1);
    expect(apcaContrast('#ffffff', '#000000')).toBeCloseTo(-107.88, 1);
    expect(apcaContrast('#888888', '#ffffff')).toBeCloseTo(63.06, 1);
  });
});

describe('WCAG 2.2 AA contrast matrix (blocking)', () => {
  const contexts = resolveColorContexts(files());

  it('covers every theme and mode, standard and more contrast', () => {
    expect(contexts.map(contextLabel)).toHaveLength(52);
  });

  it('every documented text/UI pair passes AA in every context', () => {
    const rows: Record<string, string | number>[] = [];
    const failures: string[] = [];
    let apcaWarnings = 0;
    let pairs = 0;
    for (const ctx of contexts) {
      const results = evaluateContext(ctx);
      pairs += results.length;
      const min = (kind: string) =>
        Math.min(...results.filter((r) => r.kind === kind).map((r) => r.ratio));
      const worst = results.reduce((a, b) => (b.ratio / b.required < a.ratio / a.required ? b : a));
      apcaWarnings += results.filter((r) => !r.apcaPass).length;
      rows.push({
        context: contextLabel(ctx),
        pairs: results.length,
        'min text (4.5)': Number(min('text').toFixed(2)),
        'min large (3)': Number(min('large').toFixed(2)),
        'min UI (3)': Number(min('ui').toFixed(2)),
        'tightest pair': `${worst.fg} on ${worst.bg}`,
      });
      for (const r of results)
        if (!r.pass)
          failures.push(
            `${contextLabel(ctx)}: ${r.fg} on ${r.bg} = ${r.ratio.toFixed(2)} < ${r.required} ${r.note ?? ''}`,
          );
    }
    console.table(rows);
    console.log(
      `${pairs} pair checks, ${failures.length} AA failures, ${apcaWarnings} APCA advisory warnings (non-blocking)`,
    );
    expect(failures).toEqual([]);
  });

  it('reduced transparency keeps glass text readable (opaque materials)', () => {
    for (const theme of ['nabh', 'ujala', 'kesar', 'raat', 'gothic', 'y2k']) {
      const ctx = resolveContext(files(), { theme, mode: 'dark', transparency: 'reduced' });
      for (const r of evaluateContext(ctx))
        expect(r.pass, `${theme}: ${r.fg} on ${r.bg}`).toBe(true);
    }
  });
});
