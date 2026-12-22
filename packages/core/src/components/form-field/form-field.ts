import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { isServer } from '../../utils/ssr-safe.js';
import {
  createPart,
  idList,
  PART_ATTRIBUTE,
  renderError,
  renderLabel,
  syncLabelTooltip,
  type FieldStatusType,
  type FieldStatusVariant,
} from './field-helpers.js';

/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { errorSummaryStyles } from './error-summary.styles.js';
import { fieldControlStyles } from './field-control.styles.js';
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
 * Without a control it renders the label, marker and description on their
 * own (a standalone field label, for a control labelled some other way).
 *
 * @summary Label, description and error wiring for any form control.
 * @tag und-form-field
 *
 * @slot - The form control (and anything around it).
 * @slot label-icon - An icon shown before the label text.
 *
 * @cssprop [--und-field-gap] - Gap between label, description, control and error.
 */
export class UndFormField extends UndElement {
  static override tagName = 'und-form-field';
  static formAssociated = true;

  static override styles = css`
    :host {
      --_status-overlap: calc(var(--und-control-height-md, 2.5rem) / 2);

      display: flex;
      flex-direction: column;
      gap: var(--und-field-gap, var(--und-space-1, 0.25rem));
      isolation: isolate;
      min-inline-size: 0;
    }

    :host([hidden]) {
      display: none;
    }

    :host([disabled]) {
      --und-field-label-color: var(--und-fg-disabled, #919191);
    }
  `;

  static override properties = {
    label: {},
    description: {},
    error: {},
    required: { type: Boolean, reflect: true },
    optional: { type: Boolean, reflect: true },
    status: { reflect: true },
    statusMessage: { attribute: 'status-message' },
    statusVariant: { attribute: 'status-variant', reflect: true },
    labelHidden: { type: Boolean, attribute: 'label-hidden', reflect: true },
    labelTooltip: { attribute: 'label-tooltip' },
    disabled: { type: Boolean, reflect: true },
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
   * Shows an "Optional" marker after the label.
   * @attr optional
   */
  declare optional: boolean;

  /**
   * Non-blocking status: `warning` or `success` (or `error`, which marks the
   * control invalid without a custom validity message). A non-empty `error`
   * always wins.
   * @attr status
   */
  declare status: FieldStatusType | undefined;

  /**
   * Message shown for `status`.
   * @attr status-message
   */
  declare statusMessage: string | undefined;

  /**
   * `detached` (default: its own box with an icon) or `attached` (tucked
   * under a bordered control such as a native input styled as a text field).
   * @attr status-variant
   */
  declare statusVariant: FieldStatusVariant | undefined;

  /**
   * Hides the label and description visually; they stay in the accessibility tree.
   * @attr label-hidden
   */
  declare labelHidden: boolean;

  /**
   * Help text for an info button after the label (an `und-info-tip` named
   * "About {label}"). Register `und-info-tip` yourself (import
   * `@und-ui/core/info-tip.js` or use the autoloader).
   * @attr label-tooltip
   */
  declare labelTooltip: string | undefined;

  /**
   * Shows the label as disabled (and disables a native control inside).
   * @attr disabled
   */
  declare disabled: boolean;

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
    this.labelHidden = false;
    this.disabled = false;
  }

  /** The wrapped control. */
  get control(): HTMLElement | undefined {
    return this.#control;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    adoptLightStyles(this, [fieldStyles, errorSummaryStyles, fieldControlStyles]);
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
    if (control !== this.#control || !this.#label) this.#adopt(control);
    const label = this.#label;
    if (!label) return;
    label.prepend(...this.querySelectorAll(':scope > [slot="label-icon"]'));
    const required = this.required || control?.required === true;
    const marker = required ? 'required' : this.optional ? 'optional' : undefined;
    renderLabel(label, this.label ?? '', marker);
    label.hidden = !this.label;
    syncLabelTooltip(label, this.labelTooltip, this.label ?? '');
    const row = label.parentElement === this ? undefined : label.parentElement;
    if (row) row.slot = 'label';
    if (control && this.required && 'required' in control) control.required = true;
    if (control && this.disabled && 'disabled' in control) {
      (control as HTMLInputElement).disabled = true;
    }
    const description = this.description ?? '';
    this.#description.textContent = description;
    this.#description.hidden = !description;
    control?.setCustomValidity?.(this.error ?? '');
    const error = this.error || this.#nativeError;
    const status: FieldStatusType | undefined = error
      ? 'error'
      : this.status === 'error' || this.status === 'warning' || this.status === 'success'
        ? this.status
        : undefined;
    const message = error || (status ? (this.statusMessage ?? '') : '');
    renderError(
      this.#error,
      message,
      status ?? 'error',
      this.statusVariant === 'attached' ? 'attached' : 'detached',
    );
    for (const part of [label, this.#description]) {
      part.classList.toggle('und-field__label--hidden', this.labelHidden);
    }
    const describedBy = idList(
      control ? this.#authorDescribedBy.get(control) : '',
      description ? this.#description.id : '',
      message ? this.#error.id : '',
    );
    this.setCustomState('invalid', status === 'error');
    if (!control) return;
    if (describedBy) control.setAttribute('aria-describedby', describedBy);
    else control.removeAttribute('aria-describedby');
    if (status === 'error') control.setAttribute('aria-invalid', 'true');
    else control.removeAttribute('aria-invalid');
    if (label instanceof HTMLLabelElement) label.htmlFor = control.id;
    else if (this.label) control.setAttribute('aria-labelledby', label.id);
  }

  /** @internal Form reset: the native control resets itself; clear its message. */
  formResetCallback(): void {
    this.#nativeError = '';
    this.requestUpdate();
  }

  #adopt(control: Validatable | undefined): void {
    const previous = this.#label;
    const icons = previous ? [...previous.querySelectorAll(':scope > [slot="label-icon"]')] : [];
    const row = previous?.parentElement === this ? undefined : previous?.parentElement;
    (row ?? previous)?.remove();
    this.#label = undefined;
    this.#control = control;
    if (control) {
      control.id ||= `${this.#id}-control`;
      if (!this.#authorDescribedBy.has(control)) {
        this.#authorDescribedBy.set(control, control.getAttribute('aria-describedby') ?? '');
      }
    } else if (!this.label) {
      warnOnce('control:und-form-field', '<und-form-field> found no form control to label.');
      return;
    }
    // A standalone label (no control) is a plain block: nothing to point `for` at.
    const label =
      control && LABELABLE.has(control.localName)
        ? createPart('label', 'und-field__label', 'label')
        : createPart('div', 'und-field__label', 'label');
    label.id = `${this.#id}-label`;
    label.slot = 'label';
    label.append(...icons);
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
