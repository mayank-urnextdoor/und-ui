import { css, html, type CSSResult, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { isServer } from '../../utils/ssr-safe.js';
import { createPart, idList, renderError, renderLabel } from '../form-field/field-helpers.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { radioStyles } from './radio.styles.js';
import type { UndRadio } from './radio.js';

export type RadioGroupOrientation = 'vertical' | 'horizontal';

const NEXT_KEYS: Record<string, 1 | -1 | undefined> = {
  ArrowDown: 1,
  ArrowUp: -1,
  ArrowRight: 1,
  ArrowLeft: -1,
};

/**
 * A set of `<und-radio>` options where exactly one can be checked. The
 * options are native radio inputs in the light DOM that share a `name`, so
 * the checked value submits with the form and `required` uses native
 * validation. The group follows the APG radio group pattern: one tab stop
 * (the checked option, else the first), arrow keys move and check (wrapping,
 * mirrored in RTL), Space checks the focused option.
 *
 * @summary A labelled group of radio options with description and error.
 * @tag und-radio-group
 *
 * @slot - `<und-radio>` options.
 *
 * @fires {InputEvent} input - Native `input` from the option that became checked.
 * @fires {Event} change - Native `change` from the option that became checked (`event.target.value` is the new value).
 *
 * @csspart items - The wrapper around the options.
 *
 * @cssprop [--und-radio-group-gap] - Gap between options.
 * @cssprop [--und-radio-group-gap-inline] - Gap between options in a horizontal group.
 * @cssprop [--und-field-gap] - Gap between label, description, options and error.
 */
export class UndRadioGroup extends UndElement {
  static override tagName = 'und-radio-group';
  static formAssociated = true;

  /** Selector of the option elements (subclasses with their own item tag override it). */
  static itemSelector = 'und-radio';

  /** Light-DOM sheets adopted into the root node; subclasses add their own. */
  static lightStyles: readonly CSSResult[] = [fieldStyles, errorSummaryStyles, radioStyles];

  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--und-field-gap, var(--und-space-1, 0.25rem));
      min-inline-size: 0;
    }

    :host([hidden]) {
      display: none;
    }

    .items {
      display: flex;
      flex-direction: column;
      gap: var(--und-radio-group-gap, 0.5rem);
    }

    :host([orientation='horizontal']) .items {
      flex-flow: row wrap;
      column-gap: var(--und-radio-group-gap-inline, 1.5rem);
    }
  `;

  static override properties = {
    label: {},
    description: {},
    error: {},
    value: {},
    defaultValue: { attribute: 'default-value' },
    name: { reflect: true },
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    orientation: { reflect: true },
  };

  /**
   * Visible group label (referenced by `aria-labelledby`).
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Help text for the group, referenced by `aria-describedby`.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Error message for the group. Setting it marks the group invalid.
   * @attr error
   */
  declare error: string | undefined;

  /**
   * Value of the checked option (`''` when none is checked).
   * @attr value
   */
  declare value: string;

  /**
   * Value checked after a form reset (defaults to the initial value).
   * @attr default-value
   */
  declare defaultValue: string | undefined;

  /**
   * Name shared by the options and submitted with the form data.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Requires a choice before the form submits.
   * @attr required
   */
  declare required: boolean;

  /**
   * Disables every option.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Layout of the options. Arrow keys work in both directions either way.
   * @attr orientation
   */
  declare orientation: RadioGroupOrientation;

  readonly #id = createId('und-radio-group');
  readonly #locale = new LocaleDirController(this);
  #label: HTMLElement | undefined;
  #description: HTMLElement | undefined;
  #error: HTMLElement | undefined;
  #nativeError = '';
  #formDisabled = false;

  constructor() {
    super();
    this.value = '';
    this.required = false;
    this.disabled = false;
    this.orientation = 'vertical';
  }

  /** The `<und-radio>` options, in DOM order. */
  get radios(): UndRadio[] {
    if (isServer) return [];
    return [
      ...this.querySelectorAll<UndRadio>((this.constructor as typeof UndRadioGroup).itemSelector),
    ];
  }

  /** The form the group belongs to. */
  get form(): HTMLFormElement | null {
    return this.radios[0]?.input?.form ?? null;
  }

  /** Runs native validation on the options. */
  checkValidity(): boolean {
    return this.radios.every((radio) => radio.input?.checkValidity() ?? true);
  }

  /** Like `checkValidity()`, and also reports the problem to the user. */
  reportValidity(): boolean {
    const first = this.#enabled()[0]?.input;
    return first ? first.reportValidity() : true;
  }

  /** Focuses the checked option, or the first enabled one. */
  override focus(options?: FocusOptions): void {
    this.#tabStop()?.focus(options);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    adoptLightStyles(this, (this.constructor as typeof UndRadioGroup).lightStyles);
    if (!this.hasAttribute('role')) this.setAttribute('role', 'radiogroup');
    if (this.#label) return;
    this.#label = createPart('div', 'und-field__label', 'label');
    this.#label.id = `${this.#id}-label`;
    this.#label.slot = 'label';
    this.#description = createPart('p', 'und-field__description', 'description');
    this.#description.id = `${this.#id}-description`;
    this.#description.slot = 'description';
    this.#error = createPart('p', 'und-field__error', 'error');
    this.#error.id = `${this.#id}-error`;
    this.#error.slot = 'error';
    this.#error.hidden = true;
    this.prepend(this.#label, this.#description);
    this.append(this.#error);
    this.addEventListener('change', this.#onChange);
    this.addEventListener('keydown', this.#onKeydown);
    this.addEventListener('invalid', this.#onInvalid, true);
  }

  protected override render(): TemplateResult {
    return html`<slot name="label"></slot><slot name="description"></slot>
      <div part="items" class="items"><slot @slotchange=${this.#onSlotChange}></slot></div>
      <slot name="error"></slot>`;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    super.willUpdate(changed);
    if (this.defaultValue !== undefined) return;
    const radios = this.radios;
    if (radios.length === 0) return;
    // The initial value (or an option marked `checked`) is the reset default.
    const initial = this.value || radios.find((radio) => radio.checked)?.value || '';
    this.defaultValue = initial;
    this.value = initial;
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    if (!this.#label || !this.#description || !this.#error) return;
    const marker = this.required ? 'required' : undefined;
    renderLabel(this.#label, this.label ?? '', marker);
    this.#label.hidden = !this.label;
    const description = this.description ?? '';
    this.#description.textContent = description;
    this.#description.hidden = !description;
    const error = this.error || this.#nativeError;
    renderError(this.#error, error);
    this.#setAria('aria-labelledby', this.label ? this.#label.id : '');
    this.#setAria(
      'aria-describedby',
      idList(description ? this.#description.id : '', error ? this.#error.id : ''),
    );
    this.#setAria('aria-invalid', error ? 'true' : '');
    this.#setAria('aria-required', this.required ? 'true' : '');
    this.#setAria('aria-orientation', this.orientation === 'horizontal' ? 'horizontal' : '');
    this.setCustomState('invalid', Boolean(error));
    if (!this.label && !this.hasAttribute('aria-label') && !this.hasAttribute('aria-labelledby')) {
      warnOnce(
        'label:und-radio-group',
        '<und-radio-group> has no label. Set the label attribute (or aria-label).',
      );
    }
    this.#sync();
  }

  /** @internal Form reset: restore the default choice. */
  formResetCallback(): void {
    for (const radio of this.radios) {
      if (radio.input) radio.input.checked = radio.input.defaultChecked;
      radio.checked = radio.input?.checked ?? false;
    }
    this.value = this.radios.find((radio) => radio.checked)?.value ?? '';
    this.#nativeError = '';
    this.requestUpdate();
  }

  /** @internal A disabled ancestor fieldset also disables the options. */
  formDisabledCallback(disabled: boolean): void {
    this.#formDisabled = disabled;
    this.setCustomState('disabled', disabled || this.disabled);
  }

  #onSlotChange = (): void => {
    this.requestUpdate();
  };

  /** Pushes group state (name, checked, disabled, tab stop) to the options. */
  #sync(): void {
    const radios = this.radios;
    if (radios.length === 0) return;
    const name = this.name || this.#id;
    radios.forEach((radio, index) => {
      radio.checked = radio.value === this.value && this.value !== '';
      radio.requestUpdate();
      const input = radio.input;
      if (!input) return;
      input.name = name;
      input.required = this.required;
      input.defaultChecked = radio.value === this.defaultValue && this.defaultValue !== '';
      input.setCustomValidity(index === 0 ? (this.error ?? '') : '');
      if (this.error || this.#nativeError) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    });
    const stop = this.#tabStop();
    for (const radio of radios) {
      if (radio.input) radio.input.tabIndex = radio === stop ? 0 : -1;
    }
  }

  #setAria(name: string, value: string): void {
    if (value) this.setAttribute(name, value);
    else this.removeAttribute(name);
  }

  #enabled(): UndRadio[] {
    const groupDisabled = this.disabled || this.#formDisabled;
    return groupDisabled ? [] : this.radios.filter((radio) => !radio.disabled && radio.input);
  }

  #tabStop(): UndRadio | undefined {
    const enabled = this.#enabled();
    return enabled.find((radio) => radio.checked) ?? enabled[0];
  }

  #onChange = (event: Event): void => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.type !== 'radio') return;
    this.value = input.value;
    if (this.#nativeError) {
      this.#nativeError = input.validity.valid ? '' : input.validationMessage;
    }
  };

  #onInvalid = (event: Event): void => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || this.error) return;
    this.#nativeError = input.validationMessage;
    this.requestUpdate();
  };

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    let step = NEXT_KEYS[event.key];
    if (!step) return;
    if (this.#locale.isRtl && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      step = step === 1 ? -1 : 1;
    }
    const enabled = this.#enabled();
    const current = enabled.findIndex((radio) => radio.input === event.target);
    if (current === -1 || enabled.length === 0) return;
    event.preventDefault();
    const input = enabled[(current + step + enabled.length) % enabled.length]?.input;
    if (!input) return;
    input.focus();
    if (input.checked) return;
    input.checked = true;
    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };
}

declare global {
  interface HTMLElementTagNameMap {
    'und-radio-group': UndRadioGroup;
  }
}
