/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';

export type SnapPages = 'view' | 'item';

/** Marks the children a flick can land on. Written on the children when `pages="view"`. */
const PAGE_START = 'data-und-page-start';

/**
 * The view pages starting from stop `anchor`: each page lies on the stop
 * nearest one view further on, and at least one stop on.
 */
export function viewPages(stops: readonly number[], anchor: number, width: number): number[] {
  const at = (i: number): number => stops[i] ?? 0;
  const nearest = (to: number): number => {
    let best = 0;
    for (let i = 1; i < stops.length; i += 1) {
      if (Math.abs(at(i) - to) < Math.abs(at(best) - to)) best = i;
    }
    return best;
  };
  const pages = [anchor];
  for (let i = anchor; i < stops.length - 1;) {
    i = Math.max(nearest(at(i) + width), i + 1);
    pages.push(i);
  }
  for (let i = anchor; i > 0;) {
    i = Math.min(nearest(at(i) - width), i - 1);
    pages.unshift(i);
  }
  return pages;
}

/**
 * A row of items that pages the way a phone does: a flick moves one view
 * (`pages="view"`, the default) or one item (`pages="item"`) and never skips
 * past the next stop, under a finger and on a trackpad swipe. It builds on
 * CSS scroll snapping (`scroll-snap-type` and `scroll-snap-stop: always`), so
 * there is no gesture code to load; the element only works out which items
 * are page stops when a view holds several.
 *
 * Children are the pages. In `pages="view"` mode the element writes
 * `data-und-page-start` on the children that start a page. The row scrolls
 * with the keyboard once focused (it is a labelled, focusable group), and
 * `previous()`, `next()` and `goTo()` move it from code. Use it for onboarding
 * screens or a photo strip read one view at a time; leave plain scrolling for
 * rows people scan quickly.
 *
 * @summary A scrolling row that moves one view or one item per flick.
 * @tag und-snap-paging
 *
 * @slot - The items of the row.
 *
 * @csspart row - The scrolling row.
 *
 * @fires {CustomEvent<{ page: number; pages: number }>} und-page-change - The settled page changed.
 *
 * @cssprop [--und-snap-paging-gap] - Gap between items.
 */
export class UndSnapPaging extends UndElement {
  static override tagName = 'und-snap-paging';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    pages: { reflect: true },
    label: {},
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
        min-inline-size: 0;
      }

      :host([hidden]) {
        display: none;
      }

      .row {
        display: flex;
        gap: var(--und-snap-paging-gap, var(--und-space-3, 0.75rem));
        overflow-x: auto;
        overscroll-behavior-x: contain;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
      }

      .row::-webkit-scrollbar {
        display: none;
      }

      .row:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: var(--und-focus-offset, 2px);
      }

      ::slotted(*) {
        flex: none;
      }

      /* One item per flick: every item is a stop a flick cannot pass. */
      :host(:not([pages='view'])) ::slotted(*) {
        scroll-snap-align: start;
        scroll-snap-stop: always;
      }

      /* One view per flick: only the first item of each page is a stop. */
      :host([pages='view']) ::slotted([data-und-page-start]) {
        scroll-snap-align: start;
        scroll-snap-stop: always;
      }

      @media (prefers-reduced-motion: no-preference) {
        .row {
          scroll-behavior: smooth;
        }
      }
    }
  `;

  /**
   * What one flick moves: `view` lands on the item start nearest one
   * viewport on; `item` moves one item.
   * @attr pages
   */
  declare pages: SnapPages;

  /**
   * Accessible name of the scrolling row.
   * @attr label
   */
  declare label: string | undefined;

  /** The settled page, from 0. */
  get page(): number {
    return this.#page;
  }

  /** The number of pages. */
  get pageCount(): number {
    return this.#stopIndexes.length;
  }

  #page = 0;

  #stopIndexes: number[] = [];
  #resizeObserver: ResizeObserver | undefined;
  #scrollTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    super();
    this.pages = 'view';
  }

  get #row(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>('.row');
  }

  get #items(): HTMLElement[] {
    return [...this.children].filter((child): child is HTMLElement => child instanceof HTMLElement);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.#resizeObserver = new ResizeObserver(() => this.#measure());
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#resizeObserver?.disconnect();
    this.#resizeObserver = undefined;
    clearTimeout(this.#scrollTimer);
  }

  protected override firstUpdated(): void {
    const row = this.#row;
    if (row) this.#resizeObserver?.observe(row);
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('pages')) this.#measure();
  }

  get #rtl(): boolean {
    const row = this.#row;
    return row ? getComputedStyle(row).direction === 'rtl' : false;
  }

  /** Distance of every item's start edge from the row's start edge. */
  #stops(): number[] {
    const row = this.#row;
    if (!row) return [];
    const box = row.getBoundingClientRect();
    const rtl = this.#rtl;
    return this.#items.map((item) => {
      const rect = item.getBoundingClientRect();
      return rtl ? box.right - rect.right - row.scrollLeft : rect.left - box.left + row.scrollLeft;
    });
  }

  #measure(): void {
    const row = this.#row;
    if (!row) return;
    const items = this.#items;
    const stops = this.#stops();
    if (this.pages === 'item') {
      for (const item of items) item.removeAttribute(PAGE_START);
      this.#stopIndexes = items.map((_item, index) => index);
    } else {
      // Anchor on the first item: pages count from the start of the row.
      // Stops past the end of the scroll range are all the same final page.
      const end = row.scrollWidth - row.clientWidth - 1;
      const pages = stops.length > 0 ? viewPages(stops, 0, row.clientWidth) : [];
      const reachable = pages.filter((stop) => (stops[stop] ?? 0) < end);
      const last = pages.find((stop) => (stops[stop] ?? 0) >= end);
      this.#stopIndexes = last === undefined ? reachable : [...reachable, last];
      const starts = new Set(this.#stopIndexes);
      items.forEach((item, index) => {
        if (starts.has(index)) item.setAttribute(PAGE_START, '');
        else item.removeAttribute(PAGE_START);
      });
    }
    this.#settle(false);
  }

  /** The page whose stop is nearest the current scroll position. */
  #currentPage(): number {
    const row = this.#row;
    if (!row || this.#stopIndexes.length === 0) return 0;
    // The last page may lie past the end of the scroll range: at either end
    // of the row the first or last page is the settled one.
    const at = Math.abs(row.scrollLeft);
    if (at <= 1) return 0;
    if (at >= row.scrollWidth - row.clientWidth - 1) return this.#stopIndexes.length - 1;
    const stops = this.#stops();
    const distance = (page: number): number =>
      Math.abs((stops[this.#stopIndexes[page] ?? 0] ?? 0) - at);
    let best = 0;
    for (let page = 1; page < this.#stopIndexes.length; page += 1) {
      if (distance(page) < distance(best)) best = page;
    }
    return best;
  }

  #settle(announce: boolean): void {
    const page = this.#currentPage();
    if (page === this.#page) return;
    this.#page = page;
    if (announce) this.emit('und-page-change', { page, pages: this.pageCount });
  }

  #onScroll = (): void => {
    clearTimeout(this.#scrollTimer);
    this.#scrollTimer = setTimeout(() => this.#settle(true), 100);
  };

  /** Scrolls to a page (from 0). */
  goTo(page: number): void {
    const row = this.#row;
    if (!row || this.#stopIndexes.length === 0) return;
    const clamped = Math.max(0, Math.min(this.#stopIndexes.length - 1, Math.trunc(page)));
    const max = row.scrollWidth - row.clientWidth;
    const stop = Math.min(this.#stops()[this.#stopIndexes[clamped] ?? 0] ?? 0, max);
    row.scrollTo({ left: this.#rtl ? -stop : stop });
  }

  /** Scrolls to the next page. */
  next(): void {
    this.goTo(this.#currentPage() + 1);
  }

  /** Scrolls to the previous page. */
  previous(): void {
    this.goTo(this.#currentPage() - 1);
  }

  protected override render(): TemplateResult {
    return html`<div
      part="row"
      class="row"
      role="group"
      aria-label=${this.label || 'Items'}
      tabindex="0"
      @scroll=${this.#onScroll}
    >
      <slot @slotchange=${() => this.#measure()}></slot>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-snap-paging': UndSnapPaging;
  }
}
