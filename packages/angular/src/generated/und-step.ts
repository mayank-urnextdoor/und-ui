// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/step.js';
import type { UndStep as UndStepElement } from '@und-ui/core';

/** One step in a stepper. */
@Component({
  selector: 'und-step',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndStep {
  readonly #el: UndStepElement = inject<ElementRef<UndStepElement>>(ElementRef).nativeElement;

  /** Visible label (or pass the label as children). */
  @Input()
  set label(value: UndStepElement['label']) {
    this.#el.label = value;
  }
  get label(): UndStepElement['label'] {
    return this.#el.label;
  }

  /** Supporting text under the label. */
  @Input()
  set description(value: UndStepElement['description']) {
    this.#el.description = value;
  }
  get description(): UndStepElement['description'] {
    return this.#el.description;
  }

  /** Set to `error` to flag the step. Otherwise the stepper derives the state. */
  @Input()
  set status(value: UndStepElement['status']) {
    this.#el.status = value;
  }
  get status(): UndStepElement['status'] {
    return this.#el.status;
  }

  /** The step's state, managed by `und-stepper`. */
  @Input()
  set state(value: UndStepElement['state']) {
    this.#el.state = value;
  }
  get state(): UndStepElement['state'] {
    return this.#el.state;
  }

  /** Layout, managed by `und-stepper`. */
  @Input()
  set orientation(value: UndStepElement['orientation']) {
    this.#el.orientation = value;
  }
  get orientation(): UndStepElement['orientation'] {
    return this.#el.orientation;
  }

  @Input()
  set index(value: UndStepElement['index']) {
    this.#el.index = value;
  }
  get index(): UndStepElement['index'] {
    return this.#el.index;
  }

  @Input()
  set total(value: UndStepElement['total']) {
    this.#el.total = value;
  }
  get total(): UndStepElement['total'] {
    return this.#el.total;
  }

  @Input({ transform: booleanAttribute })
  set clickable(value: boolean) {
    this.#el.clickable = value;
  }
  get clickable(): UndStepElement['clickable'] {
    return this.#el.clickable;
  }
}
