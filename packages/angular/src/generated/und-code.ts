// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/code.js';
import type { UndCode as UndCodeElement } from '@und-ui/core';

/** Inline code. */
@Component({
  selector: 'und-code',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCode {
  readonly #el: UndCodeElement = inject<ElementRef<UndCodeElement>>(ElementRef).nativeElement;

  /** Text color: `default`, `muted` or `inherit` (the surrounding color). */
  @Input()
  set tone(value: UndCodeElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndCodeElement['tone'] {
    return this.#el.tone;
  }

  /** `inherit` adopts the surrounding font size instead of the code size. */
  @Input()
  set size(value: UndCodeElement['size']) {
    this.#el.size = value;
  }
  get size(): UndCodeElement['size'] {
    return this.#el.size;
  }
}
