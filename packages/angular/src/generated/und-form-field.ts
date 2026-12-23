// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/form-field.js';
import type { UndFormField as UndFormFieldElement } from '@und-ui/core';

/** Label, description and error wiring for any form control. */
@Component({
  selector: 'und-form-field',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndFormField {
  readonly #el: UndFormFieldElement = inject<ElementRef<UndFormFieldElement>>(ElementRef).nativeElement;

  /** Visible label text. */
  @Input()
  set label(value: UndFormFieldElement['label']) {
    this.#el.label = value;
  }
  get label(): UndFormFieldElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndFormFieldElement['description']) {
    this.#el.description = value;
  }
  get description(): UndFormFieldElement['description'] {
    return this.#el.description;
  }

  /** Error message. Marks the control invalid and shows the message, prefixed with a visually hidden "Error:". */
  @Input()
  set error(value: UndFormFieldElement['error']) {
    this.#el.error = value;
  }
  get error(): UndFormFieldElement['error'] {
    return this.#el.error;
  }

  /** Marks the control required (also sets `required` on a native control). */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndFormFieldElement['required'] {
    return this.#el.required;
  }

  /** Shows an "Optional" marker after the label. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndFormFieldElement['optional'] {
    return this.#el.optional;
  }

  /** Non-blocking status: `warning` or `success` (or `error`, which marks the control invalid without a custom validity message). A non-empty `error` always wins. */
  @Input()
  set status(value: UndFormFieldElement['status']) {
    this.#el.status = value;
  }
  get status(): UndFormFieldElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status`. */
  @Input()
  set statusMessage(value: UndFormFieldElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndFormFieldElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** `detached` (default: its own box with an icon) or `attached` (tucked under a bordered control such as a native input styled as a text field). */
  @Input()
  set statusVariant(value: UndFormFieldElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndFormFieldElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** Hides the label and description visually; they stay in the accessibility tree. */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndFormFieldElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader). */
  @Input()
  set labelTooltip(value: UndFormFieldElement['labelTooltip']) {
    this.#el.labelTooltip = value;
  }
  get labelTooltip(): UndFormFieldElement['labelTooltip'] {
    return this.#el.labelTooltip;
  }

  /** Shows the label as disabled (and disables a native control inside). */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndFormFieldElement['disabled'] {
    return this.#el.disabled;
  }
}
