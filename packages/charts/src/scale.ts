/**
 * Small scale helpers (no d3): linear scales with "nice" ticks, band
 * positions, stacking and arc paths. Pure functions, safe on the server.
 */

/** Step between ticks for a domain span, rounded to 1, 2 or 5 times a power of ten. */
export function tickStep(min: number, max: number, count: number): number {
  const raw = Math.abs(max - min) / Math.max(1, count);
  if (!Number.isFinite(raw) || raw === 0) return 1;
  const power = 10 ** Math.floor(Math.log10(raw));
  const error = raw / power;
  const factor = error >= 7.07 ? 10 : error >= 3.16 ? 5 : error >= 1.41 ? 2 : 1;
  return factor * power;
}

/** Expands `[min, max]` to tick boundaries and returns the domain and its ticks. */
export function niceDomain(
  min: number,
  max: number,
  count = 5,
): { domain: [number, number]; ticks: number[] } {
  if (min === max) {
    if (min === 0) max = 1;
    else if (min > 0) min = 0;
    else max = 0;
  }
  const step = tickStep(min, max, count);
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  // Rounding to the step's precision avoids 0.30000000000000004.
  const digits = Math.max(0, -Math.floor(Math.log10(step)));
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Number(v.toFixed(digits)));
  return { domain: [lo, hi], ticks };
}

/** A linear map from `domain` to `range`. */
export function linear(
  [d0, d1]: [number, number],
  [r0, r1]: [number, number],
): (value: number) => number {
  const span = d1 - d0 || 1;
  return (value) => r0 + ((value - d0) / span) * (r1 - r0);
}

/** Start and width of band `index` of `count` in `[start, end]`, with inner padding. */
export function band(
  index: number,
  count: number,
  [start, end]: [number, number],
  padding = 0.2,
): { x: number; width: number } {
  const step = (end - start) / Math.max(1, count);
  const width = step * (1 - padding);
  return { x: start + step * index + (step - width) / 2, width };
}

/**
 * Stacks series values per index. Positive values stack up from zero and
 * negative values stack down, so mixed signs never overlap.
 */
export function stack(series: readonly (readonly number[])[]): [number, number][][] {
  const length = Math.max(0, ...series.map((s) => s.length));
  const up = new Array<number>(length).fill(0);
  const down = new Array<number>(length).fill(0);
  return series.map((values) =>
    Array.from({ length }, (_v, i) => {
      const value = values[i] ?? 0;
      const base = value >= 0 ? up : down;
      const from = base[i] ?? 0;
      base[i] = from + value;
      return [from, from + value] as [number, number];
    }),
  );
}

const point = (cx: number, cy: number, r: number, angle: number): string =>
  `${(cx + r * Math.sin(angle)).toFixed(2)} ${(cy - r * Math.cos(angle)).toFixed(2)}`;

/** SVG path of a pie slice (`inner` 0) or donut segment, angles in radians clockwise from 12 o'clock. */
export function arcPath(
  cx: number,
  cy: number,
  outer: number,
  inner: number,
  start: number,
  end: number,
): string {
  // A full circle cannot be one arc: split it in two.
  if (end - start >= Math.PI * 2 - 1e-6) {
    const mid = start + Math.PI;
    return `${arcPath(cx, cy, outer, inner, start, mid)}${arcPath(cx, cy, outer, inner, mid, end)}`;
  }
  const large = end - start > Math.PI ? 1 : 0;
  let d = `M${point(cx, cy, outer, start)}A${outer} ${outer} 0 ${large} 1 ${point(cx, cy, outer, end)}`;
  d +=
    inner > 0
      ? `L${point(cx, cy, inner, end)}A${inner} ${inner} 0 ${large} 0 ${point(cx, cy, inner, start)}Z`
      : `L${cx} ${cy}Z`;
  return d;
}

/** Path through points (`null` breaks the line into segments). */
export function linePath(points: readonly ([number, number] | null)[]): string {
  let d = '';
  let pen = false;
  for (const p of points) {
    if (!p) {
      pen = false;
      continue;
    }
    d += `${pen ? 'L' : 'M'}${p[0].toFixed(2)} ${p[1].toFixed(2)}`;
    pen = true;
  }
  return d;
}

/** Closed area between a top line and a base line (same x positions). */
export function areaPath(
  top: readonly [number, number][],
  base: readonly [number, number][],
): string {
  if (top.length === 0) return '';
  return `${linePath(top)}L${linePath([...base].reverse()).slice(1)}Z`;
}
