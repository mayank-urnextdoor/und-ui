// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/radio-group.js';
import type { UndRadioGroup as UndRadioGroupElement } from '@und-ui/core';

/** A labelled group of radio options with description and error.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-radio-group',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndRadioGroup {
  readonly #el: UndRadioGroupElement = inject<ElementRef<UndRadioGroupElement>>(ElementRef).nativeElement;

  /** Visible group label (referenced by `aria-labelledby`). */
  @Input()
  set label(value: UndRadioGroupElement['label']) {
    this.#el.label = value;
  }
  get label(): UndRadioGroupElement['label'] {
    return this.#el.label;
  }

  /** Help text for the group, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndRadioGroupElement['description']) {
    this.#el.description = value;
  }
  get description(): UndRadioGroupElement['description'] {
    return this.#el.description;
  }

  /** Error message for the group. Setting it marks the group invalid. */
  @Input()
  set error(value: UndRadioGroupElement['error']) {
    this.#el.error = value;
  }
  get error(): UndRadioGroupElement['error'] {
    return this.#el.error;
  }

  /** Value of the checked option (`''` when none is checked). */
  @Input()
  set value(value: UndRadioGroupElement['value']) {
    this.#el.value = value;
  }
  get value(): UndRadioGroupElement['value'] {
    return this.#el.value;
  }

  /** Value checked after a form reset (defaults to the initial value). */
  @Input()
  set defaultValue(value: UndRadioGroupElement['defaultValue']) {
    this.#el.defaultValue = value;
  }
  get defaultValue(): UndRadioGroupElement['defaultValue'] {
    return this.#el.defaultValue;
  }

  /** Name shared by the options and submitted with the form data. */
  @Input()
  set name(value: UndRadioGroupElement['name']) {
    this.#el.name = value;
  }
  get name(): UndRadioGroupElement['name'] {
    return this.#el.name;
  }

  /** Requires a choice before the form submits. */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndRadioGroupElement['required'] {
    return this.#el.required;
  }

  /** Disables every option. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndRadioGroupElement['disabled'] {
    return this.#el.disabled;
  }

  /** Layout of the options. Arrow keys work in both directions either way. */
  @Input()
  set orientation(value: UndRadioGroupElement['orientation']) {
    this.#el.orientation = value;
  }
  get orientation(): UndRadioGroupElement['orientation'] {
    return this.#el.orientation;
  }
}
