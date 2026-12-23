/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { announce } from '../../controllers/live-announcer.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { isServer } from '../../utils/ssr-safe.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { compareValues } from './sort.js';
import { tableLightStyles, tableStyles } from './table.styles.js';

export { compareValues, sortData } from './sort.js';

export type TableDensity = 'comfortable' | 'balanced' | 'spacious' | 'compact';
export type TableSortDirection = 'ascending' | 'descending';

export interface TableSortDetail {
  /** `data-sort-key` of the header button, or its text. */
  key: string;
  direction: TableSortDirection;
  /** Zero-based column index (column spans counted). */
  column: number;
}

export interface TableSelectionDetail {
  /** Number of selected rows. */
  count: number;
  /** `value` of each checked row checkbox, in document order. */
  values: string[];
}

export interface TableColumnResizeDetail {
  /** Zero-based column index. */
  column: number;
  /** New width in CSS pixels. */
  width: number;
}

export interface TableColumnInfo {
  /** Zero-based column index. */
  index: number;
  /** Header text of the column. */
  label: string;
  hidden: boolean;
}

export interface TableExpandDetail {
  /** `id` of the row whose disclosure button was activated. */
  id: string;
  expanded: boolean;
}

/** A native checkbox or an `und-checkbox` (anything with `checked`, `disabled` and `value`). */
const SELECT_ROW = 'input[data-select-row], und-checkbox[data-select-row]';
const SELECT_ALL = 'input[data-select-all], und-checkbox[data-select-all]';
const SORT_ICON = '[data-und-sort-icon]';
const SVG_NS = 'http://www.w3.org/2000/svg';
/** Readability floors of flexible columns (with and without a width). */
const FR_COLUMN_FLOOR = 120;
const PLAIN_COLUMN_FLOOR = 60;
/** Lucide arrow glyphs (ISC, (c) Lucide Contributors): sorted up, sorted down, sortable. */
const SORT_GLYPHS: Record<string, string[]> = {
  ascending: ['m5 12 7-7 7 7', 'M12 19V5'],
  descending: ['M12 5v14', 'm19 12-7 7-7-7'],
  none: ['m21 16-4 4-4-4', 'M17 20V4', 'm3 8 4-4 4 4', 'M7 4v16'],
};

const EXPANDERS = 'button[data-expand], button[data-expand-all]';

/** A Lucide chevron-right (ISC), turned by CSS for the expanded state. */
function chevron(): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  const attributes: Record<string, string> = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
    focusable: 'false',
  };
  for (const [name, value] of Object.entries(attributes)) svg.setAttribute(name, value);
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', 'm9 18 6-6-6-6');
  svg.append(path);
  return svg;
}

interface SelectBox {
  checked: boolean;
  disabled: boolean;
  value: string;
  indeterminate?: boolean;
}

type WidthSpec = { px: number } | { fr: number } | { pct: number };

/** Parses a `data-width` value: `80px` (fixed), `2fr` or `2` (a share of the rest), `25%`. */
function parseWidth(value: string | undefined): WidthSpec | undefined {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(px|fr|%)?\s*$/.exec(value ?? '');
  if (!match) return undefined;
  const n = Number(match[1]);
  if (match[2] === 'px') return { px: n };
  if (match[2] === '%') return { pct: n };
  return { fr: n };
}
const RESIZER = '[data-und-resizer]';
/** Pixels per arrow key press on a resize handle (Shift multiplies it). */
const RESIZE_STEP = 16;
const RESIZE_STEP_LARGE = 5;
const DEFAULT_MIN_WIDTH = 48;
const DEFAULT_MAX_WIDTH = 800;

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
 * Row selection: put `<input type="checkbox" data-select-row value="id">` in
 * each row and `<input type="checkbox" data-select-all>` in the header. The
 * element keeps the header checkbox checked or indeterminate, marks selected
 * rows with `data-selected`, shows the `selection` slot (bulk actions) while
 * rows are selected and announces "N selected" in a live region.
 *
 * Expandable and tree rows: a `<button data-expand aria-expanded="false">` in
 * a row toggles the rows whose `data-parent` is that row's `id` (detail rows
 * and child rows, to any depth). Child rows carry `data-level` (2, 3, ...);
 * mark the cell to indent with `data-tree-cell`, and give leaf rows a
 * `<span data-tree-spacer>` so their text lines up. An empty button gets a
 * chevron. A `<button data-expand-all>` in the header expands or collapses
 * every row.
 *
 * Column widths: `data-width` on `<col>` elements (or header cells) takes
 * `80px`, `2fr` (or `2`) or `25%`. Cells align with `data-align="end"` or
 * `"center"`. Sortable headers get an arrow icon; selection checkboxes may be
 * `und-checkbox` elements. This stays a plain table,
 * not a treegrid: `aria-level` is not allowed on rows of a table, so the level
 * is conveyed by indentation and by each button's `aria-expanded` state.
 *
 * Column resize (`resizable`): each header cell gets a focusable handle with
 * `role="separator"`; arrow keys, Home and End resize it, and so does
 * dragging.
 *
 * @summary A styled native table with responsive overflow, sorting, selection, resizing and expandable rows.
 * @tag und-table
 *
 * @slot - A native `<table>` (with a `<caption>` or the `label` attribute).
 * @slot selection - Bulk actions, shown above the table while rows are selected.
 *
 * @csspart scroll - The scroll container (`role="region"` when named).
 * @csspart selection - The bar that holds the selected count and the `selection` slot.
 *
 * @fires {CustomEvent<TableSortDetail>} und-sort - A sortable header was activated. Cancel it to sort the data yourself; `aria-sort` and the announcement still update.
 * @fires {CustomEvent<TableSelectionDetail>} und-selection-change - The user changed the row selection.
 * @fires {CustomEvent<TableColumnResizeDetail>} und-column-resize - The user resized a column.
 * @fires {CustomEvent<TableExpandDetail>} und-expand-change - The user expanded or collapsed a row.
 * @fires {CustomEvent<{ hidden: number[] }>} und-columns-change - `setColumnHidden()` changed which columns are shown.
 *
 * @cssprop [--und-table-max-height] - Maximum block size of the scroll container (use with `sticky-header`).
 * @cssprop [--und-table-font-size] - Font size of the table.
 * @cssprop [--und-table-cell-padding-block] - Block padding of cells.
 * @cssprop [--und-table-cell-padding-inline] - Inline padding of cells.
 * @cssprop [--und-table-cell-padding-block-spacious] - Block padding of cells (spacious).
 * @cssprop [--und-table-cell-padding-inline-spacious] - Inline padding of cells (spacious).
 * @cssprop [--und-table-radius] - Corner radius of the card around the table.
 * @cssprop [--und-table-border-color] - Border of the card around the table.
 * @cssprop [--und-table-row-hover-bg] - Background of the row under the pointer (hoverable).
 * @cssprop [--und-table-group-bg] - Background of group header rows (`data-group`).
 * @cssprop [--und-table-cell-padding-block-compact] - Block padding of cells (compact).
 * @cssprop [--und-table-cell-padding-inline-compact] - Inline padding of cells (compact).
 * @cssprop [--und-table-header-bg] - Header row background.
 * @cssprop [--und-table-stripe-bg] - Background of even body rows (striped).
 * @cssprop [--und-table-selected-bg] - Background of selected rows.
 * @cssprop [--und-table-toolbar-bg] - Background of the selection bar.
 * @cssprop [--und-table-indent] - Indent per tree level.
 * @cssprop [--und-table-resizer-color] - Color of the column resize handle.
 */
export class UndTable extends UndElement {
  static override tagName = 'und-table';
  static override styles = tableStyles;

  static override properties = {
    label: {},
    density: { reflect: true },
    bare: { type: Boolean, reflect: true },
    framed: { type: Boolean, reflect: true },
    striped: { type: Boolean, reflect: true },
    hoverable: { type: Boolean, reflect: true },
    columnDividers: { type: Boolean, reflect: true, attribute: 'column-dividers' },
    stickyHeader: { type: Boolean, reflect: true, attribute: 'sticky-header' },
    stickyFirstColumn: { type: Boolean, reflect: true, attribute: 'sticky-first-column' },
    resizable: { type: Boolean, reflect: true },
    hiddenColumns: { attribute: 'hidden-columns', reflect: true },
    selectionBarHidden: { type: Boolean, reflect: true, attribute: 'selection-bar-hidden' },
    selectionMessage: { attribute: 'selection-message' },
    resizeLabel: { attribute: 'resize-label' },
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
   * Cell spacing: `compact` (4/8 px), `balanced` or `comfortable` (8/12 px, the
   * default) and `spacious` (12/16 px).
   * @attr density
   */
  declare density: TableDensity;

  /**
   * Shades every other body row.
   * @attr striped
   */
  declare striped: boolean;

  /**
   * Tints the body row under the pointer.
   * @attr hoverable
   */
  declare hoverable: boolean;

  /**
   * Draws a divider between columns.
   * @attr column-dividers
   */
  declare columnDividers: boolean;

  /**
   * Keeps the header row visible while the region scrolls vertically. Set a
   * maximum height with `--und-table-max-height`.
   * @attr sticky-header
   */
  declare stickyHeader: boolean;

  /**
   * Keeps the table without a card even when `framed` is set (the default look since 0.5).
   * @attr bare
   */
  declare bare: boolean;

  /**
   * Draws a rounded card (border, radius, surface) around the table. Off by
   * default: the table sits on its container.
   * @attr framed
   */
  declare framed: boolean;

  /**
   * Keeps the first column visible while the region scrolls horizontally.
   * @attr sticky-first-column
   */
  declare stickyFirstColumn: boolean;

  /**
   * Adds a keyboard- and pointer-operable resize handle to each header cell
   * (cells with `data-resize="false"` or a column span are skipped).
   * @attr resizable
   */
  declare resizable: boolean;

  /**
   * Zero-based indexes of columns to hide, comma separated (`1,3`). Build your own column picker with `columns` and `setColumnHidden()`; this stays headless.
   * @attr hidden-columns
   */
  declare hiddenColumns: string | undefined;

  /**
   * Hides the built-in selection bar, for a table whose bulk actions live in
   * your own toolbar. Rows still get `data-selected` and the count is still
   * announced.
   * @attr selection-bar-hidden
   */
  declare selectionBarHidden: boolean;

  /**
   * Text of the selected-count status; `{count}` is replaced.
   * @attr selection-message
   */
  declare selectionMessage: string;

  /**
   * Accessible name of a resize handle; `{column}` is replaced by the header text.
   * @attr resize-label
   */
  declare resizeLabel: string;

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
  #selected: string[] = [];
  #count = 0;
  #fixed = false;
  /** Widths set by resizing, in CSS pixels. */
  #widths = new Map<HTMLTableCellElement, number>();
  #drag: { th: HTMLTableCellElement; start: number; width: number } | undefined;
  #mutations: MutationObserver | undefined;
  #resize: ResizeObserver | undefined;

  constructor() {
    super();
    this.density = 'comfortable';
    this.bare = false;
    this.framed = false;
    this.striped = false;
    this.hoverable = false;
    this.columnDividers = false;
    this.stickyHeader = false;
    this.stickyFirstColumn = false;
    this.selectionBarHidden = false;
    this.resizable = false;
    this.selectionMessage = '{count} selected';
    this.resizeLabel = 'Resize {column} column';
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
    this.addEventListener('change', this.#onChange);
    this.addEventListener('keydown', this.#onKeydown);
    this.addEventListener('pointerdown', this.#onPointerDown);
    this.addEventListener('pointermove', this.#onPointerMove);
    this.addEventListener('pointerup', this.#onPointerEnd);
    this.addEventListener('pointercancel', this.#onPointerEnd);
    this.#mutations ??= new MutationObserver(() => {
      this.#syncFeatures();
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
    this.removeEventListener('change', this.#onChange);
    this.removeEventListener('keydown', this.#onKeydown);
    this.removeEventListener('pointerdown', this.#onPointerDown);
    this.removeEventListener('pointermove', this.#onPointerMove);
    this.removeEventListener('pointerup', this.#onPointerEnd);
    this.removeEventListener('pointercancel', this.#onPointerEnd);
    this.#mutations?.disconnect();
    this.#resize?.disconnect();
  }

  protected override firstUpdated(): void {
    this.#observeTable();
  }

  protected override updated(): void {
    this.#syncFeatures();
  }

  get #hidden(): Set<number> {
    return new Set(
      (this.hiddenColumns ?? '')
        .split(',')
        .map((part) => Number.parseInt(part, 10))
        .filter((n) => Number.isInteger(n) && n >= 0),
    );
  }

  /** The columns with their header text and visibility, for a column picker. */
  get columns(): TableColumnInfo[] {
    const head = this.table?.tHead?.rows[0];
    if (!head) return [];
    const hidden = this.#hidden;
    return [...head.cells].map((cell, index) => ({
      index,
      label: cell.textContent?.trim() ?? '',
      hidden: hidden.has(index),
    }));
  }

  /** Shows or hides a column (by zero-based index) and fires `und-columns-change`. */
  setColumnHidden(index: number, hidden: boolean): void {
    const next = this.#hidden;
    if (hidden) next.add(index);
    else next.delete(index);
    const list = [...next].sort((a, b) => a - b);
    this.hiddenColumns = list.join(',') || undefined;
    this.emit<{ hidden: number[] }>('und-columns-change', { hidden: list });
  }

  /** Hides the listed columns with CSSOM (never a style string), and shows the rest. */
  #syncColumns(): void {
    const table = this.table;
    if (!table) return;
    const hidden = this.#hidden;
    for (const row of table.rows) {
      for (const cell of row.cells) {
        const off = hidden.has(cell.cellIndex);
        if (off) cell.style.display = 'none';
        else if (cell.style.display === 'none') cell.style.removeProperty('display');
      }
    }
  }

  /** Re-applies selection, expanded rows, sort icons, widths and resize handles to the table. */
  #syncFeatures(): void {
    if (isServer || !this.table) return;
    this.#syncRows();
    this.#syncColumns();
    this.#syncSelection();
    this.#syncSortIcons();
    this.#syncExpanders();
    this.#syncWidths();
    this.#syncHandles();
  }

  /** Draws a chevron in each empty disclosure button (`data-expand`, `data-expand-all`). */
  #syncExpanders(): void {
    for (const button of this.querySelectorAll<HTMLElement>(EXPANDERS)) {
      if (button.querySelector('svg')) continue;
      if (button.textContent?.trim()) continue;
      button.append(chevron());
    }
    const all = this.querySelector<HTMLElement>('button[data-expand-all]');
    if (all) {
      const toggles = [...this.querySelectorAll<HTMLElement>('button[data-expand]')];
      const open =
        toggles.length > 0 && toggles.every((t) => t.getAttribute('aria-expanded') === 'true');
      if (all.getAttribute('aria-expanded') !== String(open))
        all.setAttribute('aria-expanded', String(open));
    }
  }

  /** Expands every row when any is collapsed, otherwise collapses them all. */
  #toggleAll(): void {
    const toggles = [...this.querySelectorAll<HTMLElement>('button[data-expand]')];
    const open = !toggles.every((t) => t.getAttribute('aria-expanded') === 'true');
    for (const toggle of toggles) toggle.setAttribute('aria-expanded', String(open));
    this.#syncRows();
    this.#syncExpanders();
    for (const toggle of toggles) {
      this.emit<TableExpandDetail>('und-expand-change', {
        id: toggle.closest('tr')?.id ?? '',
        expanded: open,
      });
    }
  }

  /**
   * Gives each sortable header button an arrow: up or down on the sorted
   * column, a muted up-down pair on the others. Built with DOM APIs (no HTML
   * strings) and hidden from assistive technology (`aria-sort` says it).
   */
  #syncSortIcons(): void {
    const head = this.table?.tHead;
    if (!head) return;
    for (const th of head.querySelectorAll<HTMLTableCellElement>(':scope > tr > th[aria-sort]')) {
      const button = th.querySelector<HTMLButtonElement>(':scope > button');
      if (!button) continue;
      const state = th.getAttribute('aria-sort') ?? 'none';
      const key = state === 'ascending' || state === 'descending' ? state : 'none';
      let icon = button.querySelector<HTMLElement>(`:scope > ${SORT_ICON}`);
      if (icon?.dataset.undSortIcon === key) continue;
      if (!icon) {
        icon = document.createElement('span');
        icon.setAttribute('aria-hidden', 'true');
        button.append(icon);
      }
      icon.dataset.undSortIcon = key;
      const svg = document.createElementNS(SVG_NS, 'svg');
      const attributes: Record<string, string> = {
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': '2',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        focusable: 'false',
      };
      for (const [name, value] of Object.entries(attributes)) svg.setAttribute(name, value);
      for (const d of SORT_GLYPHS[key] ?? []) {
        const path = document.createElementNS(SVG_NS, 'path');
        path.setAttribute('d', d);
        svg.append(path);
      }
      icon.replaceChildren(svg);
    }
  }

  /**
   * Column widths from `data-width` on `<col>` elements (or on the last
   * header row's cells): `80px` is fixed, `2fr`
   * (or `2`) is a share of the table, `25%` a percentage. Columns without one
   * take `1fr`. Shares become percentages of a fixed table layout, so the
   * table fills its container and the fixed columns keep their size.
   * The table never gets narrower than its column floors (120px
   * for an `fr` column, 60px for a column without a width, pixel columns at
   * their size): below that the scroll container scrolls sideways instead of
   * squeezing the cells. Resizing takes over once the user drags a column.
   */
  #syncWidths(): void {
    const table = this.table;
    if (!table || this.#fixed) return;
    const head = table.tHead?.rows.item(table.tHead.rows.length - 1);
    const cols = [...table.querySelectorAll<HTMLElement>(':scope > colgroup > col')];
    const targets: HTMLElement[] = cols.length ? cols : [...(head?.cells ?? [])];
    const specs = targets.map((el) => parseWidth(el.dataset.width));
    if (!specs.some(Boolean)) return;
    const hidden = this.#hidden;
    let shares = 0;
    let pixels = 0;
    let flexFloor = 0;
    specs.forEach((spec, index) => {
      if (hidden.has(index)) return;
      if (spec && 'px' in spec) pixels += spec.px;
      if (!spec || 'fr' in spec) shares += spec ? spec.fr : 1;
    });
    specs.forEach((spec, index) => {
      if (hidden.has(index) || !shares || (spec && !('fr' in spec))) return;
      const share = spec ? spec.fr : 1;
      const floor = spec ? FR_COLUMN_FLOOR : PLAIN_COLUMN_FLOOR;
      if (share > 0) flexFloor = Math.max(flexFloor, (floor * shares) / share);
    });
    const minWidth = `${Math.round(pixels + flexFloor)}px`;
    if (table.style.minInlineSize !== minWidth) table.style.minInlineSize = minWidth;
    specs.forEach((spec, index) => {
      const el = targets[index];
      if (!el) return;
      let value: string;
      if (hidden.has(index)) value = '0px';
      else if (spec && 'px' in spec) value = `${spec.px}px`;
      else if (spec && 'pct' in spec) value = `${spec.pct}%`;
      else value = `${(((spec?.fr ?? 1) / shares) * 100).toFixed(4)}%`;
      if (el.style.inlineSize !== value) el.style.inlineSize = value;
    });
    if (table.style.tableLayout !== 'fixed') table.style.tableLayout = 'fixed';
  }

  /** The selected row values, in document order. */
  get selectedValues(): string[] {
    return [...this.#selected];
  }

  /** Unchecks every row and the select-all checkbox. */
  clearSelection(): void {
    for (const box of this.querySelectorAll<Element & SelectBox>(`${SELECT_ROW}, ${SELECT_ALL}`)) {
      box.checked = false;
    }
    this.#syncSelection();
  }

  #syncSelection(): void {
    const boxes = [...this.querySelectorAll<Element & SelectBox>(SELECT_ROW)];
    const checked = boxes.filter((box) => box.checked);
    const enabled = boxes.filter((box) => !box.disabled);
    for (const box of boxes) box.closest('tr')?.toggleAttribute('data-selected', box.checked);
    for (const all of this.querySelectorAll<Element & SelectBox>(SELECT_ALL)) {
      const full = enabled.length > 0 && enabled.every((box) => box.checked);
      const mixed = checked.length > 0 && !full;
      if (all.checked !== full) all.checked = full;
      if (all.indeterminate !== mixed) all.indeterminate = mixed;
    }
    const values = checked.map((box) => box.value);
    const changed = values.join('\u0000') !== this.#selected.join('\u0000');
    this.#selected = values;
    if (checked.length !== this.#count || changed) {
      this.#count = checked.length;
      this.requestUpdate();
    }
  }

  #onChange = (event: Event): void => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    // The native box itself, or the und-checkbox that wraps it.
    if (target.closest(SELECT_ALL)) {
      const on = target.checked;
      for (const box of this.querySelectorAll<Element & SelectBox>(SELECT_ROW)) {
        if (!box.disabled) box.checked = on;
      }
    } else if (!target.closest(SELECT_ROW)) {
      return;
    }
    this.#syncSelection();
    this.emit<TableSelectionDetail>('und-selection-change', {
      count: this.#count,
      values: this.selectedValues,
    });
  };

  /** Shows a row only while every ancestor row (by `data-parent`) is expanded. */
  #syncRows(): void {
    const rows = [
      ...(this.table?.querySelectorAll<HTMLTableRowElement>(':scope > tbody > tr') ?? []),
    ];
    if (!rows.some((row) => row.hasAttribute('data-parent'))) return;
    const byId = new Map(rows.filter((row) => row.id).map((row) => [row.id, row]));
    const open = (row: HTMLTableRowElement, depth = 0): boolean => {
      const toggle = row.querySelector('button[data-expand]');
      if (toggle && toggle.getAttribute('aria-expanded') !== 'true') return false;
      const parent = byId.get(row.getAttribute('data-parent') ?? '');
      return !parent || depth > rows.length || open(parent, depth + 1);
    };
    for (const row of rows) {
      const parent = byId.get(row.getAttribute('data-parent') ?? '');
      if (parent) {
        const hidden = !open(parent);
        if (row.hidden !== hidden) row.hidden = hidden;
      }
    }
  }

  #toggleRow(button: HTMLElement): void {
    const expanded = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(expanded));
    this.#syncRows();
    this.emit<TableExpandDetail>('und-expand-change', {
      id: button.closest('tr')?.id ?? '',
      expanded,
    });
  }

  /** Header cells that can be resized: one-column cells of the last header row. */
  #resizableCells(): HTMLTableCellElement[] {
    const head = this.table?.tHead;
    const row = head?.rows.item(head.rows.length - 1);
    return [...(row?.cells ?? [])].filter(
      (cell) => cell.localName === 'th' && cell.colSpan === 1 && cell.dataset.resize !== 'false',
    );
  }

  #syncHandles(): void {
    const cells = this.resizable ? this.#resizableCells() : [];
    for (const handle of this.querySelectorAll(RESIZER)) {
      if (!cells.includes(handle.parentElement as HTMLTableCellElement)) handle.remove();
    }
    for (const th of cells) {
      let handle = th.querySelector<HTMLElement>(`:scope > ${RESIZER}`);
      if (!handle) {
        handle = document.createElement('span');
        handle.setAttribute('data-und-resizer', '');
        handle.setAttribute('role', 'separator');
        handle.setAttribute('aria-orientation', 'vertical');
        handle.tabIndex = 0;
        th.append(handle);
      }
      const label = this.resizeLabel.replace('{column}', this.#headerText(th));
      if (handle.getAttribute('aria-label') !== label) handle.setAttribute('aria-label', label);
      this.#syncHandleValue(th, handle, th.getBoundingClientRect().width);
    }
  }

  #headerText(th: HTMLTableCellElement): string {
    let text = '';
    for (const node of th.childNodes) {
      if (!(node instanceof HTMLElement && node.matches(RESIZER))) text += node.textContent ?? '';
    }
    return text.trim();
  }

  #limits(th: HTMLTableCellElement): [number, number] {
    const min = Number(th.dataset.minWidth);
    const max = Number(th.dataset.maxWidth);
    return [min > 0 ? min : DEFAULT_MIN_WIDTH, max > 0 ? max : DEFAULT_MAX_WIDTH];
  }

  #syncHandleValue(th: HTMLTableCellElement, handle: HTMLElement, width: number): void {
    const [min, max] = this.#limits(th);
    const values = {
      'aria-valuemin': min,
      'aria-valuemax': max,
      'aria-valuenow': Math.round(width),
    };
    for (const [name, value] of Object.entries(values)) {
      if (handle.getAttribute(name) !== String(value)) handle.setAttribute(name, String(value));
    }
  }

  /** Freezes every column at its current width so one column can change alone. */
  #fixLayout(): void {
    const table = this.table;
    if (!table || this.#fixed) return;
    this.#fixed = true;
    for (const th of this.#resizableCells()) {
      const width = th.getBoundingClientRect().width;
      th.style.inlineSize = `${width}px`;
      this.#widths.set(th, width);
    }
    table.style.tableLayout = 'fixed';
    this.#fitTable();
  }

  /** The table is exactly as wide as its columns, so no column gets the slack. */
  #fitTable(): void {
    let total = 0;
    for (const width of this.#widths.values()) total += width;
    if (this.table) this.table.style.inlineSize = `${total}px`;
  }

  /**
   * Sets the width of a column (zero-based index among the resizable header
   * cells), clamped to its `data-min-width` / `data-max-width`. Use it to
   * offer a resize control that does not need dragging.
   */
  resizeColumn(column: number, width: number, notify = false): void {
    const th = this.#resizableCells()[column];
    if (!th) return;
    this.#fixLayout();
    const [min, max] = this.#limits(th);
    const next = Math.min(max, Math.max(min, Math.round(width)));
    th.style.inlineSize = `${next}px`;
    this.#widths.set(th, next);
    this.#fitTable();
    const handle = th.querySelector<HTMLElement>(RESIZER);
    if (handle) this.#syncHandleValue(th, handle, next);
    if (notify) this.emit<TableColumnResizeDetail>('und-column-resize', { column, width: next });
  }

  #resizerOf(event: Event): { th: HTMLTableCellElement; handle: HTMLElement } | undefined {
    const target = event.target;
    const handle = target instanceof Element ? target.closest<HTMLElement>(RESIZER) : null;
    const th = handle?.parentElement;
    return handle && th instanceof HTMLTableCellElement ? { th, handle } : undefined;
  }

  #onKeydown = (event: KeyboardEvent): void => {
    const found = this.#resizerOf(event);
    if (!found) return;
    const { th } = found;
    const [min, max] = this.#limits(th);
    const width = th.getBoundingClientRect().width;
    const rtl = this.#locale.dir === 'rtl';
    const step = RESIZE_STEP * (event.shiftKey ? RESIZE_STEP_LARGE : 1);
    let next: number;
    switch (event.key) {
      case 'ArrowRight':
        next = width + (rtl ? -step : step);
        break;
      case 'ArrowLeft':
        next = width + (rtl ? step : -step);
        break;
      case 'Home':
        next = min;
        break;
      case 'End':
        next = max;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.resizeColumn(this.#resizableCells().indexOf(th), next, true);
  };

  #onPointerDown = (event: PointerEvent): void => {
    const found = this.#resizerOf(event);
    if (!found || event.button !== 0) return;
    event.preventDefault();
    this.#fixLayout();
    found.handle.focus();
    try {
      found.handle.setPointerCapture(event.pointerId);
    } catch {
      // Not an active pointer (synthetic events); moves still reach this element.
    }
    this.#drag = {
      th: found.th,
      start: event.clientX,
      width: found.th.getBoundingClientRect().width,
    };
    found.handle.toggleAttribute('data-dragging', true);
  };

  #onPointerMove = (event: PointerEvent): void => {
    const drag = this.#drag;
    if (!drag) return;
    const delta = (event.clientX - drag.start) * (this.#locale.dir === 'rtl' ? -1 : 1);
    this.resizeColumn(this.#resizableCells().indexOf(drag.th), drag.width + delta, true);
  };

  #onPointerEnd = (): void => {
    this.#drag = undefined;
    for (const handle of this.querySelectorAll(RESIZER)) handle.removeAttribute('data-dragging');
  };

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
    if (!table || !(target instanceof Element)) return;
    const expander = target.closest<HTMLElement>('button[data-expand]');
    if (expander) {
      this.#toggleRow(expander);
      this.#syncExpanders();
      return;
    }
    if (target.closest('button[data-expand-all]')) {
      this.#toggleAll();
      return;
    }
    if (!table.tHead) return;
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
    this.#syncSortIcons();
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
    for (const body of table.tBodies) {
      // Rows with data-parent (detail and child rows) travel with their parent.
      const groups: { row: HTMLTableRowElement; index: number; value: string; rest: Element[] }[] =
        [];
      for (const row of body.rows) {
        const group = groups.at(-1);
        if (row.hasAttribute('data-parent') && group) group.rest.push(row);
        else
          groups.push({
            row,
            index: groups.length,
            value: sortValue(cellAt(row, column)),
            rest: [],
          });
      }
      groups.sort((a, b) => sign * compareValues(a.value, b.value, collator) || a.index - b.index);
      body.append(...groups.flatMap(({ row, rest }) => [row, ...rest]));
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
    const status = this.#count ? this.selectionMessage.replace('{count}', String(this.#count)) : '';
    return html`<div role="status" class="visually-hidden">${status}</div>
      <div part="selection" class="selection" ?hidden=${!this.#count || this.selectionBarHidden}>
        <span class="selection-count" aria-hidden="true">${status}</span>
        <slot name="selection"></slot>
      </div>
      <div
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
