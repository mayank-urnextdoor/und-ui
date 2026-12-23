import type { PropertyValues } from 'lit';
import type { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { UndCalendar, type CalendarChangeDetail } from '../calendar/calendar.js';
import { UndFieldElement, type FieldParts, type NativeControl } from '../form-field/field-base.js';
import { createPart, idList, PART_ATTRIBUTE } from '../form-field/field-helpers.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { textFieldStyles } from '../text-field/text-field.styles.js';
import { createFieldExtras, type FieldExtras } from './field-extras.js';
import { CalendarPicker } from '../shared/calendar-picker.js';
import { checkDateText, datePattern } from '../shared/date-check.js';
import { dateFieldStyles } from '../shared/date-field.styles.js';
import { fillMessage, getDateStrings } from '../shared/date-strings.js';
import { HOST_ARIA_ATTRIBUTES, HostAria } from '../shared/host-aria.js';
import {
  dateTextFormat,
  parseIso,
  resolveLocale,
  toIso,
  type DateTextFormat,
  type YMD,
} from '../shared/date-utils.js';

export type DateInputSize = 'sm' | 'md' | 'lg';
export type DateInputFormat =
  'locale' | 'iso' | 'date' | 'date_long' | 'date_weekday' | 'system_date';

/** Intl options of the display formats that read as words. */
const DISPLAY_OPTIONS: Record<string, Intl.DateTimeFormatOptions> = {
  date: { month: 'short', day: 'numeric', year: 'numeric' },
  date_long: { month: 'long', day: 'numeric', year: 'numeric' },
  date_weekday: { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' },
};

/**
 * A date field: a real text input with locale-aware typing, plus a button that
 * opens an `und-calendar` in a popover dialog. The value is an ISO
 * `YYYY-MM-DD` string, and that string is what a form submits. Typing accepts
 * the locale order (`22/11/2033` for `en-IN`) or ISO, and is re-formatted when
 * the field loses focus. The native input, label, description and error live
 * in the light DOM (ADR 0002), so autofill, `label for` and `und-form-field`
 * keep working. Dates are never converted between time zones.
 *
 * Alt+Down Arrow in the input opens the calendar. Min and max are checked
 * while typing and in the calendar; messages show after a failed submit.
 *
 * @summary A text date field with a calendar popover.
 * @tag und-date-input
 *
 * @fires {CustomEvent<{ value: string }>} und-change - The date was committed (blur, Enter, or a calendar choice). `value` is `YYYY-MM-DD`, or empty.
 * @fires {Event} input - Native input event of the text input.
 * @fires {Event} change - Native change event of the text input.
 *
 * @cssprop [--und-date-input-button-size] - Size of the calendar button.
 * @cssprop [--und-calendar-day-size] - Size of a day in the popover.
 */
export class UndDateInput extends UndFieldElement {
  static override tagName = 'und-date-input';
  static override defaultStatusVariant = 'attached' as const;
  static override lightStyles = [fieldStyles, errorSummaryStyles, textFieldStyles, dateFieldStyles];

  /** Registers the element and `und-calendar`, which its popover uses. */
  static override define(this: typeof UndElement, tagName?: string): void {
    super.define(tagName);
    UndCalendar.define();
  }

  static override properties = {
    value: { reflect: true },
    defaultValue: { attribute: 'default-value' },
    min: {},
    max: {},
    locale: {},
    format: { reflect: true },
    size: { reflect: true },
    readOnly: { type: Boolean, attribute: 'readonly', reflect: true },
    placeholder: {},
    autocomplete: {},
    weekStart: { type: Number, attribute: 'week-start' },
    months: { type: Number },
    isDateDisabled: { attribute: false },
    formatDate: { attribute: false },
    clearable: { type: Boolean, reflect: true },
  };

  /**
   * The date, `YYYY-MM-DD`, or empty.
   * @attr value
   */
  declare value: string;

  /**
   * Value restored on form reset (defaults to the initial `value`).
   * @attr default-value
   */
  declare defaultValue: string | undefined;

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
   * Shows a clear button while the field has a value.
   * @attr clearable
   */
  declare clearable: boolean;

  /**
   * Formats the date shown while the field is not focused. Receives `YYYY-MM-DD`.
   * Typing still uses the locale text.
   */
  declare formatDate: ((iso: string) => string) | undefined;

  /**
   * `locale` shows and parses the locale order (`en-IN`: `dd/mm/yyyy`); `iso` shows `yyyy-mm-dd`.
   * `date` (`Mar 21, 2026`), `date_long` (`March 21, 2026`), `date_weekday` (`Sat, Mar 21, 2026`)
   * and `system_date` (`2026-03-21`) are display formats: the field shows them while it is not
   * focused and switches to the editable locale text on focus.
   * @attr format
   */
  declare format: DateInputFormat;

  /**
   * Size of the field.
   * @attr size
   */
  declare size: DateInputSize;

  /**
   * Makes the value read-only (the calendar button is disabled).
   * @attr readonly
   */
  declare readOnly: boolean;

  /**
   * Placeholder. Defaults to the format pattern, such as `dd/mm/yyyy`.
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  /**
   * Autofill hint, for example `bday`. Off by default.
   * @attr autocomplete
   */
  declare autocomplete: string | undefined;

  /**
   * First day of the week in the calendar, 0 (Sunday) to 6.
   * @attr week-start
   */
  declare weekStart: number | undefined;

  /**
   * Months shown side by side in the calendar (1 to 3).
   * @attr months
   */
  declare months: number | undefined;

  /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
  declare isDateDisabled: ((date: string) => boolean) | undefined;

  static override get observedAttributes(): string[] {
    return [...super.observedAttributes, ...HOST_ARIA_ATTRIBUTES];
  }

  #locale = new LocaleDirController(this);
  #hostAria = new HostAria();
  #picker = new CalendarPicker(this, {
    getAnchor: () => this.#box ?? null,
    getDirection: () => this.#locale.dir,
    getLabel: () => this.label ?? '',
    configure: (calendar) => this.#configure(calendar),
    onChange: (detail) => this.#onCalendar(detail),
  });
  #box: HTMLElement | undefined;
  #hidden: HTMLInputElement | undefined;
  #hint: HTMLElement | undefined;
  /** The value last produced by typing, so a property write is told apart from it. */
  #fromText: string | undefined;
  #shape = '';
  #committed = '';

  constructor() {
    super();
    this.value = '';
    this.format = 'locale';
    this.clearable = false;
    this.size = 'md';
    this.readOnly = false;
  }

  /** The text input. */
  get input(): HTMLInputElement | undefined {
    return this.control as HTMLInputElement | undefined;
  }

  /** Opens the calendar. */
  openCalendar(): void {
    this.#picker.open();
  }

  /** Closes the calendar. */
  closeCalendar(): void {
    this.#picker.close();
  }

  #extras: FieldExtras | undefined;

  #clearValue(): void {
    const input = this.input;
    if (!input) return;
    input.value = '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    input.focus();
  }

  #isDisplayFormat(): boolean {
    return (
      Boolean(this.formatDate) ||
      this.format in DISPLAY_OPTIONS ||
      this.format === 'system_date' ||
      this.#otherCalendar()
    );
  }

  /**
   * True when `format="locale"` meets a non-Gregorian calendar (`-u-ca-japanese`):
   * the numeric text is Gregorian, so the committed date reads as a long date in
   * that calendar instead ("October 30, 8 Reiwa").
   */
  #otherCalendar(): boolean {
    if (this.format !== 'locale') return false;
    try {
      const { calendar } = new Intl.DateTimeFormat(this.#lang()).resolvedOptions();
      return calendar !== 'gregory' && calendar !== 'iso8601';
    } catch {
      return false;
    }
  }

  #lang(): string {
    return resolveLocale(this.locale || this.#locale.lang);
  }

  #textFormat(): DateTextFormat {
    return dateTextFormat(this.#lang(), this.format === 'iso' ? 'iso' : 'locale');
  }

  /** The text for a date: the display format while the field is not focused, else the editable text. */
  #text(date: YMD): string {
    const input = this.input;
    if (!input?.matches(':focus')) {
      const iso = toIso(date);
      try {
        if (this.formatDate) return this.formatDate(iso);
        if (this.format === 'system_date') return iso;
        const options = DISPLAY_OPTIONS[this.#otherCalendar() ? 'date_long' : this.format];
        if (options) {
          return new Intl.DateTimeFormat(this.#lang(), { ...options, timeZone: 'UTC' }).format(
            new Date(Date.UTC(date.y, date.m - 1, date.d)),
          );
        }
      } catch {
        /* fall back to the editable text */
      }
    }
    return this.#textFormat().format(date);
  }

  protected override findProvidedControl(): NativeControl | null {
    return this.querySelector<HTMLInputElement>(`:scope > input:not([${PART_ATTRIBUTE}])`);
  }

  protected override createControl(): NativeControl {
    const input = createPart('input', 'und-text-field__input', 'control');
    input.type = 'text';
    return input;
  }

  protected override assemble(parts: FieldParts): void {
    const input = parts.control as HTMLInputElement;
    input.classList.add('und-text-field__input');
    input.type = 'text';
    const typed = input.value ? this.#textFormat().parse(input.value) : null;
    if (!this.value && typed) this.value = toIso(typed);
    this.defaultValue ??= this.value;
    this.#committed = this.value;
    const field = createPart('div', 'und-field', 'field');
    const box = createPart('div', 'und-text-field', 'box');
    this.#box = box;
    const { button, popover } = this.#picker.build();
    // The calendar button leads the field (Astryx DateInput), before the input.
    const adornment = createPart('span', 'und-text-field__adornment', 'end');
    adornment.append(button);
    box.append(adornment, input);
    this.#extras = createFieldExtras(() => this.#clearValue());
    this.#extras.attach(box);
    const hidden = createPart('input', 'und-date-field__value', 'value');
    hidden.type = 'hidden';
    this.#hidden = hidden;
    const hint = createPart('span', 'und-date-field__sr', 'format-hint');
    hint.id = `${this.baseId}-format`;
    this.#hint = hint;
    field.append(parts.label, parts.description, box, hint, popover, hidden, parts.error);
    this.prepend(field);
    box.addEventListener('click', (event) => {
      if (event.target === box) input.focus();
    });
    input.addEventListener('input', () => this.#readText());
    input.addEventListener('change', () => this.#commit());
    input.addEventListener('focus', () => {
      const date = parseIso(this.value);
      if (date && !input.readOnly && this.#isDisplayFormat())
        input.value = this.#textFormat().format(date);
    });
    input.addEventListener('blur', () => {
      const date = parseIso(this.value);
      if (date && this.#isDisplayFormat()) input.value = this.#text(date);
    });
    input.addEventListener('keydown', (event) => {
      if (event.altKey && event.key === 'ArrowDown') {
        event.preventDefault();
        this.#picker.open();
      }
    });
  }

  #configure(calendar: UndCalendar): void {
    calendar.mode = 'single';
    calendar.value = parseIso(this.value) ? this.value : '';
    calendar.min = this.min;
    calendar.max = this.max;
    calendar.locale = this.#lang();
    calendar.weekStart = this.weekStart;
    calendar.months = this.months ?? 1;
    calendar.isDateDisabled = this.isDateDisabled;
  }

  #onCalendar(detail: CalendarChangeDetail): boolean {
    const input = this.input;
    const date = parseIso(detail.value);
    if (!input || !date) return false;
    input.value = this.#textFormat().format(date);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }

  #check(text: string): { iso: string; message: string } {
    return checkDateText(text, {
      format: this.#textFormat(),
      locale: this.#lang(),
      min: this.min,
      max: this.max,
      isDisabled: this.isDateDisabled,
    });
  }

  /** Parses the text and updates the value and validity. */
  #readText(): void {
    const input = this.input;
    if (!input) return;
    const { iso } = this.#check(input.value);
    this.#fromText = iso;
    this.value = iso;
    if (this.#hidden) this.#hidden.value = iso;
    this.#validate();
  }

  /** Re-formats valid text and reports the committed value. */
  #commit(): void {
    const input = this.input;
    if (!input) return;
    const date = parseIso(this.value);
    if (date) input.value = this.#text(date);
    if (this.value !== this.#committed) {
      this.#committed = this.value;
      this.emit('und-change', { value: this.value });
    }
  }

  #validate(): void {
    const input = this.input;
    if (!input || this.error) return;
    input.setCustomValidity(this.#check(input.value).message);
  }

  protected override resetControl(): void {
    const input = this.input;
    if (!input) return;
    const iso = this.defaultValue ?? '';
    const date = parseIso(iso);
    input.value = date ? this.#text(date) : '';
    this.#fromText = iso;
    this.value = iso;
    this.#committed = iso;
    if (this.#hidden) this.#hidden.value = iso;
    this.#validate();
  }

  override attributeChangedCallback(name: string, old: string | null, value: string | null): void {
    super.attributeChangedCallback(name, old, value);
    if (value !== null && name.startsWith('aria-')) this.requestUpdate();
  }

  protected override updated(changed: PropertyValues<this>): void {
    this.#hostAria.absorb(this);
    if (this.input) {
      HostAria.fallbackName(this, this.input, getDateStrings().date, Boolean(this.label));
    }
    super.updated(changed);
    const input = this.input;
    if (!input) return;
    this.#extras?.sync(
      this.#box,
      this.clearable && Boolean(this.value) && !this.disabled && !this.readOnly,
      this.shownStatus,
    );
    const format = this.#textFormat();
    const shape = `${this.#lang()}|${this.format}`;
    const date = parseIso(this.value);
    if (this.value !== this.#fromText) {
      input.value = date ? this.#text(date) : '';
      this.#fromText = this.value;
    } else if (shape !== this.#shape && date) {
      input.value = this.#text(date);
    }
    this.#shape = shape;
    input.type = 'text';
    input.readOnly = this.readOnly;
    input.removeAttribute('name');
    input.setAttribute('autocomplete', this.autocomplete ?? 'off');
    const pattern = datePattern(format);
    input.placeholder = this.placeholder ?? pattern;
    if (this.#hint) {
      this.#hint.textContent = fillMessage(getDateStrings().formatHint, { pattern });
      input.setAttribute(
        'aria-describedby',
        idList(input.getAttribute('aria-describedby'), this.#hint.id),
      );
    }
    this.#hostAria.applyTo(input);
    if (this.#hidden) {
      if (this.name) this.#hidden.name = this.name;
      else this.#hidden.removeAttribute('name');
      this.#hidden.value = this.value;
      this.#hidden.disabled = this.disabled;
    }
    this.#picker.setDisabled(this.disabled || this.readOnly);
    this.#picker.refreshLabels();
    this.#validate();
    this.#box?.classList.toggle('und-text-field--sm', this.size === 'sm');
    this.#box?.classList.toggle('und-text-field--lg', this.size === 'lg');
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-date-input': UndDateInput;
  }
}
