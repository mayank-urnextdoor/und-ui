// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/number-input.js';
import type { UndNumberInput as UndNumberInputElement } from '@und-ui/core';

/** A labelled number input with steppers and locale-aware formatting.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-number-input',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndNumberInput {
  readonly #el: UndNumberInputElement = inject<ElementRef<UndNumberInputElement>>(ElementRef).nativeElement;

  /** The numeric value, or `null` when empty. The `value` attribute also sets the default that a form reset restores. */
  @Input()
  set value(value: UndNumberInputElement['value']) {
    this.#el.value = value;
  }
  get value(): UndNumberInputElement['value'] {
    return this.#el.value;
  }

  /** Value restored on form reset (defaults to the initial `value`). */
  @Input()
  set defaultValue(value: UndNumberInputElement['defaultValue']) {
    this.#el.defaultValue = value;
  }
  get defaultValue(): UndNumberInputElement['defaultValue'] {
    return this.#el.defaultValue;
  }

  /** Smallest allowed value. Typed values are clamped to it on commit. */
  @Input()
  set min(value: UndNumberInputElement['min']) {
    this.#el.min = value;
  }
  get min(): UndNumberInputElement['min'] {
    return this.#el.min;
  }

  /** Largest allowed value. Typed values are clamped to it on commit. */
  @Input()
  set max(value: UndNumberInputElement['max']) {
    this.#el.max = value;
  }
  get max(): UndNumberInputElement['max'] {
    return this.#el.max;
  }

  /** Amount of Up, Down and the stepper buttons. */
  @Input()
  set step(value: UndNumberInputElement['step']) {
    this.#el.step = value;
  }
  get step(): UndNumberInputElement['step'] {
    return this.#el.step;
  }

  /** Amount of Page Up and Page Down (default: ten steps). */
  @Input()
  set largeStep(value: UndNumberInputElement['largeStep']) {
    this.#el.largeStep = value;
  }
  get largeStep(): UndNumberInputElement['largeStep'] {
    return this.#el.largeStep;
  }

  /** BCP 47 locale used to format and parse (for example `en-IN`, `de-DE`, `hi-IN-u-nu-deva`). Defaults to the page language. */
  @Input()
  set locale(value: UndNumberInputElement['locale']) {
    this.#el.locale = value;
  }
  get locale(): UndNumberInputElement['locale'] {
    return this.#el.locale;
  }

  /** ISO 4217 currency code (`INR`): formats as money. */
  @Input()
  set currency(value: UndNumberInputElement['currency']) {
    this.#el.currency = value;
  }
  get currency(): UndNumberInputElement['currency'] {
    return this.#el.currency;
  }

  /** Fewest fraction digits shown. */
  @Input()
  set minimumFractionDigits(value: UndNumberInputElement['minimumFractionDigits']) {
    this.#el.minimumFractionDigits = value;
  }
  get minimumFractionDigits(): UndNumberInputElement['minimumFractionDigits'] {
    return this.#el.minimumFractionDigits;
  }

  /** Most fraction digits shown (default 3, or the digits of `step`). */
  @Input()
  set maximumFractionDigits(value: UndNumberInputElement['maximumFractionDigits']) {
    this.#el.maximumFractionDigits = value;
  }
  get maximumFractionDigits(): UndNumberInputElement['maximumFractionDigits'] {
    return this.#el.maximumFractionDigits;
  }

  /** Turns thousands grouping off. */
  @Input({ transform: booleanAttribute })
  set noGrouping(value: boolean) {
    this.#el.noGrouping = value;
  }
  get noGrouping(): UndNumberInputElement['noGrouping'] {
    return this.#el.noGrouping;
  }

  /** Hides the stepper buttons (keyboard and wheel-free stepping still work). */
  @Input({ transform: booleanAttribute })
  set noSteppers(value: boolean) {
    this.#el.noSteppers = value;
  }
  get noSteppers(): UndNumberInputElement['noSteppers'] {
    return this.#el.noSteppers;
  }

  /** Size of the field. */
  @Input()
  set size(value: UndNumberInputElement['size']) {
    this.#el.size = value;
  }
  get size(): UndNumberInputElement['size'] {
    return this.#el.size;
  }

  /** Makes the value read-only (still focusable and submitted). */
  @Input({ transform: booleanAttribute })
  set readOnly(value: boolean) {
    this.#el.readOnly = value;
  }
  get readOnly(): UndNumberInputElement['readOnly'] {
    return this.#el.readOnly;
  }

  /** Placeholder hint. Never a substitute for a label. */
  @Input()
  set placeholder(value: UndNumberInputElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndNumberInputElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  @Input()
  set label(value: UndNumberInputElement['label']) {
    this.#el.label = value;
  }
  get label(): UndNumberInputElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndNumberInputElement['description']) {
    this.#el.description = value;
  }
  get description(): UndNumberInputElement['description'] {
    return this.#el.description;
  }

  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  @Input()
  set error(value: UndNumberInputElement['error']) {
    this.#el.error = value;
  }
  get error(): UndNumberInputElement['error'] {
    return this.#el.error;
  }

  /** Requires a value before the form submits (native constraint validation). */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndNumberInputElement['required'] {
    return this.#el.required;
  }

  /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndNumberInputElement['optional'] {
    return this.#el.optional;
  }

  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndNumberInputElement['disabled'] {
    return this.#el.disabled;
  }

  /** Name submitted with the form data. */
  @Input()
  set name(value: UndNumberInputElement['name']) {
    this.#el.name = value;
  }
  get name(): UndNumberInputElement['name'] {
    return this.#el.name;
  }

  /** The numeric value changed by user input. */
  @Output() readonly undValueChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-value-change', (event) =>
      zone.run(() => this.undValueChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
