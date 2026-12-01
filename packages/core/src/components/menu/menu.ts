import { html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { PositionerController, type Placement } from '../../controllers/positioner.js';
import { RovingTabindexController } from '../../controllers/roving-tabindex.js';
import { TypeaheadController } from '../../controllers/typeahead.js';
import { containsComposed, deepActiveElement, isServer } from '../../utils/ssr-safe.js';
import { ariaTargetOf } from '../../internal/overlay.js';
import { UndMenuItem } from './menu-item.js';
import { menuStyles } from './menu.styles.js';

/** Side, plus an optional `-start`/`-end` alignment (logical in RTL). */
export type MenuPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

type FocusTarget = 'first' | 'last' | null;

type Labelled = HTMLElement & { ariaLabelledByElements?: Element[] | null };

/**
 * A menu button: a trigger that opens a list of commands (WAI-ARIA APG menu
 * button pattern). Arrow keys move between items, typing jumps to an item,
 * Enter or Space chooses it, Escape closes the menu and returns focus to the
 * trigger, and Tab closes it and moves on. Items can be checkboxes, radios or
 * open a submenu (Right Arrow; Left Arrow in right-to-left pages).
 *
 * Use it for actions and settings, not for site navigation (use links).
 *
 * @summary A button that opens a menu of actions.
 * @tag und-menu
 *
 * @slot trigger - The button that opens the menu (`<button>` or `und-button`).
 * @slot - `und-menu-item`, `und-menu-group` and `und-menu-separator` elements.
 *
 * @csspart menu - The menu surface (`role="menu"`).
 *
 * @cssprop [--und-menu-min-width] - Minimum inline size of the menu.
 * @cssprop [--und-menu-radius] - Corner radius of the menu.
 *
 * @cssstate open - The menu is open.
 *
 * @fires {CustomEvent<{ open: boolean }>} und-open-change - The menu opened or closed.
 * @fires {CustomEvent<{ value: string; checked: boolean }>} und-select - An item was chosen (dispatched on the item, bubbles). Cancelable: `preventDefault()` keeps the menu open.
 */
export class UndMenu extends UndElement {
  static override tagName = 'und-menu';
  static override styles = menuStyles;

  static override properties = {
    open: { type: Boolean, reflect: true },
    placement: { reflect: true },
    label: {},
  };

  /**
   * Whether the menu is open.
   * @attr open
   */
  declare open: boolean;

  /**
   * Preferred position relative to the trigger; flips when there is no room.
   * Submenus always open beside their item.
   * @attr placement
   */
  declare placement: MenuPlacement;

  /**
   * Accessible name of the menu. Defaults to the trigger's name.
   * @attr label
   */
  declare label: string | undefined;

  #locale = new LocaleDirController(this);
  #pendingFocus: FocusTarget = null;
  #returnFocus = false;
  #trigger: Element | null = null;
  #awaited: Element | null = null;

  #roving = new RovingTabindexController(this, {
    // Closed, the arrow keys belong to the trigger.
    getItems: () => (this.open ? this.items : []),
    orientation: 'vertical',
    isDisabled: (item) => (item as UndMenuItem).disabled,
  });

  #typeahead = new TypeaheadController(this, {
    listen: false,
    getItems: () => this.items,
    getActiveIndex: () => this.#roving.activeIndex,
    onMatch: (index) => this.#roving.focusItem(index),
    getLabel: (item) => (item as UndMenuItem).labelText,
    getLocale: () => this.#locale.lang || undefined,
  });

  #positioner = ((host: UndMenu) =>
    new PositionerController(host, {
      getAnchor: () => host.#trigger,
      getFloating: () => host.#surface,
      getDirection: () => host.#locale.dir,
      get placement(): Placement {
        if (!host.#parentItem) return host.placement;
        return host.#locale.isRtl ? 'left-start' : 'right-start';
      },
      get offset() {
        return host.#parentItem ? 2 : 4;
      },
    }))(this);

  #layer = new DismissableLayerController(this, {
    onDismiss: (reason) => {
      if (reason === 'escape') this.#close(true);
      else this.#root.#close(false);
    },
    getInsideElements: () => [this.#trigger],
  });

  constructor() {
    super();
    this.open = false;
    this.placement = 'bottom-start';
  }

  /** The menu's own items, in order (items of submenus are excluded). */
  get items(): UndMenuItem[] {
    const items: UndMenuItem[] = [];
    for (const child of this.children) {
      if (child instanceof UndMenuItem) items.push(child);
      else if (child.localName === 'und-menu-group') {
        for (const nested of child.children) if (nested instanceof UndMenuItem) items.push(nested);
      }
    }
    return items.filter((item) => !item.hidden);
  }

  /** Opens the menu and moves focus to its first (or last) item. */
  show(focus: 'first' | 'last' = 'first'): void {
    if (this.open) {
      this.#focusEdge(focus);
      return;
    }
    this.#pendingFocus = focus;
    this.open = true;
  }

  /** Closes the menu (and its submenus). */
  hide(): void {
    this.open = false;
  }

  /** The item that opens this menu when it is a submenu. */
  get #parentItem(): UndMenuItem | null {
    const parent = this.parentElement;
    return parent instanceof UndMenuItem && this.slot === 'submenu' ? parent : null;
  }

  /** The top-level menu of a submenu chain. */
  get #root(): UndMenu {
    const parentMenu = this.#parentItem?.closest<UndMenu>('und-menu');
    return parentMenu instanceof UndMenu ? parentMenu.#root : this;
  }

  get #surface(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>('.menu');
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.addEventListener('keydown', this.#onKeydown);
    this.addEventListener('click', this.#onClick);
    this.addEventListener('pointermove', this.#onPointerMove);
    this.addEventListener('focusout', this.#onFocusOut);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('keydown', this.#onKeydown);
    this.removeEventListener('click', this.#onClick);
    this.removeEventListener('pointermove', this.#onPointerMove);
    this.removeEventListener('focusout', this.#onFocusOut);
    this.open = false;
  }

  protected override updated(changed: PropertyValues<this>): void {
    this.#linkTrigger();
    if (changed.has('open')) this.#sync(changed.get('open') !== undefined);
  }

  #linkTrigger(): void {
    const trigger = this.#parentItem ?? this.querySelector(':scope > [slot="trigger"]') ?? null;
    this.#trigger = trigger;
    // An UND trigger renders its inner control after this menu's first update.
    const pending = (trigger as { updateComplete?: Promise<unknown> } | null)?.updateComplete;
    if (trigger && pending && this.#awaited !== trigger) {
      this.#awaited = trigger;
      void pending.then(() => this.requestUpdate());
    }
    const surface = this.#surface as Labelled | null;
    if (!surface) return;
    if (trigger && !this.#parentItem) {
      const control = ariaTargetOf(trigger);
      control.setAttribute('aria-haspopup', 'menu');
      control.setAttribute('aria-expanded', String(this.open));
    }
    if (this.label) {
      surface.setAttribute('aria-label', this.label);
    } else if (trigger && 'ariaLabelledByElements' in surface) {
      surface.removeAttribute('aria-label');
      surface.ariaLabelledByElements = [trigger];
    } else if (trigger) {
      const text = (trigger as Element).textContent?.trim() ?? '';
      surface.setAttribute('aria-label', text);
    }
  }

  #sync(emit: boolean): void {
    const surface = this.#surface;
    if (!surface || isServer) return;
    const showing = surface.matches(':popover-open');
    if (this.open && !showing) {
      try {
        surface.showPopover();
      } catch {
        this.open = false;
        return;
      }
      void this.#positioner.start();
      this.#layer.activate();
      this.#parentItem?.setExpanded(true);
      const items = this.items;
      const focus = this.#pendingFocus;
      this.#pendingFocus = null;
      const index =
        focus === 'last'
          ? items.findLastIndex((item) => !item.disabled)
          : focus === 'first'
            ? items.findIndex((item) => !item.disabled)
            : -1;
      if (index !== -1) this.#roving.focusItem(index);
    } else if (!this.open && showing) {
      for (const item of this.items) {
        const submenu = item.submenu;
        if (submenu?.open) submenu.open = false;
      }
      const focusInside = containsComposed(this, deepActiveElement());
      surface.hidePopover();
      this.#positioner.stop();
      this.#layer.deactivate();
      this.#parentItem?.setExpanded(false);
      this.#typeahead.reset();
      if (this.#returnFocus && focusInside && this.#trigger instanceof HTMLElement) {
        this.#trigger.focus();
      }
    } else {
      return;
    }
    this.#returnFocus = false;
    this.setCustomState('open', this.open);
    if (emit) this.emit('und-open-change', { open: this.open });
  }

  #close(returnFocus: boolean): void {
    if (!this.open) return;
    this.#returnFocus = returnFocus;
    this.open = false;
  }

  #ownItem(event: Event): UndMenuItem | undefined {
    const item = event.composedPath().find((node) => node instanceof UndMenuItem);
    return item && this.items.includes(item) ? item : undefined;
  }

  #fromTrigger(event: Event): boolean {
    return !this.#parentItem && !!this.#trigger && event.composedPath().includes(this.#trigger);
  }

  #openSubmenu(item: UndMenuItem, focus: FocusTarget): void {
    for (const other of this.items) {
      const submenu = other.submenu;
      if (other !== item && submenu?.open) submenu.open = false;
    }
    const submenu = item.submenu;
    if (!(submenu instanceof UndMenu)) return;
    if (submenu.open) {
      if (focus) submenu.#focusEdge(focus);
      return;
    }
    submenu.#pendingFocus = focus;
    submenu.open = true;
  }

  #focusEdge(focus: 'first' | 'last'): void {
    const items = this.items;
    const index =
      focus === 'first'
        ? items.findIndex((item) => !item.disabled)
        : items.findLastIndex((item) => !item.disabled);
    if (index !== -1) this.#roving.focusItem(index);
  }

  #radioPeers(item: UndMenuItem): UndMenuItem[] {
    const radios = this.items.filter((other) => other.type === 'radio');
    if (item.name) return radios.filter((other) => other.name === item.name);
    const group = item.parentElement;
    return radios.filter((other) => !other.name && other.parentElement === group);
  }

  #activate(item: UndMenuItem): void {
    if (item.disabled) return;
    if (item.submenu) {
      this.#openSubmenu(item, 'first');
      return;
    }
    if (item.type === 'checkbox') item.checked = !item.checked;
    else if (item.type === 'radio') {
      for (const peer of this.#radioPeers(item)) peer.checked = peer === item;
    }
    const proceed = item.dispatchEvent(
      new CustomEvent('und-select', {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail: { value: item.value ?? item.labelText, checked: item.checked },
      }),
    );
    if (proceed && item.type === 'normal' && !item.keepOpen) this.#root.#close(true);
  }

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (this.#fromTrigger(event)) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        this.show(event.key === 'ArrowDown' ? 'first' : 'last');
      }
      return;
    }
    const item = this.#ownItem(event);
    if (!item) return;
    // A submenu's keys must not reach the parent menu's handlers.
    if (this.#parentItem) event.stopPropagation();
    const rtl = this.#locale.isRtl;
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const back = rtl ? 'ArrowRight' : 'ArrowLeft';
    // Space continues a typeahead search ("by d") before it activates.
    const typing = event.key === ' ' && this.#typeahead.buffer !== '';
    if (event.key === 'Enter' || (event.key === ' ' && !typing)) {
      event.preventDefault();
      this.#activate(item);
    } else if (event.key === forward && item.submenu) {
      event.preventDefault();
      this.#openSubmenu(item, 'first');
    } else if (event.key === back && this.#parentItem) {
      event.preventDefault();
      this.#close(true);
    } else if (event.key !== 'Tab') {
      this.#typeahead.handleKeydown(event);
    }
  };

  #onClick = (event: MouseEvent): void => {
    if (this.#fromTrigger(event)) {
      if (this.open) this.#close(true);
      else this.show('first');
      return;
    }
    const item = this.#ownItem(event);
    if (item) this.#activate(item);
  };

  #pointer: string | undefined;

  /** Hover moves focus, but only when the pointer really moves (not when a menu opens under it). */
  #onPointerMove = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') return;
    const at = `${event.clientX},${event.clientY}`;
    if (at === this.#pointer) return;
    const first = this.#pointer === undefined;
    this.#pointer = at;
    if (first) return;
    const item = this.#ownItem(event);
    if (!item || item.disabled) return;
    const index = this.items.indexOf(item);
    if (deepActiveElement() !== item) this.#roving.focusItem(index);
    // Opens this item's submenu (if any) and closes its siblings' submenus.
    this.#openSubmenu(item, null);
  };

  #onFocusOut = (event: FocusEvent): void => {
    if (this.#parentItem || !this.open) return;
    const next = event.relatedTarget;
    // No target: a click on something unfocusable (Safari does not focus
    // buttons); the outside-pointer handling decides those.
    if (!(next instanceof Node) || containsComposed(this, next)) return;
    this.#close(false);
  };

  protected override render(): TemplateResult {
    return html`<slot name="trigger"></slot>
      <div part="menu" class="menu" role="menu" popover="manual"><slot></slot></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-menu': UndMenu;
  }
}
