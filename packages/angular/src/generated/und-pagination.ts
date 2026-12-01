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

  /** Before the page changes. Cancelable: call `preventDefault()` to handle navigation yourself. */
  @Output() readonly undPageChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-page-change', (event) =>
      zone.run(() => this.undPageChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
