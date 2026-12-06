import {
  ariaSnapshot,
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/switch.js';
import type { UndSwitch } from '../src/switch.js';
import { submitForm, systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const inputOf = (el: UndSwitch): HTMLInputElement => el.querySelector('input')!;

describe('und-switch', () => {
  it('exposes role switch with its label and checked state', async () => {
    const el = await fixture<UndSwitch>(html`<und-switch label="Wi-Fi" checked></und-switch>`);
    expect(inputOf(el).getAttribute('role')).toBe('switch');
    await expectRoleAndName(el, 'switch', 'Wi-Fi');
    expect(await ariaSnapshot(el)).toMatch(/switch "Wi-Fi" \[checked\]/);
    expectNoBrokenIdRefs(el);
  });

  it('toggles with Space and Enter, and Enter never submits the form', async () => {
    const onSubmit = vi.fn((event: Event) => event.preventDefault());
    const form = await fixture<HTMLFormElement>(
      html`<form @submit=${onSubmit}>
        <und-switch label="Dark mode" name="dark"></und-switch>
        <button type="submit">Save</button>
      </form>`,
    );
    const el = form.querySelector<UndSwitch>('und-switch')!;
    inputOf(el).focus();
    await userEvent.keyboard('{ }');
    expect(el.checked).toBe(true);
    await userEvent.keyboard('{Enter}');
    expect(el.checked).toBe(false);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits when on, validates required and resets', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-switch label="Agree" name="agree" required></und-switch>
      </form>`,
    );
    const el = form.querySelector<UndSwitch>('und-switch')!;
    expect(submitForm(form)).toBeUndefined();
    await el.updateComplete;
    expect(inputOf(el).getAttribute('aria-invalid')).toBe('true');
    await userEvent.click(el.querySelector('label')!);
    expect(submitForm(form)?.get('agree')).toBe('on');
    form.reset();
    await el.updateComplete;
    expect(el.checked).toBe(false);
  });

  it('moves the thumb to the end edge when on, mirrored in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-switch label="LTR" checked></und-switch>
        <und-switch label="RTL" checked dir="rtl"></und-switch>
      </div>`,
    );
    const [ltr, rtl] = [...wrapper.querySelectorAll<UndSwitch>('und-switch')] as [
      UndSwitch,
      UndSwitch,
    ];
    const thumbOf = (el: UndSwitch): DOMRect =>
      el.querySelector('.und-switch__thumb')!.getBoundingClientRect();
    const trackOf = (el: UndSwitch): DOMRect => inputOf(el).getBoundingClientRect();
    await vi.waitFor(() => {
      expect(thumbOf(ltr).left - trackOf(ltr).left).toBeGreaterThanOrEqual(
        trackOf(ltr).width / 2 - 2,
      );
      expect(thumbOf(rtl).right - trackOf(rtl).left).toBeLessThanOrEqual(
        trackOf(rtl).width / 2 + 2,
      );
    });
  });

  it('has no axe violations in its documented states', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        <und-switch label="Off"></und-switch>
        <und-switch label="On" checked description="Applies immediately"></und-switch>
        <und-switch label="Invalid" error="Required"></und-switch>
        <und-switch label="Disabled" disabled></und-switch>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('honours forced colors and reduced motion', async () => {
    const el = await fixture<UndSwitch>(html`<und-switch label="Media" checked></und-switch>`);
    const thumb = el.querySelector('.und-switch__thumb')!;
    await emulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() => expect(getComputedStyle(thumb).transitionDuration).toBe('0s'));
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(inputOf(el)).backgroundColor).toBe(systemColor('Highlight'));
    }
  });

  it('treats default-checked as the initial state and restores it on reset', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form><und-switch label="Opt in" name="opt" default-checked></und-switch></form>`,
    );
    const el = form.querySelector<UndSwitch>('und-switch')!;
    await el.updateComplete;
    expect(el.checked).toBe(true);
    expect(inputOf(el).checked).toBe(true);
    expect(submitForm(form)?.get('opt')).toBe('on');
    await userEvent.click(el.querySelector('label')!);
    expect(el.checked).toBe(false);
    form.reset();
    await el.updateComplete;
    expect(el.checked).toBe(true);
    expect(inputOf(el).checked).toBe(true);
  });
});
