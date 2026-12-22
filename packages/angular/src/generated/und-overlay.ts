// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/overlay.js';
import type { UndOverlay as UndOverlayElement } from '@und-ui/core';

/** Content laid over media, always shown or revealed on hover and focus. */
@Component({
  selector: 'und-overlay',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndOverlay {
  readonly #el: UndOverlayElement = inject<ElementRef<UndOverlayElement>>(ElementRef).nativeElement;

  /** The scrim behind the content: `dark` (default; content in the dark scheme), `light` (content in the light scheme) or `none`. */
  @Input()
  set scrim(value: UndOverlayElement['scrim']) {
    this.#el.scrim = value;
  }
  get scrim(): UndOverlayElement['scrim'] {
    return this.#el.scrim;
  }

  /** Where the content layer sits: `fill` (default, the whole media), `bottom` or `top` (a strip that hugs its content). */
  @Input()
  set position(value: UndOverlayElement['position']) {
    this.#el.position = value;
  }
  get position(): UndOverlayElement['position'] {
    return this.#el.position;
  }

  /** Horizontal alignment of the content: `start`, `center` or `end` (default). `center` also centres it vertically in a `fill` layer. */
  @Input()
  set align(value: UndOverlayElement['align']) {
    this.#el.align = value;
  }
  get align(): UndOverlayElement['align'] {
    return this.#el.align;
  }

  /** When the content shows: `always` (default), `hover` (pointer over the media, or focus inside it), `hover-or-focus` (the same) or `focus`. */
  @Input()
  set showOn(value: UndOverlayElement['showOn']) {
    this.#el.showOn = value;
  }
  get showOn(): UndOverlayElement['showOn'] {
    return this.#el.showOn;
  }

  /** Controls visibility from code: `open` shows the content, `open="false"` hides it (and makes it inert). Unset follows `show-on`. */
  @Input()
  set open(value: UndOverlayElement['open']) {
    this.#el.open = value;
  }
  get open(): UndOverlayElement['open'] {
    return this.#el.open;
  }
}
