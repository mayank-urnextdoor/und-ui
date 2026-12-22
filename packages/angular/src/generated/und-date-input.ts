// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/date-input.js';
import type { UndDateInput as UndDateInputElement } from '@und-ui/core';

/** A text date field with a calendar popover.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-date-input',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndDateInput {
  readonly #el: UndDateInputElement = inject<ElementRef<UndDateInputElement>>(ElementRef).nativeElement;

  /** The date, `YYYY-MM-DD`, or empty. */
  @Input()
  set value(value: UndDateInputElement['value']) {
    this.#el.value = value;
  }
  get value(): UndDateInputElement['value'] {
    return this.#el.value;
  }

  /** Value restored on form reset (defaults to the initial `value`). */
  @Input()
  set defaultValue(value: UndDateInputElement['defaultValue']) {
    this.#el.defaultValue = value;
  }
  get defaultValue(): UndDateInputElement['defaultValue'] {
    return this.#el.defaultValue;
  }

  /** Earliest allowed date, `YYYY-MM-DD`. */
  @Input()
  set min(value: UndDateInputElement['min']) {
    this.#el.min = value;
  }
  get min(): UndDateInputElement['min'] {
    return this.#el.min;
  }

  /** Latest allowed date, `YYYY-MM-DD`. */
  @Input()
  set max(value: UndDateInputElement['max']) {
    this.#el.max = value;
  }
  get max(): UndDateInputElement['max'] {
    return this.#el.max;
  }

  /** BCP 47 tag for the text format and the calendar. Defaults to the page language. */
  @Input()
  set locale(value: UndDateInputElement['locale']) {
    this.#el.locale = value;
  }
  get locale(): UndDateInputElement['locale'] {
    return this.#el.locale;
  }

  /** Shows a clear button while the field has a value. */
  @Input({ transform: booleanAttribute })
  set clearable(value: boolean) {
    this.#el.clearable = value;
  }
  get clearable(): UndDateInputElement['clearable'] {
    return this.#el.clearable;
  }

  /** Formats the date shown while the field is not focused. Receives `YYYY-MM-DD`. Typing still uses the locale text. */
  @Input()
  set formatDate(value: UndDateInputElement['formatDate']) {
    this.#el.formatDate = value;
  }
  get formatDate(): UndDateInputElement['formatDate'] {
    return this.#el.formatDate;
  }

  /** `locale` shows and parses the locale order (`en-IN`: `dd/mm/yyyy`); `iso` shows `yyyy-mm-dd`. `date` (`Mar 21, 2026`), `date_long` (`March 21, 2026`), `date_weekday` (`Sat, Mar 21, 2026`) and `system_date` (`2026-03-21`) are display formats: the field shows them while it is not focused and switches to the editable locale text on focus. */
  @Input()
  set format(value: UndDateInputElement['format']) {
    this.#el.format = value;
  }
  get format(): UndDateInputElement['format'] {
    return this.#el.format;
  }

  /** Size of the field. */
  @Input()
  set size(value: UndDateInputElement['size']) {
    this.#el.size = value;
  }
  get size(): UndDateInputElement['size'] {
    return this.#el.size;
  }

  /** Makes the value read-only (the calendar button is disabled). */
  @Input({ transform: booleanAttribute })
  set readOnly(value: boolean) {
    this.#el.readOnly = value;
  }
  get readOnly(): UndDateInputElement['readOnly'] {
    return this.#el.readOnly;
  }

  /** Placeholder. Defaults to the format pattern, such as `dd/mm/yyyy`. */
  @Input()
  set placeholder(value: UndDateInputElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndDateInputElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Autofill hint, for example `bday`. Off by default. */
  @Input()
  set autocomplete(value: UndDateInputElement['autocomplete']) {
    this.#el.autocomplete = value;
  }
  get autocomplete(): UndDateInputElement['autocomplete'] {
    return this.#el.autocomplete;
  }

  /** First day of the week in the calendar, 0 (Sunday) to 6. */
  @Input()
  set weekStart(value: UndDateInputElement['weekStart']) {
    this.#el.weekStart = value;
  }
  get weekStart(): UndDateInputElement['weekStart'] {
    return this.#el.weekStart;
  }

  /** Months shown side by side in the calendar (1 to 3). */
  @Input()
  set months(value: UndDateInputElement['months']) {
    this.#el.months = value;
  }
  get months(): UndDateInputElement['months'] {
    return this.#el.months;
  }

  /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
  @Input()
  set isDateDisabled(value: UndDateInputElement['isDateDisabled']) {
    this.#el.isDateDisabled = value;
  }
  get isDateDisabled(): UndDateInputElement['isDateDisabled'] {
    return this.#el.isDateDisabled;
  }

  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  @Input()
  set label(value: UndDateInputElement['label']) {
    this.#el.label = value;
  }
  get label(): UndDateInputElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndDateInputElement['description']) {
    this.#el.description = value;
  }
  get description(): UndDateInputElement['description'] {
    return this.#el.description;
  }

  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  @Input()
  set error(value: UndDateInputElement['error']) {
    this.#el.error = value;
  }
  get error(): UndDateInputElement['error'] {
    return this.#el.error;
  }

  /** Requires a value before the form submits (native constraint validation). */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndDateInputElement['required'] {
    return this.#el.required;
  }

  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndDateInputElement['optional'] {
    return this.#el.optional;
  }

  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndDateInputElement['disabled'] {
    return this.#el.disabled;
  }

  /** Name submitted with the form data. */
  @Input()
  set name(value: UndDateInputElement['name']) {
    this.#el.name = value;
  }
  get name(): UndDateInputElement['name'] {
    return this.#el.name;
  }

  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  @Input()
  set status(value: UndDateInputElement['status']) {
    this.#el.status = value;
  }
  get status(): UndDateInputElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  @Input()
  set statusMessage(value: UndDateInputElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndDateInputElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  @Input()
  set statusVariant(value: UndDateInputElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndDateInputElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndDateInputElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  @Input()
  set labelTooltip(value: UndDateInputElement['labelTooltip']) {
    this.#el.labelTooltip = value;
  }
  get labelTooltip(): UndDateInputElement['labelTooltip'] {
    return this.#el.labelTooltip;
  }

  /** The date was committed (blur, Enter, or a calendar choice). `value` is `YYYY-MM-DD`, or empty. */
  @Output() readonly undChange = new EventEmitter<CustomEvent<{ value: string }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-change', (event) =>
      zone.run(() => this.undChange.emit(event as CustomEvent<{ value: string }>)),
    );
  }
}
