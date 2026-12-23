import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { IdController } from '../../controllers/id.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { containsComposed, deepActiveElement, isServer } from '../../utils/ssr-safe.js';
import { overflowListStyles } from './overflow-list.styles.js';

export interface OverflowChangeDetail {
  /** How many items are collapsed into the "more" menu. */
  count: number;
}

const OVERFLOW_SLOT = 'overflow';

/** How the overflow button reads: "+N more", a "+N" chip, or a "+N" menu button with a chevron. */
export type OverflowListIndicator = 'more' | 'count' | 'menu';

export interface ComputeOverflowInput {
  /** Item widths, in the order they are kept (first = collapsed last). */
  widths: number[];
  gap: number;
  available: number;
  /** Width of the overflow button. */
  indicator: number;
  /** Ceiling: never show more than this many items. */
  maxVisible?: number;
  /** Wrap across up to this many rows before collapsing (1 = one line). */
  maxRows?: number;
}

/**
 * How many items stay visible. Ported from Astryx `computeOverflow`
 * (MIT, (c) Meta Platforms, Inc.).
 */
export function computeVisibleCount(input: ComputeOverflowInput): number {
  const { widths, gap, available, indicator } = input;
  const n = widths.length;
  if (n === 0) return 0;
  const cap = input.maxVisible;
  const ceiling = Math.max(0, Math.min(cap !== undefined && cap >= 0 ? cap : n, n));
  const rows = Math.max(1, Math.floor(input.maxRows ?? 1) || 1);
  const fits = (w: number): boolean => w <= available + 0.5;

  if (rows === 1) {
    const all = widths.reduce((sum, w) => sum + w, 0) + gap * Math.max(0, n - 1);
    if (n <= ceiling && fits(all)) return n;
    let used = 0;
    let count = 0;
    for (let i = 0; i < n && count < ceiling; i += 1) {
      const next = used + (widths[i] ?? 0) + (i > 0 ? gap : 0);
      const reserve = i === n - 1 ? 0 : indicator + gap;
      if (!fits(next + reserve)) break;
      used = next;
      count += 1;
    }
    return count;
  }

  const pack = (reserveFor: number): number => {
    let placed = 0;
    let row = 1;
    let rowWidth = 0;
    for (let i = 0; i < n; i += 1) {
      const w = widths[i] ?? 0;
      const first = rowWidth === 0;
      const candidate = first ? w : rowWidth + gap + w;
      const reserve = row === rows && reserveFor > 0 ? reserveFor + gap : 0;
      if (fits(candidate + reserve)) {
        rowWidth = candidate;
        placed += 1;
      } else if (first) {
        if (reserve > 0) break;
        rowWidth = candidate;
        placed += 1;
      } else if (row >= rows) {
        break;
      } else {
        row += 1;
        rowWidth = 0;
        i -= 1;
      }
    }
    return placed;
  };
  const all = pack(0);
  return Math.min(all === n ? n : pack(indicator), ceiling);
}

/**
 * Shows as many of its children as fit on one line (or in `max-rows` wrapped
 * rows, or at most `max-visible`) and collapses the rest into a "+N more"
 * disclosure. Collapsed children are the same elements
 * (moved to the panel's slot), so their listeners and state survive. Resizing
 * the container, adding or removing items recomputes the split. Without
 * script, or before upgrade, every item is shown.
 *
 * The button is a disclosure (`aria-expanded`), not a menu: the panel holds
 * whatever the items are (links, buttons, tags) and Tab moves through them.
 *
 * @summary A row of items with a "+N more" panel for what does not fit.
 * @tag und-overflow-list
 *
 * @slot - The items.
 * @slot overflow - Assigned automatically to items that do not fit.
 *
 * @csspart list - The row of visible items.
 * @csspart trigger - The "+N more" button.
 * @csspart chevron - The chevron of the `indicator="menu"` button.
 * @csspart panel - The panel of collapsed items.
 *
 * @cssprop [--und-overflow-list-gap] - Gap between items.
 * @cssprop [--und-overflow-list-trigger-padding-inline] - Inline padding of the button.
 * @cssprop [--und-overflow-list-trigger-radius] - Corner radius of the button.
 * @cssprop [--und-overflow-list-panel-min-width] - Minimum inline size of the panel.
 * @cssprop [--und-overflow-list-panel-padding] - Padding of the panel.
 * @cssprop [--und-overflow-list-panel-radius] - Corner radius of the panel.
 * @cssprop [--und-overflow-list-hover-bg] - Button background on hover.
 * @cssprop [--und-overflow-list-panel-border-width] - Panel border width (default `0`).
 * @cssprop [--und-overflow-list-panel-shadow] - Panel shadow.
 *
 * @fires {CustomEvent<OverflowChangeDetail>} und-overflow-change - The number of collapsed items changed.
 */
export class UndOverflowList extends UndElement {
  static override tagName = 'und-overflow-list';
  static override styles = overflowListStyles;

  static override properties = {
    moreLabel: { attribute: 'more-label' },
    open: { type: Boolean, reflect: true },
    maxRows: { type: Number, attribute: 'max-rows' },
    maxVisible: { type: Number, attribute: 'max-visible' },
    collapseFrom: { attribute: 'collapse-from', reflect: true },
    indicator: { reflect: true },
  };

  /**
   * Wrap items across up to this many rows before collapsing the rest
   * (rows of equal height). 1 keeps one line.
   * @attr max-rows
   */
  declare maxRows: number;

  /**
   * Show at most this many items even when more fit; the rest collapse.
   * @attr max-visible
   */
  declare maxVisible: number | undefined;

  /**
   * Which end items collapse from: `end` (default) or `start` (the button
   * then comes first).
   * @attr collapse-from
   */
  declare collapseFrom: 'start' | 'end';

  /**
   * How the button reads: `more` ("+N more", default), `count` (a "+N" chip,
   * for tags) or `menu` ("+N" and a chevron, for toolbars). The accessible
   * name always includes `more-label`.
   * @attr indicator
   */
  declare indicator: OverflowListIndicator;

  /**
   * The word after the count on the button ("+3 more"). Localise it; the
   * number is formatted for the page language.
   * @attr more-label
   */
  declare moreLabel: string;

  /**
   * Whether the panel of collapsed items is open.
   * @attr open
   */
  declare open: boolean;

  #count = 0;

  /** Number of collapsed items (read-only). */
  get count(): number {
    return this.#count;
  }

  readonly #ids = new IdController(this, 'und-overflow-list');
  readonly #locale = new LocaleDirController(this);
  /** The items at the last measurement; slot changes that leave them alone are ignored. */
  #known: HTMLElement[] = [];
  #observer: ResizeObserver | undefined;
  #measuring = false;
  #frame = 0;

  readonly #layer = new DismissableLayerController(this, {
    onDismiss: (reason) => this.#close(reason === 'escape'),
  });

  constructor() {
    super();
    this.moreLabel = 'more';
    this.open = false;
    this.maxRows = 1;
    this.collapseFrom = 'end';
    this.indicator = 'more';
  }

  /** The items (children not placed in another named slot by the author). */
  get items(): HTMLElement[] {
    return [...this.children].filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement && (!el.slot || el.slot === OVERFLOW_SLOT),
    );
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.addEventListener('focusout', this.#onFocusOut);
    this.#observer = new ResizeObserver(() => this.#schedule());
    this.#observer.observe(this);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('focusout', this.#onFocusOut);
    this.#observer?.disconnect();
    this.#observer = undefined;
    cancelAnimationFrame(this.#frame);
    this.#layer.deactivate();
  }

  protected override firstUpdated(): void {
    this.#schedule();
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('open')) {
      if (this.open) this.#layer.activate();
      else this.#layer.deactivate();
    }
    if (
      changed.has('moreLabel') ||
      changed.has('maxRows') ||
      changed.has('maxVisible') ||
      changed.has('collapseFrom') ||
      changed.has('indicator')
    ) {
      this.#schedule();
    }
  }

  #schedule(): void {
    if (isServer || this.#measuring) return;
    cancelAnimationFrame(this.#frame);
    this.#frame = requestAnimationFrame(() => this.recompute());
  }

  /** Re-measures and re-splits the items. Called automatically on resize and slot changes. */
  recompute(): void {
    const list = this.renderRoot.querySelector<HTMLElement>('.list');
    const more = this.renderRoot.querySelector<HTMLElement>('.more');
    if (!list || !more || isServer) return;
    this.#measuring = true;
    try {
      const items = this.items;
      this.#known = items;
      // Put every item back in the row and show the button to measure both.
      for (const item of items) this.#place(item, false);
      more.hidden = false;
      const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
      const fromStart = this.collapseFrom === 'start';
      const widths = items.map((item) => item.getBoundingClientRect().width);
      const fit = computeVisibleCount({
        widths: fromStart ? [...widths].reverse() : widths,
        gap,
        // The room is the host width (the row shrinks, the button follows it).
        available: this.getBoundingClientRect().width,
        indicator: more.getBoundingClientRect().width,
        maxVisible: this.maxVisible,
        maxRows: this.maxRows,
      });
      const cut = items.length - fit;
      items.forEach((item, index) => this.#place(item, fromStart ? index < cut : index >= fit));
      const count = cut;
      more.hidden = count === 0;
      if (count === 0 && this.open) this.open = false;
      if (count !== this.#count) {
        this.#count = count;
        this.requestUpdate();
        this.emit<OverflowChangeDetail>('und-overflow-change', { count });
      }
    } finally {
      this.#measuring = false;
    }
  }

  #place(item: HTMLElement, collapsed: boolean): void {
    if (collapsed) item.slot = OVERFLOW_SLOT;
    else if (item.slot === OVERFLOW_SLOT) item.removeAttribute('slot');
  }

  #onSlotChange = (): void => {
    const items = this.items;
    if (items.length === this.#known.length && items.every((el, i) => el === this.#known[i])) {
      return;
    }
    this.#schedule();
  };

  #close(returnFocus: boolean): void {
    if (!this.open) return;
    if (returnFocus && containsComposed(this, deepActiveElement())) {
      this.renderRoot.querySelector<HTMLElement>('.trigger')?.focus();
    }
    this.open = false;
  }

  #onFocusOut = (event: FocusEvent): void => {
    if (!this.open) return;
    const next = event.relatedTarget;
    if (!(next instanceof Node) || containsComposed(this, next)) return;
    this.open = false;
  };

  #formatCount(): string {
    const lang = this.#locale.lang || undefined;
    try {
      return new Intl.NumberFormat(lang).format(this.#count);
    } catch {
      return String(this.#count);
    }
  }

  protected override render(): TemplateResult {
    const panelId = this.#ids.part('panel');
    const count = `+${this.#formatCount()}`;
    const name = `${count} ${this.moreLabel}`;
    const chevron =
      this.indicator === 'menu'
        ? html`<svg part="chevron" class="chevron" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>`
        : nothing;
    const more = html`<div class="more" ?hidden=${this.#count === 0}>
      <button
        part="trigger"
        class="trigger"
        type="button"
        aria-expanded=${String(this.open)}
        aria-controls=${panelId}
        aria-label=${this.indicator === 'more' ? nothing : name}
        @click=${() => {
          this.open = !this.open;
        }}
      >
        ${this.indicator === 'more' ? name : count}${chevron}
      </button>
      <div part="panel" class="panel" id=${panelId} ?hidden=${!this.open}>
        <slot name=${OVERFLOW_SLOT} @slotchange=${this.#onSlotChange}></slot>
      </div>
    </div>`;
    const slot = html`<slot @slotchange=${this.#onSlotChange}></slot>`;
    // Wrapped rows keep the button in the flow, right after the last visible item.
    return (this.maxRows ?? 1) > 1
      ? html`<div part="list" class="list wrap">${slot}${more}</div>`
      : html`<div part="list" class="list">${slot}</div>
          ${more}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-overflow-list': UndOverflowList;
  }
}
