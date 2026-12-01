// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/text-field.js';
import type { UndTextField as UndTextFieldElement } from '@und-ui/core';

/** A labelled single-line text input with description and error. */
@Component({
  selector: 'und-text-field',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTextField {
  readonly #el: UndTextFieldElement = inject<ElementRef<UndTextFieldElement>>(ElementRef).nativeElement;

  /** Input type. */
  @Input()
  set type(value: UndTextFieldElement['type']) {
    this.#el.type = value;
  }
  get type(): UndTextFieldElement['type'] {
    return this.#el.type;
  }

  /** Current value. The `value` attribute also sets the default value that a form reset restores, as on a native input. */
  @Input()
  set value(value: UndTextFieldElement['value']) {
    this.#el.value = value;
  }
  get value(): UndTextFieldElement['value'] {
    return this.#el.value;
  }

  /** Value restored on form reset (defaults to the initial `value`). */
  @Input()
  set defaultValue(value: UndTextFieldElement['defaultValue']) {
    this.#el.defaultValue = value;
  }
  get defaultValue(): UndTextFieldElement['defaultValue'] {
    return this.#el.defaultValue;
  }

  /** Size of the field. */
  @Input()
  set size(value: UndTextFieldElement['size']) {
    this.#el.size = value;
  }
  get size(): UndTextFieldElement['size'] {
    return this.#el.size;
  }

  /** Makes the value read-only (still focusable and submitted). */
  @Input({ transform: booleanAttribute })
  set readOnly(value: boolean) {
    this.#el.readOnly = value;
  }
  get readOnly(): UndTextFieldElement['readOnly'] {
    return this.#el.readOnly;
  }

  /** Placeholder hint. Never a substitute for a label. */
  @Input()
  set placeholder(value: UndTextFieldElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndTextFieldElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Autofill hint, passed through (WCAG 1.3.5), for example `email` or `name`. */
  @Input()
  set autocomplete(value: UndTextFieldElement['autocomplete']) {
    this.#el.autocomplete = value;
  }
  get autocomplete(): UndTextFieldElement['autocomplete'] {
    return this.#el.autocomplete;
  }

  /** Virtual keyboard hint (`numeric`, `decimal`, `tel`, `email`, ...). */
  @Input()
  set inputMode(value: UndTextFieldElement['inputMode']) {
    this.#el.inputMode = value;
  }
  get inputMode(): UndTextFieldElement['inputMode'] {
    return this.#el.inputMode;
  }

  /** Label of the virtual keyboard's Enter key (`search`, `next`, `send`, ...). */
  @Input()
  set enterKeyHint(value: UndTextFieldElement['enterKeyHint']) {
    this.#el.enterKeyHint = value;
  }
  get enterKeyHint(): UndTextFieldElement['enterKeyHint'] {
    return this.#el.enterKeyHint;
  }

  /** Minimum length (native validation). */
  @Input()
  set minLength(value: UndTextFieldElement['minLength']) {
    this.#el.minLength = value;
  }
  get minLength(): UndTextFieldElement['minLength'] {
    return this.#el.minLength;
  }

  /** Maximum length (native, counted in UTF-16 code units). */
  @Input()
  set maxLength(value: UndTextFieldElement['maxLength']) {
    this.#el.maxLength = value;
  }
  get maxLength(): UndTextFieldElement['maxLength'] {
    return this.#el.maxLength;
  }

  /** Pattern the value must match (native validation). */
  @Input()
  set pattern(value: UndTextFieldElement['pattern']) {
    this.#el.pattern = value;
  }
  get pattern(): UndTextFieldElement['pattern'] {
    return this.#el.pattern;
  }

  /** Minimum for `type="number"`. */
  @Input()
  set min(value: UndTextFieldElement['min']) {
    this.#el.min = value;
  }
  get min(): UndTextFieldElement['min'] {
    return this.#el.min;
  }

  /** Maximum for `type="number"`. */
  @Input()
  set max(value: UndTextFieldElement['max']) {
    this.#el.max = value;
  }
  get max(): UndTextFieldElement['max'] {
    return this.#el.max;
  }

  /** Step for `type="number"`. */
  @Input()
  set step(value: UndTextFieldElement['step']) {
    this.#el.step = value;
  }
  get step(): UndTextFieldElement['step'] {
    return this.#el.step;
  }

  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  @Input()
  set label(value: UndTextFieldElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTextFieldElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndTextFieldElement['description']) {
    this.#el.description = value;
  }
  get description(): UndTextFieldElement['description'] {
    return this.#el.description;
  }

  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  @Input()
  set error(value: UndTextFieldElement['error']) {
    this.#el.error = value;
  }
  get error(): UndTextFieldElement['error'] {
    return this.#el.error;
  }

  /** Requires a value before the form submits (native constraint validation). */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndTextFieldElement['required'] {
    return this.#el.required;
  }

  /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndTextFieldElement['optional'] {
    return this.#el.optional;
  }

  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndTextFieldElement['disabled'] {
    return this.#el.disabled;
  }

  /** Name submitted with the form data. */
  @Input()
  set name(value: UndTextFieldElement['name']) {
    this.#el.name = value;
  }
  get name(): UndTextFieldElement['name'] {
    return this.#el.name;
  }

  /** Native `input` from the inner `<input>`, bubbling through the host. `event.isComposing` is true during IME composition. */
  @Output() readonly input = new EventEmitter<InputEvent>();
  /** Native `change`: fires when the value is committed, never in the middle of IME composition. */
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
