// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/checkbox.js';
import type { UndCheckbox as UndCheckboxElement } from '@und-ui/core';

/** A checkbox with label, description, error and an indeterminate state.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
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

  /** Initial checked state, restored on form reset (defaults to the initial `checked`). */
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

  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  @Input()
  set status(value: UndCheckboxElement['status']) {
    this.#el.status = value;
  }
  get status(): UndCheckboxElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  @Input()
  set statusMessage(value: UndCheckboxElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndCheckboxElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  @Input()
  set statusVariant(value: UndCheckboxElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndCheckboxElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndCheckboxElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  @Input()
  set labelTooltip(value: UndCheckboxElement['labelTooltip']) {
    this.#el.labelTooltip = value;
  }
  get labelTooltip(): UndCheckboxElement['labelTooltip'] {
    return this.#el.labelTooltip;
  }
}
