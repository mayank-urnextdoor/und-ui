/**
 * Spring maths (report section 4.4).
 *
 * Springs are defined perceptually as response (period of the undamped spring,
 * seconds) and damping ratio zeta, converted with mass = 1:
 *   stiffness k = (2*pi / response)^2
 *   damping   c = 4*pi*zeta / response
 *   SwiftUI bounce ~= 1 - zeta (zeta <= 1)
 * The step response x(t) for a unit move from 0 to 1 with zero initial
 * velocity is solved analytically for under-, critically and over-damped cases.
 */
import { round } from '../color/convert.js';

export interface SpringSpec {
  name: string;
  /** Period of the undamped spring, seconds. */
  response: number;
  /** Damping ratio (zeta). */
  dampingRatio: number;
  description?: string;
}

export interface SpringPhysics {
  mass: 1;
  stiffness: number;
  damping: number;
  /** SwiftUI `bounce` (iOS 17+ `spring(duration:bounce:)`), approximated as 1 - zeta. */
  bounce: number;
  /** Peak overshoot as a fraction of the distance (0.045 = 4.5%). */
  overshoot: number;
  /** Time until the curve stays within +-0.1% of the target, ms. */
  settleMs: number;
}

export function springPhysics(spec: SpringSpec): SpringPhysics {
  const stiffness = ((2 * Math.PI) / spec.response) ** 2;
  const damping = (4 * Math.PI * spec.dampingRatio) / spec.response;
  return {
    mass: 1,
    stiffness: round(stiffness, 1),
    damping: round(damping, 2),
    bounce: round(Math.max(0, 1 - spec.dampingRatio), 2),
    overshoot: round(overshoot(spec), 4),
    settleMs: Math.round(settleTime(spec) * 1000),
  };
}

/** Position x(t) of a unit step response (from 0 to 1), t in seconds. */
export function springPosition(spec: SpringSpec, t: number): number {
  const w0 = (2 * Math.PI) / spec.response;
  const z = spec.dampingRatio;
  if (z < 1) {
    const wd = w0 * Math.sqrt(1 - z * z);
    const e = Math.exp(-z * w0 * t);
    return 1 - e * (Math.cos(wd * t) + ((z * w0) / wd) * Math.sin(wd * t));
  }
  if (z === 1) {
    return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
  }
  const s = Math.sqrt(z * z - 1);
  const r1 = -w0 * (z - s);
  const r2 = -w0 * (z + s);
  // x = 1 + A e^{r1 t} + B e^{r2 t}, x(0)=0, x'(0)=0
  const A = r2 / (r1 - r2);
  const B = -r1 / (r1 - r2);
  return 1 + A * Math.exp(r1 * t) + B * Math.exp(r2 * t);
}

function overshoot(spec: SpringSpec): number {
  const z = spec.dampingRatio;
  if (z >= 1) return 0;
  return Math.exp((-Math.PI * z) / Math.sqrt(1 - z * z));
}

/** Settle time (seconds) for a +-tolerance band, found by scanning backwards at 1 ms. */
export function settleTime(spec: SpringSpec, tolerance = 0.001): number {
  const dt = 0.0005;
  const limit = 10;
  let last = 0;
  for (let t = 0; t <= limit; t += dt) {
    if (Math.abs(springPosition(spec, t) - 1) > tolerance) last = t;
  }
  return last + dt;
}

/**
 * CSS `linear()` approximation of the spring over its settle time.
 * Returns the easing function and the matching duration in ms.
 */
export function springToLinear(
  spec: SpringSpec,
  points = 40,
): { easing: string; durationMs: number } {
  const settle = settleTime(spec);
  const values: string[] = [];
  for (let i = 0; i < points; i++) {
    const t = (settle * i) / (points - 1);
    const x = i === points - 1 ? 1 : springPosition(spec, t);
    values.push(formatNum(round(x, 3)));
  }
  return { easing: `linear(${values.join(', ')})`, durationMs: Math.round(settle * 1000) };
}

/**
 * Cubic-bezier fallback for browsers without `linear()`.
 * Critically and over-damped springs map to a strong decelerate curve; springs
 * with overshoot map to a back-out curve whose y2 approximates the overshoot.
 */
export function springToCubicBezier(spec: SpringSpec): [number, number, number, number] {
  const o = overshoot(spec);
  if (o < 0.005) return [0.2, 0, 0, 1];
  // y2 > 1 produces overshoot; scale roughly with the physical overshoot.
  return [0.2, 0, 0, round(1 + Math.min(0.6, o * 6), 2)];
}

function formatNum(n: number): string {
  return Number.isInteger(n) ? String(n) : String(n).replace(/^0\./, '0.').replace(/^-0\./, '-0.');
}

/** Spring presets (report section 4.4). */
export const SPRINGS: readonly SpringSpec[] = [
  {
    name: 'snap',
    response: 0.25,
    dampingRatio: 1.0,
    description: 'Press-down, toggles, checkbox tick',
  },
  {
    name: 'smooth',
    response: 0.4,
    dampingRatio: 1.0,
    description: 'Default. Layout moves, accordions, popover position',
  },
  {
    name: 'snappy',
    response: 0.35,
    dampingRatio: 0.85,
    description: 'Press-release, segmented control thumb, tab indicator',
  },
  {
    name: 'gentle',
    response: 0.6,
    dampingRatio: 1.0,
    description: 'Sheets and drawers settling, large surfaces',
  },
  {
    name: 'bouncy',
    response: 0.5,
    dampingRatio: 0.7,
    description: 'Expressive character: like, reaction, FAB morph',
  },
  {
    name: 'expressive',
    response: 0.55,
    dampingRatio: 0.6,
    description: 'Celebrations only (never core navigation)',
  },
];
