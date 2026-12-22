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

  /** Flags the step: `error` (red cross), `success` (green check) or `accent` (current-step mark). Otherwise the stepper derives the look from `current`. */
  @Input()
  set status(value: UndStepElement['status']) {
    this.#el.status = value;
  }
  get status(): UndStepElement['status'] {
    return this.#el.status;
  }

  /** The indicator: `auto` (check, current mark or number), `number`, or `none`. Put an icon in `slot="indicator"` for a custom one. */
  @Input()
  set indicator(value: UndStepElement['indicator']) {
    this.#el.indicator = value;
  }
  get indicator(): UndStepElement['indicator'] {
    return this.#el.indicator;
  }

  /** Marks the step as optional and shows `optional-label` next to the label. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndStepElement['optional'] {
    return this.#el.optional;
  }

  /** Text shown next to the label of an optional step. */
  @Input()
  set optionalLabel(value: UndStepElement['optionalLabel']) {
    this.#el.optionalLabel = value;
  }
  get optionalLabel(): UndStepElement['optionalLabel'] {
    return this.#el.optionalLabel;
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

  @Input({ transform: booleanAttribute })
  set onTrack(value: boolean) {
    this.#el.onTrack = value;
  }
  get onTrack(): UndStepElement['onTrack'] {
    return this.#el.onTrack;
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
