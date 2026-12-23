// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/table.js';
import type { UndTable as UndTableElement } from '@und-ui/core';

/** A styled native table with responsive overflow, sorting, selection, resizing and expandable rows. */
@Component({
  selector: 'und-table',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTable {
  readonly #el: UndTableElement = inject<ElementRef<UndTableElement>>(ElementRef).nativeElement;

  /** Accessible name of the scroll region. Defaults to the caption text. */
  @Input()
  set label(value: UndTableElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTableElement['label'] {
    return this.#el.label;
  }

  /** Cell spacing: `compact` (4/8 px), `balanced` or `comfortable` (8/12 px, the default) and `spacious` (12/16 px). */
  @Input()
  set density(value: UndTableElement['density']) {
    this.#el.density = value;
  }
  get density(): UndTableElement['density'] {
    return this.#el.density;
  }

  /** Shades every other body row. */
  @Input({ transform: booleanAttribute })
  set striped(value: boolean) {
    this.#el.striped = value;
  }
  get striped(): UndTableElement['striped'] {
    return this.#el.striped;
  }

  /** Tints the body row under the pointer. */
  @Input({ transform: booleanAttribute })
  set hoverable(value: boolean) {
    this.#el.hoverable = value;
  }
  get hoverable(): UndTableElement['hoverable'] {
    return this.#el.hoverable;
  }

  /** Draws a divider between columns. */
  @Input({ transform: booleanAttribute })
  set columnDividers(value: boolean) {
    this.#el.columnDividers = value;
  }
  get columnDividers(): UndTableElement['columnDividers'] {
    return this.#el.columnDividers;
  }

  /** Keeps the header row visible while the region scrolls vertically. Set a maximum height with `--und-table-max-height`. */
  @Input({ transform: booleanAttribute })
  set stickyHeader(value: boolean) {
    this.#el.stickyHeader = value;
  }
  get stickyHeader(): UndTableElement['stickyHeader'] {
    return this.#el.stickyHeader;
  }

  /** Keeps the table without a card even when `framed` is set (the default look since 0.5). */
  @Input({ transform: booleanAttribute })
  set bare(value: boolean) {
    this.#el.bare = value;
  }
  get bare(): UndTableElement['bare'] {
    return this.#el.bare;
  }

  /** Draws a rounded card (border, radius, surface) around the table. Off by default: the table sits on its container. */
  @Input({ transform: booleanAttribute })
  set framed(value: boolean) {
    this.#el.framed = value;
  }
  get framed(): UndTableElement['framed'] {
    return this.#el.framed;
  }

  /** Keeps the first column visible while the region scrolls horizontally. */
  @Input({ transform: booleanAttribute })
  set stickyFirstColumn(value: boolean) {
    this.#el.stickyFirstColumn = value;
  }
  get stickyFirstColumn(): UndTableElement['stickyFirstColumn'] {
    return this.#el.stickyFirstColumn;
  }

  /** Adds a keyboard- and pointer-operable resize handle to each header cell (cells with `data-resize="false"` or a column span are skipped). */
  @Input({ transform: booleanAttribute })
  set resizable(value: boolean) {
    this.#el.resizable = value;
  }
  get resizable(): UndTableElement['resizable'] {
    return this.#el.resizable;
  }

  /** Zero-based indexes of columns to hide, comma separated (`1,3`). Build your own column picker with `columns` and `setColumnHidden()`; this stays headless. */
  @Input()
  set hiddenColumns(value: UndTableElement['hiddenColumns']) {
    this.#el.hiddenColumns = value;
  }
  get hiddenColumns(): UndTableElement['hiddenColumns'] {
    return this.#el.hiddenColumns;
  }

  /** Hides the built-in selection bar, for a table whose bulk actions live in your own toolbar. Rows still get `data-selected` and the count is still announced. */
  @Input({ transform: booleanAttribute })
  set selectionBarHidden(value: boolean) {
    this.#el.selectionBarHidden = value;
  }
  get selectionBarHidden(): UndTableElement['selectionBarHidden'] {
    return this.#el.selectionBarHidden;
  }

  /** Text of the selected-count status; `{count}` is replaced. */
  @Input()
  set selectionMessage(value: UndTableElement['selectionMessage']) {
    this.#el.selectionMessage = value;
  }
  get selectionMessage(): UndTableElement['selectionMessage'] {
    return this.#el.selectionMessage;
  }

  /** Accessible name of a resize handle; `{column}` is replaced by the header text. */
  @Input()
  set resizeLabel(value: UndTableElement['resizeLabel']) {
    this.#el.resizeLabel = value;
  }
  get resizeLabel(): UndTableElement['resizeLabel'] {
    return this.#el.resizeLabel;
  }

  /** Announcement after sorting; `{column}` and `{direction}` are replaced. */
  @Input()
  set sortMessage(value: UndTableElement['sortMessage']) {
    this.#el.sortMessage = value;
  }
  get sortMessage(): UndTableElement['sortMessage'] {
    return this.#el.sortMessage;
  }

  /** Word used for `{direction}` when sorting ascending. */
  @Input()
  set ascendingLabel(value: UndTableElement['ascendingLabel']) {
    this.#el.ascendingLabel = value;
  }
  get ascendingLabel(): UndTableElement['ascendingLabel'] {
    return this.#el.ascendingLabel;
  }

  /** Word used for `{direction}` when sorting descending. */
  @Input()
  set descendingLabel(value: UndTableElement['descendingLabel']) {
    this.#el.descendingLabel = value;
  }
  get descendingLabel(): UndTableElement['descendingLabel'] {
    return this.#el.descendingLabel;
  }

  /** A sortable header was activated. Cancel it to sort the data yourself; `aria-sort` and the announcement still update. */
  @Output() readonly undSort = new EventEmitter<CustomEvent<unknown>>();
  /** The user changed the row selection. */
  @Output() readonly undSelectionChange = new EventEmitter<CustomEvent<unknown>>();
  /** The user resized a column. */
  @Output() readonly undColumnResize = new EventEmitter<CustomEvent<unknown>>();
  /** The user expanded or collapsed a row. */
  @Output() readonly undExpandChange = new EventEmitter<CustomEvent<unknown>>();
  /** `setColumnHidden()` changed which columns are shown. */
  @Output() readonly undColumnsChange = new EventEmitter<CustomEvent<{ hidden: number[] }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-sort', (event) =>
      zone.run(() => this.undSort.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-selection-change', (event) =>
      zone.run(() => this.undSelectionChange.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-column-resize', (event) =>
      zone.run(() => this.undColumnResize.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-expand-change', (event) =>
      zone.run(() => this.undExpandChange.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-columns-change', (event) =>
      zone.run(() => this.undColumnsChange.emit(event as CustomEvent<{ hidden: number[] }>)),
    );
  }
}
