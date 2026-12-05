import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { commands, userEvent } from 'vitest/browser';
import '../src/chart.js';
import { setChartStrings, type ChartData, type UndChart } from '../src/chart.js';
import { arcPath, niceDomain, stack } from '../src/scale.js';

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null, colorScheme: null });
});

const sales: ChartData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr'],
  series: [
    { name: 'Pune', data: [12, 18, 9, 22] },
    { name: 'Indore', data: [8, 11, 14, null] },
  ],
};

async function mount(type: string, data: ChartData = sales): Promise<UndChart> {
  const wrap = await fixture<HTMLDivElement>(
    html`<div style="inline-size: 480px">
      <und-chart type=${type} label="Monthly orders" .data=${data}></und-chart>
    </div>`,
  );
  const el = wrap.querySelector<UndChart>('und-chart')!;
  await el.updateComplete;
  // The ResizeObserver measures the plot and renders again.
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  await el.updateComplete;
  return el;
}

const $$ = (el: UndChart, sel: string): Element[] => [...el.shadowRoot!.querySelectorAll(sel)];

describe('scales', () => {
  it('makes nice ticks', () => {
    expect(niceDomain(3, 97, 5)).toEqual({ domain: [0, 100], ticks: [0, 20, 40, 60, 80, 100] });
    expect(niceDomain(0.1, 0.3, 2).ticks).toEqual([0.1, 0.2, 0.3]);
    expect(niceDomain(5, 5).domain).toEqual([0, 5]);
  });

  it('stacks positive and negative values apart', () => {
    expect(
      stack([
        [2, -1],
        [3, -2],
      ]),
    ).toEqual([
      [
        [0, 2],
        [0, -1],
      ],
      [
        [2, 5],
        [-1, -3],
      ],
    ]);
  });

  it('draws full circles as two arcs', () => {
    expect(arcPath(50, 50, 40, 0, 0, Math.PI * 2).match(/A/g)).toHaveLength(2);
  });
});

describe('und-chart', () => {
  it('draws a line chart with one focusable point per value and a legend', async () => {
    const el = await mount('line');
    expect($$(el, '.series')).toHaveLength(2);
    expect($$(el, '.pt')).toHaveLength(7);
    expect($$(el, '.pt[tabindex="0"]')).toHaveLength(1);
    expect($$(el, '.legend-item').map((b) => b.textContent!.trim())).toEqual(['Pune', 'Indore']);
    const svg = el.shadowRoot!.querySelector('svg')!;
    expect(svg.getAttribute('role')).toBe('group');
    expect(svg.getAttribute('aria-label')).toBe('Monthly orders');
    expect($$(el, '.pt')[0]!.getAttribute('aria-label')).toBe('Pune, Jan: 12');
    expect($$(el, '.grid line').length).toBeGreaterThan(1);
  });

  it('moves focus between points with the arrow keys and shows a tooltip', async () => {
    const el = await mount('line');
    const first = el.shadowRoot!.querySelector<SVGElement>('.pt[tabindex="0"]')!;
    first.focus();
    await el.updateComplete;
    const tip = (): string =>
      [...el.shadowRoot!.querySelectorAll('.tooltip :is(.tip-title, .tip-name, .tip-value)')]
        .map((n) => n.textContent!.trim())
        .join(' ');
    expect(tip()).toBe('Jan Pune 12 Indore 8');
    await userEvent.keyboard('{ArrowRight}');
    await el.updateComplete;
    await el.updateComplete;
    expect(el.shadowRoot!.activeElement?.getAttribute('aria-label')).toBe('Pune, Feb: 18');
    await userEvent.keyboard('{ArrowUp}');
    await el.updateComplete;
    await el.updateComplete;
    expect(el.shadowRoot!.activeElement?.getAttribute('aria-label')).toBe('Indore, Feb: 11');
    await userEvent.keyboard('{End}');
    await el.updateComplete;
    await el.updateComplete;
    expect(el.shadowRoot!.activeElement?.getAttribute('aria-label')).toBe('Indore, Mar: 14');
    expect(el.shadowRoot!.querySelector('.crosshair')).not.toBeNull();
  });

  it('draws grouped and stacked bars with rounded data ends', async () => {
    const el = await mount('bar');
    expect($$(el, '.bar')).toHaveLength(7);
    el.stacked = true;
    await el.updateComplete;
    // Geometry boxes (getBBox) exclude strokes, which engines add differently.
    const box = (s: number): DOMRect =>
      ($$(el, '.series')[s]!.querySelectorAll('.bar')[0] as SVGGraphicsElement).getBBox();
    const pune = box(0);
    const indore = box(1);
    expect(Math.round(pune.x)).toBe(Math.round(indore.x));
    expect(indore.y + indore.height).toBeLessThanOrEqual(pune.y + 2);
    expect($$(el, '.bar')[4]!.getAttribute('d')).toContain('Q');
  });

  it('hides and shows a series from the legend without repainting the others', async () => {
    const el = await mount('area');
    const color = getComputedStyle($$(el, '.series')[1]!.querySelector('.line')!).stroke;
    const [pune] = $$(el, '.legend-item') as HTMLButtonElement[];
    await userEvent.click(pune!);
    await el.updateComplete;
    expect(pune!.getAttribute('aria-pressed')).toBe('false');
    expect($$(el, '.series')).toHaveLength(1);
    expect(getComputedStyle($$(el, '.series')[0]!.querySelector('.line')!).stroke).toBe(color);
  });

  it('draws pie and donut slices with shares', async () => {
    const data: ChartData = {
      labels: ['Roads', 'Water', 'Parks'],
      series: [{ name: 'Requests', data: [50, 30, 20] }],
    };
    const el = await mount('donut', data);
    expect($$(el, '.slice')).toHaveLength(3);
    expect($$(el, '.slice')[0]!.getAttribute('aria-label')).toBe('Roads: 50 (50%)');
    expect($$(el, '.legend-item')).toHaveLength(3);
    const cells = $$(el, 'tbody tr')[1]!.textContent!.replace(/\s+/g, ' ').trim();
    expect(cells).toBe('Water 30 30%');
  });

  it('renders a sparkline as one image with a summary', async () => {
    const el = await mount('sparkline', {
      labels: ['1', '2', '3', '4'],
      series: [{ name: 'Visits', data: [4, 9, 2, 7] }],
    });
    const svg = el.shadowRoot!.querySelector('svg')!;
    expect(svg.getAttribute('role')).toBe('img');
    expect(svg.getAttribute('aria-label')).toBe('Monthly orders: 4 to 7, low 2, high 9');
    expect($$(el, '.pt')).toHaveLength(0);
    expect($$(el, '.legend')).toHaveLength(0);
  });

  it('has a data table, visually hidden unless show-table is set', async () => {
    const el = await mount('line');
    const table = el.shadowRoot!.querySelector('table')!;
    expect(table.querySelector('caption')!.textContent!.trim()).toBe('Monthly orders');
    const box = el.shadowRoot!.querySelector('.data')!;
    expect(box.getBoundingClientRect().width).toBeLessThanOrEqual(1);
    el.showTable = true;
    await el.updateComplete;
    expect(box.getBoundingClientRect().width).toBeGreaterThan(100);
    const cells = [...$$(el, 'tbody tr')[3]!.children].map((c) => c.textContent!.trim());
    expect(cells).toEqual(['Apr', '22', '–']);
  });

  it('formats values with valueFormat and reads the data attribute as JSON', async () => {
    const wrap = await fixture<HTMLDivElement>(
      html`<div style="inline-size: 400px">
        <und-chart
          type="bar"
          label="Revenue"
          data='{"labels":["Q1","Q2"],"series":[{"name":"Revenue","data":[1200,"x"]}]}'
        ></und-chart>
      </div>`,
    );
    const el = wrap.querySelector<UndChart>('und-chart')!;
    el.valueFormat = { style: 'currency', currency: 'INR', maximumFractionDigits: 0 };
    await el.updateComplete;
    expect($$(el, '.bar')).toHaveLength(1);
    expect($$(el, '.bar')[0]!.getAttribute('aria-label')).toBe('Q1: ₹1,200');
  });

  it('shows an empty message and takes overridden strings (Hindi)', async () => {
    setChartStrings({ empty: 'कोई डेटा नहीं' });
    try {
      const el = await mount('line', { labels: [], series: [] });
      expect(el.shadowRoot!.querySelector('.empty')!.textContent).toBe('कोई डेटा नहीं');
    } finally {
      setChartStrings({ empty: 'No data' });
    }
  });

  it('passes axe, and works with forced colours, reduced motion and RTL', async () => {
    await commands.undEmulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    const wrap = await fixture<HTMLDivElement>(
      html`<div dir="rtl" lang="hi" style="inline-size: 320px">
        <und-chart type="bar" label="मासिक ऑर्डर" .data=${sales}></und-chart>
      </div>`,
    );
    const el = wrap.querySelector<UndChart>('und-chart')!;
    await el.updateComplete;
    expect(getComputedStyle(el.shadowRoot!.querySelector('.marks')!).animationName).toBe('none');
    expect(el.scrollWidth).toBeLessThanOrEqual(320);
    await expectNoAxeViolations(wrap);
  });
});
