// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/time-input.js';
import type { UndTimeInput as UndTimeInputElement } from '@und-ui/core';

/** A text time field with a locale-aware 12 or 24-hour format.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-time-input',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTimeInput {
  readonly #el: UndTimeInputElement = inject<ElementRef<UndTimeInputElement>>(ElementRef).nativeElement;

  /** Shows a clear button while the field has a value. */
  @Input({ transform: booleanAttribute })
  set clearable(value: boolean) {
    this.#el.clearable = value;
  }
  get clearable(): UndTimeInputElement['clearable'] {
    return this.#el.clearable;
  }

  /** Shows and accepts seconds. The value is then `HH:MM:SS`. */
  @Input({ transform: booleanAttribute })
  set seconds(value: boolean) {
    this.#el.seconds = value;
  }
  get seconds(): UndTimeInputElement['seconds'] {
    return this.#el.seconds;
  }

  /** The time, `HH:MM` (24-hour), or empty. */
  @Input()
  set value(value: UndTimeInputElement['value']) {
    this.#el.value = value;
  }
  get value(): UndTimeInputElement['value'] {
    return this.#el.value;
  }

  /** Value restored on form reset (defaults to the initial `value`). */
  @Input()
  set defaultValue(value: UndTimeInputElement['defaultValue']) {
    this.#el.defaultValue = value;
  }
  get defaultValue(): UndTimeInputElement['defaultValue'] {
    return this.#el.defaultValue;
  }

  /** Earliest allowed time, `HH:MM`. */
  @Input()
  set min(value: UndTimeInputElement['min']) {
    this.#el.min = value;
  }
  get min(): UndTimeInputElement['min'] {
    return this.#el.min;
  }

  /** Latest allowed time, `HH:MM`. */
  @Input()
  set max(value: UndTimeInputElement['max']) {
    this.#el.max = value;
  }
  get max(): UndTimeInputElement['max'] {
    return this.#el.max;
  }

  /** Minutes added or removed by the Up and Down Arrow keys. */
  @Input()
  set step(value: UndTimeInputElement['step']) {
    this.#el.step = value;
  }
  get step(): UndTimeInputElement['step'] {
    return this.#el.step;
  }

  /** BCP 47 tag for the format. Defaults to the page language. */
  @Input()
  set locale(value: UndTimeInputElement['locale']) {
    this.#el.locale = value;
  }
  get locale(): UndTimeInputElement['locale'] {
    return this.#el.locale;
  }

  /** `auto` follows the locale (`en-IN` is 12-hour, `de` is 24-hour); `12` and `24` force it. */
  @Input()
  set hourCycle(value: UndTimeInputElement['hourCycle']) {
    this.#el.hourCycle = value;
  }
  get hourCycle(): UndTimeInputElement['hourCycle'] {
    return this.#el.hourCycle;
  }

  /** Size of the field. */
  @Input()
  set size(value: UndTimeInputElement['size']) {
    this.#el.size = value;
  }
  get size(): UndTimeInputElement['size'] {
    return this.#el.size;
  }

  /** Makes the value read-only. */
  @Input({ transform: booleanAttribute })
  set readOnly(value: boolean) {
    this.#el.readOnly = value;
  }
  get readOnly(): UndTimeInputElement['readOnly'] {
    return this.#el.readOnly;
  }

  /** Placeholder. Defaults to the format pattern, such as `hh:mm am`. */
  @Input()
  set placeholder(value: UndTimeInputElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndTimeInputElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Autofill hint. Off by default. */
  @Input()
  set autocomplete(value: UndTimeInputElement['autocomplete']) {
    this.#el.autocomplete = value;
  }
  get autocomplete(): UndTimeInputElement['autocomplete'] {
    return this.#el.autocomplete;
  }

  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  @Input()
  set label(value: UndTimeInputElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTimeInputElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndTimeInputElement['description']) {
    this.#el.description = value;
  }
  get description(): UndTimeInputElement['description'] {
    return this.#el.description;
  }

  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  @Input()
  set error(value: UndTimeInputElement['error']) {
    this.#el.error = value;
  }
  get error(): UndTimeInputElement['error'] {
    return this.#el.error;
  }

  /** Requires a value before the form submits (native constraint validation). */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndTimeInputElement['required'] {
    return this.#el.required;
  }

  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndTimeInputElement['optional'] {
    return this.#el.optional;
  }

  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndTimeInputElement['disabled'] {
    return this.#el.disabled;
  }

  /** Name submitted with the form data. */
  @Input()
  set name(value: UndTimeInputElement['name']) {
    this.#el.name = value;
  }
  get name(): UndTimeInputElement['name'] {
    return this.#el.name;
  }

  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  @Input()
  set status(value: UndTimeInputElement['status']) {
    this.#el.status = value;
  }
  get status(): UndTimeInputElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  @Input()
  set statusMessage(value: UndTimeInputElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndTimeInputElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  @Input()
  set statusVariant(value: UndTimeInputElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndTimeInputElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndTimeInputElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  @Input()
  set labelTooltip(value: UndTimeInputElement['labelTooltip']) {
    this.#el.labelTooltip = value;
  }
  get labelTooltip(): UndTimeInputElement['labelTooltip'] {
    return this.#el.labelTooltip;
  }

  /** The time was committed (blur, Enter, or a key step). `value` is `HH:MM`, or empty. */
  @Output() readonly undChange = new EventEmitter<CustomEvent<{ value: string }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-change', (event) =>
      zone.run(() => this.undChange.emit(event as CustomEvent<{ value: string }>)),
    );
  }
}
