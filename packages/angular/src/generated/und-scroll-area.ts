// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/scroll-area.js';
import type { UndScrollArea as UndScrollAreaElement } from '@und-ui/core';

/** A scroll container that is focusable when it overflows, with edge fades. */
@Component({
  selector: 'und-scroll-area',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndScrollArea {
  readonly #el: UndScrollAreaElement = inject<ElementRef<UndScrollAreaElement>>(ElementRef).nativeElement;

  /** Scroll direction: `vertical` (default), `horizontal`, or `both`. Edge fades follow the main axis (the block axis for `both`). */
  @Input()
  set orientation(value: UndScrollAreaElement['orientation']) {
    this.#el.orientation = value;
  }
  get orientation(): UndScrollAreaElement['orientation'] {
    return this.#el.orientation;
  }

  /** Accessible name. With it, an overflowing area is exposed as a region landmark. */
  @Input()
  set label(value: UndScrollAreaElement['label']) {
    this.#el.label = value;
  }
  get label(): UndScrollAreaElement['label'] {
    return this.#el.label;
  }
}
