// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/snap-paging.js';
import type { UndSnapPaging as UndSnapPagingElement } from '@und-ui/core';

/** A scrolling row that moves one view or one item per flick. */
@Component({
  selector: 'und-snap-paging',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSnapPaging {
  readonly #el: UndSnapPagingElement = inject<ElementRef<UndSnapPagingElement>>(ElementRef).nativeElement;

  /** What one flick moves: `view` lands on the item start nearest one viewport on; `item` moves one item. */
  @Input()
  set pages(value: UndSnapPagingElement['pages']) {
    this.#el.pages = value;
  }
  get pages(): UndSnapPagingElement['pages'] {
    return this.#el.pages;
  }

  /** Accessible name of the scrolling row. */
  @Input()
  set label(value: UndSnapPagingElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSnapPagingElement['label'] {
    return this.#el.label;
  }

  /** The settled page changed. */
  @Output() readonly undPageChange = new EventEmitter<CustomEvent<{ page: number; pages: number }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-page-change', (event) =>
      zone.run(() => this.undPageChange.emit(event as CustomEvent<{ page: number; pages: number }>)),
    );
  }
}
