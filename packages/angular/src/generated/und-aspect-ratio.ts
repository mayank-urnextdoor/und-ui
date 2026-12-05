// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/aspect-ratio.js';
import type { UndAspectRatio as UndAspectRatioElement } from '@und-ui/core';

/** A box with a fixed aspect ratio that fills slotted media. */
@Component({
  selector: 'und-aspect-ratio',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndAspectRatio {
  readonly #el: UndAspectRatioElement = inject<ElementRef<UndAspectRatioElement>>(ElementRef).nativeElement;

  /** Width over height: `16/9`, `4:3` or a number such as `1.5`. */
  @Input()
  set ratio(value: UndAspectRatioElement['ratio']) {
    this.#el.ratio = value;
  }
  get ratio(): UndAspectRatioElement['ratio'] {
    return this.#el.ratio;
  }

  /** How the child fills the box: `cover` (default), `contain`, `fill`, or `center` (natural size, centered). */
  @Input()
  set fit(value: UndAspectRatioElement['fit']) {
    this.#el.fit = value;
  }
  get fit(): UndAspectRatioElement['fit'] {
    return this.#el.fit;
  }

  /** Shape of the box: `rectangle` (default) or `ellipse` (a circle at `1/1`). */
  @Input()
  set shape(value: UndAspectRatioElement['shape']) {
    this.#el.shape = value;
  }
  get shape(): UndAspectRatioElement['shape'] {
    return this.#el.shape;
  }
}
