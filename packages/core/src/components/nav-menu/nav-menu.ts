/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { RovingTabindexController } from '../../controllers/roving-tabindex.js';
import { TypeaheadController } from '../../controllers/typeahead.js';

export type NavMenuSize = 'sm' | 'md' | 'lg';

const ITEM = 'und-nav-menu-item';

/**
 * The menu inside a navigation heading's popover: a vertical `role="menu"`
 * of `und-nav-menu-item` rows with arrow-key, Home, End and typeahead
 * navigation. It has no trigger of its own. Put it in a popover (or an
 * expanded side navigation) and listen for `und-close`, which fires when an
 * item is chosen or Escape is pressed, so the host can dismiss itself.
 * The menu holds one tab stop; disabled items are skipped by Tab and by the
 * arrow keys alike but stay announced.
 *
 * @summary A vertical menu of navigation items for a heading popover.
 * @tag und-nav-menu
 *
 * @slot - `und-nav-menu-item` elements (and `und-divider`).
 *
 * @csspart base - The menu surface.
 * @csspart heading - The heading above the items (`heading` attribute).
 *
 * @fires {CustomEvent<{ reason: 'select' | 'escape' }>} und-close - An item was chosen or Escape was pressed.
 *
 * @cssprop [--und-nav-menu-min-width] - Minimum width (160, 200 or 240px by size).
 */
export class UndNavMenu extends UndElement {
  static override tagName = 'und-nav-menu';

  static override properties = {
    size: { reflect: true },
    label: {},
    heading: {},
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_min: var(--und-nav-menu-min-width, 12.5rem);

        display: block;
        min-inline-size: var(--_min);
      }

      :host([hidden]) {
        display: none;
      }

      :host([size='sm']) {
        --_min: var(--und-nav-menu-min-width, 10rem);
        --_menu-pad-block: var(--und-space-1, 0.25rem);
      }

      :host([size='lg']) {
        --_min: var(--und-nav-menu-min-width, 15rem);
        --_menu-pad-block: var(--und-space-3, 0.75rem);
        --_menu-pad-inline: var(--und-space-3, 0.75rem);
      }

      .heading {
        padding-block: var(--und-space-1, 0.25rem);
        padding-inline: var(--und-space-3, 0.75rem);
        color: var(--und-fg-default, #1b1d26);
        font-family: var(--und-text-body-sm-family, inherit);
        font-size: var(--und-type-large-size, 1.0625rem);
        font-weight: var(--und-type-large-weight, 600);
        line-height: var(--und-type-large-leading, 1.4118);
        letter-spacing: var(--und-text-caption-tracking, normal);
        text-transform: none;
      }

      .heading[hidden] {
        display: none;
      }

      .base {
        display: flex;
        flex-direction: column;
        gap: var(--und-space-0-5, 0.125rem);
      }
    }
  `;

  /**
   * Size: `sm` (160px), `md` (200px) or `lg` (240px) minimum width. The items
   * take their padding from it.
   * @attr size
   */
  declare size: NavMenuSize;

  /**
   * Accessible name of the menu, when its heading does not name it through
   * `aria-labelledby`.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * A short heading shown above the items. It also names the menu when `label` is not set. Use the `heading` slot for rich content.
   * @attr heading
   */
  declare heading: string | undefined;

  readonly #dir = new LocaleDirController(this);

  readonly #roving = new RovingTabindexController(this, {
    getItems: () => this.items,
    orientation: 'vertical',
    getDirection: () => this.#dir.dir,
    // Disabled rows stay inert but take focus, as in the Astryx menu.
    isDisabled: () => false,
  });

  readonly #typeahead = new TypeaheadController(this, {
    getItems: () => this.items,
    getActiveIndex: () => this.items.findIndex((item) => item === document.activeElement),
    onMatch: (index) => this.#roving.focusItem(index),
    getLabel: (item) => item.textContent ?? '',
  });

  constructor() {
    super();
    this.size = 'md';
    this.addEventListener('keydown', this.#onKeydown);
    this.addEventListener('und-nav-menu-choose', this.#onChoose);
  }

  /** The menu items, in DOM order. */
  get items(): HTMLElement[] {
    return [...this.querySelectorAll<HTMLElement>(ITEM)];
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'menu');
  }

  protected override updated(): void {
    const name = this.label || this.heading;
    if (name) this.setAttribute('aria-label', name);
    else if (!this.hasAttribute('aria-labelledby')) this.removeAttribute('aria-label');
    this.#roving.sync();
  }

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      this.emit('und-close', { reason: 'escape' });
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      const target = event.target as HTMLElement;
      if (target.localName === ITEM) {
        event.preventDefault();
        target.click();
      }
      return;
    }
    // Only the items take part in typeahead; keep it out of nested inputs.
    if ((event.target as HTMLElement).localName === ITEM) this.#typeahead.handleKeydown(event);
  };

  #onChoose = (): void => {
    this.emit('und-close', { reason: 'select' });
  };

  protected override render(): TemplateResult {
    // The heading is visual: the menu is named through aria-label, and a menu may only hold items.
    return html`<div part="base" class="base">
      <div part="heading" class="heading" aria-hidden="true" ?hidden=${!this.heading}>
        ${this.heading}
      </div>
      <slot @slotchange=${this.#onSlot}></slot>
    </div>`;
  }

  #onSlot = (): void => {
    this.#roving.sync();
  };
}

declare global {
  interface HTMLElementTagNameMap {
    'und-nav-menu': UndNavMenu;
  }
}
