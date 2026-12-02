import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/grid.js';
import type { UndGrid } from '../src/grid.js';

afterEach(cleanupFixtures);

const cells = (n: number) =>
  Array.from({ length: n }, (_, i) => html`<und-grid-item>Cell ${i + 1}</und-grid-item>`);
const columnCount = (el: HTMLElement): number =>
  getComputedStyle(el).gridTemplateColumns.split(' ').length;

describe('und-grid', () => {
  it('adapts the number of columns to the available width', async () => {
    const wide = await fixture<HTMLElement>(
      html`<div style="inline-size:800px"><und-grid>${cells(6)}</und-grid></div>`,
    );
    expect(columnCount(wide.querySelector('und-grid')!)).toBe(3);
    const narrow = await fixture<HTMLElement>(
      html`<div style="inline-size:320px"><und-grid>${cells(6)}</und-grid></div>`,
    );
    expect(columnCount(narrow.querySelector('und-grid')!)).toBe(1);
    expect(narrow.scrollWidth).toBeLessThanOrEqual(narrow.clientWidth);
  });

  it('honours the min width presets and --und-grid-min', async () => {
    const wrapper = await fixture<HTMLElement>(
      html`<div style="inline-size:800px">
        <und-grid min="xl">${cells(4)}</und-grid>
        <und-grid style="--und-grid-min: 10rem">${cells(8)}</und-grid>
      </div>`,
    );
    const [xl, custom] = wrapper.querySelectorAll<HTMLElement>('und-grid');
    expect(columnCount(xl!)).toBe(1);
    expect(columnCount(custom!)).toBe(4);
  });

  it('gives a fixed column count and a token gap', async () => {
    const el = await fixture<UndGrid>(
      html`<und-grid columns="4" gap="2" style="inline-size:800px">${cells(8)}</und-grid>`,
    );
    expect(columnCount(el)).toBe(4);
    expect(getComputedStyle(el).columnGap).toBe('8px');
  });

  it('spans columns and rows with und-grid-item', async () => {
    const el = await fixture<UndGrid>(
      html`<und-grid columns="3" style="inline-size:600px"
        ><und-grid-item id="wide" span="2">A</und-grid-item
        ><und-grid-item id="tall" row-span="2">B</und-grid-item
        ><und-grid-item id="full" span="full">C</und-grid-item></und-grid
      >`,
    );
    const wide = el.querySelector('#wide')!.getBoundingClientRect();
    const full = el.querySelector('#full')!.getBoundingClientRect();
    expect(wide.width).toBeGreaterThan(300);
    expect(Math.round(full.width)).toBe(Math.round(el.getBoundingClientRect().width));
    expect(getComputedStyle(el.querySelector('#tall')!).gridRowStart).toBe('span 2');
  });

  it('places the first cell at the inline start in right-to-left', async () => {
    const wrapper = await fixture<HTMLElement>(
      html`<div dir="rtl" style="inline-size:600px">
        <und-grid columns="2">${cells(2)}</und-grid>
      </div>`,
    );
    const [a, b] = wrapper.querySelectorAll('und-grid-item');
    expect(a!.getBoundingClientRect().left).toBeGreaterThan(b!.getBoundingClientRect().left);
  });

  it('adds no role and passes axe', async () => {
    const el = await fixture<UndGrid>(html`<und-grid>${cells(2)}</und-grid>`);
    expect(el.shadowRoot!.querySelector('[role]')).toBeNull();
    await expectNoAxeViolations(el);
  });
});
