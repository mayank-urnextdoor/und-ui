import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

export type ButtonGroupVariant = 'attached' | 'separated';
export type ButtonGroupOrientation = 'horizontal' | 'vertical';
/** Resting shadow depth of the whole group, for a floating action bar. */
export type ButtonGroupElevation = 'none' | 'low' | 'med' | 'high';

export const buttonGroupStyles = css`
  @layer und.components {
    :host {
      --_r: var(--und-button-group-radius, var(--und-shape-control, 0.375rem));

      display: inline-flex;
      flex-direction: row;
      max-inline-size: 100%;
      vertical-align: middle;
    }

    :host([orientation='vertical']) {
      flex-direction: column;
    }

    :host([hidden]) {
      display: none;
    }

    /* Elevation: the whole group is one raised surface (a floating action bar). */
    :host([elevation='low']),
    :host([elevation='med']),
    :host([elevation='high']) {
      border-radius: var(--_r);
    }

    :host([elevation='low']) {
      box-shadow: var(--und-shadow-1, 0 2px 4px #0000000d, 0 4px 8px #0000001a);
    }

    :host([elevation='med']) {
      box-shadow: var(--und-shadow-2, 0 2px 4px #0000000d, 0 4px 12px #0000001a);
    }

    :host([elevation='high']) {
      box-shadow: var(--und-shadow-3, 0 4px 6px #0000001a, 0 12px 24px #00000026);
    }

    :host([variant='separated']) {
      flex-wrap: wrap;
      gap: var(--und-button-group-gap, var(--und-space-2, 0.5rem));
    }

    /* Astryx spaces toggle buttons 4px apart, each with its own rounded corners. */
    :host(und-toggle-button-group[variant='separated']) {
      gap: var(--und-button-group-gap, var(--und-space-1, 0.25rem));
    }

    /* Attached: neighbours share one border line and only the outer corners are round. */
    :host(:not([variant='separated'])) ::slotted(*) {
      --und-button-radius: 0;
    }

    :host(:not([variant='separated'])) ::slotted(:first-child) {
      --und-button-radius: var(--_r) 0 0 var(--_r);
    }

    :host(:not([variant='separated'])) ::slotted(:last-child) {
      --und-button-radius: 0 var(--_r) var(--_r) 0;
    }

    :host(:not([variant='separated'])) ::slotted(:only-child) {
      --und-button-radius: var(--_r);
    }

    :host(:not([variant='separated']):dir(rtl)) ::slotted(:first-child) {
      --und-button-radius: 0 var(--_r) var(--_r) 0;
    }

    :host(:not([variant='separated']):dir(rtl)) ::slotted(:last-child) {
      --und-button-radius: var(--_r) 0 0 var(--_r);
    }

    :host(:not([variant='separated'])) ::slotted(:not(:first-child)) {
      --und-button-divider-inline: var(--und-border-width-thin, 1px);
      --und-button-divider-color: var(--und-border-subtle, #00000014);
    }

    :host(:not([variant='separated'])) ::slotted(:hover),
    :host(:not([variant='separated'])) ::slotted(:focus-within) {
      position: relative;
      z-index: 1;
    }

    :host([orientation='vertical']:not([variant='separated'])) ::slotted(:first-child) {
      --und-button-radius: var(--_r) var(--_r) 0 0;
    }

    :host([orientation='vertical']:not([variant='separated'])) ::slotted(:last-child) {
      --und-button-radius: 0 0 var(--_r) var(--_r);
    }

    :host([orientation='vertical']:not([variant='separated'])) ::slotted(:only-child) {
      --und-button-radius: var(--_r);
    }

    :host([orientation='vertical']:not([variant='separated'])) ::slotted(:not(:first-child)) {
      --und-button-divider-inline: 0;
      --und-button-divider-block: var(--und-border-width-thin, 1px);
    }
  }
`;

/**
 * Groups related buttons into one visual unit and one landmark-free
 * `role="group"` with a name. Tab still visits every button (this is a
 * layout and labelling component, not a composite widget: use
 * `und-toolbar` for arrow-key navigation, or `und-toggle-button-group` for
 * selection). `attached` joins the buttons into one segmented strip,
 * `separated` keeps them apart with a gap.
 *
 * @summary Groups related buttons visually and as a named group.
 * @tag und-button-group
 *
 * @slot - `und-button` or `und-icon-button` elements (or native buttons).
 *
 * @cssprop [--und-button-group-gap] - Gap between buttons (separated).
 * @cssprop [--und-button-group-radius] - Corner radius of the outer corners (attached).
 */
export class UndButtonGroup extends UndElement {
  static override tagName = 'und-button-group';
  static override styles = buttonGroupStyles;

  static override properties = {
    label: {},
    variant: { reflect: true },
    orientation: { reflect: true },
    elevation: { reflect: true },
  };

  /**
   * Accessible name of the group (`aria-label`), for example "Text style".
   * Prefer `aria-labelledby` on the host when a visible label exists.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * `attached` joins the buttons into one strip; `separated` spaces them.
   * @attr variant
   */
  declare variant: ButtonGroupVariant;

  /**
   * Direction the buttons are laid out in.
   * @attr orientation
   */
  declare orientation: ButtonGroupOrientation;

  /**
   * Resting elevation of the whole group (`low`, `med` or `high`): one raised
   * surface, such as a floating action bar.
   * @attr elevation
   */
  declare elevation: ButtonGroupElevation | undefined;

  constructor() {
    super();
    this.variant = 'attached';
    this.orientation = 'horizontal';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'group');
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    if (this.label) this.setAttribute('aria-label', this.label);
    else if (changed.has('label') && changed.get('label') !== undefined) {
      this.removeAttribute('aria-label');
    }
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-button-group': UndButtonGroup;
  }
}
