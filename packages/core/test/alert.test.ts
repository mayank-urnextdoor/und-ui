import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/alert.js';
import type { AlertTone, UndAlert } from '../src/alert.js';
import { alertStyles } from '../src/components/alert/alert.styles.js';

afterEach(cleanupFixtures);

const tones: AlertTone[] = ['info', 'success', 'warning', 'danger', 'neutral'];
const dismissButton = (el: UndAlert): HTMLButtonElement =>
  el.shadowRoot!.querySelector('[part="dismiss"]')!;

describe('und-alert', () => {
  it('renders static content with no live role by default', async () => {
    const el = await fixture<UndAlert>(
      html`<und-alert><span slot="title">Saved</span>Your profile was updated.</und-alert>`,
    );
    expect(el.tone).toBe('info');
    expect(el.live).toBe('off');
    expect(el.getAttribute('tone')).toBe('info');
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).not.toMatch(/- (status|alert)/);
    expect(snapshot).toContain('Your profile was updated.');
    // The tone icon is decorative.
    const svg = el.shadowRoot!.querySelector('[part="icon"] svg')!;
    expect(svg.getAttribute('aria-hidden')).toBe('true');
  });

  it('exposes role status for live="polite" and alert for live="assertive"', async () => {
    const el = await fixture<UndAlert>(html`<und-alert live="polite">Uploaded</und-alert>`);
    expect(await ariaSnapshot(el)).toMatch(/- status/);
    el.live = 'assertive';
    await el.updateComplete;
    expect(await ariaSnapshot(el)).toMatch(/- alert/);
    el.live = 'off';
    await el.updateComplete;
    expect(await ariaSnapshot(el)).not.toMatch(/- (status|alert)/);
  });

  it('has no axe violations in any tone', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        ${tones.map(
          (tone) =>
            html`<und-alert tone=${tone} dismissible
              ><strong slot="title">${tone}</strong>Message for ${tone}.
              <a slot="actions" href="#x">Details</a></und-alert
            >`,
        )}
        <und-alert live="assertive" tone="danger">Payment failed.</und-alert>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('dismisses with the keyboard, firing a cancelable und-dismiss', async () => {
    const onDismiss = vi.fn();
    const el = await fixture<UndAlert>(
      html`<und-alert dismissible dismiss-label="Close message" @und-dismiss=${onDismiss}
        >Hello</und-alert
      >`,
    );
    await expectRoleAndName(el, 'button', 'Close message');
    // Rendering must not steal focus.
    expect(document.activeElement).toBe(document.body);
    dismissButton(el).focus();
    await userEvent.keyboard('{Enter}');
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(onDismiss.mock.calls[0]![0].detail).toEqual({ reason: 'button' });
    expect(el.hidden).toBe(true);
    expect(getComputedStyle(el).display).toBe('none');
  });

  it('stays visible when und-dismiss is canceled (Space key)', async () => {
    const el = await fixture<UndAlert>(
      html`<und-alert dismissible @und-dismiss=${(e: Event) => e.preventDefault()}
        >Hello</und-alert
      >`,
    );
    dismissButton(el).focus();
    await userEvent.keyboard('{ }');
    expect(el.hidden).toBe(false);
  });

  it('renders no dismiss button unless dismissible', async () => {
    const el = await fixture<UndAlert>(html`<und-alert>Hi</und-alert>`);
    expect(el.shadowRoot!.querySelector('button')).toBeNull();
  });

  it('uses the slotted icon instead of the default one', async () => {
    const el = await fixture<UndAlert>(
      html`<und-alert><span slot="icon" aria-hidden="true">★</span>Starred</und-alert>`,
    );
    const slot = el.shadowRoot!.querySelector<HTMLSlotElement>('slot[name="icon"]')!;
    expect(slot.assignedElements()).toHaveLength(1);
  });

  it('mirrors the accent border in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="--und-alert-accent-width: 4px">
        <und-alert tone="warning">تنبيه</und-alert>
      </div>`,
    );
    const base = wrapper.querySelector('und-alert')!.shadowRoot!.querySelector('.alert')!;
    const style = getComputedStyle(base);
    expect(style.borderRightWidth).toBe('4px');
    expect(style.borderLeftWidth).toBe('0px');
  });

  it('defines forced-colors and coarse-pointer styles', () => {
    const text = alertStyles.cssText;
    expect(text).toContain('@media (forced-colors: active)');
    expect(text).toContain('@media (pointer: coarse)');
  });

  it('keeps every ID reference inside its own tree', async () => {
    const el = await fixture<UndAlert>(html`<und-alert dismissible live="polite">Hi</und-alert>`);
    expectNoBrokenIdRefs(el);
  });
});
