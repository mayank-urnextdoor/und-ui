// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/checkbox.js';
import type { UndCheckbox as UndCheckboxElement } from '@und-ui/core';

/** A checkbox with label, description, error and an indeterminate state. */
@Component({
  selector: 'und-checkbox',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCheckbox {
  readonly #el: UndCheckboxElement = inject<ElementRef<UndCheckboxElement>>(ElementRef).nativeElement;

  /** Mixed state (`aria-checked="mixed"`), for a parent of partly checked children. Cleared when the user toggles the checkbox. */
  @Input({ transform: booleanAttribute })
  set indeterminate(value: boolean) {
    this.#el.indeterminate = value;
  }
  get indeterminate(): UndCheckboxElement['indeterminate'] {
    return this.#el.indeterminate;
  }

  /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
  @Input({ transform: booleanAttribute })
  set checked(value: boolean) {
    this.#el.checked = value;
  }
  get checked(): UndCheckboxElement['checked'] {
    return this.#el.checked;
  }

  /** Checked state restored on form reset (defaults to the initial `checked`). */
  @Input()
  set defaultChecked(value: UndCheckboxElement['defaultChecked']) {
    this.#el.defaultChecked = value;
  }
  get defaultChecked(): UndCheckboxElement['defaultChecked'] {
    return this.#el.defaultChecked;
  }

  /** Value submitted with `name` when checked. */
  @Input()
  set value(value: UndCheckboxElement['value']) {
    this.#el.value = value;
  }
  get value(): UndCheckboxElement['value'] {
    return this.#el.value;
  }

  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  @Input()
  set label(value: UndCheckboxElement['label']) {
    this.#el.label = value;
  }
  get label(): UndCheckboxElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndCheckboxElement['description']) {
    this.#el.description = value;
  }
  get description(): UndCheckboxElement['description'] {
    return this.#el.description;
  }

  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  @Input()
  set error(value: UndCheckboxElement['error']) {
    this.#el.error = value;
  }
  get error(): UndCheckboxElement['error'] {
    return this.#el.error;
  }

  /** Requires a value before the form submits (native constraint validation). */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndCheckboxElement['required'] {
    return this.#el.required;
  }

  /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndCheckboxElement['optional'] {
    return this.#el.optional;
  }

  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndCheckboxElement['disabled'] {
    return this.#el.disabled;
  }

  /** Name submitted with the form data. */
  @Input()
  set name(value: UndCheckboxElement['name']) {
    this.#el.name = value;
  }
  get name(): UndCheckboxElement['name'] {
    return this.#el.name;
  }

  /** Native `input` from the inner checkbox. */
  @Output() readonly input = new EventEmitter<InputEvent>();
  /** Native `change` after the user toggles the checkbox. */
  @Output() readonly change = new EventEmitter<Event>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('input', (event) =>
      zone.run(() => this.input.emit(event as InputEvent)),
    );
    this.#el.addEventListener('change', (event) =>
      zone.run(() => this.change.emit(event as Event)),
    );
  }
}
