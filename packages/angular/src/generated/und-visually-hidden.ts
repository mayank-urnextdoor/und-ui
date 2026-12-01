// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/visually-hidden.js';
import type { UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

/** Screen-reader-only content. */
@Component({
  selector: 'und-visually-hidden',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndVisuallyHidden {
  readonly #el: UndVisuallyHiddenElement = inject<ElementRef<UndVisuallyHiddenElement>>(ElementRef).nativeElement;

  /** Show the content while something inside it has focus (skip links). */
  @Input({ transform: booleanAttribute })
  set focusable(value: boolean) {
    this.#el.focusable = value;
  }
  get focusable(): UndVisuallyHiddenElement['focusable'] {
    return this.#el.focusable;
  }
}
