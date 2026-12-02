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
import '../src/date-time-input.js';
import type { UndDateTimeInput } from '../src/date-time-input.js';
import { submitForm } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const dateOf = (el: UndDateTimeInput): HTMLInputElement => el.dateInput!.input!;
const timeOf = (el: UndDateTimeInput): HTMLInputElement => el.timeInput!.input!;

describe('und-date-time-input', () => {
  it('composes a date input and a time input in a labelled group', async () => {
    const el = await fixture<UndDateTimeInput>(
      html`<und-date-time-input
        label="Appointment"
        description="Local time."
        locale="en-IN"
      ></und-date-time-input>`,
    );
    const group = el.querySelector('[role="group"]')!;
    expect(document.getElementById(group.getAttribute('aria-labelledby')!)!.textContent).toContain(
      'Appointment',
    );
    expect(document.getElementById(group.getAttribute('aria-describedby')!)!.textContent).toBe(
      'Local time.',
    );
    expect(dateOf(el).labels?.[0]?.textContent).toContain('Date');
    expect(timeOf(el).labels?.[0]?.textContent).toContain('Time');
    expectNoBrokenIdRefs(el);
  });

  it('combines the parts into a local date-time value and fires one und-change', async () => {
    const el = await fixture<UndDateTimeInput>(
      html`<und-date-time-input label="At" locale="en-IN"></und-date-time-input>`,
    );
    const changes: string[] = [];
    el.addEventListener('und-change', (event) => changes.push((event as CustomEvent).detail.value));
    await userEvent.type(dateOf(el), '22/11/2033');
    expect(el.value).toBe('');
    await userEvent.type(timeOf(el), '2:30 pm');
    expect(el.value).toBe('2033-11-22T14:30');
    await userEvent.tab();
    expect(changes).toEqual(['2033-11-22T14:30']);
  });

  it('makes the other part required once one is filled', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-date-time-input label="At" name="at" locale="en-IN"></und-date-time-input>
      </form>`,
    );
    const el = form.querySelector<UndDateTimeInput>('und-date-time-input')!;
    expect(timeOf(el).required).toBe(false);
    await userEvent.type(dateOf(el), '22/11/2033');
    expect(timeOf(el).required).toBe(true);
    expect(timeOf(el).validity.valueMissing).toBe(true);
    expect(el.checkValidity()).toBe(false);
    await userEvent.type(timeOf(el), '10:00');
    expect(el.checkValidity()).toBe(true);
  });

  it('submits one YYYY-MM-DDTHH:MM value under name and resets', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-date-time-input
          label="At"
          name="at"
          locale="en-IN"
          value="2027-03-04T09:30"
        ></und-date-time-input>
      </form>`,
    );
    const el = form.querySelector<UndDateTimeInput>('und-date-time-input')!;
    await el.updateComplete;
    expect(dateOf(el).value).toBe('04/03/2027');
    expect(timeOf(el).value).toMatch(/^9:30 am$/i);
    const data = submitForm(form)!;
    expect(data.getAll('at')).toEqual(['2027-03-04T09:30']);
    expect(data.has('date')).toBe(false);
    await userEvent.clear(timeOf(el));
    await userEvent.type(timeOf(el), '6 pm');
    expect(submitForm(form)!.get('at')).toBe('2027-03-04T18:00');
    form.reset();
    await vi.waitFor(() => expect(el.value).toBe('2027-03-04T09:30'));
    await vi.waitFor(() => expect(timeOf(el).value).toMatch(/^9:30 am$/i));
  });

  it('applies the date limits to the date and the time limits on the boundary days only', async () => {
    const el = await fixture<UndDateTimeInput>(
      html`<und-date-time-input
        label="At"
        locale="de"
        min="2027-01-10T09:00"
        max="2027-01-20T17:00"
      ></und-date-time-input>`,
    );
    expect(el.dateInput!.min).toBe('2027-01-10');
    expect(el.dateInput!.max).toBe('2027-01-20');
    await userEvent.type(dateOf(el), '10.01.2027');
    await userEvent.type(timeOf(el), '08:00');
    expect(timeOf(el).validationMessage).toContain('09:00');
    await userEvent.clear(dateOf(el));
    await userEvent.type(dateOf(el), '15.01.2027');
    await vi.waitFor(() => expect(timeOf(el).validity.valid).toBe(true));
  });

  it('writes the value property into both parts and ignores invalid strings', async () => {
    const el = await fixture<UndDateTimeInput>(
      html`<und-date-time-input label="At" locale="de"></und-date-time-input>`,
    );
    el.value = '2028-12-25T18:45';
    await el.updateComplete;
    expect(dateOf(el).value).toBe('25.12.2028');
    expect(timeOf(el).value).toBe('18:45');
    el.value = 'soon';
    await el.updateComplete;
    expect(dateOf(el).value).toBe('');
    expect(timeOf(el).value).toBe('');
  });

  it('disables both parts and shows a group error', async () => {
    const el = await fixture<UndDateTimeInput>(
      html`<und-date-time-input label="At" disabled error="Choose a slot"></und-date-time-input>`,
    );
    expect(dateOf(el).disabled).toBe(true);
    expect(timeOf(el).disabled).toBe(true);
    expect(el.querySelector(':scope > .und-field > .und-field__error')!.textContent).toContain(
      'Choose a slot',
    );
  });

  it('has no axe violations in Hindi and right-to-left', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="background:#fff;color:#111">
        <und-date-time-input
          label="समय"
          description="Help"
          locale="hi-IN"
          value="2027-01-20T14:30"
          required
        ></und-date-time-input>
        <und-date-time-input label="Plain"></und-date-time-input>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
