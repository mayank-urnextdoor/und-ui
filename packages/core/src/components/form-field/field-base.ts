/**
 * Shared machinery for UND UI's light-DOM-first form controls (ADR 0002).
 *
 * The native control (`<input>`, `<textarea>`), its `<label>`, description and
 * error message are real light-DOM nodes inside the host, so `for`,
 * `aria-describedby`, autofill, password managers, browser translation,
 * native constraint validation and form reset all work as on plain HTML. The
 * shadow root holds a single `<slot>`, which also keeps Lit SSR output
 * (Declarative Shadow DOM) consistent with the client.
 *
 * The host is form-associated only for its lifecycle callbacks (reset and
 * fieldset disabling); the native control submits the value itself.
 */
import {
  css,
  html,
  type CSSResult,
  type PropertyDeclarations,
  type PropertyValues,
  type TemplateResult,
} from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { isServer } from '../../utils/ssr-safe.js';
import {
  createPart,
  getFieldStrings,
  idList,
  PART_ATTRIBUTE,
  renderError,
  renderLabel,
  type FieldStatusType,
  type FieldStatusVariant,
} from './field-helpers.js';
import { errorSummaryStyles } from './error-summary.styles.js';
import { fieldStyles } from './form-field.styles.js';
import { adoptLightStyles } from '../shared/light-styles.js';

export type NativeControl = HTMLInputElement | HTMLTextAreaElement;

/** The light-DOM parts a field arranges in `assemble()`. */
export interface FieldParts {
  control: NativeControl;
  label: HTMLElement;
  description: HTMLElement;
  error: HTMLElement;
}

/**
 * Base class for single-control fields (text field, textarea, checkbox,
 * switch, slider). Subclasses create the control and arrange the parts.
 */
export abstract class UndFieldElement extends UndElement {
  static formAssociated = true;

  static override styles = css`
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }
  `;

  /** Light-DOM sheets adopted into the root node; subclasses add their own. */
  static lightStyles: readonly CSSResult[] = [fieldStyles, errorSummaryStyles];

  static override properties: PropertyDeclarations = {
    label: {},
    description: {},
    error: {},
    required: { type: Boolean, reflect: true },
    optional: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    name: { reflect: true },
    status: { reflect: true },
    statusMessage: { attribute: 'status-message' },
    statusVariant: { attribute: 'status-variant', reflect: true },
    labelHidden: { type: Boolean, attribute: 'label-hidden', reflect: true },
    labelTooltip: { attribute: 'label-tooltip' },
  };

  /** Status placement when `status-variant` is not set. */
  static defaultStatusVariant: FieldStatusVariant = 'detached';

  /**
   * Visible label text. Rich content (links) can be passed as children
   * instead on choice controls.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Help text under the label, referenced by `aria-describedby`.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Error message. Setting it marks the control invalid (`aria-invalid`,
   * `setCustomValidity`) and shows the message, prefixed with a visually
   * hidden "Error:". Native validation messages are shown automatically after
   * a failed submit and cleared once the value is valid.
   * @attr error
   */
  declare error: string | undefined;

  /**
   * Requires a value before the form submits (native constraint validation).
   * @attr required
   */
  declare required: boolean;

  /**
   * Shows an "Optional" marker after the label. Ignored when
   * `required` is set.
   * @attr optional
   */
  declare optional: boolean;

  /**
   * Disables the control. A disabled ancestor `<fieldset>` also disables it.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Name submitted with the form data.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Validation status without blocking submission: `warning` or `success`
   * (or `error`, which marks the control invalid like `error` does, without
   * a custom validity message). Colours the border, shows a status icon and
   * the `status-message`. A non-empty `error` always wins.
   * @attr status
   */
  declare status: FieldStatusType | undefined;

  /**
   * Message shown for `status` (announced with a hidden "Warning:" or
   * "Success:" prefix).
   * @attr status-message
   */
  declare statusMessage: string | undefined;

  /**
   * Where the status message sits: `attached` (tucked under the bordered
   * control) or `detached` (its own box with an icon). Defaults per control.
   * @attr status-variant
   */
  declare statusVariant: FieldStatusVariant | undefined;

  /**
   * Hides the label and description visually; they stay in the accessibility
   * tree (use for search boxes whose icon says enough).
   * @attr label-hidden
   */
  declare labelHidden: boolean;

  /**
   * Help text for an info button after the label (an `und-info-tip` named
   * "About {label}"). Register `und-info-tip` yourself (import
   * `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it.
   * @attr label-tooltip
   */
  declare labelTooltip: string | undefined;

  /** The native control. Created on first connection. */
  protected control: NativeControl | undefined;
  protected labelEl: HTMLElement | undefined;
  protected descriptionEl: HTMLElement | undefined;
  protected errorEl: HTMLElement | undefined;

  /** Whether the consumer supplied label content as children. */
  protected hasLabelContent = false;

  protected readonly baseId: string;
  #authorDescribedBy = '';
  #nativeError = '';
  #built = false;

  constructor() {
    super();
    this.required = false;
    this.optional = false;
    this.disabled = false;
    this.labelHidden = false;
    this.baseId = createId((this.constructor as typeof UndElement).tagName || 'und-field');
  }

  /** The form the control belongs to. */
  get form(): HTMLFormElement | null {
    return this.control?.form ?? null;
  }

  /** The native control's validity state. */
  get validity(): ValidityState | undefined {
    return this.control?.validity;
  }

  /** The message shown when the control is invalid. */
  get validationMessage(): string {
    return this.control?.validationMessage ?? '';
  }

  /** Runs native validation; fires `invalid` and shows the message when invalid. */
  checkValidity(): boolean {
    return this.control?.checkValidity() ?? true;
  }

  /** Like `checkValidity()`, and also reports the problem to the user. */
  reportValidity(): boolean {
    return this.control?.reportValidity() ?? true;
  }

  /** Focuses the native control. */
  override focus(options?: FocusOptions): void {
    this.control?.focus(options);
  }

  override blur(): void {
    this.control?.blur();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    adoptLightStyles(this, (this.constructor as typeof UndFieldElement).lightStyles);
    if (this.#built) return;
    this.#built = true;
    const provided = this.findProvidedControl();
    if (provided) {
      // Progressive enhancement: the consumer's own markup seeds the state.
      this.disabled ||= provided.disabled;
      this.required ||= provided.required;
      this.name ??= provided.name || undefined;
    }
    const control = provided ?? this.createControl();
    control.id ||= `${this.baseId}-control`;
    this.#authorDescribedBy = control.getAttribute('aria-describedby') ?? '';
    this.#forwardHostLabelling(control);
    this.control = control;
    this.labelEl = this.createLabel();
    this.descriptionEl = createPart('p', 'und-field__description', 'description');
    this.descriptionEl.id = `${this.baseId}-description`;
    this.errorEl = createPart('p', 'und-field__error', 'error');
    this.errorEl.id = `${this.baseId}-error`;
    this.errorEl.hidden = true;
    this.assemble({
      control,
      label: this.labelEl,
      description: this.descriptionEl,
      error: this.errorEl,
    });
    control.addEventListener('invalid', this.#onInvalid);
    control.addEventListener('input', this.#onEdit);
    control.addEventListener('change', this.#onEdit);
  }

  /** A consumer-supplied native control child (progressive enhancement). */
  protected findProvidedControl(): NativeControl | null {
    return null;
  }

  /** Creates the native control. */
  protected abstract createControl(): NativeControl;

  /** Creates the label part (a `<label for>` by default). */
  protected createLabel(): HTMLElement {
    const label = createPart('label', 'und-field__label', 'label');
    label.id = `${this.baseId}-label`;
    return label;
  }

  /** Inserts the parts into the light DOM. */
  protected abstract assemble(parts: FieldParts): void;

  /** The error currently shown: the `error` property, or a native message. */
  protected get shownError(): string {
    return this.error || this.#nativeError;
  }

  /** The status currently shown: `error` (property or native), else `status`. */
  protected get shownStatus(): FieldStatusType | undefined {
    if (this.shownError) return 'error';
    return isStatus(this.status) ? this.status : undefined;
  }

  /**
   * The status glyph to draw inside the control box: none while a detached
   * message carries its own icon (Astryx draws the icon once).
   */
  protected get boxStatus(): FieldStatusType | undefined {
    const status = this.shownStatus;
    if (!status) return undefined;
    const message = this.shownError || this.statusMessage;
    return this.resolvedStatusVariant === 'detached' && message ? undefined : status;
  }

  /** The resolved status placement. */
  protected get resolvedStatusVariant(): FieldStatusVariant {
    const variant = this.statusVariant;
    return variant === 'attached' || variant === 'detached'
      ? variant
      : (this.constructor as typeof UndFieldElement).defaultStatusVariant;
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    const control = this.control;
    if (!control) return;
    control.required = this.required;
    control.disabled = this.disabled;
    if (this.name) control.name = this.name;
    else control.removeAttribute('name');
    control.setCustomValidity(this.error ?? '');
    this.syncParts();
  }

  /** Re-renders label, description and error, and the ARIA wiring. */
  protected syncParts(): void {
    const control = this.control;
    const label = this.labelEl;
    if (!control || !label || !this.descriptionEl || !this.errorEl) return;
    const marker = this.required ? 'required' : this.optional ? 'optional' : undefined;
    const labelText = this.label ?? '';
    const hasLabel = Boolean(labelText) || this.hasLabelContent;
    label.hidden = !hasLabel;
    if (hasLabel) {
      renderLabel(label, this.hasLabelContent ? null : labelText, marker);
      if (label instanceof HTMLLabelElement) label.htmlFor = control.id;
    } else {
      if (!this.#hasOtherName(control)) {
        warnOnce(
          `label:${this.localName}`,
          `<${this.localName}> has no label. Set the label attribute (or aria-label) so it has an accessible name.`,
        );
      }
    }
    const description = this.description ?? '';
    this.descriptionEl.textContent = description;
    this.descriptionEl.hidden = !description;
    const error = this.shownError;
    const status = this.shownStatus;
    const message = error || (status ? (this.statusMessage ?? '') : '');
    renderError(this.errorEl, message, status ?? 'error', this.resolvedStatusVariant);
    this.errorEl.parentElement?.classList.toggle('und-field--label-hidden', this.labelHidden);
    syncLabelTooltip(label, this.labelTooltip, labelText);
    control.setAttribute(
      'aria-describedby',
      idList(
        this.#authorDescribedBy,
        description ? this.descriptionEl.id : '',
        message ? this.errorEl.id : '',
      ),
    );
    if (!control.getAttribute('aria-describedby')) control.removeAttribute('aria-describedby');
    if (status === 'error') control.setAttribute('aria-invalid', 'true');
    else control.removeAttribute('aria-invalid');
    this.setCustomState('invalid', status === 'error');
  }

  /** Resets the control to its default value (form reset). */
  protected abstract resetControl(): void;

  /** @internal Form reset: restore the default value and clear native errors. */
  formResetCallback(): void {
    this.resetControl();
    this.#nativeError = '';
    this.requestUpdate();
  }

  /** @internal A disabled ancestor fieldset also disables the native control. */
  formDisabledCallback(disabled: boolean): void {
    this.setCustomState('disabled', disabled || this.disabled);
  }

  #onInvalid = (): void => {
    const control = this.control;
    if (!control || this.error) return;
    this.#nativeError = control.validationMessage;
    this.requestUpdate();
  };

  #onEdit = (): void => {
    const control = this.control;
    if (!control || !this.#nativeError) return;
    this.#nativeError = control.validity.valid ? '' : control.validationMessage;
    this.requestUpdate();
  };

  #hasOtherName(control: NativeControl): boolean {
    return (
      control.hasAttribute('aria-label') ||
      control.hasAttribute('aria-labelledby') ||
      (control.labels?.length ?? 0) > 0
    );
  }

  /**
   * `aria-label`/`aria-labelledby` set on the host would name a generic
   * element (prohibited by ARIA); move them to the control.
   */
  #forwardHostLabelling(control: NativeControl): void {
    for (const attribute of ['aria-label', 'aria-labelledby']) {
      const value = this.getAttribute(attribute);
      if (value === null) continue;
      control.setAttribute(attribute, value);
      this.removeAttribute(attribute);
    }
  }
}

/**
 * Puts an info button after the label: label and button share a row
 * (`.und-field__label-row`), because a button inside a `<label>` would join
 * the control's accessible name and activate it.
 */
export function syncLabelTooltip(
  label: HTMLElement,
  text: string | undefined,
  labelText: string,
): void {
  let row = label.parentElement?.classList.contains('und-field__label-row')
    ? label.parentElement
    : null;
  if (!text) {
    if (row) {
      row.before(label);
      row.remove();
    }
    return;
  }
  if (!row) {
    row = createPart('span', 'und-field__label-row', 'label-row');
    label.before(row);
    row.append(label);
  }
  let tip = row.querySelector<HTMLElement & { label?: string }>(':scope > und-info-tip');
  if (!tip) {
    tip = document.createElement('und-info-tip');
    tip.setAttribute(PART_ATTRIBUTE, 'label-tooltip');
    tip.setAttribute('size', 'sm');
    row.append(tip);
    if (!customElements.get('und-info-tip')) {
      warnOnce(
        'label-tooltip',
        'label-tooltip needs <und-info-tip>: import "@und-ui/core/info-tip.js" or use the autoloader.',
      );
    }
  }
  const about = getFieldStrings().about;
  tip.setAttribute('label', labelText ? `${about} ${labelText}` : about);
  if (tip.textContent !== text) tip.textContent = text;
  row.hidden = label.hidden;
}

function isStatus(value: unknown): value is FieldStatusType {
  return value === 'error' || value === 'warning' || value === 'success';
}
