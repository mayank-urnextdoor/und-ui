import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/snap-paging.js';
import { viewPages, type UndSnapPaging } from '../src/snap-paging.js';

afterEach(cleanupFixtures);

const row = (el: UndSnapPaging): HTMLElement => el.shadowRoot!.querySelector<HTMLElement>('.row')!;

const cards = (count: number): ReturnType<typeof html> =>
  html`${Array.from(
    { length: count },
    (_v, i) =>
      html`<div style="inline-size:200px;block-size:80px;background:#ccc">Card ${i + 1}</div>`,
  )}`;

const paging = (attrs = ''): Promise<UndSnapPaging> =>
  fixture<HTMLDivElement>(
    html`<div style="inline-size:420px">
      <und-snap-paging label="Photos" style="--und-snap-paging-gap:0px"
        >${cards(6)}</und-snap-paging
      >
    </div>`,
  ).then(async (w) => {
    const el = w.querySelector('und-snap-paging') as UndSnapPaging;
    if (attrs) el.setAttribute('pages', attrs);
    await el.updateComplete;
    await new Promise((resolve) => requestAnimationFrame(resolve));
    return el;
  });

describe('viewPages', () => {
  it('lands each page on the stop nearest one view on, at least one stop on', () => {
    const stops = [0, 200, 400, 600, 800, 1000];
    expect(viewPages(stops, 0, 420)).toEqual([0, 2, 4, 5]);
    expect(viewPages(stops, 0, 50)).toEqual([0, 1, 2, 3, 4, 5]);
  });
});

describe('und-snap-paging', () => {
  it('is a labelled, focusable group (keyboard scrolls it)', async () => {
    const el = await paging();
    expect(row(el).getAttribute('role')).toBe('group');
    expect(row(el).getAttribute('aria-label')).toBe('Photos');
    expect(row(el).tabIndex).toBe(0);
  });

  it('item mode: every item is a stop a flick cannot skip', async () => {
    const el = await paging('item');
    const first = el.children[1] as HTMLElement;
    const style = getComputedStyle(first);
    expect(style.scrollSnapAlign).toBe('start');
    expect(style.scrollSnapStop).toBe('always');
    expect(getComputedStyle(row(el)).scrollSnapType).toContain('mandatory');
    expect(el.pageCount).toBe(6);
  });

  it('view mode: marks only the first item of each page as a stop', async () => {
    const el = await paging();
    const marked = [...el.children].map((c) => c.hasAttribute('data-und-page-start'));
    expect(marked).toEqual([true, false, true, false, true, false]);
    expect(el.pageCount).toBe(3);
    expect(getComputedStyle(el.children[1] as HTMLElement).scrollSnapAlign).toBe('none');
  });

  it('next, previous and goTo move to page stops and report the settled page', async () => {
    const el = await paging();
    const onChange = vi.fn();
    el.addEventListener('und-page-change', (e) => onChange((e as CustomEvent).detail));
    row(el).style.scrollBehavior = 'auto';
    el.next();
    await vi.waitFor(() => expect(Math.round(row(el).scrollLeft)).toBe(400));
    await vi.waitFor(() => expect(el.page).toBe(1));
    expect(onChange).toHaveBeenCalledWith({ page: 1, pages: 3 });
    el.goTo(9);
    await vi.waitFor(() => expect(el.page).toBe(2));
    expect(Math.round(row(el).scrollLeft)).toBe(780);
    el.previous();
    await vi.waitFor(() => expect(el.page).toBe(1));
    el.goTo(-5);
    await vi.waitFor(() => expect(el.page).toBe(0));
  });

  it('changing pages re-marks the items; item mode clears the marks', async () => {
    const el = await paging();
    el.pages = 'item';
    await el.updateComplete;
    expect([...el.children].some((c) => c.hasAttribute('data-und-page-start'))).toBe(false);
  });

  it('works in RTL: stops count from the inline start', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="inline-size:420px">
        <und-snap-paging label="Photos" style="--und-snap-paging-gap:0px"
          >${cards(6)}</und-snap-paging
        >
      </div>`,
    );
    const el = wrapper.querySelector('und-snap-paging') as UndSnapPaging;
    await el.updateComplete;
    await new Promise((resolve) => requestAnimationFrame(resolve));
    row(el).style.scrollBehavior = 'auto';
    el.next();
    await vi.waitFor(() => expect(Math.round(row(el).scrollLeft)).toBe(-400));
    expect(el.pageCount).toBe(3);
  });

  it('has no axe violations in Hindi at 320px', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div lang="hi" style="inline-size:320px">
        <und-snap-paging label="तस्वीरें"
          ><div style="inline-size:300px">पहली</div>
          <div style="inline-size:300px">दूसरी</div></und-snap-paging
        >
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
