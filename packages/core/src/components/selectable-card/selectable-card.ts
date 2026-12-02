import type { PropertyValues } from 'lit';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import type { NativeControl } from '../form-field/field-base.js';
import { createPart, PART_ATTRIBUTE } from '../form-field/field-helpers.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { UndCheckableElement } from '../checkbox/checkable.js';
import { selectableCardStyles } from './selectable-card.styles.js';

export type SelectableCardType = 'checkbox' | 'radio';

/**
 * A card that is a checkbox (pick any number) or a radio (pick one among
 * cards that share a `name`). The native input is in the light DOM, so
 * selection, keyboard (Space, or arrow keys across radio cards), form value,
 * `required` validation and form reset are native. The label stretches over
 * the whole card, so a click anywhere selects it; the input's circle or box
 * is the visible state, with a thicker border and tint on top (never colour
 * alone). Children become the label (the card title); put supporting text in
 * `description`. Do not put links or buttons inside: a label must not
 * contain interactive content. Use `und-clickable-card` for navigation.
 *
 * @summary A card that is a checkbox or radio, selectable anywhere on the card.
 * @tag und-selectable-card
 *
 * @slot - Card title (used as the label when the `label` attribute is not set).
 *
 * @fires {InputEvent} input - Native `input` from the inner input.
 * @fires {Event} change - Native `change` after the user selects or clears the card.
 *
 * @cssprop [--und-selectable-card-padding] - Inner padding.
 * @cssprop [--und-selectable-card-radius] - Corner radius.
 * @cssprop [--und-selectable-card-indicator-size] - Size of the check circle or box.
 */
export class UndSelectableCard extends UndCheckableElement {
  static override tagName = 'und-selectable-card';
  static override lightStyles = [fieldStyles, errorSummaryStyles, selectableCardStyles];

  static override properties = {
    type: { reflect: true },
  };

  /**
   * `checkbox` toggles on its own; `radio` selects one card of those that share a `name`.
   * @attr type
   */
  declare type: SelectableCardType;

  protected readonly block = 'und-selectable-card';

  constructor() {
    super();
    this.type = 'checkbox';
  }

  protected override findProvidedControl(): NativeControl | null {
    return this.querySelector<HTMLInputElement>(
      `:scope > input:is([type="checkbox"], [type="radio"]):not([${PART_ATTRIBUTE}])`,
    );
  }

  protected override createControl(): NativeControl {
    const input = createPart('input', `${this.block}__input`, 'control');
    input.type = this.type === 'radio' ? 'radio' : 'checkbox';
    return input;
  }

  protected override decorate(): void {
    // The input itself is the indicator; nothing to add.
  }

  protected override syncFromInput(): void {
    super.syncFromInput();
    this.#syncSiblings();
  }

  protected override updated(changed: PropertyValues<this>): void {
    const input = this.input;
    if (input && changed.has('type')) {
      const type = this.type === 'radio' ? 'radio' : 'checkbox';
      if (input.type !== type) input.type = type;
    }
    super.updated(changed);
    if (changed.has('checked')) this.#syncSiblings();
  }

  /** Radio cards: when one becomes checked, the others of the group are not. */
  #syncSiblings(): void {
    const input = this.input;
    if (!input || input.type !== 'radio' || !this.checked || !input.name) return;
    const root = this.getRootNode() as Document | ShadowRoot;
    for (const card of root.querySelectorAll<UndSelectableCard>('und-selectable-card')) {
      if (card === this || card.type !== 'radio' || card.name !== this.name) continue;
      if (card.form !== this.form) continue;
      card.checked = false;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-selectable-card': UndSelectableCard;
  }
}
