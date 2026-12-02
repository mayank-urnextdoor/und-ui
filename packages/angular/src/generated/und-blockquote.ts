// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/blockquote.js';
import type { UndBlockquote as UndBlockquoteElement } from '@und-ui/core';

/** A quotation with an optional attribution. */
@Component({
  selector: 'und-blockquote',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndBlockquote {
  readonly #el: UndBlockquoteElement = inject<ElementRef<UndBlockquoteElement>>(ElementRef).nativeElement;

  /** URL of the source, set on the `blockquote`. Only http(s), mailto, tel and relative URLs are used; anything else is dropped. */
  @Input()
  set cite(value: UndBlockquoteElement['cite']) {
    this.#el.cite = value;
  }
  get cite(): UndBlockquoteElement['cite'] {
    return this.#el.cite;
  }
}
