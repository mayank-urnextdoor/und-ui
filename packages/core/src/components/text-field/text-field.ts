import type { PropertyValues } from 'lit';
import { UndFieldElement, type FieldParts, type NativeControl } from '../form-field/field-base.js';
import {
  createPart,
  createStatusGlyph,
  getFieldStrings,
  PART_ATTRIBUTE,
  syncStatusGlyph,
} from '../form-field/field-helpers.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { textFieldStyles } from './text-field.styles.js';

export type TextFieldType = 'text' | 'email' | 'url' | 'tel' | 'password' | 'search' | 'number';
export type TextFieldSize = 'sm' | 'md' | 'lg';

/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */

/** Attributes passed straight through to the native `<input>`. */
const PASS_THROUGH = [
  ['placeholder', 'placeholder'],
  ['autocomplete', 'autocomplete'],
  ['inputMode', 'inputmode'],
  ['enterKeyHint', 'enterkeyhint'],
  ['minLength', 'minlength'],
  ['maxLength', 'maxlength'],
  ['pattern', 'pattern'],
  ['min', 'min'],
  ['max', 'max'],
  ['step', 'step'],
] as const;

/**
 * A single-line text input. The native `<input>`, its `<label>`, description
 * and error message live in the light DOM (ADR 0002), so autofill, password
 * managers, IME composition, native validation and form reset behave exactly
 * as on plain HTML. Supply your own `<input>` child to progressively enhance
 * server-rendered markup.
 *
 * @summary A labelled single-line text input with description and error.
 * @tag und-text-field
 *
 * @slot start - Elements with `slot="start"` are placed before the input (icon, prefix text).
 * @slot end - Elements with `slot="end"` are placed after the input (suffix, button).
 *
 * @fires {InputEvent} input - Native `input` from the inner `<input>`, bubbling through the host. `event.isComposing` is true during IME composition.
 * @fires {Event} change - Native `change`: fires when the value is committed, never in the middle of IME composition.
 * @fires {CustomEvent} und-clear - The clear button emptied the input (an `input` event fires too).
 *
 * @cssprop [--und-text-field-height] - Minimum block size (md).
 * @cssprop [--und-text-field-font-size] - Font size of the input.
 * @cssprop [--und-field-gap] - Gap between label, description, input and error.
 */
export class UndTextField extends UndFieldElement {
  static override tagName = 'und-text-field';
  static override defaultStatusVariant = 'attached' as const;
  static override lightStyles = [fieldStyles, errorSummaryStyles, textFieldStyles];

  static override properties = {
    type: { reflect: true },
    value: {},
    defaultValue: { attribute: 'default-value' },
    size: { reflect: true },
    readOnly: { type: Boolean, attribute: 'readonly', reflect: true },
    placeholder: {},
    autocomplete: {},
    inputMode: { attribute: 'inputmode' },
    enterKeyHint: { attribute: 'enterkeyhint' },
    minLength: { type: Number, attribute: 'minlength' },
    maxLength: { type: Number, attribute: 'maxlength' },
    pattern: {},
    min: {},
    max: {},
    step: {},
    clearable: { type: Boolean, reflect: true },
    loading: { type: Boolean, reflect: true },
  };

  /**
   * Shows a clear button while the input has a value.
   * @attr clearable
   */
  declare clearable: boolean;

  /**
   * Shows a spinner at the end of the input (async validation, search).
   * @attr loading
   */
  declare loading: boolean;

  /**
   * Input type.
   * @attr type
   */
  declare type: TextFieldType;

  /**
   * Current value. The `value` attribute also sets the default value that a
   * form reset restores, as on a native input.
   * @attr value
   */
  declare value: string;

  /**
   * Value restored on form reset (defaults to the initial `value`).
   * @attr default-value
   */
  declare defaultValue: string | undefined;

  /**
   * Size of the field.
   * @attr size
   */
  declare size: TextFieldSize;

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
   * Autofill hint, passed through (WCAG 1.3.5), for example `email` or `name`.
   * @attr autocomplete
   */
  declare autocomplete: string | undefined;

  /**
   * Virtual keyboard hint (`numeric`, `decimal`, `tel`, `email`, ...).
   * @attr inputmode
   */
  declare inputMode: string;

  /**
   * Label of the virtual keyboard's Enter key (`search`, `next`, `send`, ...).
   * @attr enterkeyhint
   */
  declare enterKeyHint: string;

  /**
   * Minimum length (native validation).
   * @attr minlength
   */
  declare minLength: number | undefined;

  /**
   * Maximum length (native, counted in UTF-16 code units).
   * @attr maxlength
   */
  declare maxLength: number | undefined;

  /**
   * Pattern the value must match (native validation).
   * @attr pattern
   */
  declare pattern: string | undefined;

  /**
   * Minimum for `type="number"`.
   * @attr min
   */
  declare min: string | undefined;

  /**
   * Maximum for `type="number"`.
   * @attr max
   */
  declare max: string | undefined;

  /**
   * Step for `type="number"`.
   * @attr step
   */
  declare step: string | undefined;

  #box: HTMLElement | undefined;
  #clear: HTMLButtonElement | undefined;
  #spinner: HTMLElement | undefined;
  #status: HTMLElement | undefined;

  constructor() {
    super();
    this.type = 'text';
    this.value = '';
    this.size = 'md';
    this.readOnly = false;
    this.clearable = false;
    this.loading = false;
  }

  /** The native `<input>`. */
  get input(): HTMLInputElement | undefined {
    return this.control as HTMLInputElement | undefined;
  }

  /** Selects the text in the input. */
  select(): void {
    this.input?.select();
  }

  protected override findProvidedControl(): NativeControl | null {
    return this.querySelector<HTMLInputElement>(`:scope > input:not([${PART_ATTRIBUTE}])`);
  }

  protected override createControl(): NativeControl {
    const input = createPart('input', 'und-text-field__input', 'control');
    input.setAttribute('dir', 'auto');
    return input;
  }

  protected override assemble(parts: FieldParts): void {
    const input = parts.control as HTMLInputElement;
    input.classList.add('und-text-field__input');
    if (input.hasAttribute(PART_ATTRIBUTE)) {
      input.defaultValue = this.defaultValue ?? this.value;
    } else {
      this.value ||= input.value;
      this.defaultValue ??= input.defaultValue;
    }
    const field = createPart('div', 'und-field', 'field');
    const box = createPart('div', 'und-text-field', 'box');
    this.#box = box;
    for (const name of ['start', 'end'] as const) {
      const adornments = [...this.querySelectorAll(`:scope > [slot="${name}"]`)];
      if (adornments.length === 0) continue;
      const wrapper = createPart('span', 'und-text-field__adornment', name);
      wrapper.append(...adornments);
      box.append(wrapper);
    }
    box.insertBefore(input, box.querySelector('[data-und-part="end"]'));
    const clear = createPart('button', 'und-text-field__clear', 'clear');
    clear.type = 'button';
    clear.hidden = true;
    clear.append(clearGlyph());
    clear.addEventListener('click', () => {
      input.value = '';
      this.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      this.dispatchEvent(new CustomEvent('und-clear', { bubbles: true, composed: true }));
      input.focus();
    });
    const spinner = createPart('span', 'und-text-field__spinner', 'spinner');
    spinner.hidden = true;
    spinner.setAttribute('aria-hidden', 'true');
    const status = createPart('span', 'und-text-field__status-icon', 'status-icon');
    status.hidden = true;
    status.setAttribute('aria-hidden', 'true');
    const end = box.querySelector('[data-und-part="end"]');
    box.insertBefore(clear, end);
    box.insertBefore(spinner, end);
    box.insertBefore(status, end);
    this.#clear = clear;
    this.#spinner = spinner;
    this.#status = status;
    field.append(parts.label, parts.description, box, parts.error);
    this.prepend(field);
    box.addEventListener('click', (event) => {
      if (event.target === box) input.focus();
    });
    input.addEventListener('input', () => {
      this.value = input.value;
    });
    input.setAttribute('aria-busy', 'false');
  }

  protected override resetControl(): void {
    const input = this.input;
    if (!input) return;
    input.value = input.defaultValue;
    this.value = input.value;
  }

  protected override updated(changed: PropertyValues<this>): void {
    const input = this.input;
    if (input) {
      input.type = this.type;
      input.readOnly = this.readOnly;
      for (const [property, attribute] of PASS_THROUGH) {
        const value = this[property];
        if (value === undefined || value === null || value === '' || Number.isNaN(value)) {
          input.removeAttribute(attribute);
        } else {
          input.setAttribute(attribute, String(value));
        }
      }
      if (changed.has('defaultValue') && this.defaultValue !== undefined) {
        input.defaultValue = this.defaultValue;
      }
      if (input.value !== this.value) input.value = this.value ?? '';
      this.#box?.classList.toggle('und-text-field--sm', this.size === 'sm');
      this.#box?.classList.toggle('und-text-field--lg', this.size === 'lg');
    }
    super.updated(changed);
    const status = this.shownStatus;
    for (const type of ['error', 'warning', 'success'] as const) {
      this.#box?.classList.toggle(`und-text-field--${type}`, status === type);
    }
    if (this.#status) syncStatusGlyph(this.#status, this.loading ? undefined : this.boxStatus);
    if (this.#spinner) this.#spinner.hidden = !this.loading;
    if (input) input.setAttribute('aria-busy', String(this.loading));
    const clear = this.#clear;
    if (clear) {
      const label = getFieldStrings().clear;
      if (clear.getAttribute('aria-label') !== label) clear.setAttribute('aria-label', label);
      clear.hidden = !this.clearable || !this.value || this.disabled || this.readOnly;
    }
  }
}

function clearGlyph(): SVGSVGElement {
  const svg = createStatusGlyph('error');
  svg.replaceChildren();
  for (const d of ['M18 6 6 18', 'm6 6 12 12']) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    svg.append(path);
  }
  svg.dataset['glyph'] = 'clear';
  return svg;
}

declare global {
  interface HTMLElementTagNameMap {
    'und-text-field': UndTextField;
  }
}
