import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { announce } from '../../controllers/live-announcer.js';
import { isServer } from '../../utils/ssr-safe.js';
import { buttonStyles } from './button.styles.js';

export type ButtonVariant = 'solid' | 'soft' | 'outline' | 'ghost' | 'link';
export type ButtonTone = 'neutral' | 'primary' | 'danger' | 'success' | 'warning';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonType = 'button' | 'submit' | 'reset';

/**
 * A button with native `<button>` semantics. The real `<button>` lives in the
 * shadow root (focus is delegated to it); the host is form-associated, so
 * `type="submit"` and `type="reset"` act on the owning form through
 * `ElementInternals`.
 *
 * @summary Triggers an action or submits a form.
 * @tag und-button
 *
 * @slot - The button label.
 * @slot start - Content before the label, such as an icon.
 * @slot end - Content after the label, such as an icon.
 *
 * @csspart base - The native `<button>` element.
 * @csspart spinner - The loading indicator.
 *
 * @cssprop [--und-button-tone] - Main color of the button tone.
 * @cssprop [--und-button-on-tone] - Text color on the tone color (solid variant).
 * @cssprop [--und-button-height] - Minimum block size (md).
 * @cssprop [--und-button-padding-inline] - Inline padding (md).
 * @cssprop [--und-button-radius] - Corner radius.
 * @cssprop [--und-button-gap] - Gap between icon slots and label.
 * @cssprop [--und-button-font-size] - Font size (md).
 * @cssprop [--und-button-font-weight] - Font weight.
 * @cssprop [--und-focus-ring-color] - Focus ring color.
 * @cssprop [--und-focus-ring-width] - Focus ring width.
 * @cssprop [--und-focus-ring-offset] - Focus ring offset.
 */
export class UndButton extends UndElement {
  static override tagName = 'und-button';
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...UndElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override referenceTarget = 'control';
  static override styles = buttonStyles;

  static override properties = {
    variant: { reflect: true },
    tone: { reflect: true },
    size: { reflect: true },
    type: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    loading: { type: Boolean, reflect: true },
    loadingLabel: { attribute: 'loading-label' },
    label: {},
    name: { reflect: true },
    value: { reflect: true },
    fullWidth: { type: Boolean, reflect: true, attribute: 'full-width' },
  };

  /**
   * Visual style.
   * @attr variant
   */
  declare variant: ButtonVariant;

  /**
   * Color intent.
   * @attr tone
   */
  declare tone: ButtonTone;

  /**
   * Size of the button.
   * @attr size
   */
  declare size: ButtonSize;

  /**
   * Behaviour inside a form, as on a native button.
   * @attr type
   */
  declare type: ButtonType;

  /**
   * Disables the button. It is removed from the tab order, as natively. For a
   * focusable "disabled with explanation" button, use `loading` or wait for
   * the planned `disabled-focusable` option.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Shows a spinner, sets `aria-busy` and blocks activation while keeping
   * focus on the button.
   * @attr loading
   */
  declare loading: boolean;

  /**
   * Text announced through a polite live region when `loading` turns on.
   * @attr loading-label
   */
  declare loadingLabel: string | undefined;

  /**
   * Accessible name for icon-only buttons (forwarded as `aria-label` to the
   * inner button). Prefer visible text when you can.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Name submitted with the form data when this button submits the form.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Value submitted with `name` when this button submits the form.
   * @attr value
   */
  declare value: string | undefined;

  /**
   * Stretches the button to the inline size of its container.
   * @attr full-width
   */
  declare fullWidth: boolean;

  #formDisabled = false;

  constructor() {
    super();
    this.variant = 'solid';
    this.tone = 'primary';
    this.size = 'md';
    this.type = 'button';
    this.disabled = false;
    this.loading = false;
    this.fullWidth = false;
  }

  /** The form the button is associated with, if any. */
  get form(): HTMLFormElement | null {
    return isServer ? null : this.internals.form;
  }

  /** Activates the button as a user click would (respects disabled and loading). */
  override click(): void {
    this.#control()?.click();
  }

  /** @internal Called by the browser when an ancestor fieldset toggles. */
  formDisabledCallback(disabled: boolean): void {
    this.#formDisabled = disabled;
    this.requestUpdate();
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('loading') && this.loading && changed.get('loading') !== undefined) {
      if (this.loadingLabel) void announce(this.loadingLabel);
    }
    this.setCustomState('loading', this.loading);
  }

  #control(): HTMLButtonElement | null {
    return this.renderRoot.querySelector<HTMLButtonElement>('#control');
  }

  #handleClick = (event: MouseEvent): void => {
    if (this.disabled || this.#formDisabled || this.loading) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (this.type === 'submit') this.#submit();
    else if (this.type === 'reset') this.internals.form?.reset();
  };

  #submit(): void {
    const form = this.internals.form;
    if (!form) return;
    // `requestSubmit()` needs a real submit button owned by the form to act
    // as the submitter, so name/value reach FormData. A temporary hidden
    // native button is the standard technique.
    const proxy = document.createElement('button');
    proxy.type = 'submit';
    proxy.hidden = true;
    if (this.name) {
      proxy.name = this.name;
      proxy.value = this.value ?? '';
    }
    form.append(proxy);
    try {
      form.requestSubmit(proxy);
    } finally {
      proxy.remove();
    }
  }

  protected override render(): TemplateResult {
    const busy = this.loading;
    return html`<button
      id="control"
      part="base"
      class="button"
      type="button"
      ?disabled=${this.disabled || this.#formDisabled}
      aria-disabled=${busy ? 'true' : nothing}
      aria-busy=${busy ? 'true' : nothing}
      aria-label=${this.label || nothing}
      @click=${this.#handleClick}
    >
      <slot name="start"></slot>
      <slot></slot>
      <slot name="end"></slot>
      ${busy ? html`<span part="spinner" class="spinner" aria-hidden="true"></span>` : nothing}
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-button': UndButton;
  }
}
