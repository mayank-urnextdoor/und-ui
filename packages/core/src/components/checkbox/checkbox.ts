import type { PropertyValues } from 'lit';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { UndCheckableElement } from './checkable.js';
import { checkboxStyles } from './checkbox.styles.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * A checkbox with tri-state support. The native `<input type="checkbox">` is
 * the visible box and lives in the light DOM with its `<label>` (ADR 0002),
 * so the whole label is clickable and the mixed state is exposed natively as
 * `aria-checked="mixed"`. Children become the label content (links allowed).
 *
 * Tri-state: set `indeterminate` for a "select all" parent. Activating it
 * moves mixed → checked → unchecked, as on a native checkbox.
 *
 * @summary A checkbox with label, description, error and an indeterminate state.
 * @tag und-checkbox
 *
 * @slot - Label content (used when the `label` attribute is not set).
 * @slot end - Content at the end of the row (a price, a badge).
 *
 * @fires {InputEvent} input - Native `input` from the inner checkbox.
 * @fires {Event} change - Native `change` after the user toggles the checkbox.
 *
 * @cssprop [--und-checkbox-size] - Size of the box.
 * @cssprop [--und-checkbox-radius] - Corner radius of the box.
 */
export class UndCheckbox extends UndCheckableElement {
  static override tagName = 'und-checkbox';
  static override lightStyles = [fieldStyles, errorSummaryStyles, checkboxStyles];

  static override properties = {
    indeterminate: { type: Boolean, reflect: true },
  };

  /**
   * Mixed state (`aria-checked="mixed"`), for a parent of partly checked
   * children. Cleared when the user toggles the checkbox.
   * @attr indeterminate
   */
  declare indeterminate: boolean;

  protected readonly block = 'und-checkbox';
  #defaultIndeterminate: boolean | undefined;

  constructor() {
    super();
    this.indeterminate = false;
  }

  protected override decorate(control: HTMLElement): void {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'und-checkbox__icon');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    for (const [className, d] of [
      ['und-checkbox__check', 'M2.4 8l4 4 7.2-8'],
      ['und-checkbox__dash', 'M2.3 8h11.4'],
    ] as const) {
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('class', className);
      path.setAttribute('d', d);
      svg.append(path);
    }
    control.append(svg);
  }

  protected override syncFromInput(): void {
    super.syncFromInput();
    if (this.input) this.indeterminate = this.input.indeterminate;
  }

  protected override resetControl(): void {
    super.resetControl();
    this.indeterminate = this.#defaultIndeterminate ?? false;
  }

  protected override updated(changed: PropertyValues<this>): void {
    this.#defaultIndeterminate ??= this.indeterminate;
    if (this.input) this.input.indeterminate = this.indeterminate;
    this.setCustomState('indeterminate', this.indeterminate);
    super.updated(changed);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-checkbox': UndCheckbox;
  }
}
