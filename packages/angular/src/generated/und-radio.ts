// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/radio.js';
import type { UndRadio as UndRadioElement } from '@und-ui/core';

/** One option of a radio group. */
@Component({
  selector: 'und-radio',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndRadio {
  readonly #el: UndRadioElement = inject<ElementRef<UndRadioElement>>(ElementRef).nativeElement;

  /** Value submitted, and the group's `value`, when this option is checked. */
  @Input()
  set value(value: UndRadioElement['value']) {
    this.#el.value = value;
  }
  get value(): UndRadioElement['value'] {
    return this.#el.value;
  }

  /** Visible label text (or pass the label as children). */
  @Input()
  set label(value: UndRadioElement['label']) {
    this.#el.label = value;
  }
  get label(): UndRadioElement['label'] {
    return this.#el.label;
  }

  /** Help text under the option label. */
  @Input()
  set description(value: UndRadioElement['description']) {
    this.#el.description = value;
  }
  get description(): UndRadioElement['description'] {
    return this.#el.description;
  }

  /** Whether this option is checked. The group keeps it in sync; as an attribute it marks the option checked by default. */
  @Input({ transform: booleanAttribute })
  set checked(value: boolean) {
    this.#el.checked = value;
  }
  get checked(): UndRadioElement['checked'] {
    return this.#el.checked;
  }

  /** Disables this option only. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndRadioElement['disabled'] {
    return this.#el.disabled;
  }
}
