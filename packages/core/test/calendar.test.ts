import {
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/calendar.js';
import type { UndCalendar } from '../src/calendar.js';
import {
  addDays,
  addMonths,
  dateTextFormat,
  firstDayOfWeek,
  parseIso,
  parseTimeIso,
  timeTextFormat,
  toIso,
} from '../src/components/shared/date-utils.js';
import { systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const mount = (): Promise<UndCalendar> =>
  fixture<UndCalendar>(
    html`<und-calendar locale="en-US" today="2027-01-12" value="2027-01-20"></und-calendar>`,
  );

const day = (el: UndCalendar, iso: string): HTMLButtonElement =>
  el.shadowRoot!.querySelector<HTMLButtonElement>(`.day[data-date="${iso}"]`)!;
const focused = (el: UndCalendar): string | undefined =>
  (el.shadowRoot!.activeElement as HTMLElement | null)?.dataset.date;
const heading = (el: UndCalendar, index = 0): string =>
  el.shadowRoot!.querySelectorAll('.heading')[index]!.textContent!.trim();

describe('date utilities', () => {
  it('parses and formats ISO dates strictly', () => {
    expect(parseIso('2027-02-29')).toBeNull();
    expect(parseIso('2028-02-29')).toEqual({ y: 2028, m: 2, d: 29 });
    expect(parseIso('2027-1-5')).toBeNull();
    expect(toIso(addDays({ y: 2027, m: 12, d: 31 }, 1))).toBe('2028-01-01');
    expect(toIso(addMonths({ y: 2027, m: 1, d: 31 }, 1))).toBe('2027-02-28');
    expect(toIso(addMonths({ y: 2027, m: 1, d: 15 }, -13))).toBe('2025-12-15');
  });

  it('formats and parses en-IN as dd/mm/yyyy and accepts ISO', () => {
    const format = dateTextFormat('en-IN');
    expect(format.format({ y: 2033, m: 11, d: 2 })).toBe('02/11/2033');
    expect(format.parse('22/11/2033')).toEqual({ y: 2033, m: 11, d: 22 });
    expect(format.parse('22-11-2033')).toEqual({ y: 2033, m: 11, d: 22 });
    expect(format.parse('22112033')).toEqual({ y: 2033, m: 11, d: 22 });
    expect(format.parse('2033-11-22')).toEqual({ y: 2033, m: 11, d: 22 });
    expect(format.parse('31/02/2033')).toBeNull();
    expect(format.parse('22/11/33')).toBeNull();
    expect(dateTextFormat('en-US').format({ y: 2033, m: 11, d: 2 })).toBe('11/02/2033');
    expect(dateTextFormat('en-US', 'iso').format({ y: 2033, m: 11, d: 2 })).toBe('2033-11-02');
  });

  it('parses 12 and 24-hour times', () => {
    const twelve = timeTextFormat('en-IN');
    expect(twelve.hour12).toBe(true);
    expect(twelve.format({ h: 14, m: 5 })).toMatch(/^2:05 pm$/i);
    expect(twelve.parse('2:30 pm')).toEqual({ h: 14, m: 30 });
    expect(twelve.parse('12 am')).toEqual({ h: 0, m: 0 });
    expect(twelve.parse('12:15pm')).toEqual({ h: 12, m: 15 });
    expect(twelve.parse('1430')).toEqual({ h: 14, m: 30 });
    expect(twelve.parse('930')).toEqual({ h: 9, m: 30 });
    expect(twelve.parse('9.30')).toEqual({ h: 9, m: 30 });
    expect(twelve.parse('13 pm')).toBeNull();
    expect(twelve.parse('24:00')).toBeNull();
    const twentyFour = timeTextFormat('de');
    expect(twentyFour.hour12).toBe(false);
    expect(twentyFour.format({ h: 7, m: 4 })).toBe('07:04');
    expect(parseTimeIso('23:59')).toEqual({ h: 23, m: 59 });
    expect(parseTimeIso('24:00')).toBeNull();
  });

  it('knows the first day of the week per locale', () => {
    expect(firstDayOfWeek('en-US')).toBe(0);
    expect(firstDayOfWeek('en-GB')).toBe(1);
    expect(firstDayOfWeek('de')).toBe(1);
  });
});

describe('und-calendar', () => {
  it('renders a labelled grid with selected and current days', async () => {
    const el = await mount();
    const grid = el.shadowRoot!.querySelector('table')!;
    expect(grid.getAttribute('role')).toBe('grid');
    const name = grid.getAttribute('aria-labelledby')!;
    expect(el.shadowRoot!.getElementById(name)!.textContent!.trim()).toBe('January 2027');
    expect(day(el, '2027-01-12').getAttribute('aria-current')).toBe('date');
    expect(day(el, '2027-01-13').hasAttribute('aria-current')).toBe(false);
    const selected = day(el, '2027-01-20');
    expect(selected.closest('td')!.getAttribute('aria-selected')).toBe('true');
    expect(day(el, '2027-01-21').closest('td')!.getAttribute('aria-selected')).toBe('false');
    expect(selected.getAttribute('aria-label')).toBe('Wednesday, January 20, 2027');
    const headers = [...el.shadowRoot!.querySelectorAll('th')];
    expect(headers).toHaveLength(7);
    expect(headers[0]!.getAttribute('abbr')).toBe('Sunday');
    // Six weeks keep the height stable; outside days are muted and not tab stops.
    expect(el.shadowRoot!.querySelectorAll('.day')).toHaveLength(42);
    expect(day(el, '2026-12-31').classList.contains('outside')).toBe(true);
    expect(day(el, '2026-12-31').tabIndex).toBe(-1);
  });

  it('has a single tab stop on the selected day', async () => {
    const el = await mount();
    const stops = [...el.shadowRoot!.querySelectorAll<HTMLElement>('.day')].filter(
      (button) => button.tabIndex === 0,
    );
    expect(stops.map((button) => button.dataset.date)).toEqual(['2027-01-20']);
  });

  it('moves focus with arrows, Home, End, Page keys and Shift+Page keys', async () => {
    const el = await mount();
    await el.focusDay();
    expect(focused(el)).toBe('2027-01-20');
    await userEvent.keyboard('{ArrowRight}');
    await vi.waitFor(() => expect(focused(el)).toBe('2027-01-21'));
    await userEvent.keyboard('{ArrowDown}');
    await vi.waitFor(() => expect(focused(el)).toBe('2027-01-28'));
    await userEvent.keyboard('{ArrowLeft}{ArrowUp}');
    await vi.waitFor(() => expect(focused(el)).toBe('2027-01-20'));
    // Wednesday: the week (Sunday first) runs 17 to 23 January.
    await userEvent.keyboard('{Home}');
    await vi.waitFor(() => expect(focused(el)).toBe('2027-01-17'));
    await userEvent.keyboard('{End}');
    await vi.waitFor(() => expect(focused(el)).toBe('2027-01-23'));
    // Crossing the month edge changes the visible month and keeps focus on the grid.
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await vi.waitFor(() => expect(focused(el)).toBe('2027-02-06'));
    expect(heading(el)).toBe('February 2027');
    await userEvent.keyboard('{PageUp}');
    await vi.waitFor(() => expect(focused(el)).toBe('2027-01-06'));
    await userEvent.keyboard('{PageDown}{PageDown}');
    await vi.waitFor(() => expect(focused(el)).toBe('2027-03-06'));
    await userEvent.keyboard('{Shift>}{PageUp}{/Shift}');
    await vi.waitFor(() => expect(focused(el)).toBe('2026-03-06'));
    await userEvent.keyboard('{Shift>}{PageDown}{PageDown}{/Shift}');
    await vi.waitFor(() => expect(focused(el)).toBe('2028-03-06'));
  });

  it('clamps the day when paging into a shorter month', async () => {
    const el = await fixture<UndCalendar>(
      html`<und-calendar locale="en-US" today="2027-01-12" value="2027-01-31"></und-calendar>`,
    );
    await el.focusDay();
    await userEvent.keyboard('{PageDown}');
    await vi.waitFor(() => expect(focused(el)).toBe('2027-02-28'));
  });

  it('selects with Enter and Space and with the pointer, and fires und-change', async () => {
    const el = await mount();
    const events: unknown[] = [];
    el.addEventListener('und-change', (event) => events.push((event as CustomEvent).detail));
    await el.focusDay();
    await userEvent.keyboard('{ArrowRight}{Enter}');
    await vi.waitFor(() => expect(el.value).toBe('2027-01-21'));
    await userEvent.keyboard('{ArrowRight} ');
    await vi.waitFor(() => expect(el.value).toBe('2027-01-22'));
    await userEvent.click(day(el, '2027-01-05'));
    await vi.waitFor(() => expect(el.value).toBe('2027-01-05'));
    expect(events.at(-1)).toEqual({ value: '2027-01-05', start: '', end: '', complete: true });
    await el.updateComplete;
    expect(day(el, '2027-01-05').closest('td')!.getAttribute('aria-selected')).toBe('true');
    expect(day(el, '2027-01-22').closest('td')!.getAttribute('aria-selected')).toBe('false');
  });

  it('navigates months with the buttons and announces the heading politely', async () => {
    const el = await mount();
    const next = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.nav')[1]!;
    const previous = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.nav')[0]!;
    expect(next.getAttribute('aria-label')).toBe('Next month');
    expect(previous.getAttribute('aria-label')).toBe('Previous month');
    expect(el.shadowRoot!.querySelector('.heading')!.getAttribute('aria-live')).toBe('polite');
    const views: unknown[] = [];
    el.addEventListener('und-view-change', (event) => views.push((event as CustomEvent).detail));
    next.click();
    await el.updateComplete;
    expect(heading(el)).toBe('February 2027');
    expect(views).toEqual([{ year: 2027, month: 2 }]);
    // The tab stop follows into the visible month.
    expect(day(el, '2027-02-20').tabIndex).toBe(0);
    previous.click();
    previous.click();
    await el.updateComplete;
    expect(heading(el)).toBe('December 2026');
  });

  it('honours min, max and the disabled-date callback', async () => {
    const el = await fixture<UndCalendar>(
      html`<und-calendar
        locale="en-US"
        today="2027-01-12"
        value="2027-01-20"
        min="2027-01-10"
        max="2027-01-25"
        .isDateDisabled=${(date: string) => date === '2027-01-15'}
      ></und-calendar>`,
    );
    expect(day(el, '2027-01-09').getAttribute('aria-disabled')).toBe('true');
    expect(day(el, '2027-01-26').getAttribute('aria-disabled')).toBe('true');
    expect(day(el, '2027-01-15').getAttribute('aria-disabled')).toBe('true');
    expect(day(el, '2027-01-16').hasAttribute('aria-disabled')).toBe(false);
    day(el, '2027-01-15').click();
    day(el, '2027-01-26').click();
    await el.updateComplete;
    expect(el.value).toBe('2027-01-20');
    // Keyboard focus stops at the limits and can rest on an unavailable day.
    await el.focusDay();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await vi.waitFor(() => expect(focused(el)).toBe('2027-01-25'));
    const nav = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.nav');
    expect(nav[0]!.getAttribute('aria-disabled')).toBe('true');
    expect(nav[1]!.getAttribute('aria-disabled')).toBe('true');
    nav[1]!.click();
    await el.updateComplete;
    expect(heading(el)).toBe('January 2027');
  });

  it('selects a range with two choices, swaps a backwards pick and previews', async () => {
    const el = await fixture<UndCalendar>(
      html`<und-calendar mode="range" locale="en-US" today="2027-01-12"></und-calendar>`,
    );
    const events: { start: string; end: string; complete: boolean }[] = [];
    el.addEventListener('und-change', (event) => events.push((event as CustomEvent).detail));
    day(el, '2027-01-10').click();
    await el.updateComplete;
    expect(events.at(-1)).toMatchObject({ start: '2027-01-10', end: '', complete: false });
    el.shadowRoot!.querySelector('.months')!.dispatchEvent(new Event('pointerover'));
    day(el, '2027-01-14').dispatchEvent(
      new Event('pointerover', { bubbles: true, composed: true }),
    );
    await el.updateComplete;
    expect(day(el, '2027-01-12').classList.contains('in-range')).toBe(true);
    day(el, '2027-01-14').click();
    await el.updateComplete;
    expect(events.at(-1)).toMatchObject({ start: '2027-01-10', end: '2027-01-14', complete: true });
    const selected = (iso: string): string | null =>
      day(el, iso).closest('td')!.getAttribute('aria-selected');
    expect(selected('2027-01-10')).toBe('true');
    expect(selected('2027-01-12')).toBe('true');
    expect(selected('2027-01-14')).toBe('true');
    expect(selected('2027-01-15')).toBe('false');
    // A third click starts a new range; an earlier second click swaps the ends.
    day(el, '2027-01-20').click();
    day(el, '2027-01-18').click();
    await el.updateComplete;
    expect(events.at(-1)).toMatchObject({ start: '2027-01-18', end: '2027-01-20', complete: true });
  });

  it('shows several months side by side with one grid each', async () => {
    const el = await fixture<UndCalendar>(
      html`<und-calendar
        months="2"
        locale="en-US"
        today="2027-01-12"
        value="2027-01-20"
      ></und-calendar>`,
    );
    expect(el.shadowRoot!.querySelectorAll('table')).toHaveLength(2);
    // One heading and one pair of arrows span all the months; each grid is named by its month.
    expect(heading(el, 0)).toBe('January 2027 – February 2027');
    expect(el.shadowRoot!.querySelectorAll('.heading')).toHaveLength(1);
    expect(
      [...el.shadowRoot!.querySelectorAll('table')].map((table) =>
        table.getAttribute('aria-label'),
      ),
    ).toEqual(['January 2027', 'February 2027']);
    // Neighbouring days show in both grids, but only the grid's own month holds the tab stop.
    expect(el.shadowRoot!.querySelectorAll('.day[data-date="2027-01-31"]')).toHaveLength(2);
    expect(el.shadowRoot!.querySelectorAll('button.nav')).toHaveLength(2);
    await el.focusDay();
    await userEvent.keyboard('{PageDown}{PageDown}');
    await vi.waitFor(() => expect(focused(el)).toBe('2027-03-20'));
    expect(heading(el, 0)).toBe('February 2027 – March 2027');
  });

  it('uses locale names and week start, including Hindi', async () => {
    const hindi = await fixture<UndCalendar>(
      html`<und-calendar locale="hi-IN" today="2027-01-12" value="2027-01-20"></und-calendar>`,
    );
    expect(heading(hindi)).toBe('जनवरी 2027');
    const abbreviations = [...hindi.shadowRoot!.querySelectorAll('th')].map((th) =>
      th.textContent!.trim(),
    );
    expect(abbreviations[0]).toMatch(/[ऀ-ॿ]/);
    expect(day(hindi, '2027-01-20').getAttribute('aria-label')).toMatch(/[ऀ-ॿ]/);
    const british = await fixture<UndCalendar>(
      html`<und-calendar locale="en-GB" today="2027-01-12"></und-calendar>`,
    );
    expect(british.shadowRoot!.querySelector('th')!.getAttribute('abbr')).toBe('Monday');
    const custom = await fixture<UndCalendar>(
      html`<und-calendar locale="en-US" week-start="6" today="2027-01-12"></und-calendar>`,
    );
    expect(custom.shadowRoot!.querySelector('th')!.getAttribute('abbr')).toBe('Saturday');
  });

  it('mirrors the arrow keys in right-to-left layouts', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-calendar locale="ar" today="2027-01-12" value="2027-01-20"></und-calendar>
      </div>`,
    );
    const el = wrapper.querySelector<UndCalendar>('und-calendar')!;
    await el.updateComplete;
    await el.focusDay();
    await userEvent.keyboard('{ArrowRight}');
    await vi.waitFor(() => expect(focused(el)).toBe('2027-01-19'));
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    await vi.waitFor(() => expect(focused(el)).toBe('2027-01-21'));
    expect(el.shadowRoot!.querySelector('.months')!.classList.contains('rtl')).toBe(true);
  });

  it('has no axe violations (single, range, disabled days, several months)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        <und-calendar locale="en-US" today="2027-01-12" value="2027-01-20"></und-calendar>
        <und-calendar
          mode="range"
          months="2"
          locale="hi-IN"
          today="2027-01-12"
          start="2027-01-10"
          end="2027-01-18"
          min="2027-01-02"
          .isDateDisabled=${(date: string) => date.endsWith('-25')}
        ></und-calendar>
      </div>`,
    );
    await Promise.all(
      [...wrapper.querySelectorAll<UndCalendar>('und-calendar')].map((el) => el.updateComplete),
    );
    await expectNoAxeViolations(wrapper);
  });

  it('reflows at 320 px and keeps touch-sized days on coarse pointers', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:320px;overflow:visible">
        <und-calendar months="3" locale="en-US" today="2027-01-12"></und-calendar>
      </div>`,
    );
    const el = wrapper.querySelector<UndCalendar>('und-calendar')!;
    await el.updateComplete;
    expect(el.getBoundingClientRect().width).toBeLessThanOrEqual(320);
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(320);
    const size = day(el, '2027-01-12').getBoundingClientRect();
    expect(size.width).toBeGreaterThanOrEqual(24);
  });

  it('honours forced colors and reduced motion', async () => {
    const el = await mount();
    const selected = day(el, '2027-01-20');
    await emulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() => expect(getComputedStyle(selected).transitionDuration).toBe('0s'));
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(selected).backgroundColor).toBe(systemColor('Highlight'));
      expect(getComputedStyle(selected).color).toBe(systemColor('HighlightText'));
    }
  });
});

describe('und-calendar outside days', () => {
  it('are inactive copies: aria-disabled, never picked or painted as range', async () => {
    const el = await fixture<UndCalendar>(
      html`<und-calendar
        locale="en-US"
        mode="range"
        months="2"
        start="2026-01-25"
        end="2026-02-05"
        focus-date="2026-01-01"
      ></und-calendar>`,
    );
    await el.updateComplete;
    const grid = el.shadowRoot!.querySelectorAll('table')[0]!;
    const copy = grid.querySelector<HTMLButtonElement>('.day[data-date="2026-02-05"]')!;
    expect(copy.getAttribute('aria-disabled')).toBe('true');
    expect(copy.classList.contains('selected')).toBe(false);
    expect(copy.closest('td')!.classList.contains('band')).toBe(false);
    expect(Number(getComputedStyle(copy).opacity)).toBeLessThan(1);
    copy.click();
    await el.updateComplete;
    expect(el.start).toBe('2026-01-25');
    expect(el.end).toBe('2026-02-05');
  });
});
