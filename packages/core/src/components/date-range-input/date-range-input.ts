import type { PropertyValues } from 'lit';
import type { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { UndCalendar, type CalendarChangeDetail } from '../calendar/calendar.js';
import { UndFieldElement, type FieldParts, type NativeControl } from '../form-field/field-base.js';
import { createPart, idList } from '../form-field/field-helpers.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { textFieldStyles } from '../text-field/text-field.styles.js';
import { createFieldExtras, type FieldExtras } from '../date-input/field-extras.js';
import { CalendarPicker } from '../shared/calendar-picker.js';
import { checkDateText, datePattern } from '../shared/date-check.js';
import { dateFieldStyles } from '../shared/date-field.styles.js';
import { fillMessage, getDateStrings } from '../shared/date-strings.js';
import {
  compareDates,
  dateTextFormat,
  parseIso,
  resolveLocale,
  today as localToday,
  type DateTextFormat,
  type YMD,
} from '../shared/date-utils.js';

export type DateRangeInputSize = 'sm' | 'md' | 'lg';

/**
 * A date range field: two text inputs (start and end) in one labelled group,
 * and a button that opens a range `und-calendar` in a popover dialog. The first
 * calendar click sets the start, the second sets the end (they swap when the
 * end is earlier). Values are ISO `YYYY-MM-DD` strings; a form submits them as
 * `<name>-start` and `<name>-end`. Typing, formatting, min and max work as in
 * `und-date-input`, and an end before the start is reported as invalid. Dates
 * are never converted between time zones.
 *
 * Elements with `slot="presets"` are moved into the popover above the
 * calendar. A preset that has `data-start` and `data-end` attributes
 * (`YYYY-MM-DD`) sets the range when activated.
 *
 * @summary A start and end date field with a range calendar.
 * @tag und-date-range-input
 *
 * @slot presets - Preset buttons shown above the calendar, such as "Last 7 days".
 *
 * @fires {CustomEvent<{ start: string; end: string }>} und-change - The range was committed: both dates are set or both are empty.
 * @fires {Event} input - Native input event of either text input.
 * @fires {Event} change - Native change event of either text input.
 *
 * @cssprop [--und-date-input-button-size] - Size of the calendar button.
 * @cssprop [--und-calendar-day-size] - Size of a day in the popover.
 */
export class UndDateRangeInput extends UndFieldElement {
  static override tagName = 'und-date-range-input';
  static override defaultStatusVariant = 'attached' as const;
  static override lightStyles = [fieldStyles, errorSummaryStyles, textFieldStyles, dateFieldStyles];

  /** Registers the element and `und-calendar`, which its popover uses. */
  static override define(this: typeof UndElement, tagName?: string): void {
    super.define(tagName);
    UndCalendar.define();
  }

  static override properties = {
    start: { reflect: true },
    end: { reflect: true },
    defaultStart: { attribute: 'default-start' },
    defaultEnd: { attribute: 'default-end' },
    min: {},
    max: {},
    locale: {},
    format: { reflect: true },
    size: { reflect: true },
    readOnly: { type: Boolean, attribute: 'readonly', reflect: true },
    placeholder: {},
    weekStart: { type: Number, attribute: 'week-start' },
    months: { type: Number },
    isDateDisabled: { attribute: false },
    clearable: { type: Boolean, reflect: true },
  };

  /**
   * Shows a clear button while the range is set.
   * @attr clearable
   */
  declare clearable: boolean;

  /**
   * Range start, `YYYY-MM-DD`, or empty.
   * @attr start
   */
  declare start: string;

  /**
   * Range end, `YYYY-MM-DD`, or empty.
   * @attr end
   */
  declare end: string;

  /**
   * Start restored on form reset (defaults to the initial `start`).
   * @attr default-start
   */
  declare defaultStart: string | undefined;

  /**
   * End restored on form reset (defaults to the initial `end`).
   * @attr default-end
   */
  declare defaultEnd: string | undefined;

  /**
   * Earliest allowed date, `YYYY-MM-DD`.
   * @attr min
   */
  declare min: string | undefined;

  /**
   * Latest allowed date, `YYYY-MM-DD`.
   * @attr max
   */
  declare max: string | undefined;

  /**
   * BCP 47 tag for the text format and the calendar. Defaults to the page language.
   * @attr locale
   */
  declare locale: string | undefined;

  /**
   * `locale` shows and parses the locale order; `iso` shows `yyyy-mm-dd`.
   * @attr format
   */
  declare format: 'locale' | 'iso';

  /**
   * Size of the field.
   * @attr size
   */
  declare size: DateRangeInputSize;

  /**
   * Makes the values read-only.
   * @attr readonly
   */
  declare readOnly: boolean;

  /**
   * Prompt shown while the range is empty and the field is not being edited.
   * Defaults to "Select date range".
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  /**
   * First day of the week in the calendar, 0 (Sunday) to 6.
   * @attr week-start
   */
  declare weekStart: number | undefined;

  /**
   * Months shown side by side in the calendar (1 to 3). Two is the default.
   * @attr months
   */
  declare months: number | undefined;

  /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
  declare isDateDisabled: ((date: string) => boolean) | undefined;

  #locale = new LocaleDirController(this);
  #picker = new CalendarPicker(this, {
    getAnchor: () => this.#box ?? null,
    getDirection: () => this.#locale.dir,
    getLabel: () => this.label ?? '',
    configure: (calendar) => this.#configure(calendar),
    onChange: (detail) => this.#onCalendar(detail),
    onPreset: (start, end) => {
      if (parseIso(start) && parseIso(end)) this.#setRange(start, end, true);
    },
  });
  #extras: FieldExtras | undefined;
  /** The start input shows the whole range as one summary (the field is not being edited). */
  #summary = false;
  #box: HTMLElement | undefined;
  #group: HTMLElement | undefined;
  #endInput: HTMLInputElement | undefined;
  #hiddenStart: HTMLInputElement | undefined;
  #hiddenEnd: HTMLInputElement | undefined;
  #hint: HTMLElement | undefined;
  #startLabel: HTMLElement | undefined;
  #endLabel: HTMLElement | undefined;
  #fromText = { start: undefined as string | undefined, end: undefined as string | undefined };
  #shape = '';
  #committed = '';
  #endError = '';

  constructor() {
    super();
    this.start = '';
    this.end = '';
    this.format = 'locale';
    this.clearable = false;
    this.size = 'md';
    this.readOnly = false;
  }

  /** The start text input. */
  get input(): HTMLInputElement | undefined {
    return this.control as HTMLInputElement | undefined;
  }

  /** The end text input. */
  get endInput(): HTMLInputElement | undefined {
    return this.#endInput;
  }

  /** Opens the calendar. */
  openCalendar(): void {
    this.#picker.open();
  }

  /** Closes the calendar. */
  closeCalendar(): void {
    this.#picker.close();
  }

  #lang(): string {
    return resolveLocale(this.locale || this.#locale.lang);
  }

  #textFormat(): DateTextFormat {
    return dateTextFormat(this.#lang(), this.format === 'iso' ? 'iso' : 'locale');
  }

  protected override createControl(): NativeControl {
    const input = createPart('input', 'und-text-field__input', 'control');
    input.type = 'text';
    return input;
  }

  /** The label is a group label, not a `<label for>`: it names both inputs together. */
  protected override createLabel(): HTMLElement {
    const label = createPart('span', 'und-field__label', 'label');
    label.id = `${this.baseId}-label`;
    return label;
  }

  protected override get shownError(): string {
    return super.shownError || this.#endError;
  }

  protected override assemble(parts: FieldParts): void {
    const start = parts.control as HTMLInputElement;
    const end = createPart('input', 'und-text-field__input', 'control-end');
    end.type = 'text';
    end.id = `${this.baseId}-end`;
    this.#endInput = end;
    start.classList.add('und-text-field__input');
    this.defaultStart ??= this.start;
    this.defaultEnd ??= this.end;
    this.#committed = `${this.start}/${this.end}`;
    const field = createPart('div', 'und-field', 'field');
    const box = createPart('div', 'und-text-field', 'box');
    this.#box = box;
    const group = createPart('div', 'und-date-field__range', 'range');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-labelledby', parts.label.id);
    // Real (visually hidden) labels: each input is named "Start date" or "End date",
    // and the group's label names the pair.
    const startLabel = createPart('label', 'und-date-field__sr', 'start-label');
    startLabel.htmlFor = start.id;
    const endLabel = createPart('label', 'und-date-field__sr', 'end-label');
    endLabel.htmlFor = end.id;
    this.#startLabel = startLabel;
    this.#endLabel = endLabel;
    const separator = createPart('span', 'und-date-field__separator', 'separator');
    separator.setAttribute('aria-hidden', 'true');
    separator.textContent = '–';
    group.append(startLabel, start, separator, endLabel, end);
    const { button, popover } = this.#picker.build();
    const presets = [...this.querySelectorAll(':scope > [slot="presets"]')];
    this.#picker.presets.append(...presets);
    const adornment = createPart('span', 'und-text-field__adornment', 'end');
    adornment.append(button);
    box.append(adornment, group);
    this.#extras = createFieldExtras(() => this.#clearRange());
    this.#extras.attach(box);
    this.#group = group;
    box.addEventListener('focusin', () => this.#syncCompact());
    box.addEventListener('focusout', () => queueMicrotask(() => this.#syncCompact()));
    const hint = createPart('span', 'und-date-field__sr', 'format-hint');
    hint.id = `${this.baseId}-format`;
    this.#hint = hint;
    const hiddenStart = createPart('input', 'und-date-field__value', 'value-start');
    const hiddenEnd = createPart('input', 'und-date-field__value', 'value-end');
    hiddenStart.type = 'hidden';
    hiddenEnd.type = 'hidden';
    this.#hiddenStart = hiddenStart;
    this.#hiddenEnd = hiddenEnd;
    field.append(
      parts.label,
      parts.description,
      box,
      hint,
      popover,
      hiddenStart,
      hiddenEnd,
      parts.error,
    );
    this.prepend(field);
    parts.label.addEventListener('click', () => start.focus());
    box.addEventListener('click', (event) => {
      if (event.target === box) start.focus();
    });
    for (const input of [start, end]) {
      input.addEventListener('input', () => this.#readText());
      input.addEventListener('change', () => this.#commit());
      input.addEventListener('keydown', (event) => {
        if (event.altKey && event.key === 'ArrowDown') {
          event.preventDefault();
          this.#picker.open();
        }
      });
    }
    end.addEventListener('invalid', () => {
      if (this.error) return;
      this.#endError = end.validationMessage;
      this.requestUpdate();
    });
    end.addEventListener('input', () => this.#refreshEndError());
  }

  /**
   * An empty range that is not being edited reads as one prompt, "Select date
   * range" (Astryx DateRangeInput): the end input and the dash step aside and
   * the start input carries the prompt as its placeholder.
   */
  #syncCompact(): void {
    const input = this.input;
    const end = this.#endInput;
    const group = this.#group;
    if (!input || !end || !group) return;
    const editing = input.matches(':focus') || end.matches(':focus');
    const s = parseIso(this.start);
    const e = parseIso(this.end);
    const complete = Boolean(s && e && compareDates(e, s) >= 0);
    const empty = !this.start && !this.end && !input.value && !end.value;
    const summary = !editing && complete;
    const compact = summary || (!editing && empty);
    const format = this.#textFormat();
    if (summary && s && e) {
      input.value = this.#summaryText(s, e);
      this.#summary = true;
    } else if (this.#summary) {
      // Back to editing: the two inputs carry the editable texts again.
      input.value = s ? format.format(s) : '';
      end.value = e ? format.format(e) : '';
      this.#summary = false;
    }
    group.toggleAttribute('data-compact', compact);
    input.placeholder = compact
      ? (this.placeholder ?? getDateStrings().selectRange)
      : datePattern(format);
  }

  /** "Jan 1 – Jan 31", with the year when the range leaves the current year. */
  #summaryText(start: YMD, end: YMD): string {
    const lang = this.#lang();
    const sameYear = start.y === end.y && start.y === localToday().y;
    const options: Intl.DateTimeFormatOptions = sameYear
      ? { month: 'short', day: 'numeric', timeZone: 'UTC' }
      : { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' };
    const text = (date: YMD): string =>
      new Intl.DateTimeFormat(lang, options).format(new Date(Date.UTC(date.y, date.m - 1, date.d)));
    return `${text(start)} – ${text(end)}`;
  }

  #clearRange(): void {
    const input = this.input;
    const end = this.#endInput;
    if (!input || !end) return;
    this.#summary = false;
    input.value = '';
    end.value = '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    input.focus();
  }

  #refreshEndError(): void {
    const end = this.#endInput;
    if (!end || !this.#endError) return;
    this.#endError = end.validity.valid ? '' : end.validationMessage;
    this.requestUpdate();
  }

  #configure(calendar: UndCalendar): void {
    calendar.mode = 'range';
    calendar.start = parseIso(this.start) ? this.start : '';
    calendar.end = parseIso(this.end) ? this.end : '';
    calendar.min = this.min;
    calendar.max = this.max;
    calendar.locale = this.#lang();
    calendar.weekStart = this.weekStart;
    calendar.months = this.months ?? 2;
    calendar.isDateDisabled = this.isDateDisabled;
  }

  #onCalendar(detail: CalendarChangeDetail): boolean {
    this.#setRange(detail.start, detail.end, detail.complete);
    return detail.complete;
  }

  /** Writes both texts from ISO values and reports the change as typing would. */
  #setRange(start: string, end: string, commit: boolean): void {
    const input = this.input;
    const endInput = this.#endInput;
    if (!input || !endInput) return;
    const format = this.#textFormat();
    const s = parseIso(start);
    const e = parseIso(end);
    input.value = s ? format.format(s) : '';
    endInput.value = e ? format.format(e) : '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    if (commit) input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  #options(): Parameters<typeof checkDateText>[1] {
    return {
      format: this.#textFormat(),
      locale: this.#lang(),
      min: this.min,
      max: this.max,
      isDisabled: this.isDateDisabled,
    };
  }

  /** Parses both texts and updates the values and validity. */
  #readText(): void {
    const input = this.input;
    const endInput = this.#endInput;
    if (!input || !endInput) return;
    const options = this.#options();
    const start = checkDateText(input.value, options).iso;
    const end = checkDateText(endInput.value, options).iso;
    this.#fromText = { start, end };
    this.start = start;
    this.end = end;
    if (this.#hiddenStart) this.#hiddenStart.value = start;
    if (this.#hiddenEnd) this.#hiddenEnd.value = end;
    this.#validate();
  }

  #commit(): void {
    const input = this.input;
    const endInput = this.#endInput;
    if (!input || !endInput) return;
    const format = this.#textFormat();
    const s = parseIso(this.start);
    const e = parseIso(this.end);
    if (s) input.value = format.format(s);
    if (e) endInput.value = format.format(e);
    const incomplete = Boolean(this.start) !== Boolean(this.end);
    const key = `${this.start}/${this.end}`;
    if (!incomplete && key !== this.#committed) {
      this.#committed = key;
      this.emit('und-change', { start: this.start, end: this.end });
    }
  }

  #validate(): void {
    const input = this.input;
    const endInput = this.#endInput;
    if (!input || !endInput || this.#summary) return;
    const options = this.#options();
    const s = checkDateText(input.value, options);
    const e = checkDateText(endInput.value, options);
    let endMessage = e.message;
    const first = parseIso(s.iso);
    const last = parseIso(e.iso);
    if (!endMessage && first && last && compareDates(last, first) < 0) {
      endMessage = getDateStrings().rangeOrder;
    }
    if (!this.error) input.setCustomValidity(s.message);
    endInput.setCustomValidity(this.error ? '' : endMessage);
  }

  protected override resetControl(): void {
    const input = this.input;
    const endInput = this.#endInput;
    if (!input || !endInput) return;
    const format = this.#textFormat();
    const start = this.defaultStart ?? '';
    const end = this.defaultEnd ?? '';
    const s = parseIso(start);
    const e = parseIso(end);
    input.value = s ? format.format(s) : '';
    endInput.value = e ? format.format(e) : '';
    this.#fromText = { start, end };
    this.start = start;
    this.end = end;
    this.#committed = `${start}/${end}`;
    this.#endError = '';
    this.#validate();
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    const input = this.input;
    const endInput = this.#endInput;
    if (!input || !endInput) return;
    const format = this.#textFormat();
    const shape = `${this.#lang()}|${this.format}`;
    const reshape = shape !== this.#shape;
    const write = (target: HTMLInputElement, iso: string, key: 'start' | 'end'): void => {
      const date = parseIso(iso);
      if (iso !== this.#fromText[key]) {
        target.value = date ? format.format(date) : '';
        this.#fromText[key] = iso;
      } else if (reshape && date) {
        target.value = format.format(date);
      }
    };
    write(input, this.start, 'start');
    write(endInput, this.end, 'end');
    this.#shape = shape;
    const strings = getDateStrings();
    const pattern = datePattern(format);
    for (const target of [input, endInput]) {
      target.type = 'text';
      target.readOnly = this.readOnly;
      target.removeAttribute('name');
      target.autocomplete = 'off';
      target.placeholder = pattern;
      target.required = this.required;
      target.disabled = this.disabled;
    }
    if (this.#startLabel) this.#startLabel.textContent = strings.startDate;
    if (this.#endLabel) this.#endLabel.textContent = strings.endDate;
    if (this.#hint) {
      this.#hint.textContent = fillMessage(strings.formatHint, { pattern });
      input.setAttribute(
        'aria-describedby',
        idList(input.getAttribute('aria-describedby'), this.#hint.id),
      );
    }
    // The end input shares the group's description, error and validity state.
    const describedBy = input.getAttribute('aria-describedby');
    if (describedBy) endInput.setAttribute('aria-describedby', describedBy);
    else endInput.removeAttribute('aria-describedby');
    if (this.shownError) endInput.setAttribute('aria-invalid', 'true');
    else endInput.removeAttribute('aria-invalid');
    for (const [hidden, suffix, value] of [
      [this.#hiddenStart, 'start', this.start],
      [this.#hiddenEnd, 'end', this.end],
    ] as const) {
      if (!hidden) continue;
      if (this.name) hidden.name = `${this.name}-${suffix}`;
      else hidden.removeAttribute('name');
      hidden.value = value;
      hidden.disabled = this.disabled;
    }
    // The group label names disabled inputs too, so it is exempt from text contrast like theirs.
    if (this.disabled) this.#group?.setAttribute('aria-disabled', 'true');
    else this.#group?.removeAttribute('aria-disabled');
    this.#picker.setDisabled(this.disabled || this.readOnly);
    this.#picker.refreshLabels();
    this.#validate();
    this.#syncCompact();
    this.#extras?.sync(
      this.#box,
      this.clearable && Boolean(this.start || this.end) && !this.disabled && !this.readOnly,
      this.shownStatus,
    );
    this.#box?.classList.toggle('und-text-field--sm', this.size === 'sm');
    this.#box?.classList.toggle('und-text-field--lg', this.size === 'lg');
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-date-range-input': UndDateRangeInput;
  }
}
