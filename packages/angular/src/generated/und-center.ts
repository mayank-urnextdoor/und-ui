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
}
