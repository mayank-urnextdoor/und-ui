// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/progress.js';
import type { UndProgress as UndProgressElement } from '@und-ui/core';

/** Determinate or indeterminate progress, as a bar or a ring. */
@Component({
  selector: 'und-progress',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndProgress {
  readonly #el: UndProgressElement = inject<ElementRef<UndProgressElement>>(ElementRef).nativeElement;

  /** Current value, from 0 to `max`. Leave it unset for an indeterminate indicator. */
  @Input()
  set value(value: UndProgressElement['value']) {
    this.#el.value = value;
  }
  get value(): UndProgressElement['value'] {
    return this.#el.value;
  }

  /** Value at completion. */
  @Input()
  set max(value: UndProgressElement['max']) {
    this.#el.max = value;
  }
  get max(): UndProgressElement['max'] {
    return this.#el.max;
  }

  /** A horizontal bar or a ring. */
  @Input()
  set variant(value: UndProgressElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndProgressElement['variant'] {
    return this.#el.variant;
  }

  /** Color intent of the indicator (`neutral` is the secondary text colour). */
  @Input()
  set tone(value: UndProgressElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndProgressElement['tone'] {
    return this.#el.tone;
  }

  /** Thickness (linear) or diameter (circular). */
  @Input()
  set size(value: UndProgressElement['size']) {
    this.#el.size = value;
  }
  get size(): UndProgressElement['size'] {
    return this.#el.size;
  }

  /** Accessible name, such as "Uploading photo". Required. */
  @Input()
  set label(value: UndProgressElement['label']) {
    this.#el.label = value;
  }
  get label(): UndProgressElement['label'] {
    return this.#el.label;
  }

  /** Overrides the spoken value, such as "3 of 10 files". */
  @Input()
  set valueText(value: UndProgressElement['valueText']) {
    this.#el.valueText = value;
  }
  get valueText(): UndProgressElement['valueText'] {
    return this.#el.valueText;
  }

  /** Shows the label above the bar. */
  @Input({ transform: booleanAttribute })
  set showLabel(value: boolean) {
    this.#el.showLabel = value;
  }
  get showLabel(): UndProgressElement['showLabel'] {
    return this.#el.showLabel;
  }

  /** Shows the value text above the bar, at the inline end (not when indeterminate). */
  @Input({ transform: booleanAttribute })
  set showValue(value: boolean) {
    this.#el.showValue = value;
  }
  get showValue(): UndProgressElement['showValue'] {
    return this.#el.showValue;
  }

  /** Dims the bar and its text, for a cancelled or paused task. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndProgressElement['disabled'] {
    return this.#el.disabled;
  }
}
