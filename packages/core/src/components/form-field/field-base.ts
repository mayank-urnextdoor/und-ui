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
import { fieldStyles } from './form-field.styles.js';
import { adoptLightStyles } from './light-styles.js';

/** Built-in strings used by every field. Override with `setFieldStrings()`. */
export interface FieldStrings {
  /** Visually hidden prefix read before every error message. */
  errorPrefix: string;
  /** Visible marker after the label of a required field (hidden from AT, which announces `required` natively). */
  required: string;
  /** Visible marker after the label of an optional field. */
  optional: string;
}

const strings: FieldStrings = {
  errorPrefix: 'Error:',
  required: '(required)',
  optional: '(optional)',
};

const FIELD_STRING_KEYS = Object.keys(strings) as (keyof FieldStrings)[];

/**
 * Replaces built-in field strings (for example with a Hindi bundle). Only the
 * known keys (`errorPrefix`, `required`, `optional`) with string values are
 * read, from the object's own properties; anything else is ignored.
 */
export function setFieldStrings(next: Partial<FieldStrings>): void {
  for (const key of FIELD_STRING_KEYS) {
    if (!Object.hasOwn(next, key)) continue;
    const value: unknown = next[key];
    if (typeof value === 'string') strings[key] = value;
  }
}

/** The current built-in field strings. */
export function getFieldStrings(): Readonly<FieldStrings> {
  return strings;
}

/** A light-DOM node created by a field. Consumer nodes never carry this. */
export const PART_ATTRIBUTE = 'data-und-part';

export function createPart<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  part: string,
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  element.className = className;
  element.setAttribute(PART_ATTRIBUTE, part);
  return element;
}

/**
 * Writes label text (unless `text` is `null`, for labels built from consumer
 * children) plus the required/optional marker.
 */
export function renderLabel(
  label: HTMLElement,
  text: string | null,
  marker: 'required' | 'optional' | undefined,
): void {
  if (text !== null) {
    let textNode = label.firstChild;
    if (!(textNode instanceof Text)) {
      textNode = document.createTextNode('');
      label.prepend(textNode);
    }
    if ((textNode as Text).data !== text) (textNode as Text).data = text;
  }
  let indicator = label.querySelector<HTMLElement>(':scope > .und-field__indicator');
  if (!marker) {
    indicator?.remove();
    return;
  }
  if (!indicator) {
    indicator = createPart('span', 'und-field__indicator', 'indicator');
    indicator.setAttribute('aria-hidden', 'true');
    label.append(indicator);
  }
  if (indicator.textContent !== strings[marker]) indicator.textContent = strings[marker];
}

/** Writes an error message with its visually hidden prefix; hides it when empty. */
export function renderError(error: HTMLElement, message: string): void {
  if (error.hidden !== !message) error.hidden = !message;
  let prefix = error.querySelector<HTMLElement>(':scope > .und-field__error-prefix');
  if (!prefix) {
    prefix = createPart('span', 'und-field__error-prefix', 'error-prefix');
    error.prepend(prefix);
  }
  const prefixText = `${strings.errorPrefix} `;
  if (prefix.textContent !== prefixText) prefix.textContent = prefixText;
  let text = prefix.nextSibling;
  if (!(text instanceof Text)) {
    text = document.createTextNode('');
    prefix.after(text);
  }
  if ((text as Text).data !== message) (text as Text).data = message;
}

/** Joins id lists, dropping blanks and duplicates. */
export function idList(...ids: (string | null | undefined)[]): string {
  return [...new Set(ids.flatMap((value) => (value ?? '').split(/\s+/)).filter(Boolean))].join(' ');
}

/**
 * Moves the consumer's light-DOM children (label text, links) into `target`
 * once, on first connection. Created parts and `slot`-ed adornments stay.
 * Frameworks keep their references to the moved nodes, so text updates keep
 * working; prefer the `label` property when the label changes often.
 */
export function adoptChildren(host: HTMLElement, target: HTMLElement): boolean {
  const nodes = [...host.childNodes].filter(
    (node) =>
      !(
        node instanceof Element &&
        (node.hasAttribute(PART_ATTRIBUTE) || node.hasAttribute('slot'))
      ) &&
      !(node instanceof Text && !node.data.trim()) &&
      !(node instanceof Comment),
  );
  target.append(...nodes);
  return nodes.length > 0;
}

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
  static lightStyles: readonly CSSResult[] = [fieldStyles];

  static override properties: PropertyDeclarations = {
    label: {},
    description: {},
    error: {},
    required: { type: Boolean, reflect: true },
    optional: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    name: { reflect: true },
  };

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
   * Shows an "(optional)" marker after the label (GOV.UK style). Ignored when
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
    renderError(this.errorEl, error);
    control.setAttribute(
      'aria-describedby',
      idList(
        this.#authorDescribedBy,
        description ? this.descriptionEl.id : '',
        error ? this.errorEl.id : '',
      ),
    );
    if (!control.getAttribute('aria-describedby')) control.removeAttribute('aria-describedby');
    if (error) control.setAttribute('aria-invalid', 'true');
    else control.removeAttribute('aria-invalid');
    this.setCustomState('invalid', Boolean(error));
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
