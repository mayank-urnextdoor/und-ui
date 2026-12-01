/**
 * Roving tabindex for composite widgets (tabs, toolbar, radio group, menu):
 * exactly one item is in the tab order; arrow keys, Home and End move focus.
 * Horizontal arrows mirror in RTL, as the APG requires.
 */
import type { ReactiveController, ReactiveControllerHost } from 'lit';

export type Orientation = 'horizontal' | 'vertical' | 'both';

export interface RovingTabindexOptions {
  /** Current items, in DOM order. */
  getItems: () => HTMLElement[];
  orientation?: Orientation;
  /** Wrap from last to first and back (default `true`). */
  wrap?: boolean;
  /** Disabled items are skipped (default: `disabled` or `aria-disabled="true"`). */
  isDisabled?: (item: HTMLElement) => boolean;
  /** Text direction, for mirroring horizontal arrows (default `ltr`). */
  getDirection?: () => 'ltr' | 'rtl';
  /** Called after focus moves to a new item. */
  onActiveChange?: (item: HTMLElement, index: number) => void;
}

type Host = ReactiveControllerHost & HTMLElement;

const defaultIsDisabled = (item: HTMLElement): boolean =>
  item.hasAttribute('disabled') || item.getAttribute('aria-disabled') === 'true';

export class RovingTabindexController implements ReactiveController {
  readonly #host: Host;
  readonly #options: RovingTabindexOptions;
  #activeIndex = 0;

  constructor(host: Host, options: RovingTabindexOptions) {
    this.#host = host;
    this.#options = options;
    host.addController(this);
  }

  get activeIndex(): number {
    return this.#activeIndex;
  }

  hostConnected(): void {
    this.#host.addEventListener('keydown', this.#onKeydown);
    this.#host.addEventListener('focusin', this.#onFocusIn);
  }

  hostDisconnected(): void {
    this.#host.removeEventListener('keydown', this.#onKeydown);
    this.#host.removeEventListener('focusin', this.#onFocusIn);
  }

  hostUpdated(): void {
    this.sync();
  }

  /** Re-applies tabindex values (call after the item list changes). */
  sync(): void {
    const items = this.#options.getItems();
    if (items.length === 0) return;
    const isDisabled = this.#options.isDisabled ?? defaultIsDisabled;
    let active = Math.min(this.#activeIndex, items.length - 1);
    const current = items[active];
    if (current && isDisabled(current)) {
      const firstEnabled = items.findIndex((item) => !isDisabled(item));
      if (firstEnabled !== -1) active = firstEnabled;
    }
    this.#activeIndex = active;
    items.forEach((item, index) => {
      item.tabIndex = index === active ? 0 : -1;
    });
  }

  /** Moves focus (and the tab stop) to the item at `index`. */
  focusItem(index: number): void {
    const item = this.#options.getItems()[index];
    if (!item) return;
    this.#activeIndex = index;
    this.sync();
    item.focus();
    this.#options.onActiveChange?.(item, index);
  }

  #onFocusIn = (event: FocusEvent): void => {
    const path = event.composedPath();
    const index = this.#options.getItems().findIndex((item) => path.includes(item));
    if (index !== -1 && index !== this.#activeIndex) {
      this.#activeIndex = index;
      this.sync();
    }
  };

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    const items = this.#options.getItems();
    if (items.length === 0) return;
    const orientation = this.#options.orientation ?? 'horizontal';
    const rtl = (this.#options.getDirection?.() ?? 'ltr') === 'rtl';
    const horizontal = orientation !== 'vertical';
    const vertical = orientation !== 'horizontal';

    let step = 0;
    let absolute: 'first' | 'last' | undefined;
    switch (event.key) {
      case 'ArrowRight':
        if (horizontal) step = rtl ? -1 : 1;
        break;
      case 'ArrowLeft':
        if (horizontal) step = rtl ? 1 : -1;
        break;
      case 'ArrowDown':
        if (vertical) step = 1;
        break;
      case 'ArrowUp':
        if (vertical) step = -1;
        break;
      case 'Home':
        absolute = 'first';
        break;
      case 'End':
        absolute = 'last';
        break;
      default:
        return;
    }
    if (step === 0 && !absolute) return;

    const next = this.#findNext(items, step, absolute);
    if (next === -1) return;
    event.preventDefault();
    this.focusItem(next);
  };

  #findNext(items: HTMLElement[], step: number, absolute?: 'first' | 'last'): number {
    const isDisabled = this.#options.isDisabled ?? defaultIsDisabled;
    const wrap = this.#options.wrap ?? true;
    const count = items.length;
    if (absolute) {
      const ordered = absolute === 'first' ? items : [...items].reverse();
      const found = ordered.findIndex((item) => !isDisabled(item));
      if (found === -1) return -1;
      return absolute === 'first' ? found : count - 1 - found;
    }
    let index = this.#activeIndex;
    for (let i = 0; i < count; i += 1) {
      index += step;
      if (index < 0 || index >= count) {
        if (!wrap) return -1;
        index = (index + count) % count;
      }
      const candidate = items[index];
      if (candidate && !isDisabled(candidate)) return index;
    }
    return -1;
  }
}
