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

  /** Main axis: `column` (default) or `vertical`, `row` or `horizontal`. */
  @Input()
  set direction(value: UndStackElement['direction']) {
    this.#el.direction = value;
  }
  get direction(): UndStackElement['direction'] {
    return this.#el.direction;
  }

  /** Gap between items, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `4`. */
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

  /** Horizontal alignment whatever the direction: the main axis of a row (`start`, `center`, `end`, `between`, `around`, `evenly`), the cross axis of a column (`start`, `center`, `end`, `stretch`). Wins over `align-items` and `justify-content`. */
  @Input()
  set hAlign(value: UndStackElement['hAlign']) {
    this.#el.hAlign = value;
  }
  get hAlign(): UndStackElement['hAlign'] {
    return this.#el.hAlign;
  }

  /** Vertical alignment whatever the direction: the cross axis of a row (`start`, `center`, `end`, `stretch`), the main axis of a column (`start`, `center`, `end`, `between`, `around`, `evenly`). */
  @Input()
  set vAlign(value: UndStackElement['vAlign']) {
    this.#el.vAlign = value;
  }
  get vAlign(): UndStackElement['vAlign'] {
    return this.#el.vAlign;
  }

  /** Lets items wrap onto further lines. A bare attribute wraps; the values `wrap`, `wrap-reverse` and `nowrap` are accepted too. */
  @Input()
  set wrap(value: UndStackElement['wrap']) {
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

  /** Scrolls its own overflow (`overflow: auto`). Give it a size, and an `aria-label` plus `tabindex="0"` when the content has nothing focusable. */
  @Input({ transform: booleanAttribute })
  set scrollable(value: boolean) {
    this.#el.scrollable = value;
  }
  get scrollable(): UndStackElement['scrollable'] {
    return this.#el.scrollable;
  }

  /** Padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). */
  @Input()
  set padding(value: UndStackElement['padding']) {
    this.#el.padding = value;
  }
  get padding(): UndStackElement['padding'] {
    return this.#el.padding;
  }

  /** Inline (start and end) padding, a space step. Wins over `padding`. */
  @Input()
  set paddingInline(value: UndStackElement['paddingInline']) {
    this.#el.paddingInline = value;
  }
  get paddingInline(): UndStackElement['paddingInline'] {
    return this.#el.paddingInline;
  }

  /** Block (top and bottom) padding, a space step. Wins over `padding`. */
  @Input()
  set paddingBlock(value: UndStackElement['paddingBlock']) {
    this.#el.paddingBlock = value;
  }
  get paddingBlock(): UndStackElement['paddingBlock'] {
    return this.#el.paddingBlock;
  }

  /** Inline-start padding, a space step. Wins over `padding-inline`. */
  @Input()
  set paddingInlineStart(value: UndStackElement['paddingInlineStart']) {
    this.#el.paddingInlineStart = value;
  }
  get paddingInlineStart(): UndStackElement['paddingInlineStart'] {
    return this.#el.paddingInlineStart;
  }

  /** Inline-end padding, a space step. Wins over `padding-inline`. */
  @Input()
  set paddingInlineEnd(value: UndStackElement['paddingInlineEnd']) {
    this.#el.paddingInlineEnd = value;
  }
  get paddingInlineEnd(): UndStackElement['paddingInlineEnd'] {
    return this.#el.paddingInlineEnd;
  }

  /** Block-start padding, a space step. Wins over `padding-block`. */
  @Input()
  set paddingBlockStart(value: UndStackElement['paddingBlockStart']) {
    this.#el.paddingBlockStart = value;
  }
  get paddingBlockStart(): UndStackElement['paddingBlockStart'] {
    return this.#el.paddingBlockStart;
  }

  /** Block-end padding, a space step. Wins over `padding-block`. */
  @Input()
  set paddingBlockEnd(value: UndStackElement['paddingBlockEnd']) {
    this.#el.paddingBlockEnd = value;
  }
  get paddingBlockEnd(): UndStackElement['paddingBlockEnd'] {
    return this.#el.paddingBlockEnd;
  }
}
