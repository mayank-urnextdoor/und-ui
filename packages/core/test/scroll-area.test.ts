import {
  ariaSnapshot,
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/scroll-area.js';
import type { UndScrollArea } from '../src/scroll-area.js';
import { systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const viewport = (el: UndScrollArea): HTMLElement =>
  el.shadowRoot!.querySelector('[part="viewport"]')!;
const lines = (n: number) =>
  Array.from({ length: n }, (_, i) => html`<p style="margin:0;block-size:24px">Line ${i + 1}</p>`);
const settle = async (el: UndScrollArea): Promise<void> => {
  await el.updateComplete;
  await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
  await el.updateComplete;
};

describe('und-scroll-area', () => {
  it('is not focusable while the content fits', async () => {
    const el = await fixture<UndScrollArea>(
      html`<und-scroll-area label="Results" style="max-block-size:200px"
        >${lines(2)}</und-scroll-area
      >`,
    );
    await settle(el);
    expect(viewport(el).hasAttribute('tabindex')).toBe(false);
    expect(viewport(el).hasAttribute('role')).toBe(false);
  });

  it('becomes a focusable named region when it overflows', async () => {
    const el = await fixture<UndScrollArea>(
      html`<und-scroll-area label="Results" style="max-block-size:100px"
        >${lines(20)}</und-scroll-area
      >`,
    );
    await settle(el);
    expect(viewport(el).getAttribute('tabindex')).toBe('0');
    expect(viewport(el).getAttribute('role')).toBe('region');
    expect(await ariaSnapshot(el)).toContain('region "Results"');
    await expectNoAxeViolations(el);
  });

  it('drops the tab stop again when the content shrinks', async () => {
    const el = await fixture<UndScrollArea>(
      html`<und-scroll-area label="Results" style="max-block-size:100px"
        >${lines(20)}</und-scroll-area
      >`,
    );
    await settle(el);
    expect(viewport(el).getAttribute('tabindex')).toBe('0');
    for (const p of [...el.querySelectorAll('p')].slice(2)) p.remove();
    await new Promise((resolve) => setTimeout(resolve, 100));
    await settle(el);
    expect(viewport(el).hasAttribute('tabindex')).toBe(false);
  });

  it('reaches the viewport with Tab and scrolls with the keyboard', async () => {
    const el = await fixture<UndScrollArea>(
      html`<und-scroll-area label="Results" style="max-block-size:100px"
        >${lines(20)}</und-scroll-area
      >`,
    );
    await settle(el);
    await userEvent.tab();
    expect(el.shadowRoot!.activeElement).toBe(viewport(el));
    await userEvent.keyboard('{End}');
    // WebKit animates keyboard scrolling, so wait for it to arrive.
    await expect.poll(() => viewport(el).scrollTop, { timeout: 5000 }).toBeGreaterThan(100);
  });

  it('draws a visible focus ring', async () => {
    const el = await fixture<UndScrollArea>(
      html`<und-scroll-area label="Results" style="max-block-size:100px"
        >${lines(20)}</und-scroll-area
      >`,
    );
    await settle(el);
    await userEvent.tab();
    const style = getComputedStyle(viewport(el));
    expect(style.outlineStyle).toBe('solid');
    expect(parseFloat(style.outlineWidth)).toBeGreaterThanOrEqual(2);
  });

  it('fades only the edges that have more content', async () => {
    const el = await fixture<UndScrollArea>(
      html`<und-scroll-area label="Results" style="max-block-size:100px"
        >${lines(20)}</und-scroll-area
      >`,
    );
    await settle(el);
    expect(viewport(el).classList.contains('at-end')).toBe(true);
    expect(viewport(el).classList.contains('at-start')).toBe(false);
    expect(getComputedStyle(viewport(el)).maskImage).not.toBe('none');
    viewport(el).scrollTop = viewport(el).scrollHeight;
    await new Promise((resolve) => setTimeout(resolve, 100));
    await settle(el);
    expect(viewport(el).classList.contains('at-end')).toBe(false);
    expect(viewport(el).classList.contains('at-start')).toBe(true);
  });

  it('has no fade when the content fits', async () => {
    const el = await fixture<UndScrollArea>(
      html`<und-scroll-area label="Results" style="max-block-size:200px"
        >${lines(2)}</und-scroll-area
      >`,
    );
    await settle(el);
    expect(getComputedStyle(viewport(el)).maskImage).toBe('none');
  });

  it('scrolls sideways and tracks the inline start in right-to-left', async () => {
    const el = await fixture<UndScrollArea>(
      html`<div dir="rtl" style="inline-size:200px">
        <und-scroll-area orientation="horizontal" label="Timeline"
          ><div style="inline-size:800px;block-size:24px">Wide</div></und-scroll-area
        >
      </div>`,
    ).then((wrapper) => wrapper.querySelector<UndScrollArea>('und-scroll-area')!);
    await settle(el);
    expect(viewport(el).getAttribute('tabindex')).toBe('0');
    // In RTL the content starts at the right edge: more content lies beyond the end (left).
    expect(viewport(el).classList.contains('at-end')).toBe(true);
    expect(viewport(el).classList.contains('at-start')).toBe(false);
    expect(getComputedStyle(viewport(el)).getPropertyValue('--_dir').trim()).toBe('to left');
    viewport(el).scrollLeft = -viewport(el).scrollWidth;
    await new Promise((resolve) => setTimeout(resolve, 100));
    await settle(el);
    expect(viewport(el).classList.contains('at-start')).toBe(true);
    expect(viewport(el).classList.contains('at-end')).toBe(false);
  });

  it('honours forced colors for the focus ring', async () => {
    const el = await fixture<UndScrollArea>(
      html`<und-scroll-area label="Results" style="max-block-size:100px"
        >${lines(20)}</und-scroll-area
      >`,
    );
    await settle(el);
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      await userEvent.tab();
      expect(getComputedStyle(viewport(el)).outlineColor).toBe(systemColor('Highlight'));
    }
  });

  it('adds no motion of its own (reduced motion)', async () => {
    const el = await fixture<UndScrollArea>(
      html`<und-scroll-area label="Results" style="max-block-size:100px"
        >${lines(20)}</und-scroll-area
      >`,
    );
    await emulateMedia({ reducedMotion: 'reduce' });
    await settle(el);
    const style = getComputedStyle(viewport(el));
    expect(style.scrollBehavior).toBe('auto');
    expect(parseFloat(style.transitionDuration)).toBe(0);
  });

  it('stays inside 320 px', async () => {
    const wrapper = await fixture<HTMLElement>(
      html`<div style="inline-size:320px">
        <und-scroll-area orientation="both" label="Table" style="max-block-size:100px"
          ><div style="inline-size:900px;block-size:300px">Wide and tall</div></und-scroll-area
        >
      </div>`,
    );
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(wrapper.clientWidth);
  });
});

describe('und-scroll-area scroll-state container', () => {
  it('makes the viewport a scroll-state container where supported', async () => {
    const el = await fixture<HTMLElement>(
      html`<und-scroll-area label="List" style="block-size:60px"
        ><div style="block-size:300px">x</div></und-scroll-area
      >`,
    );
    const viewport = el.shadowRoot!.querySelector<HTMLElement>('.viewport')!;
    const supported = CSS.supports('container-type', 'scroll-state');
    expect(getComputedStyle(viewport).containerType).toBe(supported ? 'scroll-state' : 'normal');
  });
});
