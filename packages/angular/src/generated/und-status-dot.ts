// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/status-dot.js';
import type { UndStatusDot as UndStatusDotElement } from '@und-ui/core';

/** A status marker whose meaning is also in its shape and name. */
@Component({
  selector: 'und-status-dot',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndStatusDot {
  readonly #el: UndStatusDotElement = inject<ElementRef<UndStatusDotElement>>(ElementRef).nativeElement;

  /** Color intent and shape. */
  @Input()
  set tone(value: UndStatusDotElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndStatusDotElement['tone'] {
    return this.#el.tone;
  }

  /** Accessible name of a dot that has no visible text ("Online"). Ignored when the element has text. */
  @Input()
  set label(value: UndStatusDotElement['label']) {
    this.#el.label = value;
  }
  get label(): UndStatusDotElement['label'] {
    return this.#el.label;
  }

  /** `auto` draws a different shape per tone; `dot` a round dot for every tone (only next to visible text). */
  @Input()
  set shape(value: UndStatusDotElement['shape']) {
    this.#el.shape = value;
  }
  get shape(): UndStatusDotElement['shape'] {
    return this.#el.shape;
  }

  /** Pulses the dot to show ongoing activity (still under reduced motion). */
  @Input({ transform: booleanAttribute })
  set pulse(value: boolean) {
    this.#el.pulse = value;
  }
  get pulse(): UndStatusDotElement['pulse'] {
    return this.#el.pulse;
  }
}
