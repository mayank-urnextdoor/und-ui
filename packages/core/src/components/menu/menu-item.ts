import { html, nothing, svg, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import { setAria } from '../../internal/overlay.js';
import { menuItemStyles } from './menu.styles.js';

export type MenuItemType = 'normal' | 'checkbox' | 'radio';

const ROLES: Record<MenuItemType, string> = {
  normal: 'menuitem',
  checkbox: 'menuitemcheckbox',
  radio: 'menuitemradio',
};

/**
 * An item in an `und-menu`: a command, a checkbox item or a radio item. Put an
 * `und-menu` in the `submenu` slot to make it open a submenu.
 *
 * @summary An item in a menu.
 * @tag und-menu-item
 *
 * @slot - The item label.
 * @slot start - An icon before the label.
 * @slot end - A hint after the label, such as a keyboard shortcut.
 * @slot submenu - A nested `und-menu` opened by this item.
 *
 * @csspart check - The checkbox or radio indicator.
 * @csspart label - Wraps the label.
 * @csspart description - The secondary text under the label.
 * @csspart chevron - The submenu indicator.
 *
 * @cssstate checked - A checked checkbox or radio item.
 * @cssstate expanded - The item's submenu is open.
 */
export class UndMenuItem extends UndElement {
  static override tagName = 'und-menu-item';
  static override styles = menuItemStyles;

  static override properties = {
    type: { reflect: true },
    value: { reflect: true },
    checked: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    name: { reflect: true },
    keepOpen: { type: Boolean, attribute: 'keep-open' },
    description: {},
    variant: { reflect: true },
  };

  /**
   * `normal` runs a command; `checkbox` toggles; `radio` picks one of the
   * items that share a `name` (or an `und-menu-group`).
   * @attr type
   */
  declare type: MenuItemType;

  /**
   * Value reported by `und-select`. Defaults to the label text.
   * @attr value
   */
  declare value: string | undefined;

  /**
   * Checked state of checkbox and radio items.
   * @attr checked
   */
  declare checked: boolean;

  /**
   * Disables the item. Arrow keys skip it.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Radio group name (radio items only).
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Keeps the menu open after a normal item is chosen. Checkbox and radio
   * items always keep it open.
   * @attr keep-open
   */
  declare keepOpen: boolean;

  /**
   * Secondary text under the label (plain text), announced as the item's
   * description.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * `destructive` colours the label, description and icon as a dangerous
   * action. The hover and focus fill stay neutral.
   * @attr variant
   */
  declare variant: 'default' | 'destructive';

  #hasSubmenu = false;

  constructor() {
    super();
    this.type = 'normal';
    this.checked = false;
    this.disabled = false;
    this.keepOpen = false;
    this.variant = 'default';
  }

  /** The label text (excluding slotted icons, hints and submenus). */
  get labelText(): string {
    return [...this.childNodes]
      .filter((node) => !(node instanceof Element && node.hasAttribute('slot')))
      .map((node) => node.textContent ?? '')
      .join('')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /** The submenu this item opens, if any. */
  get submenu(): (HTMLElement & { open: boolean }) | null {
    return this.querySelector(':scope > [slot="submenu"]');
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!isServer) this.tabIndex = -1;
  }

  /** @internal Called by the submenu when it opens or closes. */
  setExpanded(expanded: boolean): void {
    setAria(this, 'aria-expanded', this.#hasSubmenu ? String(expanded) : null);
    this.setCustomState('expanded', expanded);
  }

  protected override updated(): void {
    this.setAttribute('role', ROLES[this.type] ?? 'menuitem');
    setAria(this, 'aria-checked', this.type === 'normal' ? null : String(this.checked));
    setAria(this, 'aria-disabled', this.disabled ? 'true' : null);
    setAria(this, 'aria-haspopup', this.#hasSubmenu ? 'menu' : null);
    setAria(this, 'aria-description', this.description || null);
    // A slotted submenu is part of the item's subtree: name the item from its
    // own label so the submenu's text does not leak into it.
    if (this.#hasSubmenu) setAria(this, 'aria-label', this.labelText);
    this.setCustomState('checked', this.type !== 'normal' && this.checked);
  }

  #onSubmenuSlotChange = (event: Event): void => {
    const has = (event.target as HTMLSlotElement).assignedElements().length > 0;
    if (has === this.#hasSubmenu) return;
    this.#hasSubmenu = has;
    setAria(this, 'aria-expanded', has ? 'false' : null);
    if (!has) setAria(this, 'aria-label', null);
    this.requestUpdate();
  };

  #renderCheck(): TemplateResult | typeof nothing {
    if (this.type === 'normal') return nothing;
    const mark = this.checked
      ? this.type === 'checkbox'
        ? svg`<path d="M3.5 8.5l3 3 6-7" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" />`
        : svg`<circle cx="8" cy="8" r="3.25" fill="currentColor" />`
      : nothing;
    return html`<span part="check" class="check"
      ><svg viewBox="0 0 16 16" aria-hidden="true">${mark}</svg></span
    >`;
  }

  protected override render(): TemplateResult {
    return html`${this.#renderCheck()}<slot name="start"></slot>
      <span part="label" class="label"
        ><slot></slot>${
          this.description
            ? html`<span part="description" class="description">${this.description}</span>`
            : nothing
        }</span
      >
      <span class="end"><slot name="end"></slot></span>
      ${
        this.#hasSubmenu
          ? html`<span part="chevron" class="chevron"
              ><svg viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M6 3.5L10.5 8 6 12.5"
                  stroke="currentColor"
                  stroke-width="1.5"
                  fill="none"
                  stroke-linecap="round"
                /></svg
            ></span>`
          : nothing
      }
      <slot name="submenu" @slotchange=${this.#onSubmenuSlotChange}></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-menu-item': UndMenuItem;
  }
}
