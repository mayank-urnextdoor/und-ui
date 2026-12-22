// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/stepper.js';
import type { UndStepper as UndStepperElement } from '@und-ui/core';

/** Shows progress through a sequence of steps. */
@Component({
  selector: 'und-stepper',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndStepper {
  readonly #el: UndStepperElement = inject<ElementRef<UndStepperElement>>(ElementRef).nativeElement;

  /** Where the indicator sits: `inline` (default, a rail above or beside each step) or `on-track` (indicators joined by a connector line). */
  @Input()
  set indicatorPosition(value: UndStepperElement['indicatorPosition']) {
    this.#el.indicatorPosition = value;
  }
  get indicatorPosition(): UndStepperElement['indicatorPosition'] {
    return this.#el.indicatorPosition;
  }

  /** Horizontal only: when the steps would each get less than this width (px), the stepper collapses to the current step with previous and next buttons. */
  @Input()
  set minimumStepWidth(value: UndStepperElement['minimumStepWidth']) {
    this.#el.minimumStepWidth = value;
  }
  get minimumStepWidth(): UndStepperElement['minimumStepWidth'] {
    return this.#el.minimumStepWidth;
  }

  /** Set while the horizontal stepper is collapsed to the current step. */
  @Input({ transform: booleanAttribute })
  set collapsed(value: boolean) {
    this.#el.collapsed = value;
  }
  get collapsed(): UndStepperElement['collapsed'] {
    return this.#el.collapsed;
  }

  /** Zero-based position of the current step. A value past the last step marks every step completed. */
  @Input()
  set current(value: UndStepperElement['current']) {
    this.#el.current = value;
  }
  get current(): UndStepperElement['current'] {
    return this.#el.current;
  }

  /** Layout of the steps. */
  @Input()
  set orientation(value: UndStepperElement['orientation']) {
    this.#el.orientation = value;
  }
  get orientation(): UndStepperElement['orientation'] {
    return this.#el.orientation;
  }

  /** Accessible name of the list (`aria-label`), for example "Checkout progress". */
  @Input()
  set label(value: UndStepperElement['label']) {
    this.#el.label = value;
  }
  get label(): UndStepperElement['label'] {
    return this.#el.label;
  }

  /** Makes the steps the user can go to buttons. */
  @Input({ transform: booleanAttribute })
  set clickable(value: boolean) {
    this.#el.clickable = value;
  }
  get clickable(): UndStepperElement['clickable'] {
    return this.#el.clickable;
  }

  /** With `clickable`, lets the user go to any step, not only completed ones. */
  @Input({ transform: booleanAttribute })
  set nonLinear(value: boolean) {
    this.#el.nonLinear = value;
  }
  get nonLinear(): UndStepperElement['nonLinear'] {
    return this.#el.nonLinear;
  }

  /** The user chose a step. Cancelable: `preventDefault()` keeps `current` where it is. */
  @Output() readonly undStepSelect = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-step-select', (event) =>
      zone.run(() => this.undStepSelect.emit(event as CustomEvent<unknown>)),
    );
  }
}
