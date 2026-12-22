// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/switch.js';
import type { UndSwitch as UndSwitchElement } from '@und-ui/core';

/** An on/off switch with label, description and error.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-switch',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSwitch {
  readonly #el: UndSwitchElement = inject<ElementRef<UndSwitchElement>>(ElementRef).nativeElement;

  /** Which side of the switch the label sits on: `end` (default) or `start`. */
  @Input()
  set labelPosition(value: UndSwitchElement['labelPosition']) {
    this.#el.labelPosition = value;
  }
  get labelPosition(): UndSwitchElement['labelPosition'] {
    return this.#el.labelPosition;
  }

  /** `hug` (default) keeps the label next to the switch; `spread` pushes the label and the switch to opposite ends of the row (settings lists). */
  @Input()
  set labelSpacing(value: UndSwitchElement['labelSpacing']) {
    this.#el.labelSpacing = value;
  }
  get labelSpacing(): UndSwitchElement['labelSpacing'] {
    return this.#el.labelSpacing;
  }

  /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
  @Input({ transform: booleanAttribute })
  set checked(value: boolean) {
    this.#el.checked = value;
  }
  get checked(): UndSwitchElement['checked'] {
    return this.#el.checked;
  }

  /** Initial checked state, restored on form reset (defaults to the initial `checked`). */
  @Input()
  set defaultChecked(value: UndSwitchElement['defaultChecked']) {
    this.#el.defaultChecked = value;
  }
  get defaultChecked(): UndSwitchElement['defaultChecked'] {
    return this.#el.defaultChecked;
  }

  /** Value submitted with `name` when checked. */
  @Input()
  set value(value: UndSwitchElement['value']) {
    this.#el.value = value;
  }
  get value(): UndSwitchElement['value'] {
    return this.#el.value;
  }

  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  @Input()
  set label(value: UndSwitchElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSwitchElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndSwitchElement['description']) {
    this.#el.description = value;
  }
  get description(): UndSwitchElement['description'] {
    return this.#el.description;
  }

  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  @Input()
  set error(value: UndSwitchElement['error']) {
    this.#el.error = value;
  }
  get error(): UndSwitchElement['error'] {
    return this.#el.error;
  }

  /** Requires a value before the form submits (native constraint validation). */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndSwitchElement['required'] {
    return this.#el.required;
  }

  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndSwitchElement['optional'] {
    return this.#el.optional;
  }

  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndSwitchElement['disabled'] {
    return this.#el.disabled;
  }

  /** Name submitted with the form data. */
  @Input()
  set name(value: UndSwitchElement['name']) {
    this.#el.name = value;
  }
  get name(): UndSwitchElement['name'] {
    return this.#el.name;
  }

  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  @Input()
  set status(value: UndSwitchElement['status']) {
    this.#el.status = value;
  }
  get status(): UndSwitchElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  @Input()
  set statusMessage(value: UndSwitchElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndSwitchElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  @Input()
  set statusVariant(value: UndSwitchElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndSwitchElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndSwitchElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  @Input()
  set labelTooltip(value: UndSwitchElement['labelTooltip']) {
    this.#el.labelTooltip = value;
  }
  get labelTooltip(): UndSwitchElement['labelTooltip'] {
    return this.#el.labelTooltip;
  }
}
