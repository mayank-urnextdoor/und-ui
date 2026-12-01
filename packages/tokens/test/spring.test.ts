import { describe, expect, it } from 'vitest';
import {
  SPRINGS,
  settleTime,
  springPhysics,
  springPosition,
  springToCubicBezier,
  springToLinear,
} from '../src/motion/spring.js';

const REPORT: Record<string, { k: number; c: number }> = {
  snap: { k: 631.7, c: 50.27 },
  smooth: { k: 246.7, c: 31.42 },
  snappy: { k: 322.3, c: 30.52 },
  gentle: { k: 109.7, c: 20.94 },
  bouncy: { k: 157.9, c: 17.59 },
  expressive: { k: 130.5, c: 13.71 },
};

describe('springs', () => {
  it.each(SPRINGS.map((s) => [s.name, s] as const))(
    '%s: stiffness and damping match the report',
    (name, s) => {
      const p = springPhysics(s);
      expect(p.stiffness).toBeCloseTo(REPORT[name]!.k, 1);
      expect(p.damping).toBeCloseTo(REPORT[name]!.c, 2);
    },
  );

  it('settle times are sane: within the band after settling, outside just before', () => {
    for (const s of SPRINGS) {
      const t = settleTime(s);
      expect(t).toBeGreaterThan(s.response * 0.9);
      expect(t).toBeLessThan(s.response * 2.5);
      for (let x = t; x < t + 2; x += 0.01)
        expect(Math.abs(springPosition(s, x) - 1)).toBeLessThanOrEqual(0.001);
      expect(Math.abs(springPosition(s, t - 0.005) - 1)).toBeGreaterThan(0.0009);
      // Core-navigation springs settle under a second (report 4.7).
      if (s.dampingRatio >= 0.85) expect(t).toBeLessThan(1);
    }
  });

  it('overshoot: none when critically damped, about 4.5% for bouncy and 9.5% for expressive', () => {
    const o = (n: string) => springPhysics(SPRINGS.find((s) => s.name === n)!).overshoot;
    expect(o('snap')).toBe(0);
    expect(o('smooth')).toBe(0);
    expect(o('gentle')).toBe(0);
    expect(o('bouncy')).toBeCloseTo(0.046, 3);
    expect(o('expressive')).toBeCloseTo(0.095, 3);
    // Measured peak matches the analytic value.
    const b = SPRINGS.find((s) => s.name === 'bouncy')!;
    let peak = 0;
    for (let t = 0; t < 2; t += 0.0005) peak = Math.max(peak, springPosition(b, t));
    expect(peak - 1).toBeCloseTo(o('bouncy'), 3);
  });

  it('linear() curves start at 0, end at 1, and are monotonic for critically damped springs', () => {
    for (const s of SPRINGS) {
      const { easing, durationMs } = springToLinear(s, 40);
      const pts = easing.slice(7, -1).split(', ').map(Number);
      expect(pts).toHaveLength(40);
      expect(pts[0]).toBe(0);
      expect(pts.at(-1)).toBe(1);
      expect(durationMs).toBe(Math.round(settleTime(s) * 1000));
      if (s.dampingRatio >= 1)
        for (let i = 1; i < pts.length; i++) expect(pts[i]!).toBeGreaterThanOrEqual(pts[i - 1]!);
    }
  });

  it('cubic-bezier fallbacks only overshoot when the spring does', () => {
    for (const s of SPRINGS) {
      const [x1, , x2, y2] = springToCubicBezier(s);
      expect(x1).toBeGreaterThanOrEqual(0);
      expect(x2).toBeLessThanOrEqual(1);
      if (s.dampingRatio >= 1) expect(y2).toBe(1);
      else expect(y2).toBeGreaterThan(1);
    }
  });
});
