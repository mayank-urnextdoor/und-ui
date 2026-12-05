// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/center.js';
import type { UndCenter as UndCenterElement } from '@und-ui/core';

/** Centers content with a maximum width and gutters. */
@Component({
  selector: 'und-center',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCenter {
  readonly #el: UndCenterElement = inject<ElementRef<UndCenterElement>>(ElementRef).nativeElement;

  /** Maximum width: `content` (default), `prose`, `wide`, or `none`. */
  @Input()
  set max(value: UndCenterElement['max']) {
    this.#el.max = value;
  }
  get max(): UndCenterElement['max'] {
    return this.#el.max;
  }

  /** Centers each child by its own width instead of stretching it. */
  @Input({ transform: booleanAttribute })
  set intrinsic(value: boolean) {
    this.#el.intrinsic = value;
  }
  get intrinsic(): UndCenterElement['intrinsic'] {
    return this.#el.intrinsic;
  }

  /** Centers the text too. */
  @Input({ transform: booleanAttribute })
  set text(value: boolean) {
    this.#el.text = value;
  }
  get text(): UndCenterElement['text'] {
    return this.#el.text;
  }

  /** Astryx flex centering: `both`, `horizontal` or `vertical`. Unset keeps the max-width column. */
  @Input()
  set axis(value: UndCenterElement['axis']) {
    this.#el.axis = value;
  }
  get axis(): UndCenterElement['axis'] {
    return this.#el.axis;
  }

  /** An inline flex box that centers its content (both axes unless `axis` says otherwise). */
  @Input({ transform: booleanAttribute })
  set inline(value: boolean) {
    this.#el.inline = value;
  }
  get inline(): UndCenterElement['inline'] {
    return this.#el.inline;
  }

  /** Padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Replaces the gutter. */
  @Input()
  set padding(value: UndCenterElement['padding']) {
    this.#el.padding = value;
  }
  get padding(): UndCenterElement['padding'] {
    return this.#el.padding;
  }

  /** Inline (start and end) padding, a space step. Wins over `padding`. */
  @Input()
  set paddingInline(value: UndCenterElement['paddingInline']) {
    this.#el.paddingInline = value;
  }
  get paddingInline(): UndCenterElement['paddingInline'] {
    return this.#el.paddingInline;
  }

  /** Block (top and bottom) padding, a space step. Wins over `padding`. */
  @Input()
  set paddingBlock(value: UndCenterElement['paddingBlock']) {
    this.#el.paddingBlock = value;
  }
  get paddingBlock(): UndCenterElement['paddingBlock'] {
    return this.#el.paddingBlock;
  }

  /** Inline-start padding, a space step. Wins over `padding-inline`. */
  @Input()
  set paddingInlineStart(value: UndCenterElement['paddingInlineStart']) {
    this.#el.paddingInlineStart = value;
  }
  get paddingInlineStart(): UndCenterElement['paddingInlineStart'] {
    return this.#el.paddingInlineStart;
  }

  /** Inline-end padding, a space step. Wins over `padding-inline`. */
  @Input()
  set paddingInlineEnd(value: UndCenterElement['paddingInlineEnd']) {
    this.#el.paddingInlineEnd = value;
  }
  get paddingInlineEnd(): UndCenterElement['paddingInlineEnd'] {
    return this.#el.paddingInlineEnd;
  }

  /** Block-start padding, a space step. Wins over `padding-block`. */
  @Input()
  set paddingBlockStart(value: UndCenterElement['paddingBlockStart']) {
    this.#el.paddingBlockStart = value;
  }
  get paddingBlockStart(): UndCenterElement['paddingBlockStart'] {
    return this.#el.paddingBlockStart;
  }

  /** Block-end padding, a space step. Wins over `padding-block`. */
  @Input()
  set paddingBlockEnd(value: UndCenterElement['paddingBlockEnd']) {
    this.#el.paddingBlockEnd = value;
  }
  get paddingBlockEnd(): UndCenterElement['paddingBlockEnd'] {
    return this.#el.paddingBlockEnd;
  }
}
