import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/collapsible.js';
import { accordionLightStyles } from '../src/components/accordion/accordion.styles.js';
import { collapsibleLightStyles } from '../src/components/collapsible/collapsible.styles.js';
import type { UndCollapsible } from '../src/collapsible.js';

afterEach(cleanupFixtures);

async function mount(open = false, dir = 'ltr'): Promise<UndCollapsible> {
  const wrapper = await fixture<HTMLDivElement>(
    html`<div dir=${dir} style="background:#fff;color:#111">
      <und-collapsible ?open=${open}>
        <details>
          <summary>Delivery details</summary>
          <p>Arrives in two days. <a href="#t">Terms</a></p>
        </details>
      </und-collapsible>
    </div>`,
  );
  const el = wrapper.querySelector<UndCollapsible>('und-collapsible')!;
  await el.updateComplete;
  return el;
}

describe('und-collapsible', () => {
  it('keeps native disclosure semantics and has no axe violations', async () => {
    const el = await mount();
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toContain('Delivery details');
    expect(snapshot).not.toContain('Arrives in two days');
    await expectNoAxeViolations(el);
  });

  it('shares the accordion light styles, scoped to itself', () => {
    expect(collapsibleLightStyles.cssText).toContain(':where(und-collapsible) > details');
    expect(collapsibleLightStyles.cssText).not.toContain('und-accordion)');
    // Same declarations apart from the scope: one source of truth.
    // (Only the chevron's size is collapsible's own, appended after.)
    expect(
      collapsibleLightStyles.cssText.startsWith(
        accordionLightStyles.cssText.replaceAll(':where(und-accordion)', ':where(und-collapsible)'),
      ),
    ).toBe(true);
  });

  it('styles the native summary through the adopted sheet', async () => {
    const el = await mount(false, 'rtl');
    expect(document.adoptedStyleSheets).toContain(collapsibleLightStyles.styleSheet);
    const summary = el.querySelector('summary')!;
    expect(getComputedStyle(summary).display).toBe('flex');
    // Astryx header: 17px type on a 24px line, trimmed to the 17px chevron.
    expect(getComputedStyle(summary).fontSize).toBe('17px');
    if (matchMedia('(pointer: coarse)').matches) {
      expect(parseFloat(getComputedStyle(summary).minHeight)).toBeGreaterThanOrEqual(44);
    }
  });

  it('syncs open both ways and emits und-toggle', async () => {
    const el = await mount();
    const events: boolean[] = [];
    el.addEventListener('und-toggle', (event) =>
      events.push((event as CustomEvent<{ open: boolean }>).detail.open),
    );
    await userEvent.click(el.querySelector('summary')!);
    await vi.waitFor(() => expect(el.open).toBe(true));
    expect(el.hasAttribute('open')).toBe(true);
    expect(el.details!.open).toBe(true);
    el.open = false;
    await vi.waitFor(() => expect(el.details!.open).toBe(false));
    el.toggle();
    await vi.waitFor(() => expect(el.details!.open).toBe(true));
    el.hide();
    await vi.waitFor(() => expect(el.details!.open).toBe(false));
    expect(events).toEqual([true, false, true, false]);
  });

  it('starts open from the host attribute or from the details', async () => {
    const el = await mount(true);
    expect(el.details!.open).toBe(true);
    const second = await fixture<UndCollapsible>(
      html`<und-collapsible
        ><details open>
          <summary>Pre-opened</summary>
          x
        </details></und-collapsible
      >`,
    );
    await second.updateComplete;
    expect(second.open).toBe(true);
  });

  it('Enter and Space toggle the summary (native) and show a focus ring', async () => {
    const el = await mount();
    const summary = el.querySelector('summary')!;
    // Reach it with the keyboard so :focus-visible matches in every engine.
    document.body.focus();
    await userEvent.tab();
    expect(document.activeElement).toBe(summary);
    await userEvent.keyboard('{Enter}');
    await vi.waitFor(() => expect(el.open).toBe(true));
    await userEvent.keyboard('{ }');
    await vi.waitFor(() => expect(el.open).toBe(false));
    expect(getComputedStyle(summary).outlineWidth).toBe('2px');
  });
});
