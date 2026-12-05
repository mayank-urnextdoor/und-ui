// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/text.js';
import type { UndText as UndTextElement } from '@und-ui/core';

/** Text with size, weight, tone and optional line clamping. */
@Component({
  selector: 'und-text',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndText {
  readonly #el: UndTextElement = inject<ElementRef<UndTextElement>>(ElementRef).nativeElement;

  /** Type scale step. `inherit` keeps the surrounding font size and line height. */
  @Input()
  set size(value: UndTextElement['size']) {
    this.#el.size = value;
  }
  get size(): UndTextElement['size'] {
    return this.#el.size;
  }

  /** Type role from the Astryx scale; wins over `size`. `body` 14/20, `large` 17/24 semibold, `label` 14/20 medium, `supporting` 12/20, `code` 14/20 monospace, `display-1` to `display-3` 42, 35 and 29 px regular. */
  @Input()
  set type(value: UndTextElement['type']) {
    this.#el.type = value;
  }
  get type(): UndTextElement['type'] {
    return this.#el.type;
  }

  /** Font weight. Unset keeps the weight of the size. */
  @Input()
  set weight(value: UndTextElement['weight']) {
    this.#el.weight = value;
  }
  get weight(): UndTextElement['weight'] {
    return this.#el.weight;
  }

  /** Color intent. */
  @Input()
  set tone(value: UndTextElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndTextElement['tone'] {
    return this.#el.tone;
  }

  /** Text alignment (logical: `start`, `center`, `end`). */
  @Input()
  set align(value: UndTextElement['align']) {
    this.#el.align = value;
  }
  get align(): UndTextElement['align'] {
    return this.#el.align;
  }

  /** Line wrapping. */
  @Input()
  set textWrap(value: UndTextElement['textWrap']) {
    this.#el.textWrap = value;
  }
  get textWrap(): UndTextElement['textWrap'] {
    return this.#el.textWrap;
  }

  /** Draws a line through the text. */
  @Input({ transform: booleanAttribute })
  set strikethrough(value: boolean) {
    this.#el.strikethrough = value;
  }
  get strikethrough(): UndTextElement['strikethrough'] {
    return this.#el.strikethrough;
  }

  /** Uses tabular (equal width) numbers, for figures that line up. */
  @Input({ transform: booleanAttribute })
  set tabular(value: boolean) {
    this.#el.tabular = value;
  }
  get tabular(): UndTextElement['tabular'] {
    return this.#el.tabular;
  }

  /** Clamps the text to this many lines and ends it with an ellipsis (visual only; the full text stays available to assistive technology). Unset or 0 shows all of it. A clamped text is block level. */
  @Input()
  set lines(value: UndTextElement['lines']) {
    this.#el.lines = value;
  }
  get lines(): UndTextElement['lines'] {
    return this.#el.lines;
  }

  /** Lays the text out as a block instead of inline. */
  @Input({ transform: booleanAttribute })
  set block(value: boolean) {
    this.#el.block = value;
  }
  get block(): UndTextElement['block'] {
    return this.#el.block;
  }
}
