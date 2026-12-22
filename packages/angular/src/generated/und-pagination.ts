// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/pagination.js';
import type { UndPagination as UndPaginationElement } from '@und-ui/core';

/** Moves between the pages of a long list. */
@Component({
  selector: 'und-pagination',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndPagination {
  readonly #el: UndPaginationElement = inject<ElementRef<UndPaginationElement>>(ElementRef).nativeElement;

  /** The current page (1-based). */
  @Input()
  set page(value: UndPaginationElement['page']) {
    this.#el.page = value;
  }
  get page(): UndPaginationElement['page'] {
    return this.#el.page;
  }

  /** Number of pages. */
  @Input()
  set total(value: UndPaginationElement['total']) {
    this.#el.total = value;
  }
  get total(): UndPaginationElement['total'] {
    return this.#el.total;
  }

  /** Pages shown on each side of the current page. */
  @Input()
  set siblings(value: UndPaginationElement['siblings']) {
    this.#el.siblings = value;
  }
  get siblings(): UndPaginationElement['siblings'] {
    return this.#el.siblings;
  }

  /** Pages always shown at the start and the end. */
  @Input()
  set boundaries(value: UndPaginationElement['boundaries']) {
    this.#el.boundaries = value;
  }
  get boundaries(): UndPaginationElement['boundaries'] {
    return this.#el.boundaries;
  }

  /** URL pattern for page links; `{page}` is replaced by the page number (for example `?page={page}`). Without it, pages are buttons. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`). */
  @Input()
  set hrefTemplate(value: UndPaginationElement['hrefTemplate']) {
    this.#el.hrefTemplate = value;
  }
  get hrefTemplate(): UndPaginationElement['hrefTemplate'] {
    return this.#el.hrefTemplate;
  }

  /** Accessible name of the navigation landmark (localise it). */
  @Input()
  set label(value: UndPaginationElement['label']) {
    this.#el.label = value;
  }
  get label(): UndPaginationElement['label'] {
    return this.#el.label;
  }

  /** Accessible name of the previous-page control (localise it). */
  @Input()
  set previousLabel(value: UndPaginationElement['previousLabel']) {
    this.#el.previousLabel = value;
  }
  get previousLabel(): UndPaginationElement['previousLabel'] {
    return this.#el.previousLabel;
  }

  /** Accessible name of the next-page control (localise it). */
  @Input()
  set nextLabel(value: UndPaginationElement['nextLabel']) {
    this.#el.nextLabel = value;
  }
  get nextLabel(): UndPaginationElement['nextLabel'] {
    return this.#el.nextLabel;
  }

  /** Accessible name of each page; `{page}` is replaced by the formatted number. */
  @Input()
  set pageLabel(value: UndPaginationElement['pageLabel']) {
    this.#el.pageLabel = value;
  }
  get pageLabel(): UndPaginationElement['pageLabel'] {
    return this.#el.pageLabel;
  }

  /** What sits between the previous and next controls: numbered `pages` (default), a row of `dots` (one per page), `compact` text such as "Page 5 of 10", or `count` text such as "21–40 of 200" (needs `page-size` and `item-count`). */
  @Input()
  set variant(value: UndPaginationElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndPaginationElement['variant'] {
    return this.#el.variant;
  }

  /** Items per page, for the `count` variant. */
  @Input()
  set pageSize(value: UndPaginationElement['pageSize']) {
    this.#el.pageSize = value;
  }
  get pageSize(): UndPaginationElement['pageSize'] {
    return this.#el.pageSize;
  }

  /** Comma-separated page sizes (`10,25,50`). Shows a page-size select; choosing a size fires `und-page-size-change` and resets to page 1. */
  @Input()
  set pageSizeOptions(value: UndPaginationElement['pageSizeOptions']) {
    this.#el.pageSizeOptions = value;
  }
  get pageSizeOptions(): UndPaginationElement['pageSizeOptions'] {
    return this.#el.pageSizeOptions;
  }

  /** Control size: `md` (default) or `sm`. */
  @Input()
  set size(value: UndPaginationElement['size']) {
    this.#el.size = value;
  }
  get size(): UndPaginationElement['size'] {
    return this.#el.size;
  }

  /** Accessible name of the page-size select. */
  @Input()
  set pageSizeLabel(value: UndPaginationElement['pageSizeLabel']) {
    this.#el.pageSizeLabel = value;
  }
  get pageSizeLabel(): UndPaginationElement['pageSizeLabel'] {
    return this.#el.pageSizeLabel;
  }

  /** Total items, for the `count` variant. */
  @Input()
  set itemCount(value: UndPaginationElement['itemCount']) {
    this.#el.itemCount = value;
  }
  get itemCount(): UndPaginationElement['itemCount'] {
    return this.#el.itemCount;
  }

  /** Text of the `compact` variant; `{page}` and `{total}` are replaced. */
  @Input()
  set compactLabel(value: UndPaginationElement['compactLabel']) {
    this.#el.compactLabel = value;
  }
  get compactLabel(): UndPaginationElement['compactLabel'] {
    return this.#el.compactLabel;
  }

  /** Text of the `count` variant; `{start}`, `{end}` and `{count}` are replaced. */
  @Input()
  set countLabel(value: UndPaginationElement['countLabel']) {
    this.#el.countLabel = value;
  }
  get countLabel(): UndPaginationElement['countLabel'] {
    return this.#el.countLabel;
  }

  /** Before the page changes. Cancelable: call `preventDefault()` to handle navigation yourself. */
  @Output() readonly undPageChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-page-change', (event) =>
      zone.run(() => this.undPageChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
