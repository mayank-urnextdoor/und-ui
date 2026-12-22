// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/radio-list.js';
import type { UndRadioList as UndRadioListElement } from '@und-ui/core';

/** A labelled list of radio options as card-like rows with descriptions.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-radio-list',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndRadioList {
  readonly #el: UndRadioListElement = inject<ElementRef<UndRadioListElement>>(ElementRef).nativeElement;

  /** Draws a hairline between rows. */
  @Input({ transform: booleanAttribute })
  set dividers(value: boolean) {
    this.#el.dividers = value;
  }
  get dividers(): UndRadioListElement['dividers'] {
    return this.#el.dividers;
  }

  /** Visible group label (referenced by `aria-labelledby`). */
  @Input()
  set label(value: UndRadioListElement['label']) {
    this.#el.label = value;
  }
  get label(): UndRadioListElement['label'] {
    return this.#el.label;
  }

  /** Help text for the group, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndRadioListElement['description']) {
    this.#el.description = value;
  }
  get description(): UndRadioListElement['description'] {
    return this.#el.description;
  }

  /** Error message for the group. Setting it marks the group invalid. */
  @Input()
  set error(value: UndRadioListElement['error']) {
    this.#el.error = value;
  }
  get error(): UndRadioListElement['error'] {
    return this.#el.error;
  }

  /** Value of the checked option (`''` when none is checked). */
  @Input()
  set value(value: UndRadioListElement['value']) {
    this.#el.value = value;
  }
  get value(): UndRadioListElement['value'] {
    return this.#el.value;
  }

  /** Value checked after a form reset (defaults to the initial value). */
  @Input()
  set defaultValue(value: UndRadioListElement['defaultValue']) {
    this.#el.defaultValue = value;
  }
  get defaultValue(): UndRadioListElement['defaultValue'] {
    return this.#el.defaultValue;
  }

  /** Name shared by the options and submitted with the form data. */
  @Input()
  set name(value: UndRadioListElement['name']) {
    this.#el.name = value;
  }
  get name(): UndRadioListElement['name'] {
    return this.#el.name;
  }

  /** Requires a choice before the form submits. */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndRadioListElement['required'] {
    return this.#el.required;
  }

  /** Disables every option. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndRadioListElement['disabled'] {
    return this.#el.disabled;
  }

  /** Layout of the options. Arrow keys work in both directions either way. */
  @Input()
  set orientation(value: UndRadioListElement['orientation']) {
    this.#el.orientation = value;
  }
  get orientation(): UndRadioListElement['orientation'] {
    return this.#el.orientation;
  }
}
