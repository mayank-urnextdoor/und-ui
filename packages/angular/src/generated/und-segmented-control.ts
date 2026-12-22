// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/segmented-control.js';
import type { UndSegmentedControl as UndSegmentedControlElement } from '@und-ui/core';

/** A single-choice control of adjacent segments with an animated indicator.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-segmented-control',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSegmentedControl {
  readonly #el: UndSegmentedControlElement = inject<ElementRef<UndSegmentedControlElement>>(ElementRef).nativeElement;

  /** Layout of the segments. Unlike a plain radio group, a segmented control is horizontal by default. The arrow keys work in both directions either way. */
  @Input()
  set orientation(value: UndSegmentedControlElement['orientation']) {
    this.#el.orientation = value;
  }
  get orientation(): UndSegmentedControlElement['orientation'] {
    return this.#el.orientation;
  }

  /** `md` (default) or `sm` (20px segments, 12px text). */
  @Input()
  set size(value: UndSegmentedControlElement['size']) {
    this.#el.size = value;
  }
  get size(): UndSegmentedControlElement['size'] {
    return this.#el.size;
  }

  /** `hug` (default) sizes segments to their content; `fill` stretches the control to its container and shares the width equally. */
  @Input()
  set layout(value: UndSegmentedControlElement['layout']) {
    this.#el.layout = value;
  }
  get layout(): UndSegmentedControlElement['layout'] {
    return this.#el.layout;
  }

  /** Visible group label (referenced by `aria-labelledby`). */
  @Input()
  set label(value: UndSegmentedControlElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSegmentedControlElement['label'] {
    return this.#el.label;
  }

  /** Help text for the group, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndSegmentedControlElement['description']) {
    this.#el.description = value;
  }
  get description(): UndSegmentedControlElement['description'] {
    return this.#el.description;
  }

  /** Error message for the group. Setting it marks the group invalid. */
  @Input()
  set error(value: UndSegmentedControlElement['error']) {
    this.#el.error = value;
  }
  get error(): UndSegmentedControlElement['error'] {
    return this.#el.error;
  }

  /** Value of the checked option (`''` when none is checked). */
  @Input()
  set value(value: UndSegmentedControlElement['value']) {
    this.#el.value = value;
  }
  get value(): UndSegmentedControlElement['value'] {
    return this.#el.value;
  }

  /** Value checked after a form reset (defaults to the initial value). */
  @Input()
  set defaultValue(value: UndSegmentedControlElement['defaultValue']) {
    this.#el.defaultValue = value;
  }
  get defaultValue(): UndSegmentedControlElement['defaultValue'] {
    return this.#el.defaultValue;
  }

  /** Name shared by the options and submitted with the form data. */
  @Input()
  set name(value: UndSegmentedControlElement['name']) {
    this.#el.name = value;
  }
  get name(): UndSegmentedControlElement['name'] {
    return this.#el.name;
  }

  /** Requires a choice before the form submits. */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndSegmentedControlElement['required'] {
    return this.#el.required;
  }

  /** Disables every option. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndSegmentedControlElement['disabled'] {
    return this.#el.disabled;
  }
}
