// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/heading.js';
import type { UndHeading as UndHeadingElement } from '@und-ui/core';

/** A heading with level semantics and an independent visual size. */
@Component({
  selector: 'und-heading',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndHeading {
  readonly #el: UndHeadingElement = inject<ElementRef<UndHeadingElement>>(ElementRef).nativeElement;

  /** Outline level, 1 to 6. It becomes the element (`h1` to `h6`); anything else falls back to 2. */
  @Input()
  set level(value: UndHeadingElement['level']) {
    this.#el.level = value;
  }
  get level(): UndHeadingElement['level'] {
    return this.#el.level;
  }

  /** Visual size. Defaults by level (1 `xl`, 2 `lg`, 3 `md`, 4 `sm`, 5 `xs`, 6 `2xs`). */
  @Input()
  set size(value: UndHeadingElement['size']) {
    this.#el.size = value;
  }
  get size(): UndHeadingElement['size'] {
    return this.#el.size;
  }

  /** Display type (`display-1` largest to `display-3`); wins over `size`. */
  @Input()
  set type(value: UndHeadingElement['type']) {
    this.#el.type = value;
  }
  get type(): UndHeadingElement['type'] {
    return this.#el.type;
  }

  /** Color intent. */
  @Input()
  set tone(value: UndHeadingElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndHeadingElement['tone'] {
    return this.#el.tone;
  }

  /** Font weight. Unset keeps the weight of the size (semibold, or regular for display types). */
  @Input()
  set weight(value: UndHeadingElement['weight']) {
    this.#el.weight = value;
  }
  get weight(): UndHeadingElement['weight'] {
    return this.#el.weight;
  }

  /** Text alignment (logical: `start`, `center`, `end`). */
  @Input()
  set align(value: UndHeadingElement['align']) {
    this.#el.align = value;
  }
  get align(): UndHeadingElement['align'] {
    return this.#el.align;
  }

  /** Line wrapping (default `balance`). */
  @Input()
  set textWrap(value: UndHeadingElement['textWrap']) {
    this.#el.textWrap = value;
  }
  get textWrap(): UndHeadingElement['textWrap'] {
    return this.#el.textWrap;
  }

  /** Clamps the heading to this many lines with an ellipsis (visual only). */
  @Input()
  set lines(value: UndHeadingElement['lines']) {
    this.#el.lines = value;
  }
  get lines(): UndHeadingElement['lines'] {
    return this.#el.lines;
  }

  /** Draws a line through the text. */
  @Input({ transform: booleanAttribute })
  set strikethrough(value: boolean) {
    this.#el.strikethrough = value;
  }
  get strikethrough(): UndHeadingElement['strikethrough'] {
    return this.#el.strikethrough;
  }
}
