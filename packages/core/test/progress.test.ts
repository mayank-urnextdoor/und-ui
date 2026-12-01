import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands } from 'vitest/browser';
import '../src/progress.js';
import type { UndProgress } from '../src/progress.js';

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null });
});

const bar = (el: UndProgress): HTMLElement => el.shadowRoot!.querySelector('[role="progressbar"]')!;

describe('und-progress', () => {
  it('is a labelled progressbar with min, max, now and a percent value text', async () => {
    const el = await fixture<UndProgress>(
      html`<und-progress label="Uploading photo" value="40"></und-progress>`,
    );
    await expectRoleAndName(el, 'progressbar', 'Uploading photo');
    expect(bar(el).getAttribute('aria-valuemin')).toBe('0');
    expect(bar(el).getAttribute('aria-valuemax')).toBe('100');
    expect(bar(el).getAttribute('aria-valuenow')).toBe('40');
    expect(bar(el).getAttribute('aria-valuetext')).toBe('40%');
    await expectNoAxeViolations(el);
  });

  it('fills to the value, from the inline start (mirrored in RTL)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size: 200px">
        <und-progress
          label="LTR"
          value="25"
          style="--und-progress-color: rgb(1, 2, 3)"
        ></und-progress>
        <und-progress label="RTL" value="25" dir="rtl"></und-progress>
      </div>`,
    );
    const [ltr, rtl] = [...wrapper.querySelectorAll<UndProgress>('und-progress')];
    for (const el of [ltr!, rtl!]) {
      const indicator = el.shadowRoot!.querySelector<HTMLElement>('[part="indicator"]')!;
      await Promise.all(indicator.getAnimations().map((a) => a.finished));
    }
    const ltrFill = ltr!.shadowRoot!.querySelector('[part="indicator"]')!.getBoundingClientRect();
    const ltrTrack = bar(ltr!).getBoundingClientRect();
    expect(Math.round(ltrFill.width)).toBe(50);
    expect(Math.round(ltrFill.left)).toBe(Math.round(ltrTrack.left));
    const rtlFill = rtl!.shadowRoot!.querySelector('[part="indicator"]')!.getBoundingClientRect();
    const rtlTrack = bar(rtl!).getBoundingClientRect();
    expect(Math.round(rtlFill.right)).toBe(Math.round(rtlTrack.right));
    expect(
      getComputedStyle(ltr!.shadowRoot!.querySelector('[part="indicator"]')!).backgroundColor,
    ).toBe('rgb(1, 2, 3)');
  });

  it('sets the fill through the CSSOM and follows value changes (strict CSP safe)', async () => {
    const el = await fixture<UndProgress>(
      html`<und-progress label="Upload" value="10"></und-progress>`,
    );
    const indicator = el.shadowRoot!.querySelector<HTMLElement>('[part="indicator"]')!;
    expect(indicator.style.getPropertyValue('--_value')).toBe('10%');
    el.value = 60;
    await el.updateComplete;
    expect(indicator.style.getPropertyValue('--_value')).toBe('60%');
    el.value = undefined;
    await el.updateComplete;
    expect(indicator.style.getPropertyValue('--_value')).toBe('');
  });

  it('omits aria-valuenow when indeterminate and animates', async () => {
    const el = await fixture<UndProgress>(html`<und-progress label="Loading"></und-progress>`);
    expect(bar(el).hasAttribute('aria-valuenow')).toBe(false);
    expect(bar(el).hasAttribute('aria-valuetext')).toBe(false);
    const indicator = el.shadowRoot!.querySelector<HTMLElement>('[part="indicator"]')!;
    expect(getComputedStyle(indicator).animationName).toBe('und-progress-slide');
    await expectNoAxeViolations(el);
  });

  it('formats the value text with the locale and clamps the value', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div lang="ar-EG">
        <und-progress label="تحميل" value="150" max="200"></und-progress>
      </div>`,
    );
    const el = wrapper.querySelector<UndProgress>('und-progress')!;
    expect(bar(el).getAttribute('aria-valuetext')).toBe(
      new Intl.NumberFormat('ar-EG', { style: 'percent', maximumFractionDigits: 0 }).format(0.75),
    );
    el.value = 999;
    await el.updateComplete;
    expect(bar(el).getAttribute('aria-valuenow')).toBe('200');
  });

  it('uses value-text when given', async () => {
    const el = await fixture<UndProgress>(
      html`<und-progress
        label="Files"
        value="3"
        max="10"
        value-text="3 of 10 files"
      ></und-progress>`,
    );
    expect(bar(el).getAttribute('aria-valuetext')).toBe('3 of 10 files');
  });

  it('renders a circular variant with the same semantics', async () => {
    const el = await fixture<UndProgress>(
      html`<und-progress variant="circular" label="Sync" value="50"></und-progress>`,
    );
    expect(await ariaSnapshot(el)).toContain('progressbar "Sync"');
    const ring = el.shadowRoot!.querySelector('svg')!;
    expect(ring.getAttribute('aria-hidden')).toBe('true');
    const arc = el.shadowRoot!.querySelector('circle[part="indicator"]')!;
    const dash = Number(arc.getAttribute('stroke-dasharray'));
    expect(Number(arc.getAttribute('stroke-dashoffset'))).toBeCloseTo(dash / 2, 3);
    await expectNoAxeViolations(el);
  });

  it('makes value changes instant under reduced motion', async () => {
    const el = await fixture<UndProgress>(html`<und-progress label="L" value="10"></und-progress>`);
    await commands.undEmulateMedia({ reducedMotion: 'reduce' });
    const indicator = el.shadowRoot!.querySelector<HTMLElement>('[part="indicator"]')!;
    await vi.waitFor(() => expect(getComputedStyle(indicator).transitionDuration).toBe('0s'));
  });

  it('warns when the label is missing', async () => {
    const warn = vi.mocked(console.warn);
    await fixture<UndProgress>(html`<und-progress value="1"></und-progress>`);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('needs a `label`'));
    warn.mockClear();
  });
});
