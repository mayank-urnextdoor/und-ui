import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/accordion.js';
import type { UndAccordion } from '../src/accordion.js';
import { accordionLightStyles } from '../src/components/accordion/accordion.styles.js';

afterEach(cleanupFixtures);

async function mount(type: 'single' | 'multiple', dir = 'ltr'): Promise<UndAccordion> {
  const wrapper = await fixture<HTMLDivElement>(
    html`<div dir=${dir} style="background:#fff;color:#111">
      <button type="button" id="before">Before</button>
      <und-accordion type=${type}>
        <details open>
          <summary>Shipping</summary>
          <p>Ships in two days.</p>
        </details>
        <details>
          <summary>Returns</summary>
          <p>Thirty days.</p>
        </details>
        <details>
          <summary>Warranty</summary>
          <p>One year. <a href="#terms">Terms</a></p>
        </details>
      </und-accordion>
    </div>`,
  );
  const el = wrapper.querySelector<UndAccordion>('und-accordion')!;
  await el.updateComplete;
  return el;
}

const items = (el: UndAccordion): HTMLDetailsElement[] => [...el.querySelectorAll('details')];
const summaries = (el: UndAccordion): HTMLElement[] =>
  items(el).map((d) => d.querySelector('summary')!);
const openStates = (el: UndAccordion): boolean[] => items(el).map((d) => d.open);

describe('und-accordion', () => {
  it('keeps native disclosure semantics and has no axe violations', async () => {
    const el = await mount('multiple');
    expect(el.type).toBe('multiple');
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toContain('Shipping');
    expect(snapshot).toContain('Ships in two days.');
    expect(snapshot).not.toContain('Thirty days.');
    await expectNoAxeViolations(el);
    expectNoBrokenIdRefs(el);
  });

  it('multiple: items open independently', async () => {
    const el = await mount('multiple');
    expect(items(el).some((d) => d.hasAttribute('name'))).toBe(false);
    await userEvent.click(summaries(el)[1]!);
    await vi.waitFor(() => expect(openStates(el)).toEqual([true, true, false]));
  });

  it('single: gives items one shared name and keeps one open', async () => {
    const el = await mount('single');
    const names = new Set(items(el).map((d) => d.getAttribute('name')));
    expect(names.size).toBe(1);
    expect([...names][0]).toMatch(/^und-accordion-\d+$/);
    await userEvent.click(summaries(el)[2]!);
    await vi.waitFor(() => expect(openStates(el)).toEqual([false, false, true]));
    // Collapsible: the open item can be closed.
    await userEvent.click(summaries(el)[2]!);
    await vi.waitFor(() => expect(openStates(el)).toEqual([false, false, false]));
  });

  it('single: closes extra open items when switching from multiple', async () => {
    const el = await mount('multiple');
    items(el)[1]!.open = true;
    el.type = 'single';
    await el.updateComplete;
    expect(openStates(el)).toEqual([true, false, false]);
    items(el)[2]!.open = true;
    await vi.waitFor(() => expect(openStates(el)).toEqual([false, false, true]));
  });

  it('switching back to multiple removes only the generated name', async () => {
    const el = await mount('single');
    items(el)[0]!.setAttribute('name', 'mine');
    el.type = 'multiple';
    await el.updateComplete;
    expect(items(el).map((d) => d.getAttribute('name'))).toEqual(['mine', null, null]);
  });

  it('Enter and Space toggle the focused header (native)', async () => {
    const el = await mount('multiple');
    el.parentElement!.querySelector<HTMLButtonElement>('#before')!.focus();
    summaries(el)[1]!.focus();
    await userEvent.keyboard('{Enter}');
    await vi.waitFor(() => expect(items(el)[1]!.open).toBe(true));
    await userEvent.keyboard('{ }');
    await vi.waitFor(() => expect(items(el)[1]!.open).toBe(false));
  });

  it('Up, Down, Home and End move between headers (wrapping)', async () => {
    const el = await mount('multiple');
    const [a, b, c] = summaries(el);
    a!.focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(b);
    await userEvent.keyboard('{End}');
    expect(document.activeElement).toBe(c);
    await userEvent.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(a);
    await userEvent.keyboard('{ArrowUp}');
    expect(document.activeElement).toBe(c);
    await userEvent.keyboard('{Home}');
    expect(document.activeElement).toBe(a);
  });

  it('ignores navigation keys inside content and in nested accordions', async () => {
    const el = await fixture<UndAccordion>(
      html`<und-accordion>
        <details open>
          <summary>Outer</summary>
          <und-accordion>
            <details>
              <summary>Inner one</summary>
              x
            </details>
            <details>
              <summary>Inner two</summary>
              y
            </details>
          </und-accordion>
        </details>
        <details>
          <summary>Outer two</summary>
          z
        </details>
      </und-accordion>`,
    );
    await el.updateComplete;
    const inner = el.querySelectorAll(':scope und-accordion summary');
    (inner[0] as HTMLElement).focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(inner[1]);
  });

  it('styles native items through an adopted light-DOM sheet', async () => {
    const el = await mount('multiple', 'rtl');
    expect(document.adoptedStyleSheets).toContain(accordionLightStyles.styleSheet);
    const summary = summaries(el)[0]!;
    const style = getComputedStyle(summary);
    expect(style.display).toBe('flex');
    if (matchMedia('(pointer: coarse)').matches) {
      expect(parseFloat(style.minHeight)).toBeGreaterThanOrEqual(44);
    }
    // Hairlines between items (Astryx divided group): none above the first.
    expect(getComputedStyle(items(el)[0]!).borderTopStyle).toBe('none');
    expect(getComputedStyle(items(el)[1]!).borderTopStyle).toBe('solid');
    // Native disclosure marker hidden; our chevron is drawn by ::after.
    expect(getComputedStyle(summary, '::after').borderBottomStyle).toBe('solid');
  });

  it('variant="card" draws every item as its own card, 8px apart', async () => {
    const el = await mount('single');
    el.variant = 'card';
    await el.updateComplete;
    const [first, second] = items(el);
    const style = getComputedStyle(first!);
    expect(style.borderTopStyle).toBe('solid');
    expect(style.borderTopLeftRadius).toBe('12px');
    expect(style.paddingTop).toBe('11px');
    expect(second!.getBoundingClientRect().top - first!.getBoundingClientRect().bottom).toBe(8);
  });

  it('shows a 2px focus ring on keyboard focus', async () => {
    const el = await mount('multiple');
    el.parentElement!.querySelector<HTMLButtonElement>('#before')!.focus();
    summaries(el)[0]!.focus();
    await userEvent.keyboard('{ArrowDown}');
    const summary = summaries(el)[1]!;
    expect(summary.matches(':focus-visible')).toBe(true);
    expect(getComputedStyle(summary).outlineWidth).toBe('2px');
  });

  it('ships forced-colors, reduced-motion and coarse-pointer styles', () => {
    const text = accordionLightStyles.cssText;
    expect(text).toContain('@media (forced-colors: active)');
    expect(text).toContain('@media (prefers-reduced-motion: reduce)');
    expect(text).toContain('@media (pointer: coarse)');
  });
});
