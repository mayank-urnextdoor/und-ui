// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/stack.js';
import type { UndStack as UndStackElement } from '@und-ui/core';

/** Stacks children in a row or column with a consistent gap. */
@Component({
  selector: 'und-stack',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndStack {
  readonly #el: UndStackElement = inject<ElementRef<UndStackElement>>(ElementRef).nativeElement;

  /** Main axis: `column` (vertical) or `row` (horizontal). */
  @Input()
  set direction(value: UndStackElement['direction']) {
    this.#el.direction = value;
  }
  get direction(): UndStackElement['direction'] {
    return this.#el.direction;
  }

  /** Gap between items, a space token step (`0` to `32`, for example `4`). */
  @Input()
  set gap(value: UndStackElement['gap']) {
    this.#el.gap = value;
  }
  get gap(): UndStackElement['gap'] {
    return this.#el.gap;
  }

  /** Cross-axis alignment. */
  @Input()
  set alignItems(value: UndStackElement['alignItems']) {
    this.#el.alignItems = value;
  }
  get alignItems(): UndStackElement['alignItems'] {
    return this.#el.alignItems;
  }

  /** Main-axis distribution. */
  @Input()
  set justifyContent(value: UndStackElement['justifyContent']) {
    this.#el.justifyContent = value;
  }
  get justifyContent(): UndStackElement['justifyContent'] {
    return this.#el.justifyContent;
  }

  /** Lets items wrap onto further lines. */
  @Input({ transform: booleanAttribute })
  set wrap(value: boolean) {
    this.#el.wrap = value;
  }
  get wrap(): UndStackElement['wrap'] {
    return this.#el.wrap;
  }

  /** Shrinks to its content instead of filling the line. */
  @Input({ transform: booleanAttribute })
  set inline(value: boolean) {
    this.#el.inline = value;
  }
  get inline(): UndStackElement['inline'] {
    return this.#el.inline;
  }
}
