// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/thumbnail.js';
import type { UndThumbnail as UndThumbnailElement } from '@und-ui/core';

/** An image with an aspect ratio and a fallback. */
@Component({
  selector: 'und-thumbnail',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndThumbnail {
  readonly #el: UndThumbnailElement = inject<ElementRef<UndThumbnailElement>>(ElementRef).nativeElement;

  /** Image URL. Only http(s), blob, `data:image/...` and relative URLs load. */
  @Input()
  set src(value: UndThumbnailElement['src']) {
    this.#el.src = value;
  }
  get src(): UndThumbnailElement['src'] {
    return this.#el.src;
  }

  /** Text alternative. Required; `""` marks the image decorative. */
  @Input()
  set alt(value: UndThumbnailElement['alt']) {
    this.#el.alt = value;
  }
  get alt(): UndThumbnailElement['alt'] {
    return this.#el.alt;
  }

  /** Aspect ratio as `16/9`, `4:3` or a number (width over height). Default 1. */
  @Input()
  set ratio(value: UndThumbnailElement['ratio']) {
    this.#el.ratio = value;
  }
  get ratio(): UndThumbnailElement['ratio'] {
    return this.#el.ratio;
  }

  /** How the image fills the box. */
  @Input()
  set fit(value: UndThumbnailElement['fit']) {
    this.#el.fit = value;
  }
  get fit(): UndThumbnailElement['fit'] {
    return this.#el.fit;
  }

  /** Image loading strategy. */
  @Input()
  set loading(value: UndThumbnailElement['loading']) {
    this.#el.loading = value;
  }
  get loading(): UndThumbnailElement['loading'] {
    return this.#el.loading;
  }

  /** The image loaded. */
  @Output() readonly undLoad = new EventEmitter<CustomEvent<undefined>>();
  /** The image failed; the fallback is shown. */
  @Output() readonly undError = new EventEmitter<CustomEvent<undefined>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-load', (event) =>
      zone.run(() => this.undLoad.emit(event as CustomEvent<undefined>)),
    );
    this.#el.addEventListener('und-error', (event) =>
      zone.run(() => this.undError.emit(event as CustomEvent<undefined>)),
    );
  }
}
