import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/divider.js';
import type { UndDivider } from '../src/divider.js';

afterEach(cleanupFixtures);

const base = (el: UndDivider): HTMLElement => el.shadowRoot!.querySelector('[part="base"]')!;

describe('und-divider', () => {
  it('is a horizontal separator by default', async () => {
    const el = await fixture<UndDivider>(html`<und-divider></und-divider>`);
    expect(base(el).getAttribute('role')).toBe('separator');
    expect(base(el).hasAttribute('aria-orientation')).toBe(false);
    expect(await ariaSnapshot(el)).toContain('separator');
    const line = el.shadowRoot!.querySelector<HTMLElement>('[part="line"]')!;
    expect(getComputedStyle(line).borderTopWidth).toBe('1px');
    await expectNoAxeViolations(el);
  });

  it('exposes vertical orientation', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="display:flex;block-size:40px">
        <span>A</span><und-divider orientation="vertical"></und-divider><span>B</span>
      </div>`,
    );
    const el = wrapper.querySelector<UndDivider>('und-divider')!;
    expect(base(el).getAttribute('aria-orientation')).toBe('vertical');
    expect(el.getBoundingClientRect().height).toBeGreaterThan(20);
    await expectNoAxeViolations(wrapper);
  });

  it('names a labelled divider by its text', async () => {
    const el = await fixture<UndDivider>(html`<und-divider>or</und-divider>`);
    expect(base(el).getAttribute('aria-label')).toBe('or');
    const label = el.shadowRoot!.querySelector<HTMLElement>('[part="label"]')!;
    expect(getComputedStyle(label).display).not.toBe('none');
    await expectNoAxeViolations(el);
  });

  it('is hidden from assistive technology when decorative', async () => {
    const el = await fixture<UndDivider>(html`<und-divider decorative></und-divider>`);
    expect(base(el).hasAttribute('role')).toBe(false);
    expect(base(el).getAttribute('aria-hidden')).toBe('true');
    expect((await ariaSnapshot(el)).trim()).not.toContain('separator');
  });

  it('uses logical margins (RTL-safe)', async () => {
    const el = await fixture<UndDivider>(
      html`<und-divider orientation="vertical" dir="rtl"></und-divider>`,
    );
    const style = getComputedStyle(el);
    expect(style.marginLeft).toBe(style.marginRight);
  });
});
