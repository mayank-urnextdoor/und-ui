// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/grid.js';
import type { UndGrid as UndGridElement } from '@und-ui/core';

/** A responsive grid with a minimum column width or a fixed column count. */
@Component({
  selector: 'und-grid',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndGrid {
  readonly #el: UndGridElement = inject<ElementRef<UndGridElement>>(ElementRef).nativeElement;

  /** A fixed number of equal columns (1 to 12). Unset: columns adapt to `min`. */
  @Input()
  set columns(value: UndGridElement['columns']) {
    this.#el.columns = value;
  }
  get columns(): UndGridElement['columns'] {
    return this.#el.columns;
  }

  /** Minimum column width of the responsive grid: `xs`, `sm`, `md` (default), `lg`, `xl`. */
  @Input()
  set min(value: UndGridElement['min']) {
    this.#el.min = value;
  }
  get min(): UndGridElement['min'] {
    return this.#el.min;
  }

  /** Gap between cells, a space token step (`0` to `32`). */
  @Input()
  set gap(value: UndGridElement['gap']) {
    this.#el.gap = value;
  }
  get gap(): UndGridElement['gap'] {
    return this.#el.gap;
  }

  /** Cross-axis alignment of the items. */
  @Input()
  set alignItems(value: UndGridElement['alignItems']) {
    this.#el.alignItems = value;
  }
  get alignItems(): UndGridElement['alignItems'] {
    return this.#el.alignItems;
  }

  /** Back-fills holes left by wide items (visual order may differ from DOM order). */
  @Input({ transform: booleanAttribute })
  set dense(value: boolean) {
    this.#el.dense = value;
  }
  get dense(): UndGridElement['dense'] {
    return this.#el.dense;
  }
}
