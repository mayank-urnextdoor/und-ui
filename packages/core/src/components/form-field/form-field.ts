import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { isServer } from '../../utils/ssr-safe.js';
import { createPart, idList, PART_ATTRIBUTE, renderError, renderLabel } from './field-helpers.js';
import { errorSummaryStyles } from './error-summary.styles.js';
import { fieldStyles } from './form-field.styles.js';
import { adoptLightStyles } from '../shared/light-styles.js';

type Validatable = HTMLElement & {
  validity?: ValidityState;
  validationMessage?: string;
  required?: boolean;
  setCustomValidity?: (message: string) => void;
};

const CONTROL_SELECTOR = `:is(input:not([type="hidden"]), select, textarea, und-combobox, [data-und-control]):not([${PART_ATTRIBUTE}])`;
const LABELABLE = new Set(['input', 'select', 'textarea', 'meter', 'output', 'progress']);

/**
 * Wraps any form control (a native `<input>`, `<select>`, `<textarea>`, or an
 * element marked `data-und-control`) and gives it a label, a
 * required/optional marker, a description and an error message, all in the
 * light DOM and wired with `for`, `aria-describedby` and `aria-invalid`.
 * Native validation messages appear after a failed submit and clear once the
 * value is valid. Pair it with `validateForm()` for a GOV.UK-style error
 * summary.
 *
 * @summary Label, description and error wiring for any form control.
 * @tag und-form-field
 *
 * @slot - The form control (and anything around it).
 *
 * @cssprop [--und-field-gap] - Gap between label, description, control and error.
 */
export class UndFormField extends UndElement {
  static override tagName = 'und-form-field';
  static formAssociated = true;

  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--und-field-gap, 0.375rem);
      min-inline-size: 0;
    }

    :host([hidden]) {
      display: none;
    }
  `;

  static override properties = {
    label: {},
    description: {},
    error: {},
    required: { type: Boolean, reflect: true },
    optional: { type: Boolean, reflect: true },
  };

  /**
   * Visible label text.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Help text under the label, referenced by `aria-describedby`.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Error message. Marks the control invalid and shows the message, prefixed
   * with a visually hidden "Error:".
   * @attr error
   */
  declare error: string | undefined;

  /**
   * Marks the control required (also sets `required` on a native control).
   * @attr required
   */
  declare required: boolean;

  /**
   * Shows an "(optional)" marker after the label.
   * @attr optional
   */
  declare optional: boolean;

  readonly #id = createId('und-form-field');
  #label: HTMLElement | undefined;
  #description: HTMLElement | undefined;
  #error: HTMLElement | undefined;
  #control: Validatable | undefined;
  readonly #authorDescribedBy = new WeakMap<Element, string>();
  #nativeError = '';

  constructor() {
    super();
    this.required = false;
    this.optional = false;
  }

  /** The wrapped control. */
  get control(): HTMLElement | undefined {
    return this.#control;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    adoptLightStyles(this, [fieldStyles, errorSummaryStyles]);
    if (this.#description) return;
    this.#description = createPart('p', 'und-field__description', 'description');
    this.#description.id = `${this.#id}-description`;
    this.#description.slot = 'description';
    this.#error = createPart('p', 'und-field__error', 'error');
    this.#error.id = `${this.#id}-error`;
    this.#error.slot = 'error';
    this.#error.hidden = true;
    this.prepend(this.#description);
    this.append(this.#error);
    this.addEventListener('invalid', this.#onInvalid, true);
    this.addEventListener('input', this.#onEdit);
    this.addEventListener('change', this.#onEdit);
  }

  protected override render(): TemplateResult {
    return html`<slot name="label"></slot><slot name="description"></slot>
      <slot @slotchange=${this.#onSlotChange}></slot><slot name="error"></slot>`;
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    if (!this.#description || !this.#error) return;
    const control = this.querySelector<Validatable>(CONTROL_SELECTOR) ?? undefined;
    if (control !== this.#control) this.#adopt(control);
    const label = this.#label;
    if (!control || !label) return;
    const required = this.required || control.required === true;
    const marker = required ? 'required' : this.optional ? 'optional' : undefined;
    renderLabel(label, this.label ?? '', marker);
    label.hidden = !this.label;
    if (this.required && 'required' in control) control.required = true;
    const description = this.description ?? '';
    this.#description.textContent = description;
    this.#description.hidden = !description;
    control.setCustomValidity?.(this.error ?? '');
    const error = this.error || this.#nativeError;
    renderError(this.#error, error);
    const describedBy = idList(
      this.#authorDescribedBy.get(control),
      description ? this.#description.id : '',
      error ? this.#error.id : '',
    );
    if (describedBy) control.setAttribute('aria-describedby', describedBy);
    else control.removeAttribute('aria-describedby');
    if (error) control.setAttribute('aria-invalid', 'true');
    else control.removeAttribute('aria-invalid');
    if (label instanceof HTMLLabelElement) label.htmlFor = control.id;
    else if (this.label) control.setAttribute('aria-labelledby', label.id);
    this.setCustomState('invalid', Boolean(error));
  }

  /** @internal Form reset: the native control resets itself; clear its message. */
  formResetCallback(): void {
    this.#nativeError = '';
    this.requestUpdate();
  }

  #adopt(control: Validatable | undefined): void {
    this.#label?.remove();
    this.#label = undefined;
    this.#control = control;
    if (!control) {
      warnOnce('control:und-form-field', '<und-form-field> found no form control to label.');
      return;
    }
    control.id ||= `${this.#id}-control`;
    if (!this.#authorDescribedBy.has(control)) {
      this.#authorDescribedBy.set(control, control.getAttribute('aria-describedby') ?? '');
    }
    const labelable = LABELABLE.has(control.localName);
    const label = labelable
      ? createPart('label', 'und-field__label', 'label')
      : createPart('div', 'und-field__label', 'label');
    label.id = `${this.#id}-label`;
    label.slot = 'label';
    this.#label = label;
    this.prepend(label);
  }

  #onSlotChange = (): void => {
    this.requestUpdate();
  };

  #onInvalid = (event: Event): void => {
    if (event.target !== this.#control || this.error) return;
    this.#nativeError = this.#control.validationMessage ?? '';
    this.requestUpdate();
  };

  #onEdit = (event: Event): void => {
    const control = this.#control;
    if (event.target !== control || !this.#nativeError || !control) return;
    this.#nativeError = control.validity?.valid === false ? (control.validationMessage ?? '') : '';
    this.requestUpdate();
  };
}

declare global {
  interface HTMLElementTagNameMap {
    'und-form-field': UndFormField;
  }
}
