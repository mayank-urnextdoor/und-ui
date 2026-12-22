import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { isServer } from '../../utils/ssr-safe.js';
import { createPart, idList, renderError, renderLabel } from '../form-field/field-helpers.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { createStrings } from '../shared/strings.js';
import { checkboxStyles } from '../checkbox/checkbox.styles.js';
import type { UndCheckbox } from '../checkbox/checkbox.js';
import { checkboxListStyles } from './checkbox-list.styles.js';

const strings = createStrings({
  /** Validation message when `required` is set and no option is checked. */
  valueMissing: 'Select at least one option.',
});

/** Replaces the built-in strings of `und-checkbox-list` (for example with a Hindi bundle). */
export const setCheckboxListStrings = strings.set;

/**
 * A labelled group of `<und-checkbox>` options shown as card-like rows, each
 * with a label and a description. The options stay real checkboxes in the
 * light DOM, so each submits natively under the group's `name`. The list
 * adds the group label (`role="group"` named by it), a description, one
 * error message, and `required`, which means "at least one checked" (checked
 * through `ElementInternals`, so the form reports it and focuses the first
 * option). Tab visits every checkbox, as for any checkbox group.
 *
 * @summary A labelled list of checkbox options as card-like rows with descriptions.
 * @tag und-checkbox-list
 *
 * @slot - `<und-checkbox>` options (give each a `label` and a `description`).
 *
 * @fires {Event} change - Native `change` from the checkbox the user toggled (read `value` for the whole selection).
 *
 * @csspart items - The wrapper around the options.
 *
 * @cssprop [--und-checkbox-list-padding] - Padding inside a row.
 * @cssprop [--und-checkbox-list-gap] - Gap between rows.
 * @cssprop [--und-field-gap] - Gap between label, description, rows and error.
 */
export class UndCheckboxList extends UndElement {
  static override tagName = 'und-checkbox-list';
  static formAssociated = true;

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
      gap: var(--und-checkbox-list-gap, 2px);
    }

    :host([dividers]) .items {
      gap: var(--und-checkbox-list-gap, 0);
    }
  `;

  static override properties = {
    label: {},
    description: {},
    error: {},
    name: { reflect: true },
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    dividers: { type: Boolean, reflect: true },
  };

  /**
   * Draws a hairline between rows.
   * @attr dividers
   */
  declare dividers: boolean;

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
   * Error message for the group. Setting it marks the options invalid.
   * @attr error
   */
  declare error: string | undefined;

  /**
   * Name shared by the options and submitted with the form data (one entry per checked option).
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Requires at least one checked option before the form submits.
   * @attr required
   */
  declare required: boolean;

  /**
   * Disables every option.
   * @attr disabled
   */
  declare disabled: boolean;

  readonly #id = createId('und-checkbox-list');
  #label: HTMLElement | undefined;
  #description: HTMLElement | undefined;
  #error: HTMLElement | undefined;
  #nativeError = '';
  /** Options this list disabled itself, so enabling the list restores the others. */
  readonly #disabledByList = new WeakSet<UndCheckbox>();

  constructor() {
    super();
    this.required = false;
    this.disabled = false;
    this.dividers = false;
  }

  /** The `<und-checkbox>` options, in DOM order. */
  get checkboxes(): UndCheckbox[] {
    if (isServer) return [];
    return [...this.querySelectorAll<UndCheckbox>('und-checkbox')];
  }

  /** Values of the checked options, in DOM order. Setting it checks exactly those options. */
  get value(): string[] {
    return this.checkboxes.filter((box) => box.checked).map((box) => box.value);
  }

  set value(next: string[]) {
    for (const box of this.checkboxes) box.checked = next.includes(box.value);
    this.requestUpdate();
  }

  /** The form the list belongs to. */
  get form(): HTMLFormElement | null {
    return isServer ? null : this.internals.form;
  }

  /** The list's validity state (`valueMissing` when `required` and nothing is checked). */
  get validity(): ValidityState {
    return this.internals.validity;
  }

  /** The message shown when the list is invalid. */
  get validationMessage(): string {
    return this.internals.validationMessage;
  }

  checkValidity(): boolean {
    return this.internals.checkValidity();
  }

  reportValidity(): boolean {
    return this.internals.reportValidity();
  }

  /** Focuses the first enabled option. */
  override focus(options?: FocusOptions): void {
    this.checkboxes.find((box) => !box.disabled)?.focus(options);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    adoptLightStyles(this, [fieldStyles, errorSummaryStyles, checkboxStyles, checkboxListStyles]);
    if (!this.hasAttribute('role')) this.setAttribute('role', 'group');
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
    this.addEventListener('invalid', this.#onInvalid);
  }

  protected override render(): TemplateResult {
    return html`<slot name="label"></slot><slot name="description"></slot>
      <div part="items" class="items"><slot @slotchange=${this.#onSlotChange}></slot></div>
      <slot name="error"></slot>`;
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    if (!this.#label || !this.#description || !this.#error) return;
    renderLabel(this.#label, this.label ?? '', this.required ? 'required' : undefined);
    this.#label.hidden = !this.label;
    const description = this.description ?? '';
    this.#description.textContent = description;
    this.#description.hidden = !description;
    this.#syncValidity();
    const error = this.error || this.#nativeError;
    renderError(this.#error, error);
    this.#setAria('aria-labelledby', this.label ? this.#label.id : '');
    this.#setAria(
      'aria-describedby',
      idList(description ? this.#description.id : '', error ? this.#error.id : ''),
    );
    this.#setAria('aria-required', this.required ? 'true' : '');
    this.setCustomState('invalid', Boolean(error));
    if (!this.label && !this.hasAttribute('aria-label') && !this.hasAttribute('aria-labelledby')) {
      warnOnce(
        'label:und-checkbox-list',
        '<und-checkbox-list> has no label. Set the label attribute (or aria-label).',
      );
    }
    this.#syncOptions(Boolean(error));
  }

  /** @internal Form reset: the options reset themselves; clear the group error. */
  formResetCallback(): void {
    this.#nativeError = '';
    queueMicrotask(() => this.requestUpdate());
  }

  #onSlotChange = (): void => {
    this.requestUpdate();
  };

  /** Pushes name, disabled and the invalid mark to the options. */
  #syncOptions(invalid: boolean): void {
    for (const box of this.checkboxes) {
      if (this.name) box.name = this.name;
      if (this.disabled) {
        if (!box.disabled) this.#disabledByList.add(box);
        box.disabled = true;
      } else if (this.#disabledByList.has(box)) {
        this.#disabledByList.delete(box);
        box.disabled = false;
      }
      const input = box.input;
      if (!input) continue;
      // The option's own error stays its own; the group error is only a mark.
      if (invalid) input.setAttribute('aria-invalid', 'true');
      else if (!box.error) input.removeAttribute('aria-invalid');
    }
  }

  #syncValidity(): void {
    const anchor = this.checkboxes.find((box) => !box.disabled)?.input ?? undefined;
    const internals = this.internals;
    if (this.error) {
      internals.setValidity({ customError: true }, this.error, anchor);
    } else if (this.required && this.value.length === 0) {
      internals.setValidity({ valueMissing: true }, strings.get().valueMissing, anchor);
    } else {
      internals.setValidity({});
      this.#nativeError = '';
    }
  }

  #setAria(name: string, value: string): void {
    if (value) this.setAttribute(name, value);
    else this.removeAttribute(name);
  }

  #onChange = (): void => {
    this.requestUpdate();
  };

  #onInvalid = (): void => {
    if (this.error) return;
    this.#nativeError = this.internals.validationMessage;
    this.requestUpdate();
  };
}

declare global {
  interface HTMLElementTagNameMap {
    'und-checkbox-list': UndCheckboxList;
  }
}
