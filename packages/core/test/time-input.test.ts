import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/time-input.js';
import type { UndTimeInput } from '../src/time-input.js';
import { submitForm } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const inputOf = (el: UndTimeInput): HTMLInputElement =>
  el.querySelector<HTMLInputElement>('input.und-text-field__input')!;
const errorOf = (el: Element): string =>
  el.querySelector<HTMLElement>('.und-field__error')!.textContent!.replace(/\s+/g, ' ').trim();

describe('und-time-input', () => {
  it('renders one native text input with a label and a format hint', async () => {
    const el = await fixture<UndTimeInput>(
      html`<und-time-input label="Start time" locale="en-IN"></und-time-input>`,
    );
    const input = inputOf(el);
    expect(input.type).toBe('text');
    expect(input.placeholder).toMatch(/^hh:mm am$/i);
    expect(input.labels?.[0]?.textContent).toContain('Start time');
    const hint = input
      .getAttribute('aria-describedby')!
      .split(' ')
      .map((id) => document.getElementById(id)?.textContent?.trim());
    expect(hint.join(' ')).toMatch(/Format: hh:mm am/i);
    await expectRoleAndName(el, 'textbox', 'Start time');
    expectNoBrokenIdRefs(el);
  });

  it('shows a 12-hour clock for en-IN and a 24-hour clock for German, and honours hour-cycle', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-time-input label="A" locale="en-IN" value="14:05"></und-time-input>
        <und-time-input label="B" locale="de" value="14:05"></und-time-input>
        <und-time-input label="C" locale="en-IN" hour-cycle="24" value="14:05"></und-time-input>
        <und-time-input label="D" locale="de" hour-cycle="12" value="00:30"></und-time-input>
      </div>`,
    );
    const [a, b, c, d] = [...wrapper.querySelectorAll<UndTimeInput>('und-time-input')];
    expect(inputOf(a!).value).toMatch(/^2:05 pm$/i);
    expect(inputOf(b!).value).toBe('14:05');
    expect(inputOf(c!).value).toBe('14:05');
    expect(inputOf(d!).value).toMatch(/^12:30 /);
  });

  it('parses typing, re-formats on blur and fires und-change', async () => {
    const el = await fixture<UndTimeInput>(
      html`<und-time-input label="Time" locale="en-IN"></und-time-input>`,
    );
    const changes: string[] = [];
    el.addEventListener('und-change', (event) => changes.push((event as CustomEvent).detail.value));
    const input = inputOf(el);
    await userEvent.type(input, '2:30 pm');
    expect(el.value).toBe('14:30');
    await userEvent.tab();
    expect(input.value).toMatch(/^2:30 pm$/i);
    expect(changes).toEqual(['14:30']);
    await userEvent.clear(input);
    await userEvent.type(input, '0905');
    await userEvent.tab();
    expect(el.value).toBe('09:05');
    expect(input.value).toMatch(/^9:05 am$/i);
    await userEvent.clear(input);
    await userEvent.type(input, '25:00');
    expect(el.value).toBe('');
    expect(input.validity.customError).toBe(true);
    expect(input.validationMessage).toMatch(/Enter a time such as/);
  });

  it('steps with the arrow and Page keys, snapping to step and clamping to min and max', async () => {
    const el = await fixture<UndTimeInput>(
      html`<und-time-input
        label="Time"
        locale="de"
        value="10:07"
        step="15"
        min="08:00"
        max="18:00"
      ></und-time-input>`,
    );
    inputOf(el).focus();
    await userEvent.keyboard('{ArrowUp}');
    await vi.waitFor(() => expect(el.value).toBe('10:15'));
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await vi.waitFor(() => expect(el.value).toBe('09:45'));
    await userEvent.keyboard('{PageUp}');
    await vi.waitFor(() => expect(el.value).toBe('10:45'));
    await userEvent.keyboard('{PageDown}{PageDown}{PageDown}{PageDown}');
    await vi.waitFor(() => expect(el.value).toBe('08:00'));
    expect(inputOf(el).value).toBe('08:00');
    await userEvent.clear(inputOf(el));
    await userEvent.keyboard('{ArrowUp}');
    await vi.waitFor(() => expect(el.value).toBe('08:00'));
  });

  it('validates min and max with messages', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-time-input
          label="Time"
          name="t"
          locale="de"
          min="09:00"
          max="17:00"
          required
        ></und-time-input>
      </form>`,
    );
    const el = form.querySelector<UndTimeInput>('und-time-input')!;
    await userEvent.type(inputOf(el), '8:00');
    form.requestSubmit();
    await vi.waitFor(() => expect(errorOf(el)).toContain('Enter a time at or after 09:00.'));
    await userEvent.clear(inputOf(el));
    await userEvent.type(inputOf(el), '18:30');
    await vi.waitFor(() => expect(errorOf(el)).toContain('Enter a time at or before 17:00.'));
    await userEvent.clear(inputOf(el));
    await userEvent.type(inputOf(el), '12:00');
    await vi.waitFor(() => expect(inputOf(el).validity.valid).toBe(true));
  });

  it('submits HH:MM and resets to the default', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-time-input label="Time" name="at" locale="en-IN" value="09:30"></und-time-input>
      </form>`,
    );
    const el = form.querySelector<UndTimeInput>('und-time-input')!;
    expect(submitForm(form)?.getAll('at')).toEqual(['09:30']);
    await userEvent.clear(inputOf(el));
    await userEvent.type(inputOf(el), '6 pm');
    expect(submitForm(form)?.getAll('at')).toEqual(['18:00']);
    form.reset();
    await el.updateComplete;
    expect(el.value).toBe('09:30');
    expect(inputOf(el).value).toMatch(/^9:30 am$/i);
  });

  it('renders Hindi locale text, in right-to-left too, with no axe violations', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="background:#fff;color:#111">
        <und-time-input label="समय" locale="hi-IN" value="14:30"></und-time-input>
        <und-time-input label="Disabled" disabled value="10:00"></und-time-input>
        <und-time-input label="Invalid" error="Pick a time"></und-time-input>
        <und-time-input label="Small" size="sm" description="Help" required></und-time-input>
      </div>`,
    );
    const hindi = wrapper.querySelector<UndTimeInput>('und-time-input')!;
    expect(inputOf(hindi).value).toMatch(/^2:30 /);
    await expectNoAxeViolations(wrapper);
  });
});
