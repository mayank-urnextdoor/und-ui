import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/date-range-input.js';
import type { UndCalendar } from '../src/calendar.js';
import type { UndDateRangeInput } from '../src/date-range-input.js';
import { submitForm } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const startOf = (el: UndDateRangeInput): HTMLInputElement => el.input!;
const endOf = (el: UndDateRangeInput): HTMLInputElement => el.endInput!;
const buttonOf = (el: UndDateRangeInput): HTMLButtonElement =>
  el.querySelector<HTMLButtonElement>('.und-date-field__button')!;
const popoverOf = (el: UndDateRangeInput): HTMLElement =>
  el.querySelector<HTMLElement>('.und-date-field__popover')!;
const calendarOf = (el: UndDateRangeInput): UndCalendar =>
  el.querySelector<UndCalendar>('und-calendar')!;
const day = (el: UndDateRangeInput, iso: string): HTMLButtonElement =>
  calendarOf(el).shadowRoot!.querySelector<HTMLButtonElement>(`.day[data-date="${iso}"]`)!;
const errorOf = (el: Element): string =>
  el.querySelector<HTMLElement>('.und-field__error')!.textContent!.replace(/\s+/g, ' ').trim();
const nameOf = (input: HTMLInputElement): string => input.labels?.[0]?.textContent?.trim() ?? '';

describe('und-date-range-input', () => {
  it('renders a labelled group with two named inputs and one calendar button', async () => {
    const el = await fixture<UndDateRangeInput>(
      html`<und-date-range-input
        label="Stay"
        description="Check-in and check-out."
        locale="en-IN"
      ></und-date-range-input>`,
    );
    const group = el.querySelector('[role="group"]')!;
    expect(document.getElementById(group.getAttribute('aria-labelledby')!)!.textContent).toContain(
      'Stay',
    );
    expect(nameOf(startOf(el))).toBe('Start date');
    expect(nameOf(endOf(el))).toBe('End date');
    // An empty, unfocused range reads as one prompt; editing shows the format.
    expect(startOf(el).placeholder).toBe('Select date range');
    expect(el.querySelector('[role="group"]')!.hasAttribute('data-compact')).toBe(true);
    startOf(el).focus();
    expect(startOf(el).placeholder).toBe('dd/mm/yyyy');
    expect(el.querySelector('[role="group"]')!.hasAttribute('data-compact')).toBe(false);
    expect(endOf(el).getAttribute('aria-describedby')).toBe(
      startOf(el).getAttribute('aria-describedby'),
    );
    expect(buttonOf(el).getAttribute('aria-label')).toBe('Stay');
    expectNoBrokenIdRefs(el);
  });

  it('parses both inputs, formats on blur and fires und-change when complete', async () => {
    const el = await fixture<UndDateRangeInput>(
      html`<und-date-range-input label="Stay" locale="en-IN"></und-date-range-input>`,
    );
    const changes: unknown[] = [];
    el.addEventListener('und-change', (event) => changes.push((event as CustomEvent).detail));
    await userEvent.type(startOf(el), '10/01/2027');
    await userEvent.tab();
    expect(changes).toEqual([]);
    await userEvent.type(endOf(el), '15012027');
    await userEvent.tab();
    expect(el.start).toBe('2027-01-10');
    expect(el.end).toBe('2027-01-15');
    expect(endOf(el).value).toBe('15/01/2027');
    expect(changes).toEqual([{ start: '2027-01-10', end: '2027-01-15' }]);
  });

  it('rejects an end before the start and clears when fixed', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-date-range-input
          label="Stay"
          name="stay"
          locale="en-IN"
          start="2027-01-10"
          end="2027-01-05"
        ></und-date-range-input>
      </form>`,
    );
    const el = form.querySelector<UndDateRangeInput>('und-date-range-input')!;
    await el.updateComplete;
    expect(endOf(el).validationMessage).toBe('The end date must not be before the start date.');
    form.requestSubmit();
    await vi.waitFor(() => expect(errorOf(el)).toContain('must not be before the start date'));
    await userEvent.click(startOf(el));
    await userEvent.clear(endOf(el));
    await userEvent.type(endOf(el), '20/01/2027');
    await vi.waitFor(() => expect(endOf(el).validity.valid).toBe(true));
    await vi.waitFor(() =>
      expect(el.querySelector('.und-field__error')!.hasAttribute('hidden')).toBe(true),
    );
  });

  it('applies min and max to both inputs', async () => {
    const el = await fixture<UndDateRangeInput>(
      html`<und-date-range-input
        label="Stay"
        locale="en-IN"
        min="2027-01-10"
        max="2027-01-20"
      ></und-date-range-input>`,
    );
    await userEvent.type(startOf(el), '05/01/2027');
    await userEvent.type(endOf(el), '25/01/2027');
    expect(startOf(el).validationMessage).toContain('on or after');
    expect(endOf(el).validationMessage).toContain('on or before');
  });

  it('submits name-start and name-end and resets', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-date-range-input
          label="Stay"
          name="stay"
          locale="en-IN"
          start="2027-01-10"
          end="2027-01-15"
        ></und-date-range-input>
      </form>`,
    );
    const el = form.querySelector<UndDateRangeInput>('und-date-range-input')!;
    const data = submitForm(form)!;
    expect(data.get('stay-start')).toBe('2027-01-10');
    expect(data.get('stay-end')).toBe('2027-01-15');
    expect(data.has('stay')).toBe(false);
    await userEvent.click(startOf(el));
    await userEvent.clear(endOf(el));
    await userEvent.type(endOf(el), '20/01/2027');
    expect(submitForm(form)!.get('stay-end')).toBe('2027-01-20');
    form.reset();
    await el.updateComplete;
    expect(el.end).toBe('2027-01-15');
    expect(endOf(el).value).toBe('15/01/2027');
  });

  it('chooses a range in the calendar: start, then end, then closes with focus back on the button', async () => {
    const el = await fixture<UndDateRangeInput>(
      html`<und-date-range-input label="Stay" locale="en-US"></und-date-range-input>`,
    );
    el.openCalendar();
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(true));
    const calendar = calendarOf(el);
    await calendar.updateComplete;
    expect(calendar.mode).toBe('range');
    expect(calendar.months).toBe(2);
    const first = calendar.shadowRoot!.querySelector<HTMLButtonElement>('.day[tabindex="0"]')!;
    const start = first.dataset.date!;
    first.click();
    await vi.waitFor(() => expect(el.start).toBe(start));
    expect(popoverOf(el).matches(':popover-open')).toBe(true);
    const target = day(el, `${start.slice(0, 8)}28`);
    target.click();
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(false));
    expect(el.end).toBe(target.dataset.date);
    expect(startOf(el).value).not.toBe('');
    expect(document.activeElement).toBe(buttonOf(el));
  });

  it('uses presets from the slot', async () => {
    const el = await fixture<UndDateRangeInput>(
      html`<und-date-range-input label="Report" locale="en-IN">
        <button type="button" slot="presets" data-start="2027-01-01" data-end="2027-01-07">
          First week
        </button>
      </und-date-range-input>`,
    );
    el.openCalendar();
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(true));
    const preset = popoverOf(el).querySelector<HTMLButtonElement>(
      '.und-date-field__presets button',
    )!;
    expect(preset.textContent!.trim()).toBe('First week');
    preset.click();
    await vi.waitFor(() => expect(el.start).toBe('2027-01-01'));
    expect(el.end).toBe('2027-01-07');
    // Not being edited, the range reads as one summary.
    expect(startOf(el).value).toBe('1 Jan 2027 – 7 Jan 2027');
    expect(popoverOf(el).matches(':popover-open')).toBe(false);
  });

  it('has no axe violations, open or closed, in Hindi and right-to-left', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="background:#fff;color:#111">
        <und-date-range-input label="Stay" locale="hi-IN" start="2027-01-10" end="2027-01-15">
        </und-date-range-input>
        <und-date-range-input label="Disabled" disabled></und-date-range-input>
        <und-date-range-input label="Invalid" error="Pick dates" required></und-date-range-input>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
    const el = wrapper.querySelector<UndDateRangeInput>('und-date-range-input')!;
    el.openCalendar();
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(true));
    await calendarOf(el).updateComplete;
    await expectNoAxeViolations(wrapper);
  });
});
