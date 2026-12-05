// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/text-field.js';
import type { UndTextField as UndTextFieldElement } from '@und-ui/core';

/** A labelled single-line text input with description and error.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-text-field',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTextField {
  readonly #el: UndTextFieldElement = inject<ElementRef<UndTextFieldElement>>(ElementRef).nativeElement;

  /** Shows a clear button while the input has a value. */
  @Input({ transform: booleanAttribute })
  set clearable(value: boolean) {
    this.#el.clearable = value;
  }
  get clearable(): UndTextFieldElement['clearable'] {
    return this.#el.clearable;
  }

  /** Shows a spinner at the end of the input (async validation, search). */
  @Input({ transform: booleanAttribute })
  set loading(value: boolean) {
    this.#el.loading = value;
  }
  get loading(): UndTextFieldElement['loading'] {
    return this.#el.loading;
  }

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

  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  @Input()
  set status(value: UndTextFieldElement['status']) {
    this.#el.status = value;
  }
  get status(): UndTextFieldElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  @Input()
  set statusMessage(value: UndTextFieldElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndTextFieldElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  @Input()
  set statusVariant(value: UndTextFieldElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndTextFieldElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndTextFieldElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  @Input()
  set labelTooltip(value: UndTextFieldElement['labelTooltip']) {
    this.#el.labelTooltip = value;
  }
  get labelTooltip(): UndTextFieldElement['labelTooltip'] {
    return this.#el.labelTooltip;
  }

  /** The clear button emptied the input (an `input` event fires too). */
  @Output() readonly undClear = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-clear', (event) =>
      zone.run(() => this.undClear.emit(event as CustomEvent<unknown>)),
    );
  }
}
