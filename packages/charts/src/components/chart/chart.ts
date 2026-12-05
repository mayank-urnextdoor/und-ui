/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import {
  html,
  nothing,
  svg,
  type PropertyValues,
  type SVGTemplateResult,
  type TemplateResult,
} from 'lit';
import { UndElement } from '@und-ui/core/base/UndElement';
import { LocaleDirController } from '@und-ui/core/controllers/locale-dir';
import { isServer } from '@und-ui/core/utils/ssr-safe';
import { arcPath, areaPath, band, linePath, linear, niceDomain, stack } from '../../scale.js';
import { chartStyles } from './chart.styles.js';

export type ChartType = 'line' | 'area' | 'bar' | 'pie' | 'donut' | 'sparkline';

/** One data series. `null` marks a missing value (a gap in lines). */
export interface ChartSeries {
  name: string;
  data: (number | null)[];
  /** A CSS colour for this series; defaults to the next `--und-dataviz-*` token. */
  color?: string;
}

/** Chart data: category labels on the x axis (slices of a pie) and one or more series. */
export interface ChartData {
  labels: string[];
  series: ChartSeries[];
}

export interface ChartStrings {
  category: string;
  value: string;
  share: string;
  empty: string;
  summary: string;
}

const strings: ChartStrings = {
  category: 'Category',
  value: 'Value',
  share: 'Share',
  empty: 'No data',
  summary: '{first} to {last}, low {min}, high {max}',
};

/** Replaces some built-in English strings of `und-chart`. Unknown keys and non-strings are ignored. */
export function setChartStrings(next: Partial<ChartStrings>): void {
  for (const key of Object.keys(strings) as (keyof ChartStrings)[]) {
    const value: unknown = Object.hasOwn(next, key) ? next[key] : undefined;
    if (typeof value === 'string') strings[key] = value;
  }
}

const fill = (template: string, values: Record<string, string>): string =>
  template.replace(/\{(\w+)\}/g, (m, k: string) => values[k] ?? m);

const EMPTY: ChartData = { labels: [], series: [] };
/** Categorical slots in the token palette; later series share the neutral "other" colour. */
const SLOTS = 8;
const AXIS_FONT = 12;
const CHAR = 7;

interface Point {
  s: number;
  i: number;
  x: number;
  y: number;
  label: string;
}

/** Reads the `data` attribute as JSON (`{"labels": [...], "series": [...]}`). */
const dataConverter = {
  fromAttribute(value: string | null): ChartData {
    if (!value) return EMPTY;
    try {
      const parsed: unknown = JSON.parse(value);
      return normalize(parsed);
    } catch {
      return EMPTY;
    }
  },
};

/** Keeps only well-formed parts of untrusted data. */
function normalize(input: unknown): ChartData {
  if (!input || typeof input !== 'object') return EMPTY;
  const raw = input as { labels?: unknown; series?: unknown };
  const labels = Array.isArray(raw.labels) ? raw.labels.map((l) => String(l)) : [];
  const series = Array.isArray(raw.series)
    ? raw.series.flatMap((s: unknown) => {
        if (!s || typeof s !== 'object') return [];
        const { name, data, color } = s as { name?: unknown; data?: unknown; color?: unknown };
        if (!Array.isArray(data)) return [];
        return [
          {
            name: String(name ?? ''),
            data: data.map((v) => (typeof v === 'number' && Number.isFinite(v) ? v : null)),
            ...(typeof color === 'string' ? { color } : {}),
          },
        ];
      })
    : [];
  return { labels, series };
}

/**
 * A lightweight SVG chart: line, area, bar (grouped or stacked), pie, donut
 * or sparkline, with axes, grid lines, a legend that toggles series, a
 * tooltip, keyboard focus on every data point and a data table for
 * assistive technology (visually hidden unless `show-table` is set).
 *
 * Series take the categorical `--und-dataviz-1` to `--und-dataviz-8`
 * colours in order (a ninth series and later use the neutral colour); the
 * colour follows the series, so hiding one never repaints the others.
 *
 * @summary An accessible SVG chart (line, area, bar, pie, donut, sparkline).
 * @tag und-chart
 *
 * @csspart base - The figure.
 * @csspart legend - The legend list.
 * @csspart legend-item - Each legend button.
 * @csspart plot - The box holding the SVG and the tooltip.
 * @csspart svg - The SVG.
 * @csspart tooltip - The tooltip.
 * @csspart table - The data table.
 *
 * @cssprop [--und-chart-height] - Block size of the plot (default 15rem).
 * @cssprop [--und-sparkline-height] - Block size of a sparkline (default 2rem).
 * @cssprop [--und-sparkline-width] - Inline size of a sparkline (default 8rem).
 * @cssprop [--und-dataviz-1] - First series colour (through `--und-dataviz-8`).
 *
 * @fires {CustomEvent<{ series: number; index: number } | null>} und-active-change - The highlighted data point changed.
 * @fires {CustomEvent<{ hidden: number[] }>} und-legend-change - A legend button showed or hid a series (or slice).
 */
export class UndChart extends UndElement {
  static override tagName = 'und-chart';
  static override styles = chartStyles;

  static override properties = {
    type: { reflect: true },
    data: { converter: dataConverter },
    label: {},
    description: {},
    stacked: { type: Boolean, reflect: true },
    noLegend: { type: Boolean, attribute: 'no-legend' },
    noGrid: { type: Boolean, attribute: 'no-grid' },
    showTable: { type: Boolean, attribute: 'show-table', reflect: true },
    valueFormat: { attribute: false },
  };

  /**
   * Chart type.
   * @attr type
   */
  declare type: 'line' | 'area' | 'bar' | 'pie' | 'donut' | 'sparkline';

  /**
   * The data. As an attribute, JSON: `{"labels": [...], "series": [{"name": "...", "data": [...]}]}`.
   * @attr data
   */
  declare data: ChartData;

  /**
   * Accessible name of the chart (and caption of its data table).
   * @attr label
   */
  declare label: string | undefined;

  /**
   * A longer description, announced with the chart.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Stacks the series (bar and area).
   * @attr stacked
   */
  declare stacked: boolean;

  /**
   * Hides the legend.
   * @attr no-legend
   */
  declare noLegend: boolean;

  /**
   * Hides the grid lines.
   * @attr no-grid
   */
  declare noGrid: boolean;

  /**
   * Shows the data table under the chart (it is always available to assistive technology).
   * @attr show-table
   */
  declare showTable: boolean;

  /** `Intl.NumberFormat` options for values (for example `{ style: 'currency', currency: 'INR' }`). */
  declare valueFormat: Intl.NumberFormatOptions | undefined;

  #width = 600;
  #height = 240;
  #hidden = new Set<number>();
  #active: { s: number; i: number } | null = null;
  #focus: { s: number; i: number } = { s: 0, i: 0 };
  #anchor: { x: number; y: number } | null = null;
  #resize: ResizeObserver | undefined;
  #rendering = false;
  readonly #locale = new LocaleDirController(this);

  constructor() {
    super();
    this.type = 'line';
    this.data = EMPTY;
    this.stacked = false;
    this.noLegend = false;
    this.noGrid = false;
    this.showTable = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer || typeof ResizeObserver === 'undefined') return;
    this.#resize ??= new ResizeObserver((entries) => {
      const box = entries[0]?.contentRect;
      if (!box) return;
      const w = Math.round(box.width);
      const h = Math.round(box.height);
      if (w > 0 && h > 0 && (w !== this.#width || h !== this.#height)) {
        this.#width = w;
        this.#height = h;
        this.requestUpdate();
      }
    });
    void this.updateComplete.then(() => {
      const plot = this.renderRoot.querySelector('.plot');
      if (plot) this.#resize?.observe(plot);
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#resize?.disconnect();
  }

  protected override update(changed: PropertyValues<this>): void {
    this.#rendering = true;
    try {
      super.update(changed);
    } finally {
      this.#rendering = false;
    }
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('data')) {
      this.data = normalize(this.data);
      this.#hidden.clear();
      this.#active = null;
      this.#focus = { s: 0, i: 0 };
    }
  }

  get #isPie(): boolean {
    return this.type === 'pie' || this.type === 'donut';
  }

  #format(value: number | null | undefined): string {
    if (value === null || value === undefined) return '–';
    try {
      return new Intl.NumberFormat(this.#locale.lang || undefined, this.valueFormat).format(value);
    } catch {
      return String(value);
    }
  }

  #seriesClass(s: number): string {
    return s < SLOTS ? `c${s + 1}` : 'c-other';
  }

  #visible(): number[] {
    return this.data.series.map((_s, i) => i).filter((i) => !this.#hidden.has(i));
  }

  // ----------------------------------------------------------- cartesian

  #cartesian(): {
    marks: SVGTemplateResult[];
    axes: SVGTemplateResult[];
    points: Point[];
  } {
    const { labels, series } = this.data;
    const spark = this.type === 'sparkline';
    const bar = this.type === 'bar';
    const area = this.type === 'area';
    const stacked = this.stacked && (bar || area);
    const visible = spark ? [0] : this.#visible();
    const n = labels.length || Math.max(0, ...series.map((s) => s.data.length));
    const values = visible.map((s) => series[s]?.data ?? []);
    const stacks = stacked ? stack(values.map((v) => v.map((x) => x ?? 0))) : undefined;

    let min = Infinity;
    let max = -Infinity;
    const take = (v: number | null | undefined): void => {
      if (v === null || v === undefined) return;
      if (v < min) min = v;
      if (v > max) max = v;
    };
    if (stacks)
      for (const s of stacks)
        for (const [a, b] of s) {
          take(a);
          take(b);
        }
    else for (const v of values) v.forEach(take);
    if (!Number.isFinite(min)) [min, max] = [0, 1];
    if (bar || area) [min, max] = [Math.min(0, min), Math.max(0, max)];
    const { domain, ticks } = spark
      ? { domain: [min, max] as [number, number], ticks: [] }
      : niceDomain(min, max, Math.max(2, Math.floor(this.#height / 56)));

    const tickText = ticks.map((t) => this.#format(t));
    const left = spark ? 2 : Math.max(...tickText.map((t) => t.length), 1) * CHAR + 12;
    const top = spark ? 4 : 8;
    const right = spark ? 4 : 12;
    const bottom = spark ? 4 : AXIS_FONT + 14;
    const x0 = left;
    const x1 = Math.max(x0 + 10, this.#width - right);
    const y0 = Math.max(top + 10, this.#height - bottom);
    const y = linear(domain, [y0, top]);
    const step = bar ? (x1 - x0) / Math.max(1, n) : (x1 - x0) / Math.max(1, n - 1);
    const xAt = (i: number): number =>
      bar ? x0 + step * (i + 0.5) : n === 1 ? (x0 + x1) / 2 : x0 + step * i;

    const axes: SVGTemplateResult[] = [];
    if (!spark) {
      if (!this.noGrid) {
        axes.push(
          svg`<g class="grid">${ticks.map((t) => svg`<line x1=${x0} x2=${x1} y1=${y(t)} y2=${y(t)}></line>`)}</g>`,
        );
      }
      axes.push(
        svg`<g class="axis y-axis">${ticks.map((t, k) => svg`<text x=${x0 - 8} y=${y(t)} dy="0.32em" text-anchor="end">${tickText[k]}</text>`)}</g>`,
      );
      const widest = Math.max(1, ...labels.map((l) => l.length)) * CHAR + 12;
      const every = Math.max(1, Math.ceil((n * widest) / Math.max(1, x1 - x0)));
      axes.push(
        svg`<g class="axis x-axis">
          <line class="baseline" x1=${x0} x2=${x1} y1=${y(Math.max(domain[0], Math.min(0, domain[1])))} y2=${y(Math.max(domain[0], Math.min(0, domain[1])))}></line>
          ${labels.map((l, i) => (i % every === 0 ? svg`<text x=${xAt(i)} y=${y0 + AXIS_FONT + 6} text-anchor="middle">${l}</text>` : nothing))}
        </g>`,
      );
    }

    const marks: SVGTemplateResult[] = [];
    const points: Point[] = [];
    const baseY = y(Math.max(domain[0], Math.min(0, domain[1])));

    if (bar) {
      const groups = stacked ? 1 : Math.max(1, visible.length);
      visible.forEach((s, k) => {
        const bars: SVGTemplateResult[] = [];
        for (let i = 0; i < n; i += 1) {
          const value = values[k]?.[i];
          if (value === null || value === undefined) continue;
          const slot = band(i, n, [x0, x1], 0.25);
          const width = slot.width / groups;
          const bx = slot.x + (stacked ? 0 : width * k);
          const [from, to] = stacks?.[k]?.[i] ?? [0, value];
          const outer =
            !stacks ||
            !values
              .slice(k + 1)
              .some((v) => (v[i] ?? 0) !== 0 && Math.sign(v[i] ?? 0) === Math.sign(value));
          bars.push(
            svg`<path class="bar pt" role="img" aria-label=${this.#pointLabel({ s, i })} data-s=${s} data-i=${i} d=${barPath(bx, y(from), y(to), width, outer ? 4 : 0)}></path>`,
          );
          points.push({
            s,
            i,
            x: bx + width / 2,
            y: Math.min(y(from), y(to)),
            label: labels[i] ?? '',
          });
        }
        marks.push(svg`<g class="series ${this.#seriesClass(s)}" data-series=${s}>${bars}</g>`);
      });
    } else {
      visible.forEach((s, k) => {
        const data = values[k] ?? [];
        const tops: ([number, number] | null)[] = [];
        for (let i = 0; i < n; i += 1) {
          const v = data[i];
          if (v === null || v === undefined) {
            tops.push(null);
            continue;
          }
          const yy = y(stacks?.[k]?.[i]?.[1] ?? v);
          tops.push([xAt(i), yy]);
          if (!spark) points.push({ s, i, x: xAt(i), y: yy, label: labels[i] ?? '' });
        }
        let areaD = '';
        if (area || spark) {
          const solid = tops.filter((p): p is [number, number] => p !== null);
          const base = stacks
            ? tops.flatMap((p, i) =>
                p ? [[p[0], y(stacks[k]?.[i]?.[0] ?? 0)] as [number, number]] : [],
              )
            : solid.map((p) => [p[0], baseY] as [number, number]);
          areaD = areaPath(solid, base);
        }
        const showDots = !spark && n <= 24;
        marks.push(
          svg`<g class="series ${this.#seriesClass(s)}" data-series=${s}>
            ${areaD ? svg`<path class="area" d=${areaD}></path>` : nothing}
            <path class="line" d=${linePath(tops)}></path>
            ${
              spark
                ? (() => {
                    const last = [...tops].reverse().find((p) => p);
                    return last
                      ? svg`<circle class="dot end" cx=${last[0]} cy=${last[1]} r="3"></circle>`
                      : nothing;
                  })()
                : tops.map((p, i) =>
                    p
                      ? svg`<circle class="dot pt ${showDots ? '' : 'quiet'}" role="img" aria-label=${this.#pointLabel({ s, i })} data-s=${s} data-i=${i} cx=${p[0]} cy=${p[1]} r="4"></circle>`
                      : nothing,
                  )
            }
          </g>`,
        );
      });
      // Always reserve the first slot so showing the crosshair never shifts
      // (and so re-creates, blurring a focused point) the series groups.
      const cx = this.#active && !spark ? xAt(this.#active.i) : null;
      marks.unshift(
        cx === null
          ? svg``
          : svg`<line class="crosshair" x1=${cx} x2=${cx} y1=${top} y2=${y0}></line>`,
      );
    }
    return { marks, axes, points };
  }

  // ----------------------------------------------------------------- pie

  #pie(): { marks: SVGTemplateResult[]; points: Point[] } {
    const { labels, series } = this.data;
    const data = series[0]?.data ?? [];
    const values = labels.map((_l, i) => (this.#hidden.has(i) ? 0 : Math.max(0, data[i] ?? 0)));
    const total = values.reduce((a, b) => a + b, 0) || 1;
    const cx = this.#width / 2;
    const cy = this.#height / 2;
    const outer = Math.max(10, Math.min(cx, cy) - 8);
    const inner = this.type === 'donut' ? outer * 0.6 : 0;
    const marks: SVGTemplateResult[] = [];
    const points: Point[] = [];
    let angle = 0;
    values.forEach((v, i) => {
      if (v <= 0) return;
      const end = angle + (v / total) * Math.PI * 2;
      const mid = (angle + end) / 2;
      const r = (outer + inner) / 2 || outer / 2;
      marks.push(
        svg`<path class="slice pt ${this.#seriesClass(i)}" role="img" aria-label=${this.#pointLabel({ s: 0, i })} data-s="0" data-i=${i} d=${arcPath(cx, cy, outer, inner, angle, end)}></path>`,
      );
      points.push({
        s: 0,
        i,
        x: cx + r * Math.sin(mid),
        y: cy - r * Math.cos(mid),
        label: labels[i] ?? '',
      });
      angle = end;
    });
    return { marks, points };
  }

  // ---------------------------------------------------------- interaction

  #pointLabel(p: { s: number; i: number }): string {
    const { labels, series } = this.data;
    const value = series[p.s]?.data[p.i];
    if (this.#isPie) {
      return `${labels[p.i] ?? ''}: ${this.#format(value)} (${this.#share(p.i)})`;
    }
    const name = series.length > 1 ? `${series[p.s]?.name ?? ''}, ` : '';
    return `${name}${labels[p.i] ?? ''}: ${this.#format(value)}`;
  }

  #share(i: number): string {
    const data = this.data.series[0]?.data ?? [];
    const total = data.reduce<number>(
      (a, v, k) => a + (this.#hidden.has(k) ? 0 : Math.max(0, v ?? 0)),
      0,
    );
    const v = Math.max(0, data[i] ?? 0);
    return new Intl.NumberFormat(this.#locale.lang || undefined, {
      style: 'percent',
      maximumFractionDigits: 1,
    }).format(total ? v / total : 0);
  }

  #setActive(next: { s: number; i: number } | null): void {
    const same = next && this.#active && next.s === this.#active.s && next.i === this.#active.i;
    if (same || (!next && !this.#active)) return;
    this.#active = next;
    this.requestUpdate();
    this.emit('und-active-change', next ? { series: next.s, index: next.i } : null);
  }

  #points: Point[] = [];

  #onPointerMove = (event: PointerEvent): void => {
    if (this.type === 'sparkline' || this.#points.length === 0) return;
    const target = event.target as Element;
    if (this.#isPie) {
      const i = target.getAttribute?.('data-i');
      this.#setActive(i === null || i === undefined ? null : { s: 0, i: Number(i) });
      return;
    }
    const svgEl = event.currentTarget as SVGSVGElement;
    const box = svgEl.getBoundingClientRect();
    const x = ((event.clientX - box.left) / Math.max(1, box.width)) * this.#width;
    const yy = ((event.clientY - box.top) / Math.max(1, box.height)) * this.#height;
    // Nearest point by x, then by y among points at that x.
    let best: Point | undefined;
    let bestScore = Infinity;
    for (const p of this.#points) {
      const score = Math.abs(p.x - x) * 1000 + Math.abs(p.y - yy);
      if (score < bestScore) {
        bestScore = score;
        best = p;
      }
    }
    if (best) this.#setActive({ s: best.s, i: best.i });
  };

  #onPointerLeave = (): void => {
    if (!this.renderRoot.querySelector('.pt:focus')) this.#setActive(null);
  };

  #onFocusIn = (event: FocusEvent): void => {
    const t = event.target as Element;
    if (!t.classList?.contains('pt')) return;
    const p = { s: Number(t.getAttribute('data-s')), i: Number(t.getAttribute('data-i')) };
    this.#focus = p;
    this.#setActive(p);
  };

  #onFocusOut = (event: FocusEvent): void => {
    // A point removed while rendering blurs; the keyboard handler refocuses
    // its replacement, and focus moving to another point is handled by focusin.
    if (this.#rendering || (event.relatedTarget as Element | null)?.classList?.contains('pt'))
      return;
    this.#setActive(null);
  };

  #onKeydown = (event: KeyboardEvent): void => {
    const pts = this.#points;
    if (pts.length === 0) return;
    const current = pts.findIndex((p) => p.s === this.#focus.s && p.i === this.#focus.i);
    const here = pts[current] ?? pts[0];
    if (!here) return;
    let next: Point | undefined;
    const rtl = this.#locale.isRtl && this.#isPie;
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const back = rtl ? 'ArrowRight' : 'ArrowLeft';
    const same = pts.filter((p) => p.s === here.s);
    const pos = same.indexOf(here);
    switch (event.key) {
      case forward:
        next = same[pos + 1];
        break;
      case back:
        next = same[pos - 1];
        break;
      case 'Home':
        next = same[0];
        break;
      case 'End':
        next = same.at(-1);
        break;
      case 'ArrowUp':
      case 'ArrowDown': {
        if (this.#isPie) {
          next = event.key === 'ArrowDown' ? same[pos + 1] : same[pos - 1];
          break;
        }
        const order = [...new Set(pts.map((p) => p.s))];
        const k = order.indexOf(here.s) + (event.key === 'ArrowUp' ? 1 : -1);
        const s = order[k];
        next =
          s === undefined
            ? undefined
            : (pts.find((p) => p.s === s && p.i === here.i) ?? pts.find((p) => p.s === s));
        break;
      }
      case 'Escape':
        this.#setActive(null);
        return;
      default:
        return;
    }
    event.preventDefault();
    if (!next) return;
    this.#focus = { s: next.s, i: next.i };
    this.requestUpdate();
    void this.updateComplete.then(() => {
      this.renderRoot
        .querySelector<SVGElement>(`.pt[data-s="${next.s}"][data-i="${next.i}"]`)
        ?.focus();
    });
  };

  #toggle(key: number): void {
    if (this.#hidden.has(key)) this.#hidden.delete(key);
    else {
      const count = this.#isPie ? this.data.labels.length : this.data.series.length;
      // Keep at least one series (or slice) visible.
      if (this.#hidden.size >= count - 1) return;
      this.#hidden.add(key);
    }
    this.#active = null;
    this.requestUpdate();
    this.emit('und-legend-change', { hidden: [...this.#hidden].sort((a, b) => a - b) });
  }

  protected override updated(): void {
    if (isServer) return;
    // Custom series colours go through CSSOM, never a style attribute.
    for (const g of this.renderRoot.querySelectorAll<SVGElement | HTMLElement>(
      '[data-series], [data-swatch]',
    )) {
      const s = Number(g.getAttribute('data-series') ?? g.getAttribute('data-swatch'));
      const color = this.#isPie ? undefined : this.data.series[s]?.color;
      if (color && CSS.supports('color', color)) g.style.setProperty('--_c', color);
      else g.style.removeProperty('--_c');
    }
    for (const el of this.renderRoot.querySelectorAll('.pt')) {
      const p = { s: Number(el.getAttribute('data-s')), i: Number(el.getAttribute('data-i')) };
      el.setAttribute('tabindex', p.s === this.#focus.s && p.i === this.#focus.i ? '0' : '-1');
    }
    if (!this.renderRoot.querySelector('.pt[tabindex="0"]')) {
      this.renderRoot.querySelector('.pt')?.setAttribute('tabindex', '0');
    }
    const tip = this.renderRoot.querySelector<HTMLElement>('.tooltip');
    if (tip && this.#anchor) {
      const flip = this.#anchor.x > this.#width / 2;
      tip.style.insetInlineStart = '0';
      tip.style.translate = `calc(${Math.round(this.#anchor.x)}px ${flip ? '- 100% - 12px' : '+ 12px'}) calc(${Math.round(this.#anchor.y)}px - 50%)`;
    }
  }

  // --------------------------------------------------------------- render

  #renderTooltip(points: Point[]): TemplateResult | typeof nothing {
    const active = this.#active;
    if (!active) {
      this.#anchor = null;
      return nothing;
    }
    const at = points.find((p) => p.s === active.s && p.i === active.i);
    if (!at) {
      this.#anchor = null;
      return nothing;
    }
    this.#anchor = { x: at.x, y: at.y };
    const { labels, series } = this.data;
    const rows = this.#isPie
      ? [
          {
            key: active.i,
            name: labels[active.i] ?? '',
            value: `${this.#format(series[0]?.data[active.i])} (${this.#share(active.i)})`,
          },
        ]
      : this.#visible().map((s) => ({
          key: s,
          name: series[s]?.name ?? '',
          value: this.#format(series[s]?.data[active.i]),
        }));
    return html`<div class="tooltip" part="tooltip" aria-hidden="true">
      ${this.#isPie ? nothing : html`<div class="tip-title">${labels[active.i] ?? ''}</div>`}
      ${rows.map(
        (r) =>
          html`<div class="tip-row" ?data-current=${!this.#isPie && r.key === active.s}>
            <span class="swatch ${this.#seriesClass(r.key)}" data-swatch=${r.key}></span>
            <span class="tip-name">${r.name}</span><span class="tip-value">${r.value}</span>
          </div>`,
      )}
    </div>`;
  }

  #renderTable(): TemplateResult {
    const s = strings;
    const { labels, series } = this.data;
    const pie = this.#isPie;
    const cols = pie ? [s.value, s.share] : series.map((x) => x.name || s.value);
    // The wrapper hides the table visually: tables ignore a 1px size.
    return html`<div class="data" ?data-visible=${this.showTable}>
      <table class="table" part="table">
        ${
          this.label
            ? html`<caption>
                ${this.label}
              </caption>`
            : nothing
        }
        <thead>
          <tr>
            <th scope="col">${s.category}</th>
            ${cols.map((c) => html`<th scope="col">${c}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${labels.map(
            (l, i) =>
              html`<tr>
                <th scope="row">${l}</th>
                ${
                  pie
                    ? html`<td>${this.#format(series[0]?.data[i])}</td>
                        <td>${this.#share(i)}</td>`
                    : series.map((x) => html`<td>${this.#format(x.data[i])}</td>`)
                }
              </tr>`,
          )}
        </tbody>
      </table>
    </div>`;
  }

  #renderLegend(): TemplateResult | typeof nothing {
    const pie = this.#isPie;
    const names = pie ? this.data.labels : this.data.series.map((x) => x.name);
    if (this.noLegend || this.type === 'sparkline' || names.length < 2) return nothing;
    return html`<ul class="legend" part="legend" role="list">
      ${names.map(
        (name, k) =>
          html`<li>
            <button
              type="button"
              part="legend-item"
              class="legend-item"
              aria-pressed=${this.#hidden.has(k) ? 'false' : 'true'}
              @click=${() => this.#toggle(k)}
            >
              <span class="swatch ${this.#seriesClass(k)}" data-swatch=${k}></span>${name}
            </button>
          </li>`,
      )}
    </ul>`;
  }

  protected override render(): TemplateResult {
    const spark = this.type === 'sparkline';
    const hasData = this.data.labels.length > 0 && this.data.series.some((s) => s.data.length > 0);
    const label = this.label ?? '';
    let body: TemplateResult;
    let points: Point[] = [];
    if (!hasData) {
      body = html`<p class="empty">${strings.empty}</p>`;
    } else {
      const {
        marks,
        axes,
        points: pts,
      } = this.#isPie ? { ...this.#pie(), axes: [] as SVGTemplateResult[] } : this.#cartesian();
      points = pts;
      const summary = spark ? this.#sparkSummary() : '';
      body = html`<svg
          part="svg"
          class="svg"
          viewBox="0 0 ${this.#width} ${this.#height}"
          preserveAspectRatio="none"
          role=${spark ? 'img' : 'group'}
          aria-label=${spark ? [label, summary].filter(Boolean).join(': ') : label || nothing}
          aria-roledescription=${spark ? nothing : 'chart'}
          aria-describedby=${this.description ? 'desc' : nothing}
          @pointermove=${this.#onPointerMove}
          @pointerleave=${this.#onPointerLeave}
          @focusin=${this.#onFocusIn}
          @focusout=${this.#onFocusOut}
          @keydown=${this.#onKeydown}
        >
          <g aria-hidden="true">${axes}</g>
          <g class="marks">${marks}</g>
        </svg>
        ${spark ? nothing : this.#renderTooltip(points)}`;
    }
    this.#points = points;
    return html`<figure class="figure" part="base">
      ${this.#renderLegend()}
      <div class="plot" part="plot">${body}</div>
      ${this.description ? html`<p id="desc" class="sr">${this.description}</p>` : nothing}
      ${hasData ? this.#renderTable() : nothing}
    </figure>`;
  }

  #sparkSummary(): string {
    const data = (this.data.series[0]?.data ?? []).filter((v): v is number => v !== null);
    if (data.length === 0) return '';
    return fill(strings.summary, {
      first: this.#format(data[0]),
      last: this.#format(data.at(-1)),
      min: this.#format(Math.min(...data)),
      max: this.#format(Math.max(...data)),
    });
  }
}

/** A bar from `y0` (baseline side) to `y1` (data end) with the data end rounded. */
function barPath(x: number, y0: number, y1: number, width: number, radius: number): string {
  const h = Math.abs(y1 - y0);
  const r = Math.min(radius, width / 2, h);
  const up = y1 < y0;
  const end = y1;
  const dir = up ? 1 : -1;
  const f = (n: number): string => n.toFixed(2);
  if (r <= 0) return `M${f(x)} ${f(y0)}H${f(x + width)}V${f(y1)}H${f(x)}Z`;
  return (
    `M${f(x)} ${f(y0)}V${f(end + dir * r)}` +
    `Q${f(x)} ${f(end)} ${f(x + r)} ${f(end)}H${f(x + width - r)}` +
    `Q${f(x + width)} ${f(end)} ${f(x + width)} ${f(end + dir * r)}V${f(y0)}Z`
  );
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chart': UndChart;
  }
}
