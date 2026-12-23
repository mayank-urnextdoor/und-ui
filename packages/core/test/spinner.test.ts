import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands, server } from 'vitest/browser';
import '../src/spinner.js';
import type { UndSpinner } from '../src/spinner.js';

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null });
});

const ring = (el: UndSpinner): HTMLElement => el.shadowRoot!.querySelector('[part="base"]')!;

describe('und-spinner', () => {
  it('is a status named "Loading" by default', async () => {
    const el = await fixture<UndSpinner>(html`<und-spinner></und-spinner>`);
    await expectRoleAndName(el, 'status', 'Loading');
    await expectNoAxeViolations(el);
  });

  it('takes a localized label', async () => {
    const el = await fixture<UndSpinner>(html`<und-spinner label="लोड हो रहा है"></und-spinner>`);
    await expectRoleAndName(el, 'status', 'लोड हो रहा है');
  });

  it('is hidden from assistive technology when decorative', async () => {
    const el = await fixture<UndSpinner>(html`<und-spinner decorative></und-spinner>`);
    expect(ring(el).getAttribute('aria-hidden')).toBe('true');
    expect(ring(el).hasAttribute('role')).toBe(false);
    expect((await ariaSnapshot(el)).trim()).not.toContain('status');
  });

  it('sizes sm < md < lg', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-spinner size="sm"></und-spinner><und-spinner></und-spinner
        ><und-spinner size="lg"></und-spinner>
      </div>`,
    );
    const sizes = [...wrapper.querySelectorAll<UndSpinner>('und-spinner')].map(
      (el) => ring(el).getBoundingClientRect().width,
    );
    expect(sizes).toEqual([14, 20, 24]);
  });

  it('turns slowly, at full contrast, under reduced motion', async () => {
    const el = await fixture<UndSpinner>(html`<und-spinner></und-spinner>`);
    expect(getComputedStyle(ring(el), '::before').animationName).toBe('und-spinner-spin');
    await commands.undEmulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() =>
      expect(getComputedStyle(ring(el), '::before').animationDuration).toBe('3s'),
    );
    expect(getComputedStyle(ring(el), '::before').animationName).toBe('und-spinner-spin');
    expect(getComputedStyle(ring(el)).animationName).toBe('none');
  });

  it.runIf(server.browser === 'chromium')('uses system colors in forced colors', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div><und-spinner></und-spinner><span id="ref" style="color: GrayText"></span></div>`,
    );
    await commands.undEmulateMedia({ forcedColors: 'active' });
    const el = wrapper.querySelector<UndSpinner>('und-spinner')!;
    await vi.waitFor(() =>
      expect(getComputedStyle(ring(el)).borderTopColor).toBe(
        getComputedStyle(wrapper.querySelector('#ref')!).color,
      ),
    );
  });
});
