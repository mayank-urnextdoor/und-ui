import {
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
import '../src/number-input.js';
import type { UndNumberInput } from '../src/number-input.js';
import { formatNumber, parseNumber } from '../src/components/number-input/number-format.js';
import { submitForm, systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const inputOf = (el: UndNumberInput): HTMLInputElement =>
  el.querySelector('.und-number-input__input')!;

/** A form holding one number input built from `attrs` (a string of attributes) before it connects. */
async function mount(attrs = ''): Promise<HTMLFormElement> {
  const form = await fixture<HTMLFormElement>(html`<form></form>`);
  form.addEventListener('submit', (event) => event.preventDefault());
  const el = document.createElement('und-number-input');
  el.setAttribute('name', 'qty');
  el.setAttribute('label', 'Quantity');
  el.setAttribute('description', 'How many?');
  for (const [, key, value] of attrs.matchAll(/([\w-]+)(?:="([^"]*)")?/g)) {
    el.setAttribute(key!, value ?? '');
  }
  form.append(el);
  return form;
}

describe('number format helpers', () => {
  const base = {
    locale: 'en-IN',
    currency: undefined,
    minimumFractionDigits: undefined,
    maximumFractionDigits: 3,
    grouping: true,
  };

  it('groups the Indian way and reads it back', () => {
    expect(formatNumber(1234567.5, base)).toBe('12,34,567.5');
    expect(parseNumber('12,34,567.5', base)).toBe(1234567.5);
  });

  it('reads German separators and Devanagari digits', () => {
    const de = { ...base, locale: 'de-DE' };
    expect(formatNumber(1234.5, de)).toBe('1.234,5');
    expect(parseNumber('1.234,5', de)).toBe(1234.5);
    const hi = { ...base, locale: 'hi-IN-u-nu-deva' };
    expect(formatNumber(1250, hi)).toBe('१,२५०');
    expect(parseNumber('१,२५०', hi)).toBe(1250);
    expect(parseNumber('abc', base)).toBeNaN();
    expect(parseNumber('', base)).toBeNull();
    expect(parseNumber('-3.5', base)).toBe(-3.5);
  });

  it('formats and reads currency', () => {
    const inr = { ...base, currency: 'INR', maximumFractionDigits: undefined };
    const text = formatNumber(1234.5, inr);
    expect(text).toContain('1,234.50');
    expect(parseNumber(text, inr)).toBe(1234.5);
  });
});

describe('und-number-input', () => {
  it('is a labelled spinbutton on a native text input with a hidden numeric value', async () => {
    const form = await mount('value="3" min="1" max="10"');
    const el = form.querySelector<UndNumberInput>('und-number-input')!;
    await el.updateComplete;
    const input = inputOf(el);
    expect(input.type).toBe('text');
    expect(input.inputMode).toBe('decimal');
    expect(input.getAttribute('role')).toBe('spinbutton');
    expect(input.getAttribute('aria-valuenow')).toBe('3');
    expect(input.getAttribute('aria-valuemin')).toBe('1');
    expect(input.getAttribute('aria-valuemax')).toBe('10');
    expect(input.labels?.[0]?.textContent).toBe('Quantity');
    expect(input.hasAttribute('name')).toBe(false);
    await expectRoleAndName(el, 'spinbutton', 'Quantity');
    expectNoBrokenIdRefs(el);
    expect(submitForm(form)?.get('qty')).toBe('3');
  });

  it('steps with the arrow, page, home and end keys within min and max', async () => {
    const onChange = vi.fn();
    const form = await mount('value="5" min="0" max="20" step="2" large-step="10"');
    const el = form.querySelector<UndNumberInput>('und-number-input')!;
    el.addEventListener('change', onChange);
    await el.updateComplete;
    inputOf(el).focus();
    await userEvent.keyboard('{ArrowUp}');
    expect(el.value).toBe(7);
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    expect(el.value).toBe(3);
    await userEvent.keyboard('{PageUp}');
    expect(el.value).toBe(13);
    await userEvent.keyboard('{PageUp}');
    expect(el.value).toBe(20);
    await userEvent.keyboard('{Home}');
    expect(el.value).toBe(0);
    await userEvent.keyboard('{End}');
    expect(el.value).toBe(20);
    await userEvent.keyboard('{PageDown}{PageDown}{PageDown}');
    expect(el.value).toBe(0);
    expect(onChange).toHaveBeenCalled();
    expect(inputOf(el).getAttribute('aria-valuenow')).toBe('0');
  });

  it('avoids floating point drift when stepping by decimals', async () => {
    const form = await mount('value="0.1" step="0.1"');
    const el = form.querySelector<UndNumberInput>('und-number-input')!;
    await el.updateComplete;
    el.stepUp(2);
    expect(el.value).toBe(0.3);
  });

  it('formats with Indian grouping and submits the plain number', async () => {
    const form = await mount('locale="en-IN" value="1234567.5"');
    const el = form.querySelector<UndNumberInput>('und-number-input')!;
    await el.updateComplete;
    expect(inputOf(el).value).toBe('12,34,567.5');
    expect(inputOf(el).getAttribute('aria-valuetext')).toBe('12,34,567.5');
    expect(submitForm(form)?.get('qty')).toBe('1234567.5');
  });

  it('reads typed text on commit, clamps it and reformats', async () => {
    const form = await mount('locale="en-IN" min="0" max="5000000"');
    const el = form.querySelector<UndNumberInput>('und-number-input')!;
    await el.updateComplete;
    const input = inputOf(el);
    input.focus();
    await userEvent.fill(input, '9876543');
    await userEvent.keyboard('{Tab}');
    expect(el.value).toBe(5000000);
    expect(input.value).toBe('50,00,000');
    input.focus();
    await userEvent.fill(input, '12,500');
    await userEvent.keyboard('{Enter}');
    expect(el.value).toBe(12500);
    expect(submitForm(form)?.get('qty')).toBe('12500');
  });

  it('keeps value current while typing, so form libraries read it on every input event', async () => {
    const seen: (number | null)[] = [];
    const form = await mount('locale="en-IN"');
    const el = form.querySelector<UndNumberInput>('und-number-input')!;
    el.addEventListener('input', () => seen.push(el.value));
    await el.updateComplete;
    const input = inputOf(el);
    input.focus();
    await userEvent.keyboard('1234');
    expect(seen.at(-1)).toBe(1234);
    // The text is not reformatted until the value is committed.
    expect(input.value).toBe('1234');
    await userEvent.keyboard('{Tab}');
    expect(input.value).toBe('1,234');
    expect(el.value).toBe(1234);
  });

  it('flags text that is not a number and clears it when fixed', async () => {
    const form = await mount();
    const el = form.querySelector<UndNumberInput>('und-number-input')!;
    await el.updateComplete;
    const input = inputOf(el);
    input.focus();
    await userEvent.fill(input, 'twelve');
    await userEvent.keyboard('{Tab}');
    await el.updateComplete;
    expect(input.validity.valid).toBe(false);
    expect(input.validationMessage).toBe('Enter a valid number.');
    expect(form.checkValidity()).toBe(false);
    await el.updateComplete;
    expect(el.querySelector('.und-field__error')?.textContent).toContain('Enter a valid number.');
    input.focus();
    await userEvent.fill(input, '12');
    await userEvent.keyboard('{Tab}');
    await el.updateComplete;
    expect(input.validity.valid).toBe(true);
    expect(el.value).toBe(12);
  });

  it('has stepper buttons that are out of the tab order and respect the limits', async () => {
    const form = await mount('value="1" min="1" max="2"');
    const el = form.querySelector<UndNumberInput>('und-number-input')!;
    await el.updateComplete;
    const [decrease, increase] = [
      ...el.querySelectorAll<HTMLButtonElement>('button.und-number-input__button'),
    ];
    expect(decrease!.tabIndex).toBe(-1);
    expect(decrease!.getAttribute('aria-label')).toBe('Decrease Quantity');
    expect(increase!.getAttribute('aria-label')).toBe('Increase Quantity');
    expect(decrease!.disabled).toBe(true);
    await userEvent.click(increase!);
    expect(el.value).toBe(2);
    await el.updateComplete;
    expect(increase!.disabled).toBe(true);
    expect(decrease!.disabled).toBe(false);
  });

  it('restores the default on form reset and respects disabled and readonly', async () => {
    const form = await mount('value="4"');
    const el = form.querySelector<UndNumberInput>('und-number-input')!;
    await el.updateComplete;
    el.stepUp();
    expect(el.value).toBe(5);
    form.reset();
    await el.updateComplete;
    expect(el.value).toBe(4);
    expect(inputOf(el).value).toBe('4');
    el.readOnly = true;
    await el.updateComplete;
    el.stepUp();
    expect(el.value).toBe(4);
    el.readOnly = false;
    el.disabled = true;
    await el.updateComplete;
    expect(submitForm(form)?.has('qty')).toBe(false);
  });

  it('shows an error through label, description and aria-invalid like the text field', async () => {
    const form = await mount('error="Quantity is too high" required');
    const el = form.querySelector<UndNumberInput>('und-number-input')!;
    await el.updateComplete;
    const input = inputOf(el);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(el.querySelector('.und-field__indicator')?.textContent).toBe('Required');
    const describedBy = input.getAttribute('aria-describedby')!;
    expect(describedBy.split(' ').length).toBe(2);
    expectNoBrokenIdRefs(el);
  });

  it('reads Hindi digits, mirrors layout in RTL and has no axe violations', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="background:#fff;color:#111">
        <und-number-input label="मात्रा" locale="hi-IN-u-nu-deva" value="1250"></und-number-input>
        <und-number-input label="Plain" value="2"></und-number-input>
      </div>`,
    );
    const [hindi] = [...wrapper.querySelectorAll<UndNumberInput>('und-number-input')];
    await hindi!.updateComplete;
    expect(inputOf(hindi!).value).toBe('१,२५०');
    await userEvent.fill(inputOf(hindi!), '२०००');
    await userEvent.keyboard('{Tab}');
    expect(hindi!.value).toBe(2000);
    await expectNoAxeViolations(wrapper);
  });

  it('honours reduced motion, forced colors and 320 px width', async () => {
    const form = await mount('value="1"');
    form.style.inlineSize = '320px';
    const el = form.querySelector<UndNumberInput>('und-number-input')!;
    await el.updateComplete;
    expect(el.getBoundingClientRect().width).toBeLessThanOrEqual(320);
    await emulateMedia({ reducedMotion: 'reduce' });
    const button = el.querySelector<HTMLButtonElement>('button')!;
    await vi.waitFor(() => expect(getComputedStyle(button).transitionDuration).toBe('0s'));
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      const box = el.querySelector('.und-text-field')!;
      expect(getComputedStyle(box).borderTopColor).toBe(systemColor('CanvasText'));
    }
  });

  it('clearable shows a clear button while there is a value, and clearing empties it', async () => {
    const form = await mount('value="75" clearable');
    const el = form.querySelector<UndNumberInput>('und-number-input')!;
    await el.updateComplete;
    const clear = el.querySelector<HTMLButtonElement>('.und-text-field__clear')!;
    expect(clear.hidden).toBe(false);
    expect(clear.getAttribute('aria-label')).toBe('Clear');
    let cleared = 0;
    el.addEventListener('und-clear', () => cleared++);
    await userEvent.click(clear);
    await el.updateComplete;
    expect(el.value).toBeNull();
    expect(inputOf(el).value).toBe('');
    expect(cleared).toBe(1);
    expect(clear.hidden).toBe(true);
  });
});
