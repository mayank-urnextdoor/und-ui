import { css, html, type CSSResult, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { isServer } from '../../utils/ssr-safe.js';
import { adoptChildren, createPart, renderLabel } from '../form-field/field-helpers.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { radioStyles } from './radio.styles.js';

/** Elements that own radios (the group sets name, checked and disabled). */
const GROUPS = 'und-radio-group, und-radio-list, und-segmented-control';

/**
 * One option of an `<und-radio-group>`. A native `<input type="radio">` and
 * its `<label for>` live in the light DOM (ADR 0002); the group sets the
 * shared `name`, the checked state and the roving tab stop. Children become
 * the label content.
 *
 * @summary One option of a radio group.
 * @tag und-radio
 *
 * @slot - Label content (used when the `label` attribute is not set).
 * @slot end - Content at the end of the row (a price, a badge).
 *
 * @cssprop [--und-radio-size] - Size of the radio circle.
 */
export class UndRadio extends UndElement {
  static override tagName = 'und-radio';

  /** Light-DOM sheets adopted into the root node; subclasses add their own. */
  static lightStyles: readonly CSSResult[] = [fieldStyles, errorSummaryStyles, radioStyles];

  /** BEM block of the light-DOM markup; subclasses use their own. */
  static block = 'und-radio';

  static override styles = css`
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }
  `;

  static override properties = {
    value: { reflect: true },
    label: {},
    description: {},
    checked: { type: Boolean },
    disabled: { type: Boolean, reflect: true },
  };

  /**
   * Value submitted, and the group's `value`, when this option is checked.
   * @attr value
   */
  declare value: string;

  /**
   * Visible label text (or pass the label as children).
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Help text under the option label.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Whether this option is checked. The group keeps it in sync; as an
   * attribute it marks the option checked by default.
   * @attr checked
   */
  declare checked: boolean;

  /**
   * Disables this option only.
   * @attr disabled
   */
  declare disabled: boolean;

  #input: HTMLInputElement | undefined;
  #label: HTMLLabelElement | undefined;
  #description: HTMLElement | undefined;
  #hasLabelContent = false;
  readonly #id = createId('und-radio');

  constructor() {
    super();
    this.value = '';
    this.checked = false;
    this.disabled = false;
  }

  /** The native radio input. Created on first connection. */
  get input(): HTMLInputElement | undefined {
    return this.#input;
  }

  /** Focuses the native radio. */
  override focus(options?: FocusOptions): void {
    this.input?.focus(options);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    const block = (this.constructor as typeof UndRadio).block;
    adoptLightStyles(this, (this.constructor as typeof UndRadio).lightStyles);
    if (this.#input) return;
    const input = createPart('input', `${block}__input`, 'control');
    input.type = 'radio';
    input.id = `${this.#id}-control`;
    input.defaultChecked = this.checked;
    input.addEventListener('change', () => {
      this.checked = input.checked;
    });
    this.#input = input;
    const label = createPart('label', `${block}__label`, 'label');
    label.htmlFor = input.id;
    this.#label = label;
    this.#hasLabelContent = adoptChildren(this, label);
    const description = createPart('p', 'und-field__description', 'description');
    description.id = `${this.#id}-description`;
    this.#description = description;
    const root = createPart('div', block, 'field');
    const control = createPart('span', `${block}__control`, 'box');
    control.append(input);
    root.append(control, label, description);
    // Elements with slot="end" (a price, a badge) sit at the row's end.
    const ends = [...this.querySelectorAll(':scope > [slot="end"]')];
    if (ends.length > 0) {
      const end = createPart('span', `${block}__end`, 'end');
      end.append(...ends);
      root.append(end);
      root.classList.add(`${block}--has-end`);
    }
    this.prepend(root);
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    const input = this.input;
    if (!input || !this.#label || !this.#description) return;
    input.value = this.value;
    if (input.checked !== this.checked) input.checked = this.checked;
    const group = this.closest<HTMLElement & { disabled?: boolean }>(GROUPS);
    input.disabled = this.disabled || group?.disabled === true;
    if (!this.#hasLabelContent) renderLabel(this.#label, this.label ?? '', undefined);
    const description = this.description ?? '';
    this.#description.textContent = description;
    this.#description.hidden = !description;
    if (description) input.setAttribute('aria-describedby', this.#description.id);
    else input.removeAttribute('aria-describedby');
    this.setCustomState('checked', this.checked);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-radio': UndRadio;
  }
}
