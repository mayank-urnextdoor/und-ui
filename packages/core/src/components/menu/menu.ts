import { html, nothing, type CSSResultGroup, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { PositionerController, type Placement } from '../../controllers/positioner.js';
import { RovingTabindexController } from '../../controllers/roving-tabindex.js';
import { TypeaheadController } from '../../controllers/typeahead.js';
import { containsComposed, deepActiveElement, isServer } from '../../utils/ssr-safe.js';
import { ariaTargetOf } from '../../internal/overlay.js';
import { ensureSheet, usesSheet } from '../listbox/sheet-support.js';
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

/**
 * Where a menu opens: `popover` (anchored to its trigger), `bottom-sheet`
 * (a sheet from the bottom edge, titled with the menu's name) or `adaptive`
 * (a sheet on a narrow screen with a coarse pointer, a popover elsewhere).
 */
export type MenuPresentation = 'popover' | 'bottom-sheet' | 'adaptive';

/** How long the pointer may settle on another item while heading for an open submenu. */
const SUBMENU_INTENT_MS = 250;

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
 * With `presentation="bottom-sheet"` (or `adaptive` on small touch screens)
 * the menu opens in a modal bottom sheet titled with its name, with taller
 * rows; the keyboard model is the same, Escape or a press on the backdrop
 * closes it and focus returns to the trigger. Submenus still open beside
 * their item.
 *
 * @summary A button that opens a menu of actions.
 * @tag und-menu
 *
 * @slot trigger - The button that opens the menu (`<button>` or `und-button`).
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
 * @fires {CustomEvent<{ value: string; checked: boolean }>} und-select - An item was chosen (dispatched on the item, bubbles). Cancelable: `preventDefault()` keeps the menu open.
 */
export class UndMenu extends UndElement {
  static override tagName = 'und-menu';
  static override styles: CSSResultGroup = menuStyles;

  static override properties = {
    open: { type: Boolean, reflect: true },
    placement: { reflect: true },
    label: {},
    presentation: { reflect: true },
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

  /**
   * Where the menu opens: `popover` (default), `bottom-sheet` (a modal sheet
   * from the bottom edge, titled with the menu's name) or `adaptive` (a sheet
   * on a narrow screen with a coarse pointer). Submenus always open beside
   * their item.
   * @attr presentation
   */
  declare presentation: MenuPresentation;

  #locale = new LocaleDirController(this);
  #pendingFocus: FocusTarget = null;
  #returnFocus = false;
  #trigger: Element | null = null;
  #awaited: Element | null = null;
  /** The open menu is shown as a bottom sheet (decided when it opens). */
  #sheet = false;
  /** The surface is shown (popover open or sheet requested). */
  #shown = false;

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
    this.presentation = 'popover';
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

  /**
   * The element that opens the menu (and anchors it). The default is the
   * `trigger` slot; subclasses with their own trigger override it.
   * @internal
   */
  protected resolveTrigger(): Element | null {
    return this.querySelector(':scope > [slot="trigger"]');
  }

  /**
   * Whether the trigger gets `aria-haspopup` and `aria-expanded`. Subclasses
   * whose anchor is not a control (a pointer position) turn it off.
   * @internal
   */
  protected triggerSemantics = true;

  /**
   * Where focus goes when the menu closes with Escape or after a choice.
   * @internal
   */
  protected focusReturnTarget(trigger: Element | null): Element | null {
    return trigger;
  }

  /** The trigger markup. The default is the `trigger` slot. @internal */
  protected renderTrigger(): TemplateResult {
    return html`<slot name="trigger"></slot>`;
  }

  /** The item that opens this menu when it is a submenu. */
  get #parentItem(): UndMenuItem | null {
    const parent = this.parentElement;
    return parent instanceof UndMenuItem && this.slot === 'submenu' ? parent : null;
  }

  /** The top-level menu of a submenu chain. */
  get #root(): UndMenu {
    // Subclasses (und-more-menu, und-context-menu) have their own tag names.
    let parent = this.#parentItem?.parentElement ?? null;
    while (parent && !(parent instanceof UndMenu)) parent = parent.parentElement;
    return parent ? parent.#root : this;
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
    clearTimeout(this.#hoverTimer);
    this.open = false;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('open') && this.open && !this.#shown) {
      this.#sheet = !this.#parentItem && usesSheet(this.presentation);
    }
  }

  protected override updated(changed: PropertyValues<this>): void {
    this.#linkTrigger();
    if (changed.has('open')) this.#sync(changed.get('open') !== undefined);
  }

  #linkTrigger(): void {
    const trigger = this.#parentItem ?? this.resolveTrigger();
    this.#trigger = trigger;
    // An UND trigger renders its inner control after this menu's first update.
    const pending = (trigger as { updateComplete?: Promise<unknown> } | null)?.updateComplete;
    if (trigger && pending && this.#awaited !== trigger) {
      this.#awaited = trigger;
      void pending.then(() => this.requestUpdate());
    }
    const surface = this.#surface as Labelled | null;
    if (!surface) return;
    if (trigger && !this.#parentItem && this.triggerSemantics) {
      const control = ariaTargetOf(trigger);
      control.setAttribute('aria-haspopup', 'menu');
      control.setAttribute('aria-expanded', String(this.open));
      // Linked before the trigger upgraded, the state went on the host; once
      // the inner control owns it, a stale copy on the host would contradict it.
      if (control !== trigger) {
        trigger.removeAttribute('aria-haspopup');
        trigger.removeAttribute('aria-expanded');
      }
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
    if (this.open && !this.#shown) {
      const focus = this.#pendingFocus;
      this.#pendingFocus = null;
      if (this.#sheet) {
        this.#shown = true;
        this.#openSheet(focus);
      } else {
        // A root menu is at least as wide as its trigger.
        const trigger = this.#parentItem ? null : this.#trigger;
        if (trigger)
          surface.style.setProperty(
            '--_trigger-width',
            `${trigger.getBoundingClientRect().width}px`,
          );
        else surface.style.removeProperty('--_trigger-width');
        try {
          surface.showPopover();
        } catch {
          this.open = false;
          return;
        }
        this.#shown = true;
        void this.#positioner.start();
        this.#layer.activate();
        this.#parentItem?.setExpanded(true);
        if (focus) this.#focusEdge(focus);
      }
    } else if (!this.open && this.#shown) {
      this.#shown = false;
      for (const item of this.items) {
        const submenu = item.submenu;
        if (submenu?.open) submenu.open = false;
      }
      const focusInside = containsComposed(this, deepActiveElement());
      if (surface.matches(':popover-open')) surface.hidePopover();
      this.#positioner.stop();
      this.#layer.deactivate();
      this.#parentItem?.setExpanded(false);
      this.#typeahead.reset();
      const back = this.focusReturnTarget(this.#trigger);
      if (this.#returnFocus && focusInside && back instanceof HTMLElement) {
        if (this.#sheet) this.#refocusAfterSheet(back);
        else back.focus();
      }
    } else {
      return;
    }
    this.#returnFocus = false;
    this.setCustomState('open', this.open);
    if (emit) this.emit('und-open-change', { open: this.open });
  }

  get #sheetElement(): (HTMLElement & { updateComplete?: Promise<unknown> }) | null {
    return this.renderRoot.querySelector('und-bottom-sheet');
  }

  /** Loads the sheet element if needed, then moves focus into the menu. */
  #openSheet(focus: FocusTarget): void {
    void ensureSheet().then(async () => {
      this.requestUpdate();
      await this.updateComplete;
      await this.#sheetElement?.updateComplete;
      // The sheet focuses its title on open; the menu's item takes over.
      requestAnimationFrame(() => {
        if (this.open && this.#sheet) this.#focusEdge(focus ?? 'first');
      });
    });
  }

  /** The modal sheet keeps the page inert until it has closed: focus the trigger after that. */
  #refocusAfterSheet(back: HTMLElement): void {
    const done = this.#sheetElement?.updateComplete ?? Promise.resolve();
    void done.then(() => {
      if (this.open || !back.isConnected) return;
      const active = deepActiveElement();
      if (!active || active === document.body || containsComposed(this, active)) back.focus();
    });
  }

  #onSheetOpenChange = (event: CustomEvent<{ open: boolean }>): void => {
    // The sheet's own request; the menu reports its state itself.
    event.stopPropagation();
    if (!event.detail.open) this.#close(true);
  };

  /** The sheet's title: the menu's name. */
  get #sheetTitle(): string {
    if (this.label) return this.label;
    const trigger = this.#trigger;
    if (!trigger) return '';
    const control = ariaTargetOf(trigger);
    return (
      control.getAttribute('aria-label') ??
      trigger.getAttribute('aria-label') ??
      trigger.textContent?.trim() ??
      ''
    );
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

  #pointer: { x: number; y: number } | undefined;
  #hoverTimer: ReturnType<typeof setTimeout> | undefined;

  /** True when the pointer heads for the open submenu (inside the triangle to its near edge). */
  #towardSubmenu(from: { x: number; y: number }, to: { x: number; y: number }): boolean {
    for (const item of this.items) {
      const submenu = item.submenu;
      if (!(submenu instanceof UndMenu) || !submenu.open) continue;
      const box = submenu.#surface?.getBoundingClientRect();
      if (!box?.width) continue;
      const edge = box.left >= from.x ? box.left : box.right;
      const sign = (a: { x: number; y: number }, b: { x: number; y: number }) =>
        (to.x - b.x) * (a.y - b.y) - (a.x - b.x) * (to.y - b.y);
      const top = { x: edge, y: box.top };
      const bottom = { x: edge, y: box.bottom };
      const d1 = sign(from, top);
      const d2 = sign(top, bottom);
      const d3 = sign(bottom, from);
      const negative = d1 < 0 || d2 < 0 || d3 < 0;
      const positive = d1 > 0 || d2 > 0 || d3 > 0;
      if (!(negative && positive)) return true;
    }
    return false;
  }

  /** Hover moves focus, but only when the pointer really moves (not when a menu opens under it). */
  #onPointerMove = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') return;
    const at = { x: event.clientX, y: event.clientY };
    const previous = this.#pointer;
    if (previous && previous.x === at.x && previous.y === at.y) return;
    this.#pointer = at;
    if (!previous) return;
    const item = this.#ownItem(event);
    if (!item || item.disabled) return;
    clearTimeout(this.#hoverTimer);
    const open = this.items.find((other) => other.submenu?.open);
    // Hover intent: while the pointer travels toward the open submenu, keep
    // it open and decide shortly after the pointer settles (safe triangle).
    if (open && open !== item && this.#towardSubmenu(previous, at)) {
      this.#hoverTimer = setTimeout(() => {
        if (this.open) this.#hoverItem(item);
      }, SUBMENU_INTENT_MS);
      return;
    }
    this.#hoverItem(item);
  };

  #hoverItem(item: UndMenuItem): void {
    if (deepActiveElement() !== item) this.#roving.focusItem(this.items.indexOf(item));
    // Opens this item's submenu (if any) and closes its siblings' submenus.
    this.#openSubmenu(item, null);
  }

  #onFocusOut = (event: FocusEvent): void => {
    if (this.#parentItem || !this.open) return;
    const next = event.relatedTarget;
    // No target: a click on something unfocusable (Safari does not focus
    // buttons); the outside-pointer handling decides those.
    if (!(next instanceof Node) || containsComposed(this, next)) return;
    this.#close(false);
  };

  /** The sheet that holds the menu in the sheet presentation. */
  #renderSheet(): TemplateResult {
    // The sheet names itself after the menu; the visible title repeats it.
    const title = this.#sheetTitle;
    return html`<und-bottom-sheet
      part="sheet"
      class="sheet"
      height="hug"
      no-close-button
      label-hidden
      label=${title || nothing}
      .open=${this.open}
      @und-open-change=${this.#onSheetOpenChange}
    >
      ${
        title
          ? html`<div part="sheet-title" class="sheet-title" aria-hidden="true">${title}</div>`
          : nothing
      }
      <div part="menu" class="menu" role="menu" data-sheet><slot></slot></div>
    </und-bottom-sheet>`;
  }

  protected override render(): TemplateResult {
    // One template: the trigger keeps its element when the surface changes.
    return html`${this.renderTrigger()}${
      this.#sheet
        ? this.#renderSheet()
        : html`<div part="menu" class="menu" role="menu" popover="manual"><slot></slot></div>`
    }`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-menu': UndMenu;
  }
}
