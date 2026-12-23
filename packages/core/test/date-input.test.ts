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
import '../src/date-input.js';
import '../src/form-field.js';
import type { UndCalendar } from '../src/calendar.js';
import type { UndDateInput } from '../src/date-input.js';
import { submitForm, systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const inputOf = (el: UndDateInput): HTMLInputElement =>
  el.querySelector<HTMLInputElement>('input.und-text-field__input')!;
const buttonOf = (el: UndDateInput): HTMLButtonElement =>
  el.querySelector<HTMLButtonElement>('.und-date-field__button')!;
const popoverOf = (el: UndDateInput): HTMLElement =>
  el.querySelector<HTMLElement>('.und-date-field__popover')!;
const calendarOf = (el: UndDateInput): UndCalendar =>
  el.querySelector<UndCalendar>('und-calendar')!;
const day = (el: UndDateInput, iso: string): HTMLButtonElement =>
  calendarOf(el).shadowRoot!.querySelector<HTMLButtonElement>(`.day[data-date="${iso}"]`)!;
const errorOf = (el: Element): string =>
  el.querySelector<HTMLElement>('.und-field__error')!.textContent!.replace(/\s+/g, ' ').trim();

const mount = (attributes: ReturnType<typeof html>): Promise<UndDateInput> =>
  fixture<UndDateInput>(attributes);

describe('und-date-input', () => {
  it('renders a native input, a labelled calendar button and a hint in the light DOM', async () => {
    const el = await mount(
      html`<und-date-input
        label="Due date"
        description="When the invoice is due."
        locale="en-IN"
      ></und-date-input>`,
    );
    const input = inputOf(el);
    expect(input.type).toBe('text');
    expect(input.labels?.[0]?.textContent).toContain('Due date');
    expect(input.placeholder).toBe('dd/mm/yyyy');
    const described = input
      .getAttribute('aria-describedby')!
      .split(' ')
      .map((id) => document.getElementById(id)?.textContent?.trim());
    expect(described).toContain('When the invoice is due.');
    expect(described).toContain('Format: dd/mm/yyyy');
    const button = buttonOf(el);
    expect(button.getAttribute('aria-label')).toBe('Due date');
    expect(button.getAttribute('aria-haspopup')).toBe('dialog');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(popoverOf(el).getAttribute('role')).toBe('dialog');
    expect(popoverOf(el).getAttribute('aria-label')).toBe('Due date');
    await expectRoleAndName(el, 'textbox', 'Due date');
    expectNoBrokenIdRefs(el);
  });

  it('parses en-IN typing, accepts ISO, and re-formats on blur', async () => {
    const el = await mount(html`<und-date-input label="Date" locale="en-IN"></und-date-input>`);
    const events: string[] = [];
    el.addEventListener('und-change', (event) => events.push((event as CustomEvent).detail.value));
    const input = inputOf(el);
    await userEvent.type(input, '22/11/2033');
    expect(el.value).toBe('2033-11-22');
    await userEvent.tab();
    expect(events).toEqual(['2033-11-22']);
    await userEvent.clear(input);
    await userEvent.type(input, '2034-01-05');
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    expect(el.value).toBe('2034-01-05');
    expect(input.value).toBe('05/01/2034');
    await userEvent.clear(input);
    await userEvent.type(input, '31122034');
    await userEvent.tab();
    expect(input.value).toBe('31/12/2034');
    expect(el.value).toBe('2034-12-31');
    await userEvent.clear(input);
    expect(el.value).toBe('');
  });

  it('writes property changes into the text using the locale and format', async () => {
    const el = await mount(
      html`<und-date-input label="Date" locale="en-IN" value="2027-03-04"></und-date-input>`,
    );
    expect(inputOf(el).value).toBe('04/03/2027');
    el.value = '2028-12-25';
    await el.updateComplete;
    expect(inputOf(el).value).toBe('25/12/2028');
    el.locale = 'en-US';
    await el.updateComplete;
    expect(inputOf(el).value).toBe('12/25/2028');
    el.format = 'iso';
    await el.updateComplete;
    expect(inputOf(el).value).toBe('2028-12-25');
    expect(inputOf(el).placeholder).toBe('yyyy-mm-dd');
    // Garbage in the value property shows nothing.
    el.value = 'tomorrow';
    await el.updateComplete;
    expect(inputOf(el).value).toBe('');
  });

  it('submits the ISO value, never the typed text, and resets', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-date-input label="Due" name="due" locale="en-IN" value="2027-03-04"></und-date-input>
        <button type="reset">Reset</button>
      </form>`,
    );
    const el = form.querySelector<UndDateInput>('und-date-input')!;
    expect(submitForm(form)?.getAll('due')).toEqual(['2027-03-04']);
    await userEvent.clear(inputOf(el));
    await userEvent.type(inputOf(el), '05/06/2027');
    expect(submitForm(form)?.getAll('due')).toEqual(['2027-06-05']);
    form.reset();
    await el.updateComplete;
    expect(inputOf(el).value).toBe('04/03/2027');
    expect(el.value).toBe('2027-03-04');
    expect(submitForm(form)?.getAll('due')).toEqual(['2027-03-04']);
  });

  it('does not submit when disabled', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-date-input label="Due" name="due" value="2027-03-04" disabled></und-date-input>
      </form>`,
    );
    expect(submitForm(form)?.has('due')).toBe(false);
    expect(buttonOf(form.querySelector<UndDateInput>('und-date-input')!).disabled).toBe(true);
  });

  it('reports unparseable text, min and max after a failed submit, and clears them when fixed', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-date-input
          label="Date"
          name="d"
          locale="en-IN"
          min="2027-01-10"
          max="2027-01-20"
          required
        ></und-date-input>
      </form>`,
    );
    const el = form.querySelector<UndDateInput>('und-date-input')!;
    const input = inputOf(el);
    await userEvent.type(input, '31/02/2027');
    expect(input.validity.customError).toBe(true);
    form.requestSubmit();
    await vi.waitFor(() => expect(errorOf(el)).toContain('Enter a date as dd/mm/yyyy.'));
    expect(input.getAttribute('aria-invalid')).toBe('true');
    await userEvent.clear(input);
    await userEvent.type(input, '05/01/2027');
    await vi.waitFor(() => expect(errorOf(el)).toContain('Enter a date on or after'));
    expect(input.validationMessage).toContain('10 Jan 2027');
    await userEvent.clear(input);
    await userEvent.type(input, '25/01/2027');
    await vi.waitFor(() => expect(errorOf(el)).toContain('Enter a date on or before'));
    await userEvent.clear(input);
    await userEvent.type(input, '15/01/2027');
    await vi.waitFor(() =>
      expect(el.querySelector('.und-field__error')!.hasAttribute('hidden')).toBe(true),
    );
    expect(input.validity.valid).toBe(true);
    await userEvent.clear(input);
    expect(input.validity.valueMissing).toBe(true);
  });

  it('flags a date the callback marks unavailable', async () => {
    const el = await mount(
      html`<und-date-input
        label="Date"
        locale="en-IN"
        value="2027-01-15"
        .isDateDisabled=${(date: string) => date === '2027-01-15'}
      ></und-date-input>`,
    );
    expect(inputOf(el).validationMessage).toBe('This date is not available.');
    await userEvent.clear(inputOf(el));
    await userEvent.type(inputOf(el), '16/01/2027');
    expect(inputOf(el).validity.valid).toBe(true);
  });

  it('opens the calendar from the button, moves focus in, and closes on Escape with focus back on the button', async () => {
    const el = await mount(
      html`<und-date-input label="Date" locale="en-US" value="2027-01-20"></und-date-input>`,
    );
    await userEvent.click(buttonOf(el));
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(true));
    expect(buttonOf(el).getAttribute('aria-expanded')).toBe('true');
    const calendar = calendarOf(el);
    expect(calendar.mode).toBe('single');
    expect(calendar.value).toBe('2027-01-20');
    await vi.waitFor(() =>
      expect((calendar.shadowRoot!.activeElement as HTMLElement | null)?.dataset.date).toBe(
        '2027-01-20',
      ),
    );
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(false));
    expect(buttonOf(el).getAttribute('aria-expanded')).toBe('false');
    // APG: Escape returns focus to the control that opened the dialog.
    expect(document.activeElement).toBe(buttonOf(el));
  });

  it('opens with Alt+ArrowDown, chooses a date by keyboard and returns focus to the input', async () => {
    const el = await mount(
      html`<und-date-input label="Date" locale="en-IN" value="2027-01-20"></und-date-input>`,
    );
    const changes: string[] = [];
    el.addEventListener('und-change', (event) => changes.push((event as CustomEvent).detail.value));
    inputOf(el).focus();
    await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}');
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(true));
    await vi.waitFor(() =>
      expect(calendarOf(el).shadowRoot!.activeElement?.getAttribute('data-date')).toBe(
        '2027-01-20',
      ),
    );
    await userEvent.keyboard('{ArrowRight}{ArrowRight}{Enter}');
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(false));
    expect(el.value).toBe('2027-01-22');
    expect(inputOf(el).value).toBe('22/01/2027');
    expect(document.activeElement).toBe(inputOf(el));
    expect(changes).toEqual(['2027-01-22']);
    // Choosing with the pointer works the same way.
    await userEvent.click(buttonOf(el));
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(true));
    await userEvent.click(day(el, '2027-01-05'));
    await vi.waitFor(() => expect(el.value).toBe('2027-01-05'));
    expect(popoverOf(el).matches(':popover-open')).toBe(false);
  });

  it('reopens on the selected date after browsing to another month', async () => {
    const el = await mount(
      html`<und-date-input label="Date" locale="en-US" value="2027-01-20"></und-date-input>`,
    );
    el.openCalendar();
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(true));
    const calendar = calendarOf(el);
    await calendar.updateComplete;
    calendar.shadowRoot!.querySelectorAll<HTMLButtonElement>('.nav')[1]!.click();
    await calendar.updateComplete;
    expect(calendar.shadowRoot!.querySelector('.heading')!.textContent!.trim()).toBe(
      'February 2027',
    );
    el.closeCalendar();
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(false));
    el.openCalendar();
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(true));
    await calendar.updateComplete;
    expect(calendar.shadowRoot!.querySelector('.heading')!.textContent!.trim()).toBe(
      'January 2027',
    );
  });

  it('closes when focus leaves the popover, and toggles with the button', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-date-input label="Date" locale="en-US"></und-date-input>
        <button type="button" id="after">After</button>
      </div>`,
    );
    const el = wrapper.querySelector<UndDateInput>('und-date-input')!;
    await userEvent.click(buttonOf(el));
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(true));
    await userEvent.click(buttonOf(el));
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(false));
    el.openCalendar();
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(true));
    await vi.waitFor(() => expect(calendarOf(el).shadowRoot!.activeElement).not.toBeNull());
    wrapper.querySelector<HTMLButtonElement>('#after')!.focus();
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(false));
    expect(document.activeElement?.id).toBe('after');
  });

  it('passes min, max, week start and the disabled callback to the calendar', async () => {
    const el = await mount(
      html`<und-date-input
        label="Date"
        locale="en-US"
        value="2027-01-20"
        min="2027-01-10"
        max="2027-01-25"
        week-start="1"
        months="2"
        .isDateDisabled=${(date: string) => date === '2027-01-15'}
      ></und-date-input>`,
    );
    el.openCalendar();
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(true));
    const calendar = calendarOf(el);
    await calendar.updateComplete;
    expect(calendar.min).toBe('2027-01-10');
    expect(calendar.max).toBe('2027-01-25');
    expect(calendar.weekStart).toBe(1);
    expect(calendar.months).toBe(2);
    expect(day(el, '2027-01-15').getAttribute('aria-disabled')).toBe('true');
    expect(day(el, '2027-01-26').getAttribute('aria-disabled')).toBe('true');
  });

  it('keeps a consumer label[for] and a provided input working (light DOM)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <label for="birth">Date of birth</label>
        <und-date-input locale="en-IN"><input id="birth" name="birth" /></und-date-input>
      </div>`,
    );
    const input = wrapper.querySelector<HTMLInputElement>('#birth')!;
    await wrapper.querySelector<UndDateInput>('und-date-input')!.updateComplete;
    expect(input.labels?.[0]?.textContent).toBe('Date of birth');
    await expectRoleAndName(wrapper, 'textbox', 'Date of birth');
  });

  it('is labelled and described by und-form-field', async () => {
    const field = await fixture<HTMLElement>(
      html`<und-form-field label="Delivery date" description="Pick a weekday.">
        <und-date-input data-und-control locale="en-IN"></und-date-input>
      </und-form-field>`,
    );
    const el = field.querySelector<UndDateInput>('und-date-input')!;
    await (field as unknown as { updateComplete: Promise<void> }).updateComplete;
    await el.updateComplete;
    await (field as unknown as { updateComplete: Promise<void> }).updateComplete;
    el.requestUpdate();
    await el.updateComplete;
    await expectRoleAndName(field, 'textbox', 'Delivery date');
    const described = inputOf(el)
      .getAttribute('aria-describedby')!
      .split(' ')
      .map((id) => document.getElementById(id)?.textContent?.trim());
    expect(described).toContain('Pick a weekday.');
  });

  it('has no axe violations in its documented states, open and closed', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        <und-date-input label="Default" locale="en-IN"></und-date-input>
        <und-date-input label="Small" size="sm" value="2027-01-20"></und-date-input>
        <und-date-input label="Large" size="lg" description="Help" required></und-date-input>
        <und-date-input label="Invalid" error="Pick a date"></und-date-input>
        <und-date-input label="Disabled" disabled value="2027-01-20"></und-date-input>
        <und-date-input label="Read-only" readonly value="2027-01-20"></und-date-input>
        <und-date-input label="Hindi" locale="hi-IN" value="2027-01-20"></und-date-input>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
    const el = wrapper.querySelector<UndDateInput>('und-date-input')!;
    el.openCalendar();
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(true));
    await calendarOf(el).updateComplete;
    await expectNoAxeViolations(wrapper);
  });

  it('mirrors in right-to-left and renders Hindi names in the popover', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-date-input label="التاريخ" locale="hi-IN" value="2027-01-20"></und-date-input>
      </div>`,
    );
    const el = wrapper.querySelector<UndDateInput>('und-date-input')!;
    el.openCalendar();
    await vi.waitFor(() => expect(popoverOf(el).matches(':popover-open')).toBe(true));
    const calendar = calendarOf(el);
    await calendar.updateComplete;
    expect(calendar.shadowRoot!.querySelector('.heading')!.textContent!.trim()).toBe('जनवरी 2027');
    await vi.waitFor(() =>
      expect(calendar.shadowRoot!.activeElement?.getAttribute('data-date')).toBe('2027-01-20'),
    );
    await userEvent.keyboard('{ArrowRight}');
    await vi.waitFor(() =>
      expect(calendar.shadowRoot!.activeElement?.getAttribute('data-date')).toBe('2027-01-19'),
    );
  });

  it('reflows in a 320 px container and honours forced colors and reduced motion', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:320px"><und-date-input label="Date"></und-date-input></div>`,
    );
    const el = wrapper.querySelector<UndDateInput>('und-date-input')!;
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(320);
    const box = el.querySelector<HTMLElement>('.und-text-field')!;
    await emulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() => expect(getComputedStyle(box).transitionDuration).toBe('0s'));
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(box).borderTopColor).toBe(systemColor('CanvasText'));
    }
  });

  it('shows the value in the locale calendar when it is not Gregorian', async () => {
    const el = await mount(
      html`<und-date-input
        label="Start"
        value="2026-10-30"
        locale="en-US-u-ca-japanese"
      ></und-date-input>`,
    );
    await el.updateComplete;
    expect(inputOf(el).value).toBe(
      new Intl.DateTimeFormat('en-US-u-ca-japanese', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(Date.UTC(2026, 9, 30))),
    );
    expect(el.value).toBe('2026-10-30');
  });
});
