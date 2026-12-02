import { createId } from '../../controllers/id.js';
import type { FieldParts } from '../form-field/field-base.js';
import { createPart, idList } from '../form-field/field-helpers.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { textFieldStyles } from '../text-field/text-field.styles.js';
import { UndTextField } from '../text-field/text-field.js';
import { inputGroupStyles } from './input-group.styles.js';

/** Add-ons that are controls: they keep their own name and sit flush against the field. */
const ACTION = 'und-button, und-icon-button, button, a[href], und-menu, [role="button"]';

/**
 * A text field with text or button add-ons outside its border: a currency
 * sign, a protocol, a unit, a "Copy" or "Search" button. It is
 * `und-text-field` (same label, description, error, `required`, form value
 * and validation) with the add-ons laid out as one joined control.
 *
 * Labelling: the field's label names the input. Text add-ons are not
 * announced as part of the name; they are referenced by `aria-describedby`,
 * so a screen reader reads "Website, edit text, https://, .in". Buttons
 * need their own accessible name (an icon-only button needs `label`).
 * Add-ons are read once, when the element connects.
 *
 * @summary A text field with prefix and suffix text or buttons.
 * @tag und-input-group
 *
 * @slot prefix - Elements with `slot="prefix"` before the field: text in a `span`, or a button.
 * @slot suffix - Elements with `slot="suffix"` after the field: text in a `span`, or a button.
 * @slot start - Elements with `slot="start"` inside the field border, before the input (icon).
 * @slot end - Elements with `slot="end"` inside the field border, after the input.
 *
 * @fires {InputEvent} input - Native `input` from the inner `<input>`.
 * @fires {Event} change - Native `change` when the value is committed.
 *
 * @cssprop [--und-text-field-height] - Minimum block size of the field (md).
 * @cssprop [--und-field-gap] - Gap between label, description, group and error.
 */
export class UndInputGroup extends UndTextField {
  static override tagName = 'und-input-group';
  static override lightStyles = [
    fieldStyles,
    errorSummaryStyles,
    textFieldStyles,
    inputGroupStyles,
  ];

  /** Ids of the text add-ons, appended to the input's `aria-describedby`. */
  #textAddons: HTMLElement[] = [];

  protected override assemble(parts: FieldParts): void {
    const prefixes = [...this.querySelectorAll<HTMLElement>(':scope > [slot="prefix"]')];
    const suffixes = [...this.querySelectorAll<HTMLElement>(':scope > [slot="suffix"]')];
    super.assemble(parts);
    const box = this.querySelector<HTMLElement>('.und-text-field');
    if (!box) return;
    const row = createPart('div', 'und-input-group', 'group');
    const decorate = (element: HTMLElement): HTMLElement => {
      element.removeAttribute('slot');
      if (element.matches(ACTION)) {
        const wrapper = createPart(
          'span',
          'und-input-group__addon und-input-group__addon--action',
          'addon',
        );
        wrapper.append(element);
        return wrapper;
      }
      element.classList.add('und-input-group__addon');
      element.id ||= createId('und-input-group-addon');
      this.#textAddons.push(element);
      return element;
    };
    const before = prefixes.map(decorate);
    const after = suffixes.map(decorate);
    box.replaceWith(row);
    row.append(...before, box, ...after);
  }

  protected override syncParts(): void {
    super.syncParts();
    const control = this.control;
    if (!control || this.#textAddons.length === 0) return;
    control.setAttribute(
      'aria-describedby',
      idList(control.getAttribute('aria-describedby'), ...this.#textAddons.map((el) => el.id)),
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-input-group': UndInputGroup;
  }
}
