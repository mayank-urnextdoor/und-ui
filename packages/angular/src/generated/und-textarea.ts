// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/textarea.js';
import type { UndTextarea as UndTextareaElement } from '@und-ui/core';

/** A labelled multi-line text input that can grow with its content.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-textarea',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTextarea {
  readonly #el: UndTextareaElement = inject<ElementRef<UndTextareaElement>>(ElementRef).nativeElement;

  /** Size: `lg` adds block padding (`sm` and `md` match Astryx and look alike). */
  @Input()
  set size(value: UndTextareaElement['size']) {
    this.#el.size = value;
  }
  get size(): UndTextareaElement['size'] {
    return this.#el.size;
  }

  /** Shows a character counter in the bottom corner. With `maxlength` it reads "12/200" and turns red at the limit. */
  @Input({ transform: booleanAttribute })
  set showCount(value: boolean) {
    this.#el.showCount = value;
  }
  get showCount(): UndTextareaElement['showCount'] {
    return this.#el.showCount;
  }

  /** Current value. The initial value is also the default restored by a form reset, as on a native textarea. */
  @Input()
  set value(value: UndTextareaElement['value']) {
    this.#el.value = value;
  }
  get value(): UndTextareaElement['value'] {
    return this.#el.value;
  }

  /** Value restored on form reset (defaults to the initial `value`). */
  @Input()
  set defaultValue(value: UndTextareaElement['defaultValue']) {
    this.#el.defaultValue = value;
  }
  get defaultValue(): UndTextareaElement['defaultValue'] {
    return this.#el.defaultValue;
  }

  /** Visible rows (the minimum while auto-resizing). */
  @Input()
  set rows(value: UndTextareaElement['rows']) {
    this.#el.rows = value;
  }
  get rows(): UndTextareaElement['rows'] {
    return this.#el.rows;
  }

  /** Grows the field with its content (up to `--und-textarea-max-height`). */
  @Input({ transform: booleanAttribute })
  set autoResize(value: boolean) {
    this.#el.autoResize = value;
  }
  get autoResize(): UndTextareaElement['autoResize'] {
    return this.#el.autoResize;
  }

  /** Which directions the user can resize the field in. */
  @Input()
  set resize(value: UndTextareaElement['resize']) {
    this.#el.resize = value;
  }
  get resize(): UndTextareaElement['resize'] {
    return this.#el.resize;
  }

  /** Makes the value read-only (still focusable and submitted). */
  @Input({ transform: booleanAttribute })
  set readOnly(value: boolean) {
    this.#el.readOnly = value;
  }
  get readOnly(): UndTextareaElement['readOnly'] {
    return this.#el.readOnly;
  }

  /** Placeholder hint. Never a substitute for a label. */
  @Input()
  set placeholder(value: UndTextareaElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndTextareaElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Autofill hint, passed through (WCAG 1.3.5). */
  @Input()
  set autocomplete(value: UndTextareaElement['autocomplete']) {
    this.#el.autocomplete = value;
  }
  get autocomplete(): UndTextareaElement['autocomplete'] {
    return this.#el.autocomplete;
  }

  /** Minimum length (native validation). */
  @Input()
  set minLength(value: UndTextareaElement['minLength']) {
    this.#el.minLength = value;
  }
  get minLength(): UndTextareaElement['minLength'] {
    return this.#el.minLength;
  }

  /** Maximum length (native, counted in UTF-16 code units). */
  @Input()
  set maxLength(value: UndTextareaElement['maxLength']) {
    this.#el.maxLength = value;
  }
  get maxLength(): UndTextareaElement['maxLength'] {
    return this.#el.maxLength;
  }

  /** Shows a spinner inside the box and marks the textarea `aria-busy`. */
  @Input({ transform: booleanAttribute })
  set loading(value: boolean) {
    this.#el.loading = value;
  }
  get loading(): UndTextareaElement['loading'] {
    return this.#el.loading;
  }

  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  @Input()
  set label(value: UndTextareaElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTextareaElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndTextareaElement['description']) {
    this.#el.description = value;
  }
  get description(): UndTextareaElement['description'] {
    return this.#el.description;
  }

  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  @Input()
  set error(value: UndTextareaElement['error']) {
    this.#el.error = value;
  }
  get error(): UndTextareaElement['error'] {
    return this.#el.error;
  }

  /** Requires a value before the form submits (native constraint validation). */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndTextareaElement['required'] {
    return this.#el.required;
  }

  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndTextareaElement['optional'] {
    return this.#el.optional;
  }

  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndTextareaElement['disabled'] {
    return this.#el.disabled;
  }

  /** Name submitted with the form data. */
  @Input()
  set name(value: UndTextareaElement['name']) {
    this.#el.name = value;
  }
  get name(): UndTextareaElement['name'] {
    return this.#el.name;
  }

  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  @Input()
  set status(value: UndTextareaElement['status']) {
    this.#el.status = value;
  }
  get status(): UndTextareaElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  @Input()
  set statusMessage(value: UndTextareaElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndTextareaElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  @Input()
  set statusVariant(value: UndTextareaElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndTextareaElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndTextareaElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  @Input()
  set labelTooltip(value: UndTextareaElement['labelTooltip']) {
    this.#el.labelTooltip = value;
  }
  get labelTooltip(): UndTextareaElement['labelTooltip'] {
    return this.#el.labelTooltip;
  }
}
