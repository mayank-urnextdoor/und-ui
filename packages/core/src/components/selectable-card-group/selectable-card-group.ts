/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { isServer } from '../../utils/ssr-safe.js';
import { createPart, idList, renderError, renderLabel } from '../form-field/field-helpers.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import type { UndSelectableCard } from '../selectable-card/selectable-card.js';
import { selectableCardGroupStyles } from './selectable-card-group.styles.js';

export type SelectableCardGroupType = 'single' | 'multiple';
export type SelectableCardGroupOrientation = 'horizontal' | 'vertical';

/**
 * A labelled group of `<und-selectable-card>` options. `type="single"` (the
 * default) makes the cards one radio group (`role="radiogroup"`, arrow keys
 * move the choice); `type="multiple"` makes them checkboxes (`role="group"`).
 * The group names the cards' inputs (`name`), so they submit natively, and
 * lays them out in a wrapping row or a column. Selection lives on the cards
 * (`checked`); `value` reads or sets it from the group.
 *
 * @summary A labelled radio or checkbox group of selectable cards.
 * @tag und-selectable-card-group
 *
 * @slot - `<und-selectable-card>` options.
 *
 * @fires {Event} change - Native `change` from the card the user chose (read `value` for the selection).
 *
 * @csspart items - The wrapper around the cards.
 *
 * @cssprop [--und-selectable-card-group-gap] - Gap between cards (default 0.75rem).
 * @cssprop [--und-field-gap] - Gap between label, description, cards and error.
 */
export class UndSelectableCardGroup extends UndElement {
  static override tagName = 'und-selectable-card-group';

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
      flex-wrap: wrap;
      gap: var(--und-selectable-card-group-gap, var(--und-space-3, 0.75rem));
    }

    :host([orientation='vertical']) .items {
      flex-direction: column;
      flex-wrap: nowrap;
    }
  `;

  static override properties = {
    label: {},
    description: {},
    error: {},
    name: { reflect: true },
    type: { reflect: true },
    orientation: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    labelHidden: { type: Boolean, attribute: 'label-hidden', reflect: true },
    initialValue: { attribute: 'value' },
  };

  /**
   * Visible group label; names the group.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Hint under the label, referenced by `aria-describedby`.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Error message under the cards; marks every card's input invalid.
   * @attr error
   */
  declare error: string | undefined;

  /**
   * Form name given to every card's input (a generated one when unset).
   * @attr name
   */
  declare name: string | undefined;

  /**
   * `single` (default): one choice, radio semantics. `multiple`: any number, checkbox semantics.
   * @attr type
   */
  declare type: SelectableCardGroupType;

  /**
   * `horizontal` (default): cards in a wrapping row. `vertical`: one column.
   * @attr orientation
   */
  declare orientation: SelectableCardGroupOrientation;

  /**
   * Disables every card.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Shows the "Required" marker after the label.
   * @attr required
   */
  declare required: boolean;

  /**
   * Hides the label and description visually (they still name the group).
   * @attr label-hidden
   */
  declare labelHidden: boolean;

  /**
   * Initial choice: the `value` of the card to check (comma-separated for `multiple`).
   * Read the live selection with the `value` property.
   * @attr value
   */
  declare initialValue: string | undefined;

  readonly #id = createId('und-selectable-card-group');
  #label: HTMLElement | undefined;
  #description: HTMLElement | undefined;
  #error: HTMLElement | undefined;
  #appliedInitial = false;
  readonly #disabledByGroup = new WeakSet<UndSelectableCard>();

  constructor() {
    super();
    this.type = 'single';
    this.orientation = 'horizontal';
    this.disabled = false;
    this.required = false;
    this.labelHidden = false;
  }

  /** The cards in the group, in document order. */
  get cards(): UndSelectableCard[] {
    if (isServer) return [];
    return [...this.querySelectorAll<UndSelectableCard>('und-selectable-card')];
  }

  /** The chosen value (`single`, `''` when none) or values (`multiple`). */
  get value(): string | string[] {
    const chosen = this.cards.filter((card) => card.checked).map((card) => card.value);
    return this.type === 'multiple' ? chosen : (chosen[0] ?? '');
  }

  set value(next: string | string[]) {
    const values = Array.isArray(next) ? next : next ? [next] : [];
    for (const card of this.cards) card.checked = values.includes(card.value);
    this.requestUpdate();
  }

  override focus(options?: FocusOptions): void {
    const cards = this.cards.filter((card) => !card.disabled);
    (cards.find((card) => card.checked) ?? cards[0])?.focus(options);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    adoptLightStyles(this, [fieldStyles, errorSummaryStyles, selectableCardGroupStyles]);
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
  }

  protected override render(): TemplateResult {
    return html`<slot name="label"></slot><slot name="description"></slot>
      <div part="items" class="items"><slot @slotchange=${this.#onSlotChange}></slot></div>
      <slot name="error"></slot>`;
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    if (!this.#label || !this.#description || !this.#error) return;
    this.setAttribute('role', this.type === 'multiple' ? 'group' : 'radiogroup');
    renderLabel(this.#label, this.label ?? '', this.required ? 'required' : undefined);
    this.#label.hidden = !this.label;
    this.#label.classList.toggle('und-field__label--hidden', this.labelHidden);
    const description = this.description ?? '';
    this.#description.textContent = description;
    this.#description.hidden = !description;
    this.#description.classList.toggle('und-field__label--hidden', this.labelHidden);
    const error = this.error ?? '';
    renderError(this.#error, error, 'error', 'detached');
    this.#setAria('aria-labelledby', this.label ? this.#label.id : '');
    this.#setAria(
      'aria-describedby',
      idList(description ? this.#description.id : '', error ? this.#error.id : ''),
    );
    this.#setAria('aria-required', this.required && this.type !== 'multiple' ? 'true' : '');
    this.#setAria('aria-disabled', this.disabled ? 'true' : '');
    if (!this.label && !this.hasAttribute('aria-label') && !this.hasAttribute('aria-labelledby')) {
      warnOnce(
        'label:und-selectable-card-group',
        '<und-selectable-card-group> has no label. Set the label attribute (or aria-label).',
      );
    }
    this.#syncCards(Boolean(error));
  }

  #onSlotChange = (): void => {
    this.requestUpdate();
  };

  #onChange = (): void => {
    this.requestUpdate();
  };

  /** Pushes the input type, name, disabled state, initial value and invalid mark to the cards. */
  #syncCards(invalid: boolean): void {
    const cards = this.cards;
    const type = this.type === 'multiple' ? 'checkbox' : 'radio';
    const name = this.name || this.#id;
    const initial =
      !this.#appliedInitial && this.initialValue !== undefined && cards.length > 0
        ? this.initialValue.split(',').map((part) => part.trim())
        : undefined;
    for (const card of cards) {
      if (card.type !== type) card.type = type;
      if (card.name !== name) card.name = name;
      if (initial) card.checked = initial.includes(card.value);
      if (this.disabled) {
        if (!card.disabled) this.#disabledByGroup.add(card);
        card.disabled = true;
      } else if (this.#disabledByGroup.has(card)) {
        this.#disabledByGroup.delete(card);
        card.disabled = false;
      }
      const input = card.input;
      if (!input) continue;
      if (invalid) input.setAttribute('aria-invalid', 'true');
      else if (!card.error) input.removeAttribute('aria-invalid');
    }
    if (initial) this.#appliedInitial = true;
  }

  #setAria(name: string, value: string): void {
    if (value) this.setAttribute(name, value);
    else this.removeAttribute(name);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-selectable-card-group': UndSelectableCardGroup;
  }
}
