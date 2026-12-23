import { html, type PropertyValues, type TemplateResult } from 'lit';
import { UndMenu } from '../menu/menu.js';
import { menuStyles } from '../menu/menu.styles.js';
import { byIdInScope } from '../../internal/overlay.js';
import { deepActiveElement, isServer } from '../../utils/ssr-safe.js';
import { contextMenuStyles } from './context-menu.styles.js';

/** Within this window after a context-menu key, a `contextmenu` event is keyboard-made. */
const KEYBOARD_WINDOW_MS = 500;

/**
 * A menu that opens at the pointer when the user right-clicks (or long-presses
 * on touch screens that send `contextmenu`), and from the keyboard with
 * Shift+F10 or the Menu key, at the focused element. It is an `und-menu`
 * anchored to a point, so items, submenus, typeahead and focus return are the
 * menu's own.
 *
 * It listens on the element named by `for` (an id in the same tree), or on its
 * parent element. A context menu is a shortcut: every command in it must also
 * be reachable another way, because discovery depends on the pointer or on
 * knowing the key. iOS Safari sends no `contextmenu` event: give those users
 * a visible control (`und-more-menu`).
 *
 * @summary A menu opened at the pointer by right-click or Shift+F10.
 * @tag und-context-menu
 *
 * @slot - `und-menu-item`, `und-menu-group` and `und-menu-separator` elements.
 *
 * @csspart menu - The menu surface (`role="menu"`).
 * @csspart sheet - The bottom sheet that holds the menu (`presentation="bottom-sheet"`).
 * @csspart sheet-title - The sheet's visible title (the menu's name).
 *
 * @cssprop [--und-menu-min-width] - Minimum inline size of the menu.
 * @cssprop [--und-menu-radius] - Corner radius of the menu.
 *
 * @cssstate open - The menu is open.
 *
 * @fires {CustomEvent<{ open: boolean }>} und-open-change - The menu opened or closed.
 * @fires {CustomEvent<{ value: string; checked: boolean }>} und-select - An item was chosen (dispatched on the item, bubbles). Cancelable.
 */
export class UndContextMenu extends UndMenu {
  static override tagName = 'und-context-menu';
  static override styles = [menuStyles, contextMenuStyles];

  static override properties = {
    ...UndMenu.properties,
    htmlFor: { attribute: 'for' },
    disabled: { type: Boolean, reflect: true },
  };

  /**
   * Id of the element that opens the menu, in the same tree. Defaults to the
   * parent element.
   * @attr for
   */
  declare htmlFor: string | undefined;

  /**
   * Leaves the browser's own context menu alone.
   * @attr disabled
   */
  declare disabled: boolean;

  protected override triggerSemantics = false;

  #target: Element | null = null;
  #origin: Element | null = null;
  #keyAt = -Infinity;

  constructor() {
    super();
    this.disabled = false;
    this.label = 'Context menu';
  }

  /** Opens the menu with its corner at a viewport point and focuses the first item. */
  async showAt(x: number, y: number): Promise<void> {
    if (isServer) return;
    await this.updateComplete;
    const anchor = this.renderRoot.querySelector<HTMLElement>('.anchor');
    if (!anchor) return;
    this.#origin = deepActiveElement();
    if (this.open) {
      this.hide();
      await this.updateComplete;
    }
    anchor.style.setProperty('left', `${x}px`);
    anchor.style.setProperty('top', `${y}px`);
    this.show('first');
  }

  protected override resolveTrigger(): Element | null {
    return this.renderRoot.querySelector('.anchor');
  }

  protected override focusReturnTarget(): Element | null {
    const origin = this.#origin;
    return origin?.isConnected && origin !== document.body ? origin : this.#target;
  }

  protected override renderTrigger(): TemplateResult {
    return html`<span class="anchor" aria-hidden="true"></span>`;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (this.hasUpdated) this.#link();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#unlink();
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    if (changed.has('htmlFor') || !this.#target) this.#link();
  }

  #link(): void {
    const target = this.htmlFor ? byIdInScope(this, this.htmlFor) : this.parentElement;
    if (target === this.#target) return;
    this.#unlink();
    if (!target) return;
    this.#target = target;
    target.addEventListener('contextmenu', this.#onContextMenu);
    target.addEventListener('keydown', this.#onKeydown);
  }

  #unlink(): void {
    this.#target?.removeEventListener('contextmenu', this.#onContextMenu);
    this.#target?.removeEventListener('keydown', this.#onKeydown);
    this.#target = null;
  }

  /** Corner of the focused element (or the target) for keyboard-made menus. */
  #keyboardPoint(): { x: number; y: number } {
    const active = deepActiveElement();
    const source =
      active && this.#target?.contains(active) && active !== document.body ? active : this.#target;
    const box = source?.getBoundingClientRect();
    return { x: box?.left ?? 0, y: box?.bottom ?? 0 };
  }

  #onContextMenu = (event: Event): void => {
    const pointer = event as MouseEvent;
    if (this.disabled || pointer.defaultPrevented) return;
    // A nested context target belongs to the innermost context menu.
    if (pointer.composedPath().some((node) => node instanceof UndContextMenu && node !== this))
      return;
    event.preventDefault();
    const fromKeyboard =
      performance.now() - this.#keyAt < KEYBOARD_WINDOW_MS ||
      (pointer.clientX === 0 && pointer.clientY === 0);
    const point = fromKeyboard ? this.#keyboardPoint() : { x: pointer.clientX, y: pointer.clientY };
    void this.showAt(point.x, point.y);
  };

  #onKeydown = (event: Event): void => {
    const key = event as KeyboardEvent;
    const isMenuKey = key.key === 'ContextMenu' || (key.key === 'F10' && key.shiftKey);
    if (!isMenuKey || this.disabled || key.defaultPrevented) return;
    key.preventDefault();
    this.#keyAt = performance.now();
    const point = this.#keyboardPoint();
    void this.showAt(point.x, point.y);
  };
}

declare global {
  interface HTMLElementTagNameMap {
    'und-context-menu': UndContextMenu;
  }
}
