import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { isServer } from '../../utils/ssr-safe.js';
import { UndCalendar } from '../calendar/calendar.js';
import { UndDateInput, type DateInputFormat } from '../date-input/date-input.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { createPart, idList, renderError, renderLabel } from '../form-field/field-helpers.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { dateFieldStyles } from '../shared/date-field.styles.js';
import { getDateStrings } from '../shared/date-strings.js';
import { parseIso, parseTimeIso, type HourCycle } from '../shared/date-utils.js';
import { UndTimeInput } from '../time-input/time-input.js';

/** Splits `YYYY-MM-DDTHH:MM` (a space is accepted too) into its two parts; both empty when invalid. */
function splitValue(value: string | undefined): [string, string] {
  const match = /^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2})$/.exec(value ?? '');
  if (!match?.[1] || !match[2] || !parseIso(match[1]) || !parseTimeIso(match[2])) return ['', ''];
  return [match[1], match[2]];
}

/**
 * A date and time field: an `und-date-input` and an `und-time-input` in one
 * labelled group. The value is a local date-time string, `YYYY-MM-DDTHH:MM`
 * (the same shape as `<input type="datetime-local">`), and that is what a form
 * submits under `name`. It is empty until both parts are filled; filling one
 * part makes the other required, so the form reports what is missing.
 *
 * Time zones: version 1 applies none. The value is the wall-clock date and
 * time the person typed, with no offset, and is never converted to or from UTC
 * or the browser's zone. Store the zone next to the value if you need it.
 * Daylight-saving gaps and overlaps are not adjusted.
 *
 * With `min` or `max`, the date part gets the date limits and the time part
 * gets the time limits only on the boundary day.
 *
 * @summary A date and a time field in one group, with a local date-time value.
 * @tag und-date-time-input
 *
 * @fires {CustomEvent<{ value: string }>} und-change - A part was committed and the combined value changed. `value` is `YYYY-MM-DDTHH:MM`, or empty.
 */
export class UndDateTimeInput extends UndElement {
  static override tagName = 'und-date-time-input';
  static formAssociated = true;

  static override styles = css`
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }
  `;

  /** Registers the element and the elements it is made of. */
  static override define(this: typeof UndElement, tagName?: string): void {
    super.define(tagName);
    UndDateInput.define();
    UndTimeInput.define();
    UndCalendar.define();
  }

  static override properties = {
    value: { reflect: true },
    defaultValue: { attribute: 'default-value' },
    label: {},
    description: {},
    error: {},
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    readOnly: { type: Boolean, attribute: 'readonly', reflect: true },
    name: { reflect: true },
    min: {},
    max: {},
    locale: {},
    hourCycle: { attribute: 'hour-cycle' },
    size: { reflect: true },
    weekStart: { type: Number, attribute: 'week-start' },
    isDateDisabled: { attribute: false },
    status: { reflect: true },
    statusMessage: { attribute: 'status-message' },
    clearable: { type: Boolean, reflect: true },
    format: { reflect: true },
  };

  /**
   * The local date and time, `YYYY-MM-DDTHH:MM`, or empty.
   * @attr value
   */
  declare value: string;

  /**
   * Value restored on form reset (defaults to the initial `value`).
   * @attr default-value
   */
  declare defaultValue: string | undefined;

  /**
   * Validation status that does not block submission: `error`, `warning` or `success`.
   * Both parts take the status colour and the message shows in a box under the row.
   * @attr status
   */
  declare status: 'error' | 'warning' | 'success' | undefined;

  /**
   * Message shown for `status`.
   * @attr status-message
   */
  declare statusMessage: string | undefined;

  /**
   * Shows a clear button in the date part while there is a value; it clears both parts.
   * @attr clearable
   */
  declare clearable: boolean;

  /**
   * Display format of the date part (`locale`, `iso`, `date`, `date_long`, `date_weekday`, `system_date`).
   * @attr format
   */
  declare format: DateInputFormat | undefined;

  /**
   * Visible label of the group.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Help text, referenced by `aria-describedby`.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Error message shown under the group, after a visually hidden "Error:".
   * @attr error
   */
  declare error: string | undefined;

  /**
   * Requires both parts.
   * @attr required
   */
  declare required: boolean;

  /**
   * Disables both parts.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Makes both parts read-only.
   * @attr readonly
   */
  declare readOnly: boolean;

  /**
   * Name submitted with the form data (`YYYY-MM-DDTHH:MM`).
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Earliest allowed date-time, `YYYY-MM-DDTHH:MM`.
   * @attr min
   */
  declare min: string | undefined;

  /**
   * Latest allowed date-time, `YYYY-MM-DDTHH:MM`.
   * @attr max
   */
  declare max: string | undefined;

  /**
   * BCP 47 tag for both parts. Defaults to the page language.
   * @attr locale
   */
  declare locale: string | undefined;

  /**
   * `auto`, `12` or `24` for the time part.
   * @attr hour-cycle
   */
  declare hourCycle: HourCycle | undefined;

  /**
   * Size of both parts.
   * @attr size
   */
  declare size: 'sm' | 'md' | 'lg';

  /**
   * First day of the week in the calendar.
   * @attr week-start
   */
  declare weekStart: number | undefined;

  /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
  declare isDateDisabled: ((date: string) => boolean) | undefined;

  #baseId = createId('und-date-time-input');
  #built = false;
  #date: UndDateInput | undefined;
  #time: UndTimeInput | undefined;
  #hidden: HTMLInputElement | undefined;
  #labelEl: HTMLElement | undefined;
  #descriptionEl: HTMLElement | undefined;
  #errorEl: HTMLElement | undefined;
  #group: HTMLElement | undefined;
  #fromParts: string | undefined;
  #committed = '';

  constructor() {
    super();
    this.value = '';
    this.required = false;
    this.disabled = false;
    this.readOnly = false;
    this.size = 'md';
    this.clearable = false;
  }

  /** The date part. */
  get dateInput(): UndDateInput | undefined {
    return this.#date;
  }

  /** The time part. */
  get timeInput(): UndTimeInput | undefined {
    return this.#time;
  }

  /** True when both parts are valid. */
  checkValidity(): boolean {
    const date = this.#date?.checkValidity() ?? true;
    return (this.#time?.checkValidity() ?? true) && date;
  }

  /** Like `checkValidity()`, and also reports the first problem to the user. */
  reportValidity(): boolean {
    return (this.#date?.reportValidity() ?? true) && (this.#time?.reportValidity() ?? true);
  }

  /** Focuses the date part. */
  override focus(options?: FocusOptions): void {
    this.#date?.focus(options);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    adoptLightStyles(this, [fieldStyles, errorSummaryStyles, dateFieldStyles]);
    if (this.#built) return;
    this.#built = true;
    this.defaultValue ??= this.value;
    this.#committed = this.value;
    const field = createPart('div', 'und-field', 'field');
    const label = createPart('span', 'und-field__label', 'label');
    label.id = `${this.#baseId}-label`;
    const description = createPart('p', 'und-field__description', 'description');
    description.id = `${this.#baseId}-description`;
    const error = createPart('p', 'und-field__error', 'error');
    error.id = `${this.#baseId}-error`;
    error.hidden = true;
    const group = createPart('div', 'und-date-time-input__row', 'row');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-labelledby', label.id);
    const date = document.createElement('und-date-input') as UndDateInput;
    const time = document.createElement('und-time-input') as UndTimeInput;
    group.append(date, time);
    const hidden = createPart('input', 'und-date-field__value', 'value');
    hidden.type = 'hidden';
    field.append(label, description, group, hidden, error);
    this.prepend(field);
    this.#date = date;
    this.#time = time;
    this.#hidden = hidden;
    this.#labelEl = label;
    this.#descriptionEl = description;
    this.#errorEl = error;
    this.#group = group;
    // On the row, below the host: the parts' own events are stopped before they leave it.
    group.addEventListener('input', this.#onPartInput);
    group.addEventListener('und-change', this.#onPartChange);
  }

  /** @internal Form reset: restore the default value. */
  formResetCallback(): void {
    this.value = this.defaultValue ?? '';
    this.#fromParts = undefined;
    this.#committed = this.value;
    this.requestUpdate();
  }

  /** @internal */
  formDisabledCallback(disabled: boolean): void {
    this.setCustomState('disabled', disabled || this.disabled);
  }

  #onPartInput = (event: Event): void => {
    if (event.target === this.#date?.input || event.target === this.#time?.input) this.#combine();
  };

  #onPartChange = (event: Event): void => {
    // The parts' own `und-change` events are replaced by the combined one.
    event.stopPropagation();
    if (this.clearable && this.#date && this.#time && !this.#date.value && this.#time.value) {
      this.#time.value = '';
    }
    this.#combine();
    if (this.value !== this.#committed) {
      this.#committed = this.value;
      this.emit('und-change', { value: this.value });
    }
  };

  /** Combines the two parts into `value`. */
  #combine(): void {
    const date = this.#date;
    const time = this.#time;
    if (!date || !time) return;
    const value = date.value && time.value ? `${date.value}T${time.value}` : '';
    this.#fromParts = value;
    this.value = value;
    if (this.#hidden) this.#hidden.value = value;
    this.#linkParts();
  }

  /** Each part becomes required once the other one has a value; time limits follow the date. */
  #linkParts(): void {
    const date = this.#date;
    const time = this.#time;
    if (!date || !time) return;
    date.required = this.required || Boolean(time.value);
    time.required = this.required || Boolean(date.value);
    const [minDate, minTime] = splitValue(this.min);
    const [maxDate, maxTime] = splitValue(this.max);
    time.min = minDate && date.value === minDate ? minTime : undefined;
    time.max = maxDate && date.value === maxDate ? maxTime : undefined;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('value') && this.value !== this.#fromParts) {
      const [d, t] = splitValue(this.value);
      if (this.#date && this.#time) {
        this.#date.value = d;
        this.#time.value = t;
      }
      this.#fromParts = this.value;
    }
  }

  protected override updated(): void {
    const date = this.#date;
    const time = this.#time;
    if (!date || !time) return;
    const strings = getDateStrings();
    const [d, t] = splitValue(this.defaultValue);
    const [minDate] = splitValue(this.min);
    const [maxDate] = splitValue(this.max);
    date.label = strings.date;
    time.label = strings.time;
    date.defaultValue = d;
    time.defaultValue = t;
    date.min = minDate || undefined;
    date.max = maxDate || undefined;
    for (const part of [date, time]) {
      part.disabled = this.disabled;
      part.readOnly = this.readOnly;
      part.size = this.size;
      part.locale = this.locale;
    }
    date.weekStart = this.weekStart;
    date.clearable = this.clearable;
    date.format = this.format ?? 'locale';
    const status = this.error ? 'error' : this.status;
    date.status = status;
    time.status = status;
    date.isDateDisabled = this.isDateDisabled;
    time.hourCycle = this.hourCycle ?? 'auto';
    this.#linkParts();
    if (this.#hidden) {
      if (this.name) this.#hidden.name = this.name;
      else this.#hidden.removeAttribute('name');
      this.#hidden.value = this.value;
      this.#hidden.disabled = this.disabled;
    }
    this.#syncParts();
  }

  #syncParts(): void {
    const label = this.#labelEl;
    const description = this.#descriptionEl;
    const error = this.#errorEl;
    const group = this.#group;
    if (!label || !description || !error || !group) return;
    const text = this.label ?? '';
    label.hidden = !text;
    if (text) renderLabel(label, text, this.required ? 'required' : undefined);
    description.textContent = this.description ?? '';
    description.hidden = !this.description;
    const status = this.error ? 'error' : this.status;
    const message = this.error || (this.status ? (this.statusMessage ?? '') : '');
    renderError(error, message, status ?? 'error', 'detached');
    group.setAttribute(
      'aria-describedby',
      idList(this.description ? description.id : '', message ? error.id : ''),
    );
    if (!group.getAttribute('aria-describedby')) group.removeAttribute('aria-describedby');
    this.setCustomState('invalid', Boolean(this.error));
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-date-time-input': UndDateTimeInput;
  }
}
