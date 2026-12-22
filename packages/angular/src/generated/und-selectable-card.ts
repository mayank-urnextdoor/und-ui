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

  /** Resting shadow depth: `none` (default), `low`, `med` or `high`. The selection ring layers on top. */
  @Input()
  set elevation(value: UndSelectableCardElement['elevation']) {
    this.#el.elevation = value;
  }
  get elevation(): UndSelectableCardElement['elevation'] {
    return this.#el.elevation;
  }

  /** Fills the card with a tone (`blue`, `cyan`, `green`, `orange`, `pink`, `purple`, `red`, `teal`, `yellow`, `gray`); the selection ring takes the tone's edge colour. */
  @Input()
  set color(value: UndSelectableCardElement['color']) {
    this.#el.color = value;
  }
  get color(): UndSelectableCardElement['color'] {
    return this.#el.color;
  }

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

  /** Initial checked state, restored on form reset (defaults to the initial `checked`). */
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

  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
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

  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  @Input()
  set status(value: UndSelectableCardElement['status']) {
    this.#el.status = value;
  }
  get status(): UndSelectableCardElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  @Input()
  set statusMessage(value: UndSelectableCardElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndSelectableCardElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  @Input()
  set statusVariant(value: UndSelectableCardElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndSelectableCardElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndSelectableCardElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  @Input()
  set labelTooltip(value: UndSelectableCardElement['labelTooltip']) {
    this.#el.labelTooltip = value;
  }
  get labelTooltip(): UndSelectableCardElement['labelTooltip'] {
    return this.#el.labelTooltip;
  }
}
