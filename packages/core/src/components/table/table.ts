import { html, nothing, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { announce } from '../../controllers/live-announcer.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { isServer } from '../../utils/ssr-safe.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { tableLightStyles, tableStyles } from './table.styles.js';

export type TableDensity = 'comfortable' | 'compact';
export type TableSortDirection = 'ascending' | 'descending';

export interface TableSortDetail {
  /** `data-sort-key` of the header button, or its text. */
  key: string;
  direction: TableSortDirection;
  /** Zero-based column index (column spans counted). */
  column: number;
}

/** Column position of `cell` in its row, counting column spans. */
function columnOf(cell: HTMLTableCellElement): number {
  let column = 0;
  for (const sibling of (cell.parentElement as HTMLTableRowElement).cells) {
    if (sibling === cell) break;
    column += sibling.colSpan;
  }
  return column;
}

function cellAt(row: HTMLTableRowElement, column: number): HTMLTableCellElement | undefined {
  let start = 0;
  for (const cell of row.cells) {
    if (column < start + cell.colSpan) return cell;
    start += cell.colSpan;
  }
  return undefined;
}

const sortValue = (cell: HTMLTableCellElement | undefined): string =>
  (cell?.dataset.sortValue ?? cell?.textContent ?? '').trim();

/**
 * A styled, semantic data table. The native `<table>` stays in the light DOM
 * (so its semantics, `scope`, `headers` and caption work as written); the
 * element adds styles, a horizontally scrollable region that becomes
 * keyboard-focusable when the table overflows, an optional sticky header and
 * sortable column headers. It is not a data grid: there is no arrow-key cell
 * navigation.
 *
 * Sortable headers: put a `<button type="button">` inside a
 * `<th aria-sort="none">`. Activating it sets `aria-sort` (ascending, then
 * descending), fires `und-sort` and, unless the event is cancelled, reorders
 * the body rows by each cell's `data-sort-value` or text (numbers numerically,
 * text with `Intl.Collator`). The change is announced in a polite live region.
 *
 * @summary A styled native table with responsive overflow and sortable headers.
 * @tag und-table
 *
 * @slot - A native `<table>` (with a `<caption>` or the `label` attribute).
 *
 * @csspart scroll - The scroll container (`role="region"` when named).
 *
 * @fires {CustomEvent<TableSortDetail>} und-sort - A sortable header was activated. Cancel it to sort the data yourself; `aria-sort` and the announcement still update.
 *
 * @cssprop [--und-table-max-height] - Maximum block size of the scroll container (use with `sticky-header`).
 * @cssprop [--und-table-font-size] - Font size of the table.
 * @cssprop [--und-table-cell-padding-block] - Block padding of cells.
 * @cssprop [--und-table-cell-padding-inline] - Inline padding of cells.
 * @cssprop [--und-table-cell-padding-block-compact] - Block padding of cells (compact).
 * @cssprop [--und-table-cell-padding-inline-compact] - Inline padding of cells (compact).
 * @cssprop [--und-table-header-bg] - Header row background.
 * @cssprop [--und-table-stripe-bg] - Background of even body rows (striped).
 */
export class UndTable extends UndElement {
  static override tagName = 'und-table';
  static override styles = tableStyles;

  static override properties = {
    label: {},
    density: { reflect: true },
    striped: { type: Boolean, reflect: true },
    stickyHeader: { type: Boolean, reflect: true, attribute: 'sticky-header' },
    sortMessage: { attribute: 'sort-message' },
    ascendingLabel: { attribute: 'ascending-label' },
    descendingLabel: { attribute: 'descending-label' },
  };

  /**
   * Accessible name of the scroll region. Defaults to the caption text.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Cell spacing.
   * @attr density
   */
  declare density: TableDensity;

  /**
   * Shades every other body row.
   * @attr striped
   */
  declare striped: boolean;

  /**
   * Keeps the header row visible while the region scrolls vertically. Set a
   * maximum height with `--und-table-max-height`.
   * @attr sticky-header
   */
  declare stickyHeader: boolean;

  /**
   * Announcement after sorting; `{column}` and `{direction}` are replaced.
   * @attr sort-message
   */
  declare sortMessage: string;

  /**
   * Word used for `{direction}` when sorting ascending.
   * @attr ascending-label
   */
  declare ascendingLabel: string;

  /**
   * Word used for `{direction}` when sorting descending.
   * @attr descending-label
   */
  declare descendingLabel: string;

  readonly #locale = new LocaleDirController(this);
  #scrollable = false;
  #mutations: MutationObserver | undefined;
  #resize: ResizeObserver | undefined;

  constructor() {
    super();
    this.density = 'comfortable';
    this.striped = false;
    this.stickyHeader = false;
    this.sortMessage = 'Sorted by {column}, {direction}';
    this.ascendingLabel = 'ascending';
    this.descendingLabel = 'descending';
  }

  /** The slotted native table. */
  get table(): HTMLTableElement | null {
    return isServer ? null : this.querySelector(':scope > table');
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    adoptLightStyles(this, tableLightStyles);
    this.addEventListener('click', this.#onClick);
    this.#mutations ??= new MutationObserver(() => {
      this.requestUpdate();
      this.#observeTable();
      this.#measure();
    });
    this.#mutations.observe(this, { childList: true, characterData: true, subtree: true });
    this.#observeTable();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('click', this.#onClick);
    this.#mutations?.disconnect();
    this.#resize?.disconnect();
  }

  protected override firstUpdated(): void {
    this.#observeTable();
  }

  #observeTable(): void {
    this.#resize ??= new ResizeObserver(() => this.#measure());
    this.#resize.disconnect();
    for (const el of [this.#scroll(), this.table]) if (el) this.#resize.observe(el);
  }

  #scroll(): HTMLElement | null {
    return this.renderRoot?.querySelector<HTMLElement>('.scroll') ?? null;
  }

  /** The region becomes a tab stop only when it can scroll (WCAG 2.1.1). */
  #measure(): void {
    const scroll = this.#scroll();
    if (!scroll) return;
    const scrollable =
      scroll.scrollWidth > scroll.clientWidth + 1 || scroll.scrollHeight > scroll.clientHeight + 1;
    if (scrollable !== this.#scrollable) {
      this.#scrollable = scrollable;
      this.setCustomState('scrollable', scrollable);
      this.requestUpdate();
    }
  }

  #name(): string {
    if (this.label) return this.label;
    return this.table?.caption?.textContent?.trim() ?? '';
  }

  #onClick = (event: MouseEvent): void => {
    const table = this.table;
    const target = event.target;
    if (!table?.tHead || !(target instanceof Element)) return;
    const button = target.closest('button');
    const header = button?.parentElement;
    if (
      !button ||
      !(header instanceof HTMLTableCellElement) ||
      header.localName !== 'th' ||
      !header.hasAttribute('aria-sort') ||
      header.parentElement?.parentElement !== table.tHead
    ) {
      return;
    }
    const direction: TableSortDirection =
      header.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
    for (const other of table.tHead.querySelectorAll(':scope > tr > th[aria-sort]')) {
      if (other !== header) other.setAttribute('aria-sort', 'none');
    }
    header.setAttribute('aria-sort', direction);
    const column = columnOf(header);
    const label = button.textContent?.trim() ?? '';
    const detail: TableSortDetail = { key: button.dataset.sortKey ?? label, direction, column };
    if (this.emit('und-sort', detail, { cancelable: true })) {
      this.#sortRows(table, column, direction);
    }
    void announce(
      this.sortMessage
        .replace('{column}', label)
        .replace(
          '{direction}',
          direction === 'ascending' ? this.ascendingLabel : this.descendingLabel,
        ),
    );
  };

  #sortRows(table: HTMLTableElement, column: number, direction: TableSortDirection): void {
    const collator = new Intl.Collator(this.#locale.lang || undefined, {
      numeric: true,
      sensitivity: 'base',
    });
    const sign = direction === 'ascending' ? 1 : -1;
    const compare = (a: string, b: string): number => {
      const x = a === '' ? NaN : Number(a);
      const y = b === '' ? NaN : Number(b);
      return Number.isFinite(x) && Number.isFinite(y) ? x - y : collator.compare(a, b);
    };
    for (const body of table.tBodies) {
      const rows = [...body.rows].map((row, index) => ({
        row,
        index,
        value: sortValue(cellAt(row, column)),
      }));
      rows.sort((a, b) => sign * compare(a.value, b.value) || a.index - b.index);
      body.append(...rows.map(({ row }) => row));
    }
  }

  protected override render(): TemplateResult {
    const name = isServer ? (this.label ?? '') : this.#name();
    if (!name && !isServer && this.table) {
      warnOnce(
        'table:name',
        '<und-table> needs a <caption> or a label attribute to name its scroll region.',
      );
    }
    return html`<div
      part="scroll"
      class="scroll"
      role=${name ? 'region' : nothing}
      aria-label=${name || nothing}
      tabindex=${this.#scrollable ? '0' : nothing}
    >
      <slot></slot>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-table': UndTable;
  }
}
