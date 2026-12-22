/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import type { PropertyValues } from 'lit';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import type { NativeControl } from '../form-field/field-base.js';
import { createPart, PART_ATTRIBUTE } from '../form-field/field-helpers.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { UndCheckableElement } from '../checkbox/checkable.js';
import { selectableCardStyles } from './selectable-card.styles.js';

export type SelectableCardType = 'checkbox' | 'radio';
export type SelectableCardElevation = 'none' | 'low' | 'med' | 'high';
export type SelectableCardColor =
  | 'blue'
  | 'cyan'
  | 'green'
  | 'orange'
  | 'pink'
  | 'purple'
  | 'red'
  | 'teal'
  | 'yellow'
  | 'gray';

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * A card that is a checkbox (pick any number) or a radio (pick one among
 * cards that share a `name`). The native input is in the light DOM, so
 * selection, keyboard (Space, or arrow keys across radio cards), form value,
 * `required` validation and form reset are native. The label stretches over
 * the whole card, so a click anywhere selects it; the input's circle or box
 * is the visible state, with an accent border and inset ring on top (never
 * colour alone). With `hide-indicator` the circle or box is not drawn and the
 * ring alone shows the state. Children become the card's content (inside
 * the label, so the whole card is the click target); with `label` set as well,
 * `label` is the input's accessible name and the children are the visible
 * content. Without children, `label` is the visible title; put supporting text
 * in `description`. Do not put links or buttons inside: a label must not
 * contain interactive content. Use `und-clickable-card` for navigation.
 *
 * @summary A card that is a checkbox or radio, selectable anywhere on the card.
 * @tag und-selectable-card
 *
 * @slot - Card content (the title, or richer content when `label` names the card).
 *
 * @fires {InputEvent} input - Native `input` from the inner input.
 * @fires {Event} change - Native `change` after the user selects or clears the card.
 *
 * @cssprop [--und-selectable-card-padding] - Inner padding.
 * @cssprop [--und-selectable-card-radius] - Corner radius.
 * @cssprop [--und-selectable-card-indicator-size] - Size of the check circle or box.
 * @cssprop [--und-selectable-card-ring-color] - Colour of the selected border and inset ring.
 * @cssprop [--und-selectable-card-overlay-hover] - Tint over the card on hover.
 * @cssprop [--und-selectable-card-overlay-pressed] - Tint over the card while pressed.
 */
export class UndSelectableCard extends UndCheckableElement {
  static override tagName = 'und-selectable-card';
  static override lightStyles = [fieldStyles, errorSummaryStyles, selectableCardStyles];

  static override properties = {
    type: { reflect: true },
    hideIndicator: { type: Boolean, reflect: true, attribute: 'hide-indicator' },
    elevation: { reflect: true },
    color: { reflect: true },
  };

  /**
   * Resting shadow depth: `none` (default), `low`, `med` or `high`. The selection ring layers on top.
   * @attr elevation
   */
  declare elevation: SelectableCardElevation | undefined;

  /**
   * Fills the card with a tone (`blue`, `cyan`, `green`, `orange`, `pink`, `purple`,
   * `red`, `teal`, `yellow`, `gray`); the selection ring takes the tone's edge colour.
   * @attr color
   */
  declare color: SelectableCardColor | undefined;

  /**
   * `checkbox` toggles on its own; `radio` selects one card of those that share a `name`.
   * @attr type
   */
  declare type: SelectableCardType;

  /**
   * Hides the check circle or box: the selected ring alone shows the state.
   * The native input stays for keyboard, forms and assistive technology.
   * @attr hide-indicator
   */
  declare hideIndicator: boolean;

  protected readonly block = 'und-selectable-card';

  constructor() {
    super();
    this.type = 'checkbox';
    this.hideIndicator = false;
    this.addEventListener('keydown', this.#onKeydown);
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

  protected override decorate(control: HTMLElement): void {
    // The input is the indicator; a checkbox card also draws its check mark.
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'und-selectable-card__icon');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', 'M2.4 8l4 4 7.2-8');
    svg.append(path);
    control.append(svg);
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
    const root = this.querySelector<HTMLElement>(':scope > .und-selectable-card');
    root?.classList.toggle('und-selectable-card--content', this.#hasRichContent());
    // With rich content, `label` names the input and the content is what shows.
    if (input) {
      if (this.label && this.hasLabelContent) input.setAttribute('aria-label', this.label);
      else input.removeAttribute('aria-label');
    }
  }

  /** The enabled radio cards that share this card's name and form, in DOM order. */
  #hasRichContent(): boolean {
    const label = this.querySelector(':scope > .und-selectable-card > .und-selectable-card__label');
    return Boolean(label?.querySelector(':scope > :not([data-und-part])'));
  }

  #radioGroup(): UndSelectableCard[] {
    const root = this.getRootNode() as Document | ShadowRoot;
    return [...root.querySelectorAll<UndSelectableCard>('und-selectable-card')].filter(
      (card) =>
        card.input?.type === 'radio' &&
        card.name === this.name &&
        card.form === this.form &&
        !card.input.disabled,
    );
  }

  /**
   * Arrow keys move and select across radio cards. The browser does this for
   * radios of one name, but not in every engine across separate elements, so
   * it is done here (mirrored in RTL), like `und-radio-group` does.
   */
  #onKeydown = (event: KeyboardEvent): void => {
    const input = this.input;
    if (!input || input.type !== 'radio' || event.target !== input || !input.name) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    let step = (
      { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>
    )[event.key];
    if (!step) return;
    const horizontal = event.key === 'ArrowLeft' || event.key === 'ArrowRight';
    if (horizontal && getComputedStyle(input).direction === 'rtl') step = -step;
    const group = this.#radioGroup();
    const index = group.indexOf(this);
    if (index === -1) return;
    event.preventDefault();
    const next = group[(index + step + group.length) % group.length]?.input;
    if (!next || next === input) return;
    next.focus();
    if (next.checked) return;
    next.checked = true;
    next.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    next.dispatchEvent(new Event('change', { bubbles: true }));
  };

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
