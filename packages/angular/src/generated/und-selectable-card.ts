// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/selectable-card.js';
import type { UndSelectableCard as UndSelectableCardElement } from '@und-ui/core';

/** A card that is a checkbox or radio, selectable anywhere on the card.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-selectable-card',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSelectableCard {
  readonly #el: UndSelectableCardElement = inject<ElementRef<UndSelectableCardElement>>(ElementRef).nativeElement;

  /** `checkbox` toggles on its own; `radio` selects one card of those that share a `name`. */
  @Input()
  set type(value: UndSelectableCardElement['type']) {
    this.#el.type = value;
  }
  get type(): UndSelectableCardElement['type'] {
    return this.#el.type;
  }

  /** Hides the check circle or box: the selected ring alone shows the state. The native input stays for keyboard, forms and assistive technology. */
  @Input({ transform: booleanAttribute })
  set hideIndicator(value: boolean) {
    this.#el.hideIndicator = value;
  }
  get hideIndicator(): UndSelectableCardElement['hideIndicator'] {
    return this.#el.hideIndicator;
  }

  /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
  @Input({ transform: booleanAttribute })
  set checked(value: boolean) {
    this.#el.checked = value;
  }
  get checked(): UndSelectableCardElement['checked'] {
    return this.#el.checked;
  }

  /** Checked state restored on form reset (defaults to the initial `checked`). */
  @Input()
  set defaultChecked(value: UndSelectableCardElement['defaultChecked']) {
    this.#el.defaultChecked = value;
  }
  get defaultChecked(): UndSelectableCardElement['defaultChecked'] {
    return this.#el.defaultChecked;
  }

  /** Value submitted with `name` when checked. */
  @Input()
  set value(value: UndSelectableCardElement['value']) {
    this.#el.value = value;
  }
  get value(): UndSelectableCardElement['value'] {
    return this.#el.value;
  }

  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  @Input()
  set label(value: UndSelectableCardElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSelectableCardElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndSelectableCardElement['description']) {
    this.#el.description = value;
  }
  get description(): UndSelectableCardElement['description'] {
    return this.#el.description;
  }

  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  @Input()
  set error(value: UndSelectableCardElement['error']) {
    this.#el.error = value;
  }
  get error(): UndSelectableCardElement['error'] {
    return this.#el.error;
  }

  /** Requires a value before the form submits (native constraint validation). */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndSelectableCardElement['required'] {
    return this.#el.required;
  }

  /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndSelectableCardElement['optional'] {
    return this.#el.optional;
  }

  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndSelectableCardElement['disabled'] {
    return this.#el.disabled;
  }

  /** Name submitted with the form data. */
  @Input()
  set name(value: UndSelectableCardElement['name']) {
    this.#el.name = value;
  }
  get name(): UndSelectableCardElement['name'] {
    return this.#el.name;
  }
}
