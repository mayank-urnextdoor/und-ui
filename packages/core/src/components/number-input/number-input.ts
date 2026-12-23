import type { PropertyValues } from 'lit';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { UndFieldElement, type FieldParts, type NativeControl } from '../form-field/field-base.js';
import {
  createClearGlyph,
  createPart,
  getFieldStrings,
  PART_ATTRIBUTE,
  syncStatusGlyph,
} from '../form-field/field-helpers.js';

/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { createStrings, formatString } from '../shared/strings.js';
import { textFieldStyles } from '../text-field/text-field.styles.js';
import {
  decimalPlaces,
  formatNumber,
  parseNumber,
  roundTo,
  type NumberFormatOptions,
} from './number-format.js';
import { numberInputStyles } from './number-input.styles.js';

export type NumberInputSize = 'sm' | 'md' | 'lg';

/** Detail of `und-value-change`. */
export interface NumberValueChangeDetail {
  /** The new value, or `null` when the field is empty. */
  value: number | null;
}

const strings = createStrings({
  /** Accessible name of the increase button. Placeholder: {label} (the field label). */
  increase: 'Increase {label}',
  /** Accessible name of the decrease button. Placeholder: {label} (the field label). */
  decrease: 'Decrease {label}',
  /** Validation message for text that is not a number. */
  badInput: 'Enter a valid number.',
  /** Validation message below `min`. Placeholder: {min}. */
  rangeUnderflow: 'Enter a number that is {min} or more.',
  /** Validation message above `max`. Placeholder: {max}. */
  rangeOverflow: 'Enter a number that is {max} or less.',
});

/** Replaces the built-in strings of `und-number-input` (for example with a Hindi bundle). */
export const setNumberInputStrings = strings.set;

const toNumber = (value: string | null): number | null => {
  if (value === null || value.trim() === '') return null;
  const number = Number(value);
  return Number.isNaN(number) ? null : number;
};

const HOLD_DELAY = 400;
const HOLD_INTERVAL = 60;

/**
 * A number field with stepper buttons, locale-aware formatting and the APG
 * spinbutton keyboard model. The control is a native
 * `<input type="text" inputmode="decimal" role="spinbutton">`, not
 * `type="number"`: `type="number"` cannot show or accept locale grouping
 * (Indian "12,34,567" or "1.234,5"), formats per the browser UI language
 * rather than the page, and announces differently across screen readers.
 * The text input keeps the decimal keypad on phones, IME, autofill and
 * native `required` validation; a hidden input submits the plain number
 * (`1234567.5`, never the formatted text).
 *
 * Keys: Up and Down step by `step`; Page Up and Page Down by `large-step`;
 * Home and End jump to `min` and `max` (when set). Typed text is read the
 * way the locale writes numbers and committed on blur or Enter, then
 * clamped to `min` and `max` and shown formatted.
 *
 * @summary A labelled number input with steppers and locale-aware formatting.
 * @tag und-number-input
 *
 * @fires {InputEvent} input - Native `input` from the inner `<input>` (typing, and each step).
 * @fires {Event} change - Native `change` when a value is committed (typed text, or a step).
 * @fires {CustomEvent<NumberValueChangeDetail>} und-value-change - The numeric value changed by user input.
 * @fires {CustomEvent} und-clear - The clear button emptied the field (`input`, `change` and `und-value-change` fire too).
 *
 * @cssprop [--und-text-field-height] - Minimum block size (md).
 * @cssprop [--und-text-field-font-size] - Font size of the input.
 * @cssprop [--und-field-gap] - Gap between label, description, input and error.
 */
export class UndNumberInput extends UndFieldElement {
  static override tagName = 'und-number-input';
  static override defaultStatusVariant = 'attached' as const;
  static override lightStyles = [
    fieldStyles,
    errorSummaryStyles,
    textFieldStyles,
    numberInputStyles,
  ];

  static override properties = {
    units: {},
    value: { converter: { fromAttribute: toNumber } },
    defaultValue: { type: Number, attribute: 'default-value' },
    min: { type: Number },
    max: { type: Number },
    step: { type: Number },
    largeStep: { type: Number, attribute: 'large-step' },
    locale: {},
    currency: {},
    minimumFractionDigits: { type: Number, attribute: 'minimum-fraction-digits' },
    maximumFractionDigits: { type: Number, attribute: 'maximum-fraction-digits' },
    noGrouping: { type: Boolean, attribute: 'no-grouping', reflect: true },
    noSteppers: { type: Boolean, attribute: 'no-steppers', reflect: true },
    size: { reflect: true },
    readOnly: { type: Boolean, attribute: 'readonly', reflect: true },
    placeholder: {},
    clearable: { type: Boolean, reflect: true },
  };

  /**
   * The numeric value, or `null` when empty. The `value` attribute also sets
   * the default that a form reset restores.
   * @attr value
   */
  declare value: number | null;

  /**
   * Value restored on form reset (defaults to the initial `value`).
   * @attr default-value
   */
  declare defaultValue: number | null | undefined;

  /**
   * Smallest allowed value. Typed values are clamped to it on commit.
   * @attr min
   */
  declare min: number | undefined;

  /**
   * Largest allowed value. Typed values are clamped to it on commit.
   * @attr max
   */
  declare max: number | undefined;

  /**
   * Amount of Up, Down and the stepper buttons.
   * @attr step
   */
  declare step: number;

  /**
   * Amount of Page Up and Page Down (default: ten steps).
   * @attr large-step
   */
  declare largeStep: number | undefined;

  /**
   * BCP 47 locale used to format and parse (for example `en-IN`, `de-DE`,
   * `hi-IN-u-nu-deva`). Defaults to the page language.
   * @attr locale
   */
  declare locale: string | undefined;

  /**
   * ISO 4217 currency code (`INR`): formats as money.
   * @attr currency
   */
  declare currency: string | undefined;

  /**
   * Fewest fraction digits shown.
   * @attr minimum-fraction-digits
   */
  declare minimumFractionDigits: number | undefined;

  /**
   * Most fraction digits shown (default 3, or the digits of `step`).
   * @attr maximum-fraction-digits
   */
  declare maximumFractionDigits: number | undefined;

  /**
   * Turns thousands grouping off.
   * @attr no-grouping
   */
  declare noGrouping: boolean;

  /**
   * Hides the stepper buttons (keyboard and wheel-free stepping still work).
   * @attr no-steppers
   */
  declare noSteppers: boolean;

  /**
   * Size of the field.
   * @attr size
   */
  declare size: NumberInputSize;

  /**
   * Makes the value read-only (still focusable and submitted).
   * @attr readonly
   */
  declare readOnly: boolean;

  /**
   * Placeholder hint. Never a substitute for a label.
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  /**
   * Shows a clear button while the field has a value.
   * @attr clearable
   */
  declare clearable: boolean;

  readonly #locale = new LocaleDirController(this);
  #box: HTMLElement | undefined;
  /**
   * Unit text shown after the number ("kg", "%"), outside the value.
   * @attr units
   */
  declare units: string | undefined;

  #hidden: HTMLInputElement | undefined;
  #units: HTMLElement | undefined;
  #status: HTMLElement | undefined;
  #clear: HTMLButtonElement | undefined;
  #decrease: HTMLButtonElement | undefined;
  #increase: HTMLButtonElement | undefined;
  #badInput = false;
  #holdTimer = 0;
  #holdRepeated = false;
  /** Set while this element dispatches its own `input` and `change`. */
  #dispatching = false;
  /** True while the user has typed text that is not committed (and reformatted) yet. */
  #editing = false;

  constructor() {
    super();
    this.value = null;
    this.step = 1;
    this.noGrouping = false;
    this.noSteppers = false;
    this.size = 'md';
    this.readOnly = false;
    this.clearable = false;
  }

  /** The native text input. */
  get input(): HTMLInputElement | undefined {
    return this.control as HTMLInputElement | undefined;
  }

  /** Selects the text in the input. */
  select(): void {
    this.input?.select();
  }

  /** Steps the value up by `step` (or by `count` steps), as the Up key does. */
  stepUp(count = 1): void {
    this.#stepBy(count * this.#step);
  }

  /** Steps the value down by `step` (or by `count` steps), as the Down key does. */
  stepDown(count = 1): void {
    this.#stepBy(-count * this.#step);
  }

  get #step(): number {
    return Number.isFinite(this.step) && this.step > 0 ? this.step : 1;
  }

  get #formatOptions(): NumberFormatOptions {
    return {
      locale: this.locale || this.#locale.lang || undefined,
      currency: this.currency || undefined,
      minimumFractionDigits: this.minimumFractionDigits,
      maximumFractionDigits:
        this.maximumFractionDigits ??
        (this.currency ? undefined : Math.max(3, decimalPlaces(this.#step))),
      grouping: !this.noGrouping,
    };
  }

  protected override findProvidedControl(): NativeControl | null {
    return this.querySelector<HTMLInputElement>(`:scope > input:not([${PART_ATTRIBUTE}])`);
  }

  protected override createControl(): NativeControl {
    return createPart('input', 'und-text-field__input und-number-input__input', 'control');
  }

  protected override assemble(parts: FieldParts): void {
    const input = parts.control as HTMLInputElement;
    input.classList.add('und-text-field__input', 'und-number-input__input');
    if (!input.hasAttribute(PART_ATTRIBUTE) && this.value === null) {
      const typed = parseNumber(input.value, this.#formatOptions);
      if (typed !== null && !Number.isNaN(typed)) this.value = typed;
    }
    this.defaultValue ??= this.value;
    input.type = 'text';
    input.setAttribute('inputmode', 'decimal');
    input.setAttribute('role', 'spinbutton');
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('autocapitalize', 'off');
    input.spellcheck = false;
    input.setAttribute('dir', 'auto');
    const field = createPart('div', 'und-field', 'field');
    const box = createPart('div', 'und-text-field und-number-input', 'box');
    this.#box = box;
    this.#decrease = this.#createButton('−', -1);
    this.#increase = this.#createButton('+', 1);
    // Astryx layout: one stepper column at the end, increase on top (CSS
    // reverses the order; DOM order stays decrease, increase).
    const units = createPart('span', 'und-number-input__units', 'units');
    units.hidden = true;
    const steppers = createPart('span', 'und-number-input__steppers', 'end');
    steppers.append(this.#decrease, this.#increase);
    const status = createPart('span', 'und-text-field__status-icon', 'status-icon');
    status.hidden = true;
    status.setAttribute('aria-hidden', 'true');
    const clear = createPart('button', 'und-text-field__clear', 'clear');
    clear.type = 'button';
    clear.hidden = true;
    clear.append(createClearGlyph());
    clear.addEventListener('click', () => {
      this.#commit(null);
      this.emit('und-clear');
      input.focus();
    });
    this.#units = units;
    this.#status = status;
    this.#clear = clear;
    box.append(input, units, clear, status, steppers);
    this.#hidden = createPart('input', 'und-number-input__value', 'value');
    this.#hidden.type = 'hidden';
    field.append(parts.label, parts.description, box, parts.error);
    this.prepend(field);
    this.append(this.#hidden);
    box.addEventListener('click', (event) => {
      if (event.target === box) input.focus();
    });
    input.addEventListener('change', this.#onChange);
    input.addEventListener('keydown', this.#onKeydown);
    input.addEventListener('input', this.#onInput);
    input.addEventListener('blur', () => {
      if (this.#editing) this.#onChange();
    });
  }

  #createButton(glyph: string, direction: 1 | -1): HTMLButtonElement {
    const button = createPart(
      'button',
      'und-number-input__button',
      direction > 0 ? 'increase' : 'decrease',
    );
    button.type = 'button';
    button.tabIndex = -1;
    button.dataset['glyph'] = glyph;
    button.append(chevron(direction));
    // Keep focus (and a mobile keyboard) where it is while stepping with the pointer.
    button.addEventListener('mousedown', (event) => event.preventDefault());
    button.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || button.disabled) return;
      this.#holdRepeated = false;
      window.clearTimeout(this.#holdTimer);
      this.#holdTimer = window.setTimeout(() => {
        const repeat = (): void => {
          this.#holdRepeated = true;
          this.#stepBy(direction * this.#step);
          this.#holdTimer = window.setTimeout(repeat, HOLD_INTERVAL);
        };
        repeat();
      }, HOLD_DELAY);
    });
    const stop = (): void => window.clearTimeout(this.#holdTimer);
    for (const type of ['pointerup', 'pointerleave', 'pointercancel']) {
      button.addEventListener(type, stop);
    }
    button.addEventListener('click', () => {
      if (this.#holdRepeated) {
        this.#holdRepeated = false;
        return;
      }
      this.#stepBy(direction * this.#step);
      if (!this.input?.matches(':focus')) this.input?.focus({ preventScroll: true });
    });
    return button;
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this.#holdTimer);
  }

  protected override resetControl(): void {
    this.value = this.defaultValue ?? null;
    this.#badInput = false;
    this.#editing = false;
    this.#writeText();
  }

  #clamp(value: number): number {
    let next = value;
    if (this.max !== undefined && !Number.isNaN(this.max)) next = Math.min(next, this.max);
    if (this.min !== undefined && !Number.isNaN(this.min)) next = Math.max(next, this.min);
    return next;
  }

  /** Reads the typed text, then steps from it. */
  #stepBy(delta: number): void {
    const input = this.input;
    if (!input || this.disabled || this.readOnly) return;
    const typed = parseNumber(input.value, this.#formatOptions);
    const base = typed !== null && !Number.isNaN(typed) ? typed : (this.value ?? 0);
    const places = Math.max(decimalPlaces(base), decimalPlaces(delta));
    this.#commit(this.#clamp(roundTo(base + delta, places)));
  }

  /** Sets the value from user input: writes the text, fires the events. */
  #commit(value: number | null): void {
    const input = this.input;
    if (!input) return;
    const changed = value !== this.value;
    this.value = value;
    this.#badInput = false;
    this.#editing = false;
    this.#writeText();
    this.#dispatching = true;
    try {
      input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    } finally {
      this.#dispatching = false;
    }
    if (changed) this.emit<NumberValueChangeDetail>('und-value-change', { value });
  }

  /** Typing keeps `value` current (so forms see it) without reformatting the text. */
  #onInput = (): void => {
    const input = this.input;
    if (!input || this.#dispatching) return;
    const parsed = parseNumber(input.value, this.#formatOptions);
    const next = parsed === null || Number.isNaN(parsed) ? null : parsed;
    this.#badInput = false;
    this.#editing = true;
    if (next === this.value) return;
    this.value = next;
    this.emit<NumberValueChangeDetail>('und-value-change', { value: next });
  };

  #onChange = (): void => {
    if (this.#dispatching) return;
    this.#editing = false;
    const input = this.input;
    if (!input) return;
    const parsed = parseNumber(input.value, this.#formatOptions);
    if (parsed !== null && Number.isNaN(parsed)) {
      const had = this.value !== null;
      this.#badInput = true;
      this.value = null;
      this.requestUpdate();
      if (had) this.emit<NumberValueChangeDetail>('und-value-change', { value: null });
      return;
    }
    const next = parsed === null ? null : this.#clamp(parsed);
    const changed = next !== this.value;
    this.value = next;
    this.#badInput = false;
    this.#writeText();
    if (changed) this.emit<NumberValueChangeDetail>('und-value-change', { value: next });
  };

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    if (this.disabled || this.readOnly) return;
    const large = this.largeStep && this.largeStep > 0 ? this.largeStep : this.#step * 10;
    switch (event.key) {
      case 'ArrowUp':
        event.preventDefault();
        this.#stepBy(this.#step);
        break;
      case 'ArrowDown':
        event.preventDefault();
        this.#stepBy(-this.#step);
        break;
      case 'PageUp':
        event.preventDefault();
        this.#stepBy(large);
        break;
      case 'PageDown':
        event.preventDefault();
        this.#stepBy(-large);
        break;
      case 'Home':
        if (this.min === undefined || Number.isNaN(this.min)) return;
        event.preventDefault();
        this.#commit(this.min);
        break;
      case 'End':
        if (this.max === undefined || Number.isNaN(this.max)) return;
        event.preventDefault();
        this.#commit(this.max);
        break;
      case 'Enter': {
        // Commit what was typed, then let the Enter submit the form as usual.
        const typed = parseNumber(this.input?.value ?? '', this.#formatOptions);
        if (typed === null || Number.isNaN(typed)) break;
        if (this.#clamp(typed) !== this.value || this.input?.value !== this.#display()) {
          this.#onChange();
        }
        break;
      }
      default:
    }
  };

  #display(): string {
    return this.value === null || Number.isNaN(this.value)
      ? ''
      : formatNumber(this.value, this.#formatOptions);
  }

  #writeText(): void {
    const input = this.input;
    if (!input || this.#badInput) return;
    const text = this.#display();
    if (input.value !== text) input.value = text;
  }

  protected override updated(changed: PropertyValues<this>): void {
    const input = this.input;
    super.updated(changed);
    if (!input) return;
    // The text input never submits itself: the hidden input carries the plain number.
    input.removeAttribute('name');
    const hidden = this.#hidden;
    if (hidden) {
      if (this.name) hidden.name = this.name;
      else hidden.removeAttribute('name');
      hidden.disabled = this.disabled;
      const plain = this.value === null || Number.isNaN(this.value) ? '' : String(this.value);
      if (hidden.value !== plain) hidden.value = plain;
    }
    input.readOnly = this.readOnly;
    if (this.placeholder) input.placeholder = this.placeholder;
    else input.removeAttribute('placeholder');
    if (
      changed.has('value') ||
      changed.has('locale') ||
      changed.has('currency') ||
      changed.has('minimumFractionDigits') ||
      changed.has('maximumFractionDigits') ||
      changed.has('noGrouping') ||
      changed.has('step')
    ) {
      if (!this.#editing) this.#writeText();
    }
    this.#syncSpinbutton(input);
    this.#syncValidity(input);
    this.#syncSteppers();
    this.#box?.classList.toggle('und-text-field--sm', this.size === 'sm');
    this.#box?.classList.toggle('und-text-field--lg', this.size === 'lg');
    this.#box?.classList.toggle('und-number-input--sm', this.size === 'sm');
    this.#box?.classList.toggle('und-number-input--lg', this.size === 'lg');
    const status = this.shownStatus;
    for (const type of ['error', 'warning', 'success'] as const) {
      this.#box?.classList.toggle(`und-text-field--${type}`, status === type);
    }
    if (this.#status) syncStatusGlyph(this.#status, this.boxStatus);
    const clear = this.#clear;
    if (clear) {
      const label = getFieldStrings().clear;
      if (clear.getAttribute('aria-label') !== label) clear.setAttribute('aria-label', label);
      clear.hidden = !this.clearable || this.value === null || this.disabled || this.readOnly;
    }
    const units = this.#units;
    if (units) {
      const text = this.units ?? '';
      if (units.textContent !== text) units.textContent = text;
      units.hidden = !text;
    }
  }

  #syncSpinbutton(input: HTMLInputElement): void {
    const set = (name: string, value: number | undefined): void => {
      if (value === undefined || Number.isNaN(value)) input.removeAttribute(name);
      else input.setAttribute(name, String(value));
    };
    set('aria-valuemin', this.min);
    set('aria-valuemax', this.max);
    if (this.value === null || Number.isNaN(this.value)) {
      input.removeAttribute('aria-valuenow');
      input.removeAttribute('aria-valuetext');
    } else {
      input.setAttribute('aria-valuenow', String(this.value));
      input.setAttribute('aria-valuetext', this.#display());
    }
  }

  /** Programmatic values and unreadable text report through native validity. */
  #syncValidity(input: HTMLInputElement): void {
    if (this.error) return;
    const text = strings.get();
    const value = this.value;
    let message = '';
    if (this.#badInput) message = text.badInput;
    else if (value !== null && this.min !== undefined && value < this.min) {
      message = formatString(text.rangeUnderflow, { min: this.#formatMin() });
    } else if (value !== null && this.max !== undefined && value > this.max) {
      message = formatString(text.rangeOverflow, { max: this.#formatMax() });
    }
    input.setCustomValidity(message);
  }

  #formatMin(): string {
    return this.min === undefined ? '' : formatNumber(this.min, this.#formatOptions);
  }

  #formatMax(): string {
    return this.max === undefined ? '' : formatNumber(this.max, this.#formatOptions);
  }

  #syncSteppers(): void {
    const decrease = this.#decrease;
    const increase = this.#increase;
    if (!decrease || !increase || !this.input) return;
    const hide = this.noSteppers;
    for (const button of [decrease, increase]) {
      const column = button.parentElement;
      if (column) column.hidden = hide;
      button.setAttribute('aria-controls', this.input.id);
    }
    const label = this.label ?? '';
    const t = strings.get();
    decrease.setAttribute('aria-label', formatString(t.decrease, { label }).trim());
    increase.setAttribute('aria-label', formatString(t.increase, { label }).trim());
    const locked = this.disabled || this.readOnly;
    const value = this.value;
    decrease.disabled = locked || (value !== null && this.min !== undefined && value <= this.min);
    increase.disabled = locked || (value !== null && this.max !== undefined && value >= this.max);
  }
}

const SVG_NS = 'http://www.w3.org/2000/svg';

/** A decorative 12px chevron (up for increase, down for decrease). */
function chevron(direction: 1 | -1): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.5');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', direction > 0 ? 'm6 15 6-6 6 6' : 'm6 9 6 6 6-6');
  svg.append(path);
  return svg;
}

declare global {
  interface HTMLElementTagNameMap {
    'und-number-input': UndNumberInput;
  }
}
