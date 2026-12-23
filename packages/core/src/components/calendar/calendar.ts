import { html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { getDateStrings } from '../shared/date-strings.js';
import {
  addDays,
  addMonths,
  clampDate,
  compareDates,
  daysInMonth,
  firstDayOfWeek,
  formatDayNumber,
  formatFullDate,
  formatMonthYear,
  parseIso,
  resolveLocale,
  sameDate,
  today as localToday,
  toIso,
  weekday,
  weekdayName,
  type YMD,
} from '../shared/date-utils.js';
import { calendarStyles } from './calendar.styles.js';

export type CalendarMode = 'single' | 'range';

export interface CalendarChangeDetail {
  /** Selected date (`YYYY-MM-DD`) in single mode, otherwise empty. */
  value: string;
  /** Range start in range mode, otherwise empty. */
  start: string;
  /** Range end in range mode; empty while only the start is chosen. */
  end: string;
  /** In range mode: both ends are chosen. Always true in single mode. */
  complete: boolean;
}

interface RenderContext {
  locale: string;
  today: YMD;
  single: YMD | null;
  from: YMD | null;
  to: YMD | null;
  /** The end is the pointer or focus position, not a chosen date. */
  preview: boolean;
}

const monthIndex = (ymd: YMD): number => ymd.y * 12 + ymd.m;
const firstOfMonth = (ymd: YMD): YMD => ({ y: ymd.y, m: ymd.m, d: 1 });

const chevron = (direction: 'previous' | 'next'): TemplateResult =>
  svg`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${direction === 'previous' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'}"/></svg>`;

/**
 * A month grid for choosing a date or a date range, following the WAI-ARIA
 * date picker grid pattern: a `grid` of day buttons with one tab stop and a
 * roving focus. Arrow keys move by day and week, Home and End jump to the
 * start and end of the week, Page Up and Page Down move by month (with Shift,
 * by year), and Enter or Space selects. Day and month names and the first day
 * of the week come from `Intl` for the current locale, and right-to-left
 * layouts mirror the arrow keys.
 *
 * Dates are `YYYY-MM-DD` strings and are never converted between time zones.
 *
 * @summary A month grid for choosing a date or a date range.
 * @tag und-calendar
 *
 * @fires {CustomEvent<CalendarChangeDetail>} und-change - A date was chosen. In range mode it fires after each of the two clicks.
 * @fires {CustomEvent<{ year: number; month: number }>} und-view-change - The first visible month changed.
 *
 * @cssprop [--und-calendar-day-size] - Width and height of a day (at least 44px on coarse pointers).
 *
 * @csspart none - The calendar is styled with custom properties.
 */
export class UndCalendar extends UndElement {
  static override tagName = 'und-calendar';
  static override styles = calendarStyles;

  static override properties = {
    mode: { reflect: true },
    value: { reflect: true },
    start: { reflect: true },
    end: { reflect: true },
    min: { reflect: true },
    max: { reflect: true },
    months: { type: Number, reflect: true },
    locale: { reflect: true },
    weekStart: { type: Number, attribute: 'week-start' },
    hideOutsideDays: { type: Boolean, attribute: 'hide-outside-days', reflect: true },
    today: {},
    focusDate: { attribute: 'focus-date' },
    isDateDisabled: { attribute: false },
  };

  /**
   * `single` selects one date, `range` selects a start and an end.
   * @attr mode
   */
  declare mode: CalendarMode;

  /**
   * Selected date in single mode, `YYYY-MM-DD`.
   * @attr value
   */
  declare value: string;

  /**
   * Range start in range mode, `YYYY-MM-DD`.
   * @attr start
   */
  declare start: string;

  /**
   * Range end in range mode, `YYYY-MM-DD`.
   * @attr end
   */
  declare end: string;

  /**
   * Earliest selectable date, `YYYY-MM-DD`.
   * @attr min
   */
  declare min: string | undefined;

  /**
   * Latest selectable date, `YYYY-MM-DD`.
   * @attr max
   */
  declare max: string | undefined;

  /**
   * Number of months shown side by side (1 to 3).
   * @attr months
   */
  declare months: number;

  /**
   * BCP 47 tag for names and week data. Defaults to the language of the page.
   * @attr locale
   */
  declare locale: string | undefined;

  /**
   * First day of the week, 0 (Sunday) to 6 (Saturday). Defaults to the locale's.
   * @attr week-start
   */
  declare weekStart: number | undefined;

  /**
   * Hides the days of neighbouring months.
   * @attr hide-outside-days
   */
  declare hideOutsideDays: boolean;

  /**
   * Overrides "today" (`YYYY-MM-DD`), for tests and server rendering.
   * @attr today
   */
  declare today: string | undefined;

  /**
   * Date (`YYYY-MM-DD`) whose month is shown, and which holds the focus, while nothing is selected. Defaults to today.
   * @attr focus-date
   */
  declare focusDate: string | undefined;

  /**
   * Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`.
   * Disabled days stay reachable by keyboard and are exposed as `aria-disabled`.
   */
  declare isDateDisabled: ((date: string) => boolean) | undefined;

  // Internal view state. Plain fields with a re-render on write, so that they stay
  // out of the public attribute list of the Custom Elements Manifest.
  #view: YMD = firstOfMonth(localToday());
  #focus: YMD = localToday();
  #hover = '';
  #viewShown: YMD | undefined;

  /** @internal */
  protected get _view(): YMD {
    return this.#view;
  }

  protected set _view(value: YMD) {
    this.#view = value;
    this.requestUpdate();
  }

  /** @internal */
  protected get _focus(): YMD {
    return this.#focus;
  }

  protected set _focus(value: YMD) {
    this.#focus = value;
    this.requestUpdate();
  }

  /** @internal */
  protected get _hover(): string {
    return this.#hover;
  }

  protected set _hover(value: string) {
    this.#hover = value;
    this.requestUpdate();
  }

  #locale = new LocaleDirController(this);
  #ready = false;

  constructor() {
    super();
    this.mode = 'single';
    this.value = '';
    this.start = '';
    this.end = '';
    this.months = 1;
    this.hideOutsideDays = false;
  }

  /** Moves focus to the focused day, or to the first selectable one in view. */
  async focusDay(): Promise<void> {
    await this.updateComplete;
    this.renderRoot.querySelector<HTMLElement>('.day[tabindex="0"]')?.focus();
  }

  /** Shows the selected date (or today) and makes it the focused day. */
  resetView(): void {
    const selected = parseIso(this.mode === 'range' ? this.start : this.value);
    const [min, max] = this.#bounds();
    this._focus = clampDate(selected ?? parseIso(this.focusDate) ?? this.#today(), min, max);
    this._view = firstOfMonth(this._focus);
  }

  #loc(): string {
    return resolveLocale(this.locale || this.#locale.lang);
  }

  #today(): YMD {
    return parseIso(this.today) ?? localToday();
  }

  #bounds(): [YMD | null, YMD | null] {
    return [parseIso(this.min), parseIso(this.max)];
  }

  #count(): number {
    return Math.min(3, Math.max(1, Math.round(this.months) || 1));
  }

  #disabled(ymd: YMD): boolean {
    const [min, max] = this.#bounds();
    if ((min && compareDates(ymd, min) < 0) || (max && compareDates(ymd, max) > 0)) return true;
    try {
      return Boolean(this.isDateDisabled?.(toIso(ymd)));
    } catch {
      return false;
    }
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (!this.#ready) {
      this.resetView();
      this.#ready = true;
    } else if (changed.has('value') || changed.has('start')) {
      if (parseIso(this.mode === 'range' ? this.start : this.value)) this.resetView();
    } else if (changed.has('min') || changed.has('max')) {
      const [min, max] = this.#bounds();
      this._focus = clampDate(this._focus, min, max);
    }
    if (changed.has('months') || changed.has('mode')) this.#showFocus();
  }

  protected override updated(): void {
    const shown = this.#viewShown;
    this.#viewShown = this.#view;
    if (shown && monthIndex(shown) !== monthIndex(this.#view)) {
      this.emit('und-view-change', { year: this.#view.y, month: this.#view.m });
    }
  }

  /** Scrolls the visible months so that the focused date is in view. */
  #showFocus(): void {
    const count = this.#count();
    const first = monthIndex(this._view);
    const at = monthIndex(this._focus);
    if (at < first) this._view = firstOfMonth(this._focus);
    else if (at > first + count - 1) this._view = firstOfMonth(addMonths(this._focus, 1 - count));
  }

  #moveFocus(target: YMD): void {
    const [min, max] = this.#bounds();
    this._focus = clampDate(target, min, max);
    this.#showFocus();
    if (this.mode === 'range' && this.start && !this.end) this._hover = toIso(this._focus);
    void this.focusDay();
  }

  #step(delta: number): void {
    const view = addMonths(this._view, delta);
    const [min, max] = this.#bounds();
    if (
      (delta < 0 && min && monthIndex(view) < monthIndex(min)) ||
      (delta > 0 && max && monthIndex(addMonths(view, this.#count() - 1)) > monthIndex(max))
    ) {
      return;
    }
    this._view = view;
    const first = monthIndex(view);
    const at = monthIndex(this._focus);
    if (at < first || at > first + this.#count() - 1) {
      this._focus = clampDate(addMonths(this._focus, delta), min, max);
    }
  }

  #select(ymd: YMD): void {
    if (this.#disabled(ymd)) return;
    this._focus = ymd;
    const iso = toIso(ymd);
    if (this.mode === 'range') {
      const first = parseIso(this.start);
      if (!first || this.end) {
        this.start = iso;
        this.end = '';
      } else if (compareDates(ymd, first) < 0) {
        this.end = this.start;
        this.start = iso;
      } else {
        this.end = iso;
      }
      this._hover = '';
      this.#showFocus();
      this.emit<CalendarChangeDetail>('und-change', {
        value: '',
        start: this.start,
        end: this.end,
        complete: Boolean(this.end),
      });
      return;
    }
    this.value = iso;
    this.#showFocus();
    this.emit<CalendarChangeDetail>('und-change', {
      value: iso,
      start: '',
      end: '',
      complete: true,
    });
  }

  #dayOf(event: Event): YMD | null {
    const button = event
      .composedPath()
      .find(
        (node): node is HTMLElement =>
          node instanceof HTMLElement && node.dataset.date !== undefined,
      );
    // Adjacent-month copies are inactive (Astryx): they never pick or preview.
    if (!button || button.dataset.outside !== undefined) return null;
    return parseIso(button.dataset.date);
  }

  #onClick = (event: Event): void => {
    const day = this.#dayOf(event);
    if (day) this.#select(day);
  };

  #onPointerOver = (event: Event): void => {
    if (this.mode !== 'range' || !this.start || this.end) return;
    const day = this.#dayOf(event);
    if (day) this._hover = toIso(day);
  };

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const from = this.#dayOf(event);
    if (!from) return;
    const rtl = this.#locale.isRtl;
    const firstDay = this.weekStart ?? firstDayOfWeek(this.#loc());
    const offset = (weekday(from) - firstDay + 7) % 7;
    let target: YMD | undefined;
    switch (event.key) {
      case 'ArrowLeft':
        target = addDays(from, rtl ? 1 : -1);
        break;
      case 'ArrowRight':
        target = addDays(from, rtl ? -1 : 1);
        break;
      case 'ArrowUp':
        target = addDays(from, -7);
        break;
      case 'ArrowDown':
        target = addDays(from, 7);
        break;
      case 'Home':
        target = addDays(from, -offset);
        break;
      case 'End':
        target = addDays(from, 6 - offset);
        break;
      case 'PageUp':
        target = addMonths(from, event.shiftKey ? -12 : -1);
        break;
      case 'PageDown':
        target = addMonths(from, event.shiftKey ? 12 : 1);
        break;
      default:
        return;
    }
    event.preventDefault();
    this.#moveFocus(target);
  };

  protected override render(): TemplateResult {
    const locale = this.#loc();
    const count = this.#count();
    const strings = getDateStrings();
    const [min, max] = this.#bounds();
    const view = this._view;
    const last = addMonths(view, count - 1);
    const previousDisabled = Boolean(min && monthIndex(view) <= monthIndex(min));
    const nextDisabled = Boolean(max && monthIndex(last) >= monthIndex(max));
    const context = this.#context(locale);
    const previous = html`<button
      type="button"
      class="nav"
      aria-label=${strings.previousMonth}
      aria-disabled=${previousDisabled ? 'true' : 'false'}
      @click=${() => this.#step(-1)}
    >
      ${chevron('previous')}
    </button>`;
    const next = html`<button
      type="button"
      class="nav"
      aria-label=${strings.nextMonth}
      aria-disabled=${nextDisabled ? 'true' : 'false'}
      @click=${() => this.#step(1)}
    >
      ${chevron('next')}
    </button>`;
    const multiple = count > 1;
    const title = multiple
      ? `${formatMonthYear(locale, view.y, view.m)} – ${formatMonthYear(locale, last.y, last.m)}`
      : formatMonthYear(locale, view.y, view.m);
    const heading = html`<div class="head">
      ${previous}
      <h2 class="heading" id="h0" aria-live="polite" aria-atomic="true">${title}</h2>
      ${next}
    </div>`;
    const months = Array.from({ length: count }, (_, index) => {
      const month = addMonths(view, index);
      return html`<div class="month">
        ${multiple ? nothing : heading} ${this.#renderGrid(month, context, multiple, locale)}
      </div>`;
    });
    return html`<div class=${classMap({ calendar: true, rtl: this.#locale.isRtl })}>
      ${multiple ? heading : nothing}
      <div
        class=${classMap({ months: true, rtl: this.#locale.isRtl })}
        @click=${this.#onClick}
        @keydown=${this.#onKeydown}
        @pointerover=${this.#onPointerOver}
      >
        ${months}
      </div>
    </div>`;
  }

  #context(locale: string): RenderContext {
    let from = parseIso(this.start);
    let to = parseIso(this.end);
    let preview = false;
    if (this.mode === 'range' && from && !to) {
      to = parseIso(this._hover);
      preview = Boolean(to);
    }
    if (from && to && compareDates(from, to) > 0) [from, to] = [to, from];
    return {
      locale,
      today: this.#today(),
      single: parseIso(this.value),
      from: this.mode === 'range' ? from : null,
      to: this.mode === 'range' ? to : null,
      preview,
    };
  }

  #renderGrid(
    month: YMD,
    context: RenderContext,
    multiple: boolean,
    labelLocale: string,
  ): TemplateResult {
    const { locale } = context;
    const firstDay = this.weekStart ?? firstDayOfWeek(locale);
    const hideOutside = this.hideOutsideDays;
    const offset = (weekday(month) - firstDay + 7) % 7;
    const rows = hideOutside ? Math.ceil((offset + daysInMonth(month.y, month.m)) / 7) : 6;
    const first = addDays(month, -offset);
    const names = Array.from({ length: 7 }, (_, i) => (firstDay + i) % 7);
    const label = multiple ? formatMonthYear(labelLocale, month.y, month.m) : undefined;
    return html`<table
      role="grid"
      aria-labelledby=${label ? nothing : 'h0'}
      aria-label=${label ?? nothing}
    >
      <thead>
        <tr>
          ${names.map(
            (dow) =>
              html`<th scope="col" abbr=${weekdayName(locale, dow, 'long')}>
                ${weekdayName(locale, dow, 'short')}
              </th>`,
          )}
        </tr>
      </thead>
      <tbody>
        ${Array.from({ length: rows }, (_, row) => {
          const cells = Array.from({ length: 7 }, (_, column) => {
            const day = addDays(first, row * 7 + column);
            const outside = day.m !== month.m;
            if (outside && hideOutside) return html`<td role="gridcell" aria-hidden="true"></td>`;
            return this.#renderDay(day, outside, context);
          });
          return html`<tr>
            ${cells}
          </tr>`;
        })}
      </tbody>
    </table>`;
  }

  #renderDay(day: YMD, outside: boolean, context: RenderContext): TemplateResult {
    // An adjacent-month day is an inactive copy (Astryx): never selected, in range or today.
    if (outside) {
      return html`<td role="gridcell" aria-selected="false">
        <button
          type="button"
          class="day outside disabled"
          data-date=${toIso(day)}
          data-outside=""
          tabindex="-1"
          aria-label=${formatFullDate(context.locale, day)}
          aria-disabled="true"
        >
          ${formatDayNumber(context.locale, day.d)}
        </button>
      </td>`;
    }
    const { from, to, preview } = context;
    const isEdge =
      this.mode === 'range'
        ? sameDate(day, from) || (!preview && sameDate(day, to))
        : sameDate(day, context.single);
    const between = Boolean(from && to && compareDates(day, from) > 0 && compareDates(day, to) < 0);
    const previewEnd = preview && sameDate(day, to) && !sameDate(day, from);
    const disabled = this.#disabled(day);
    const isToday = sameDate(day, context.today);
    const tabStop = sameDate(day, this._focus);
    const selected = isEdge || (between && !preview);
    // Continuous range band: painted on the cell so it runs unbroken from edge to edge.
    const hasSpan = Boolean(from && to && compareDates(from, to) < 0);
    const band = between || previewEnd || (hasSpan && isEdge);
    const bandStart = hasSpan && !previewEnd && sameDate(day, from);
    const bandEnd = hasSpan && !preview && sameDate(day, to);
    return html`<td
      role="gridcell"
      class=${classMap({ band, 'band-start': bandStart, 'band-end': bandEnd })}
      aria-selected=${selected ? 'true' : 'false'}
    >
      <button
        type="button"
        class=${classMap({
          day: true,
          today: isToday,
          selected: isEdge && !previewEnd,
          'in-range': between || previewEnd,
          disabled,
        })}
        data-date=${toIso(day)}
        tabindex=${tabStop ? '0' : '-1'}
        aria-label=${formatFullDate(context.locale, day)}
        aria-current=${isToday ? 'date' : nothing}
        aria-disabled=${disabled ? 'true' : nothing}
      >
        ${formatDayNumber(context.locale, day.d)}
      </button>
    </td>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-calendar': UndCalendar;
  }
}
