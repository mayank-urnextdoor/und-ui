import {
  accessibleDescription,
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/button.js';
import '../src/input-group.js';
import type { UndInputGroup } from '../src/input-group.js';
import { submitForm, systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const site = () =>
  fixture<HTMLFormElement>(
    html`<form>
      <und-input-group label="Website" name="site" description="Your public address">
        <span slot="prefix">https://</span>
        <span slot="suffix">.in</span>
      </und-input-group>
    </form>`,
  );

describe('und-input-group', () => {
  it('labels the input and references text add-ons as description, not as the name', async () => {
    const form = await site();
    const el = form.querySelector<UndInputGroup>('und-input-group')!;
    await el.updateComplete;
    const input = el.input!;
    await expectRoleAndName(el, 'textbox', 'Website');
    const describedBy = input.getAttribute('aria-describedby')!.split(' ');
    expect(describedBy.length).toBe(3);
    const text = describedBy.map((id) => document.getElementById(id)?.textContent);
    expect(text).toContain('https://');
    expect(text).toContain('.in');
    expect(text).toContain('Your public address');
    expect(await accessibleDescription(input)).toContain('https://');
    expectNoBrokenIdRefs(el);
    await expectNoAxeViolations(form);
  });

  it('lays the add-ons out around the field box with joined corners', async () => {
    const form = await site();
    const el = form.querySelector<UndInputGroup>('und-input-group')!;
    await el.updateComplete;
    const row = el.querySelector<HTMLElement>('.und-input-group')!;
    const [prefix, box, suffix] = [...row.children] as HTMLElement[];
    expect(prefix!.textContent).toBe('https://');
    expect(box!.classList.contains('und-text-field')).toBe(true);
    expect(suffix!.textContent).toBe('.in');
    expect(prefix!.getBoundingClientRect().right).toBeLessThanOrEqual(
      box!.getBoundingClientRect().left + 1,
    );
    expect(getComputedStyle(box!).borderStartStartRadius).toBe('0px');
    expect(getComputedStyle(prefix!).borderStartStartRadius).not.toBe('0px');
    expect(getComputedStyle(prefix!).borderStartEndRadius).toBe('0px');
    expect(getComputedStyle(suffix!).borderEndEndRadius).not.toBe('0px');
    expect(prefix!.getBoundingClientRect().height).toBeCloseTo(
      box!.getBoundingClientRect().height,
      0,
    );
  });

  it('submits the typed value and validates like a text field', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-input-group label="Amount" name="amount" required>
          <span slot="prefix">₹</span>
        </und-input-group>
      </form>`,
    );
    const el = form.querySelector<UndInputGroup>('und-input-group')!;
    await el.updateComplete;
    expect(form.checkValidity()).toBe(false);
    await userEvent.fill(el.input!, '250');
    expect(submitForm(form)?.get('amount')).toBe('250');
    el.error = 'Too low';
    await el.updateComplete;
    expect(el.input!.getAttribute('aria-invalid')).toBe('true');
    expect(el.querySelector('.und-field__error')?.textContent).toContain('Too low');
  });

  it('wraps button add-ons flush with the field and keeps their own name', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-input-group label="Invite link" name="link" value="https://und.example/x">
          <und-button slot="suffix" variant="outline" tone="neutral" type="button">Copy</und-button>
        </und-input-group>
      </form>`,
    );
    const el = form.querySelector<UndInputGroup>('und-input-group')!;
    await el.updateComplete;
    const addon = el.querySelector<HTMLElement>('.und-input-group__addon--action')!;
    expect(addon.querySelector('und-button')).not.toBeNull();
    await expectRoleAndName(el, 'button', 'Copy');
    // The button is not a description of the input.
    expect(el.input!.getAttribute('aria-describedby') ?? '').not.toMatch(/addon/);
    el.input!.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(addon.querySelector('und-button'));
    await expectNoAxeViolations(form);
  });

  it('mirrors in RTL, and honours forced colors', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="inline-size: 320px; background:#fff; color:#111">
        <und-input-group label="राशि">
          <span slot="prefix">₹</span>
          <span slot="suffix">प्रति माह</span>
        </und-input-group>
      </div>`,
    );
    const el = wrapper.querySelector<UndInputGroup>('und-input-group')!;
    await el.updateComplete;
    const row = el.querySelector<HTMLElement>('.und-input-group')!;
    const [prefix, , suffix] = [...row.children] as HTMLElement[];
    expect(prefix!.getBoundingClientRect().left).toBeGreaterThan(
      suffix!.getBoundingClientRect().left,
    );
    expect(row.getBoundingClientRect().right).toBeLessThanOrEqual(
      wrapper.getBoundingClientRect().right + 1,
    );
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(prefix!).borderTopColor).toBe(systemColor('CanvasText'));
    }
    await expectNoAxeViolations(wrapper);
  });
});
