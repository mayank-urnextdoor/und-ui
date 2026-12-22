// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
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

  /** Accessible name when there is no `alt` (a placeholder or file chip, for example the file name). Shown to assistive technology only. */
  @Input()
  set label(value: UndThumbnailElement['label']) {
    this.#el.label = value;
  }
  get label(): UndThumbnailElement['label'] {
    return this.#el.label;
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

  /** Shows that the image is uploading or loading: a spinner over the image, or a shimmer while there is no image. Sets `aria-busy` on the host. */
  @Input({ transform: booleanAttribute })
  set busy(value: boolean) {
    this.#el.busy = value;
  }
  get busy(): UndThumbnailElement['busy'] {
    return this.#el.busy;
  }

  /** Dims the thumbnail and makes the remove button inert. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndThumbnailElement['disabled'] {
    return this.#el.disabled;
  }

  /** Adds an overlaid remove button that fires `und-remove`. */
  @Input({ transform: booleanAttribute })
  set removable(value: boolean) {
    this.#el.removable = value;
  }
  get removable(): UndThumbnailElement['removable'] {
    return this.#el.removable;
  }

  /** When the remove button shows: `hover` (on hover and keyboard focus, and always on touch screens) or `always`. */
  @Input()
  set showRemoveOn(value: UndThumbnailElement['showRemoveOn']) {
    this.#el.showRemoveOn = value;
  }
  get showRemoveOn(): UndThumbnailElement['showRemoveOn'] {
    return this.#el.showRemoveOn;
  }

  /** Accessible name of the remove button (localise it, and name the file, for example "Remove beach.jpg"). */
  @Input()
  set removeLabel(value: UndThumbnailElement['removeLabel']) {
    this.#el.removeLabel = value;
  }
  get removeLabel(): UndThumbnailElement['removeLabel'] {
    return this.#el.removeLabel;
  }

  /** The image loaded. */
  @Output() readonly undLoad = new EventEmitter<CustomEvent<undefined>>();
  /** The image failed; the fallback is shown. */
  @Output() readonly undError = new EventEmitter<CustomEvent<undefined>>();
  /** The remove button was pressed (remove the thumbnail yourself). */
  @Output() readonly undRemove = new EventEmitter<CustomEvent<undefined>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-load', (event) =>
      zone.run(() => this.undLoad.emit(event as CustomEvent<undefined>)),
    );
    this.#el.addEventListener('und-error', (event) =>
      zone.run(() => this.undError.emit(event as CustomEvent<undefined>)),
    );
    this.#el.addEventListener('und-remove', (event) =>
      zone.run(() => this.undRemove.emit(event as CustomEvent<undefined>)),
    );
  }
}
