// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/form-layout.js';
import type { UndFormLayout as UndFormLayoutElement } from '@und-ui/core';

/** Aligns form fields in label and field columns, stacked on narrow screens. */
@Component({
  selector: 'und-form-layout',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndFormLayout {
  readonly #el: UndFormLayoutElement = inject<ElementRef<UndFormLayoutElement>>(ElementRef).nativeElement;

  /** Field arrangement: `vertical` (stacked, labels on top), `horizontal` (one equal column per field) or `horizontal-labels` (a label column, stacking when narrow; same as the default). Overrides `labels`. */
  @Input()
  set direction(value: UndFormLayoutElement['direction']) {
    this.#el.direction = value;
  }
  get direction(): UndFormLayoutElement['direction'] {
    return this.#el.direction;
  }

  /** Label position: `side` (default, a label column) or `top` (always stacked). */
  @Input()
  set labels(value: UndFormLayoutElement['labels']) {
    this.#el.labels = value;
  }
  get labels(): UndFormLayoutElement['labels'] {
    return this.#el.labels;
  }
}
