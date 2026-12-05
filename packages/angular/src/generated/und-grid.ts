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

  /** Minimum column width of the responsive grid: `xs`, `sm`, `md` (default), `lg`, `xl`, or a number of pixels such as `240` (the Astryx `minWidth`). */
  @Input()
  set min(value: UndGridElement['min']) {
    this.#el.min = value;
  }
  get min(): UndGridElement['min'] {
    return this.#el.min;
  }

  /** Gap between cells, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `4`. */
  @Input()
  set gap(value: UndGridElement['gap']) {
    this.#el.gap = value;
  }
  get gap(): UndGridElement['gap'] {
    return this.#el.gap;
  }

  /** Gap between rows, a space step. Wins over `gap` for rows. */
  @Input()
  set rowGap(value: UndGridElement['rowGap']) {
    this.#el.rowGap = value;
  }
  get rowGap(): UndGridElement['rowGap'] {
    return this.#el.rowGap;
  }

  /** Gap between columns, a space step. Wins over `gap` for columns. */
  @Input()
  set columnGap(value: UndGridElement['columnGap']) {
    this.#el.columnGap = value;
  }
  get columnGap(): UndGridElement['columnGap'] {
    return this.#el.columnGap;
  }

  /** Cross-axis alignment of the items. */
  @Input()
  set alignItems(value: UndGridElement['alignItems']) {
    this.#el.alignItems = value;
  }
  get alignItems(): UndGridElement['alignItems'] {
    return this.#el.alignItems;
  }

  /** Inline-axis alignment of the items in their cells (the Astryx `justify`). */
  @Input()
  set justifyItems(value: UndGridElement['justifyItems']) {
    this.#el.justifyItems = value;
  }
  get justifyItems(): UndGridElement['justifyItems'] {
    return this.#el.justifyItems;
  }

  /** Back-fills holes left by wide items (visual order may differ from DOM order). */
  @Input({ transform: booleanAttribute })
  set dense(value: boolean) {
    this.#el.dense = value;
  }
  get dense(): UndGridElement['dense'] {
    return this.#el.dense;
  }

  /** Caps the number of responsive columns (1 to 12). The columns that are present still fill the row, so a single column on a phone is full width. Ignored when `columns` is set. */
  @Input()
  set maxColumns(value: UndGridElement['maxColumns']) {
    this.#el.maxColumns = value;
  }
  get maxColumns(): UndGridElement['maxColumns'] {
    return this.#el.maxColumns;
  }

  /** Responsive tracks: `fit` (default) stretches the items to fill the row, `fill` keeps empty tracks so every column has the same width. */
  @Input()
  set repeat(value: UndGridElement['repeat']) {
    this.#el.repeat = value;
  }
  get repeat(): UndGridElement['repeat'] {
    return this.#el.repeat;
  }

  /** Height of every implicit row in pixels (`grid-auto-rows`), for masonry-like layouts with `und-grid-item row-span`. */
  @Input()
  set rowHeight(value: UndGridElement['rowHeight']) {
    this.#el.rowHeight = value;
  }
  get rowHeight(): UndGridElement['rowHeight'] {
    return this.#el.rowHeight;
  }
}
