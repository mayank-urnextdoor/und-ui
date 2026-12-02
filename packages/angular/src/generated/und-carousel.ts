// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/carousel.js';
import type { UndCarousel as UndCarouselElement } from '@und-ui/core';

/** Slides with previous/next, a slide picker, swipe and optional, pausable rotation. */
@Component({
  selector: 'und-carousel',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCarousel {
  readonly #el: UndCarouselElement = inject<ElementRef<UndCarouselElement>>(ElementRef).nativeElement;

  /** Zero-based index of the current slide. */
  @Input()
  set index(value: UndCarouselElement['index']) {
    this.#el.index = value;
  }
  get index(): UndCarouselElement['index'] {
    return this.#el.index;
  }

  /** Accessible name of the carousel. */
  @Input()
  set label(value: UndCarouselElement['label']) {
    this.#el.label = value;
  }
  get label(): UndCarouselElement['label'] {
    return this.#el.label;
  }

  /** How the reader picks a slide: `tabs` (tab list), `buttons` or `none`. */
  @Input()
  set picker(value: UndCarouselElement['picker']) {
    this.#el.picker = value;
  }
  get picker(): UndCarouselElement['picker'] {
    return this.#el.picker;
  }

  /** Wrap from the last slide to the first and back. */
  @Input({ transform: booleanAttribute })
  set loop(value: boolean) {
    this.#el.loop = value;
  }
  get loop(): UndCarouselElement['loop'] {
    return this.#el.loop;
  }

  /** Rotate automatically. Off by default; see the class description. */
  @Input({ transform: booleanAttribute })
  set autoplay(value: boolean) {
    this.#el.autoplay = value;
  }
  get autoplay(): UndCarouselElement['autoplay'] {
    return this.#el.autoplay;
  }

  /** Milliseconds each slide shows while rotating. */
  @Input()
  set interval(value: UndCarouselElement['interval']) {
    this.#el.interval = value;
  }
  get interval(): UndCarouselElement['interval'] {
    return this.#el.interval;
  }

  @Input()
  set previousLabel(value: UndCarouselElement['previousLabel']) {
    this.#el.previousLabel = value;
  }
  get previousLabel(): UndCarouselElement['previousLabel'] {
    return this.#el.previousLabel;
  }

  @Input()
  set nextLabel(value: UndCarouselElement['nextLabel']) {
    this.#el.nextLabel = value;
  }
  get nextLabel(): UndCarouselElement['nextLabel'] {
    return this.#el.nextLabel;
  }

  @Input()
  set pickerLabel(value: UndCarouselElement['pickerLabel']) {
    this.#el.pickerLabel = value;
  }
  get pickerLabel(): UndCarouselElement['pickerLabel'] {
    return this.#el.pickerLabel;
  }

  /** Name of a picker button; `{n}` is the slide number. */
  @Input()
  set pickLabel(value: UndCarouselElement['pickLabel']) {
    this.#el.pickLabel = value;
  }
  get pickLabel(): UndCarouselElement['pickLabel'] {
    return this.#el.pickLabel;
  }

  /** Label of each slide; `{n}` is the number and `{total}` the count. */
  @Input()
  set slideLabel(value: UndCarouselElement['slideLabel']) {
    this.#el.slideLabel = value;
  }
  get slideLabel(): UndCarouselElement['slideLabel'] {
    return this.#el.slideLabel;
  }

  @Input()
  set playLabel(value: UndCarouselElement['playLabel']) {
    this.#el.playLabel = value;
  }
  get playLabel(): UndCarouselElement['playLabel'] {
    return this.#el.playLabel;
  }

  @Input()
  set pauseLabel(value: UndCarouselElement['pauseLabel']) {
    this.#el.pauseLabel = value;
  }
  get pauseLabel(): UndCarouselElement['pauseLabel'] {
    return this.#el.pauseLabel;
  }

  /** The current slide changed. */
  @Output() readonly undSlideChange = new EventEmitter<CustomEvent<{ index: number, count: number }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-slide-change', (event) =>
      zone.run(() => this.undSlideChange.emit(event as CustomEvent<{ index: number, count: number }>)),
    );
  }
}
