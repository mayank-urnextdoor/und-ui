import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/banner.js';
import type { BannerTone, UndBanner } from '../src/banner.js';
import { UndBanner as BannerClass } from '../src/banner.js';

afterEach(cleanupFixtures);

const tones: BannerTone[] = ['info', 'success', 'warning', 'danger', 'neutral'];
const dismissButton = (el: UndBanner): HTMLButtonElement =>
  el.shadowRoot!.querySelector('[part="dismiss"]')!;

describe('und-banner', () => {
  it('is static (no role) by default and its icon is decorative', async () => {
    const el = await fixture<UndBanner>(html`<und-banner>Maintenance on Sunday.</und-banner>`);
    expect(el.hasAttribute('role')).toBe(false);
    expect(await ariaSnapshot(el)).not.toMatch(/- (status|alert|region)/);
    expect(el.shadowRoot!.querySelector('[part="icon"] svg')!.getAttribute('aria-hidden')).toBe(
      'true',
    );
  });

  it('maps live to status and alert, and a label to a named region', async () => {
    const el = await fixture<UndBanner>(html`<und-banner live="polite">Back online</und-banner>`);
    expect(await ariaSnapshot(el)).toMatch(/- status/);
    el.live = 'assertive';
    await el.updateComplete;
    expect(await ariaSnapshot(el)).toMatch(/- alert/);
    el.live = 'off';
    await el.updateComplete;
    expect(el.hasAttribute('role')).toBe(false);

    const region = await fixture<UndBanner>(
      html`<und-banner label="Maintenance notice">Soon</und-banner>`,
    );
    await expectRoleAndName(region, 'region', 'Maintenance notice');
    region.label = undefined;
    await region.updateComplete;
    expect(region.hasAttribute('role')).toBe(false);
    expect(region.hasAttribute('aria-label')).toBe(false);
  });

  it('dismisses with the keyboard through a cancelable und-dismiss', async () => {
    const onDismiss = vi.fn();
    const el = await fixture<UndBanner>(
      html`<und-banner dismissible dismiss-label="Close notice" @und-dismiss=${onDismiss}
        >Hello</und-banner
      >`,
    );
    await expectRoleAndName(el, 'button', 'Close notice');
    expect(document.activeElement).toBe(document.body);
    dismissButton(el).focus();
    await userEvent.keyboard('{Enter}');
    expect(onDismiss.mock.calls[0]![0].detail).toEqual({ reason: 'button' });
    expect(el.hidden).toBe(true);
    expect(getComputedStyle(el).display).toBe('none');
  });

  it('stays when und-dismiss is canceled', async () => {
    const el = await fixture<UndBanner>(
      html`<und-banner dismissible @und-dismiss=${(e: Event) => e.preventDefault()}
        >Hello</und-banner
      >`,
    );
    dismissButton(el).focus();
    await userEvent.keyboard('{ }');
    expect(el.hidden).toBe(false);
  });

  it('shows actions and sticks to the top when sticky', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="block-size:100px;overflow:auto">
        <und-banner sticky>Update available<a slot="actions" href="#u">Update</a></und-banner>
        <div style="block-size:600px"></div>
      </div>`,
    );
    const el = wrapper.querySelector<UndBanner>('und-banner')!;
    await vi.waitFor(() =>
      expect(getComputedStyle(el.shadowRoot!.querySelector('.actions')!).display).not.toBe('none'),
    );
    expect(getComputedStyle(el).position).toBe('sticky');
    wrapper.scrollTop = 300;
    await new Promise((r) => setTimeout(r, 50));
    expect(Math.round(el.getBoundingClientRect().top - wrapper.getBoundingClientRect().top)).toBe(
      0,
    );
  });

  it('spans the full width, square, in every tone, with no axe violations', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        ${tones.map(
          (tone) =>
            html`<und-banner tone=${tone} dismissible
              >Message for ${tone}.<a slot="actions" href="#x">Details</a></und-banner
            >`,
        )}
      </div>`,
    );
    const first = wrapper.querySelector<UndBanner>('und-banner')!;
    const bar = first.shadowRoot!.querySelector('.banner')!;
    expect(bar.getBoundingClientRect().width).toBe(wrapper.getBoundingClientRect().width);
    expect(getComputedStyle(bar).borderTopLeftRadius).toBe('0px');
    await expectNoAxeViolations(wrapper);
  });

  it('reflows at 320 px, in RTL and with Hindi text', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" lang="hi" style="inline-size:320px">
        <und-banner dismissible tone="warning"
          >सोमवार को रखरखाव के कारण सेवा कुछ समय के लिए बंद रहेगी।<a slot="actions" href="#s"
            >स्थिति देखें</a
          ></und-banner
        >
      </div>`,
    );
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(wrapper.clientWidth);
    const bar = wrapper.querySelector('und-banner')!.shadowRoot!.querySelector('.banner')!;
    const style = getComputedStyle(bar);
    expect(parseFloat(style.lineHeight) / parseFloat(style.fontSize)).toBeGreaterThanOrEqual(1.7);
    await expectNoAxeViolations(wrapper);
  });

  it('defines forced-colors and coarse-pointer styles', () => {
    const text = BannerClass.styles.toString();
    expect(text).toContain('@media (forced-colors: active)');
    expect(text).toContain('@media (pointer: coarse)');
  });
});
