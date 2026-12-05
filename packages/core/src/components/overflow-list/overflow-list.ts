import { html, type PropertyValues, type TemplateResult } from 'lit';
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

/**
 * Shows as many of its children as fit on one line and collapses the rest
 * into a "+N more" disclosure. Collapsed children are the same elements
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
  };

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
    if (changed.has('moreLabel')) this.#schedule();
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
      const moreWidth = more.getBoundingClientRect().width;
      const widths = items.map((item) => item.getBoundingClientRect().width);
      // The row is flex: 1, so its width is what the host leaves minus the button.
      const available = this.getBoundingClientRect().width;
      const total = widths.reduce((sum, w) => sum + w, 0) + gap * Math.max(0, items.length - 1);

      let fit = items.length;
      if (total > available + 0.5) {
        let used = moreWidth + gap;
        fit = 0;
        for (const width of widths) {
          const next = used + width + (fit > 0 ? gap : 0);
          if (next > available + 0.5) break;
          used = next;
          fit += 1;
        }
      }
      items.forEach((item, index) => this.#place(item, index >= fit));
      const count = items.length - fit;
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
    return html`<div part="list" class="list"><slot @slotchange=${this.#onSlotChange}></slot></div>
      <div class="more" ?hidden=${this.#count === 0}>
        <button
          part="trigger"
          class="trigger"
          type="button"
          aria-expanded=${String(this.open)}
          aria-controls=${panelId}
          @click=${() => {
            this.open = !this.open;
          }}
        >
          +${this.#formatCount()} ${this.moreLabel}
        </button>
        <div part="panel" class="panel" id=${panelId} ?hidden=${!this.open}>
          <slot name=${OVERFLOW_SLOT} @slotchange=${this.#onSlotChange}></slot>
        </div>
      </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-overflow-list': UndOverflowList;
  }
}
