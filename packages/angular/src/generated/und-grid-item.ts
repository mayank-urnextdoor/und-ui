// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/grid-item.js';
import type { UndGridItem as UndGridItemElement } from '@und-ui/core';

/** A grid cell with column and row span control. */
@Component({
  selector: 'und-grid-item',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndGridItem {
  readonly #el: UndGridItemElement = inject<ElementRef<UndGridItemElement>>(ElementRef).nativeElement;

  /** Columns to span (1 to 12), or `full` for the whole row. */
  @Input()
  set span(value: UndGridItemElement['span']) {
    this.#el.span = value;
  }
  get span(): UndGridItemElement['span'] {
    return this.#el.span;
  }

  /** Rows to span (1 to 6). */
  @Input()
  set rowSpan(value: UndGridItemElement['rowSpan']) {
    this.#el.rowSpan = value;
  }
  get rowSpan(): UndGridItemElement['rowSpan'] {
    return this.#el.rowSpan;
  }
}
