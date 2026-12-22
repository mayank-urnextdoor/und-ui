import type { PropertyValues } from 'lit';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { UndFieldElement, type FieldParts, type NativeControl } from '../form-field/field-base.js';
import { createPart, idList, PART_ATTRIBUTE } from '../form-field/field-helpers.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { textFieldStyles } from '../text-field/text-field.styles.js';
import { dateFieldStyles } from '../shared/date-field.styles.js';
import { createFieldExtras, type FieldExtras } from '../date-input/field-extras.js';
import { createDateIcon } from '../shared/date-icons.js';
import { fillMessage, getDateStrings } from '../shared/date-strings.js';
import { HOST_ARIA_ATTRIBUTES, HostAria } from '../shared/host-aria.js';
import {
  minutesToTime,
  parseTimeIso,
  resolveLocale,
  timeTextFormat,
  timeToMinutes,
  toTimeIso,
  type HourCycle,
  type HM,
  type TimeTextFormat,
} from '../shared/date-utils.js';

export type { HourCycle };
export type TimeInputSize = 'sm' | 'md' | 'lg';

/**
 * A time field: one real text input that shows and parses the time the way the
 * locale writes it (`14:30` on a 24-hour clock, `2:30 pm` on a 12-hour one) and
 * accepts short forms such as `930`, `9.30` and `2 pm`. The value is a 24-hour
 * `HH:MM` string, and that string is what a form submits.
 *
 * It is a single masked-free text input rather than separate spinbutton
 * segments: autofill, IME, screen readers, copy and paste and `label for` work
 * as on any text field, and the format is the same on every engine. Up and
 * Down Arrow step the time by `step` minutes, and Page Up and Page Down by an
 * hour. No time zone is applied.
 *
 * @summary A text time field with a locale-aware 12 or 24-hour format.
 * @tag und-time-input
 *
 * @fires {CustomEvent<{ value: string }>} und-change - The time was committed (blur, Enter, or a key step). `value` is `HH:MM`, or empty.
 * @fires {Event} input - Native input event of the text input.
 * @fires {Event} change - Native change event of the text input.
 */
export class UndTimeInput extends UndFieldElement {
  static override tagName = 'und-time-input';
  static override defaultStatusVariant = 'attached' as const;
  static override lightStyles = [fieldStyles, errorSummaryStyles, textFieldStyles, dateFieldStyles];

  static override properties = {
    value: { reflect: true },
    defaultValue: { attribute: 'default-value' },
    min: {},
    max: {},
    step: { type: Number },
    locale: {},
    hourCycle: { attribute: 'hour-cycle', reflect: true },
    size: { reflect: true },
    readOnly: { type: Boolean, attribute: 'readonly', reflect: true },
    placeholder: {},
    autocomplete: {},
    clearable: { type: Boolean, reflect: true },
    seconds: { type: Boolean, reflect: true },
  };

  /**
   * Shows a clear button while the field has a value.
   * @attr clearable
   */
  declare clearable: boolean;

  /**
   * Shows and accepts seconds. The value is then `HH:MM:SS`.
   * @attr seconds
   */
  declare seconds: boolean;

  /**
   * The time, `HH:MM` (24-hour), or empty.
   * @attr value
   */
  declare value: string;

  /**
   * Value restored on form reset (defaults to the initial `value`).
   * @attr default-value
   */
  declare defaultValue: string | undefined;

  /**
   * Earliest allowed time, `HH:MM`.
   * @attr min
   */
  declare min: string | undefined;

  /**
   * Latest allowed time, `HH:MM`.
   * @attr max
   */
  declare max: string | undefined;

  /**
   * Minutes added or removed by the Up and Down Arrow keys.
   * @attr step
   */
  declare step: number;

  /**
   * BCP 47 tag for the format. Defaults to the page language.
   * @attr locale
   */
  declare locale: string | undefined;

  /**
   * `auto` follows the locale (`en-IN` is 12-hour, `de` is 24-hour); `12` and `24` force it.
   * @attr hour-cycle
   */
  declare hourCycle: HourCycle;

  /**
   * Size of the field.
   * @attr size
   */
  declare size: TimeInputSize;

  /**
   * Makes the value read-only.
   * @attr readonly
   */
  declare readOnly: boolean;

  /**
   * Placeholder. Defaults to the format pattern, such as `hh:mm am`.
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  /**
   * Autofill hint. Off by default.
   * @attr autocomplete
   */
  declare autocomplete: string | undefined;

  static override get observedAttributes(): string[] {
    return [...super.observedAttributes, ...HOST_ARIA_ATTRIBUTES];
  }

  #locale = new LocaleDirController(this);
  #hostAria = new HostAria();
  #box: HTMLElement | undefined;
  #hidden: HTMLInputElement | undefined;
  #hint: HTMLElement | undefined;
  #fromText: string | undefined;
  #shape = '';
  #committed = '';

  constructor() {
    super();
    this.value = '';
    this.step = 1;
    this.clearable = false;
    this.seconds = false;
    this.hourCycle = 'auto';
    this.size = 'md';
    this.readOnly = false;
  }

  /** The text input. */
  get input(): HTMLInputElement | undefined {
    return this.control as HTMLInputElement | undefined;
  }

  #lang(): string {
    return resolveLocale(this.locale || this.#locale.lang);
  }

  #secs = 0;
  #extras: FieldExtras | undefined;

  #textFormat(): TimeTextFormat {
    const cycle = this.hourCycle === '12' || this.hourCycle === '24' ? this.hourCycle : 'auto';
    const base = timeTextFormat(this.#lang(), cycle);
    if (!this.seconds) return base;
    return {
      ...base,
      format: (time) =>
        base.format(time).replace(/^(\d+[:.]\d{2})/, `$1:${String(this.#secs).padStart(2, '0')}`),
      parse: (text) => {
        const match = /^(\s*\d{1,2}[:.]\d{2})[:.](\d{2})(.*)$/.exec(text);
        if (!match) return base.parse(text);
        const seconds = Number(match[2]);
        if (seconds > 59) return null;
        this.#secs = seconds;
        return base.parse(`${match[1]}${match[3] ?? ''}`);
      },
    };
  }

  /** `HH:MM`, or `HH:MM:SS` with seconds, to hours and minutes (keeps the seconds). */
  #timeOf(value: string | null | undefined): HM | null {
    const text = value ?? '';
    if (this.seconds) {
      const match = /^(\d{2}:\d{2})(?::(\d{2}))?$/.exec(text);
      if (match) {
        this.#secs = Math.min(59, Number(match[2] ?? 0));
        return parseTimeIso(match[1]);
      }
    }
    return parseTimeIso(text);
  }

  #toIso(time: HM): string {
    const iso = toTimeIso(time);
    return this.seconds ? `${iso}:${String(this.#secs).padStart(2, '0')}` : iso;
  }

  #clearValue(): void {
    const input = this.input;
    if (!input) return;
    input.value = '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    input.focus();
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
    if (!this.value && typed) this.value = this.#toIso(typed);
    this.defaultValue ??= this.value;
    this.#committed = this.value;
    const field = createPart('div', 'und-field', 'field');
    const box = createPart('div', 'und-text-field', 'box');
    this.#box = box;
    const icon = createPart('span', 'und-text-field__adornment', 'start');
    icon.append(createDateIcon('clock'));
    box.append(icon, input);
    this.#extras = createFieldExtras(() => this.#clearValue());
    this.#extras.attach(box);
    const hidden = createPart('input', 'und-date-field__value', 'value');
    hidden.type = 'hidden';
    this.#hidden = hidden;
    const hint = createPart('span', 'und-date-field__sr', 'format-hint');
    hint.id = `${this.baseId}-format`;
    this.#hint = hint;
    field.append(parts.label, parts.description, box, hint, hidden, parts.error);
    this.prepend(field);
    box.addEventListener('click', (event) => {
      if (event.target === box) input.focus();
    });
    input.addEventListener('input', () => this.#readText());
    input.addEventListener('change', () => this.#commit());
    input.addEventListener('keydown', (event) => this.#onKeydown(event));
  }

  #onKeydown(event: KeyboardEvent): void {
    const input = this.input;
    if (!input || this.readOnly || event.altKey || event.ctrlKey || event.metaKey) return;
    const keys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const up = event.key === 'ArrowUp' || event.key === 'PageUp';
    const min = parseTimeIso(this.min);
    const max = parseTimeIso(this.max);
    const current = this.#textFormat().parse(input.value);
    let minutes: number;
    if (!current) {
      minutes = min ? timeToMinutes(min) : 0;
    } else {
      const now = timeToMinutes(current);
      if (event.key.startsWith('Page')) {
        minutes = now + (up ? 60 : -60);
      } else {
        const step = Math.max(1, Math.round(this.step) || 1);
        minutes = up ? (Math.floor(now / step) + 1) * step : (Math.ceil(now / step) - 1) * step;
      }
    }
    const low = min ? timeToMinutes(min) : 0;
    const high = max ? timeToMinutes(max) : 24 * 60 - 1;
    minutes = Math.min(Math.max(minutes, low), Math.max(low, high));
    input.value = this.#textFormat().format(minutesToTime(minutes));
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  #check(text: string): { iso: string; message: string } {
    const strings = getDateStrings();
    const format = this.#textFormat();
    const value = text.trim();
    if (!value) return { iso: '', message: '' };
    const time = format.parse(value);
    if (!time) {
      const example = format.format({ h: 14, m: 30 });
      return { iso: '', message: fillMessage(strings.invalidTime, { pattern: example }) };
    }
    const min = parseTimeIso(this.min);
    const max = parseTimeIso(this.max);
    let message = '';
    if (min && timeToMinutes(time) < timeToMinutes(min)) {
      message = fillMessage(strings.timeBeforeMin, { time: format.format(min) });
    } else if (max && timeToMinutes(time) > timeToMinutes(max)) {
      message = fillMessage(strings.timeAfterMax, { time: format.format(max) });
    }
    return { iso: this.#toIso(time), message };
  }

  #readText(): void {
    const input = this.input;
    if (!input) return;
    const { iso } = this.#check(input.value);
    this.#fromText = iso;
    this.value = iso;
    if (this.#hidden) this.#hidden.value = iso;
    this.#validate();
  }

  #commit(): void {
    const input = this.input;
    if (!input) return;
    const time = this.#timeOf(this.value);
    if (time) input.value = this.#textFormat().format(time);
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
    const time = this.#timeOf(iso);
    input.value = time ? this.#textFormat().format(time) : '';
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
      HostAria.fallbackName(this, this.input, getDateStrings().time, Boolean(this.label));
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
    const shape = `${this.#lang()}|${this.hourCycle}`;
    const time = this.#timeOf(this.value);
    if (this.value !== this.#fromText) {
      input.value = time ? format.format(time) : '';
      this.#fromText = this.value;
    } else if (shape !== this.#shape && time) {
      input.value = format.format(time);
    }
    this.#shape = shape;
    input.type = 'text';
    input.readOnly = this.readOnly;
    input.removeAttribute('name');
    input.setAttribute('autocomplete', this.autocomplete ?? 'off');
    const strings = getDateStrings();
    const pattern = format.hour12 ? `${strings.hourMinute} ${format.am}` : strings.hourMinute;
    input.placeholder = this.placeholder ?? pattern;
    if (this.#hint) {
      this.#hint.textContent = fillMessage(strings.formatHint, { pattern });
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
    this.#validate();
    this.#box?.classList.toggle('und-text-field--sm', this.size === 'sm');
    this.#box?.classList.toggle('und-text-field--lg', this.size === 'lg');
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-time-input': UndTimeInput;
  }
}
