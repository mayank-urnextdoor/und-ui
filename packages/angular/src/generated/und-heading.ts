// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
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

  /** Visual size. Defaults by level (1 `xl`, 2 `lg`, 3 `md`, 4 to 6 `sm`). */
  @Input()
  set size(value: UndHeadingElement['size']) {
    this.#el.size = value;
  }
  get size(): UndHeadingElement['size'] {
    return this.#el.size;
  }

  /** Color intent. */
  @Input()
  set tone(value: UndHeadingElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndHeadingElement['tone'] {
    return this.#el.tone;
  }
}
