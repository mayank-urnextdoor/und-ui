// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/date-range-input.js';
import type { UndDateRangeInput as UndDateRangeInputElement } from '@und-ui/core';

/** A start and end date field with a range calendar.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-date-range-input',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndDateRangeInput {
  readonly #el: UndDateRangeInputElement = inject<ElementRef<UndDateRangeInputElement>>(ElementRef).nativeElement;

  /** Shows a clear button while the range is set. */
  @Input({ transform: booleanAttribute })
  set clearable(value: boolean) {
    this.#el.clearable = value;
  }
  get clearable(): UndDateRangeInputElement['clearable'] {
    return this.#el.clearable;
  }

  /** Range start, `YYYY-MM-DD`, or empty. */
  @Input()
  set start(value: UndDateRangeInputElement['start']) {
    this.#el.start = value;
  }
  get start(): UndDateRangeInputElement['start'] {
    return this.#el.start;
  }

  /** Range end, `YYYY-MM-DD`, or empty. */
  @Input()
  set end(value: UndDateRangeInputElement['end']) {
    this.#el.end = value;
  }
  get end(): UndDateRangeInputElement['end'] {
    return this.#el.end;
  }

  /** Start restored on form reset (defaults to the initial `start`). */
  @Input()
  set defaultStart(value: UndDateRangeInputElement['defaultStart']) {
    this.#el.defaultStart = value;
  }
  get defaultStart(): UndDateRangeInputElement['defaultStart'] {
    return this.#el.defaultStart;
  }

  /** End restored on form reset (defaults to the initial `end`). */
  @Input()
  set defaultEnd(value: UndDateRangeInputElement['defaultEnd']) {
    this.#el.defaultEnd = value;
  }
  get defaultEnd(): UndDateRangeInputElement['defaultEnd'] {
    return this.#el.defaultEnd;
  }

  /** Earliest allowed date, `YYYY-MM-DD`. */
  @Input()
  set min(value: UndDateRangeInputElement['min']) {
    this.#el.min = value;
  }
  get min(): UndDateRangeInputElement['min'] {
    return this.#el.min;
  }

  /** Latest allowed date, `YYYY-MM-DD`. */
  @Input()
  set max(value: UndDateRangeInputElement['max']) {
    this.#el.max = value;
  }
  get max(): UndDateRangeInputElement['max'] {
    return this.#el.max;
  }

  /** BCP 47 tag for the text format and the calendar. Defaults to the page language. */
  @Input()
  set locale(value: UndDateRangeInputElement['locale']) {
    this.#el.locale = value;
  }
  get locale(): UndDateRangeInputElement['locale'] {
    return this.#el.locale;
  }

  /** `locale` shows and parses the locale order; `iso` shows `yyyy-mm-dd`. */
  @Input()
  set format(value: UndDateRangeInputElement['format']) {
    this.#el.format = value;
  }
  get format(): UndDateRangeInputElement['format'] {
    return this.#el.format;
  }

  /** Size of the field. */
  @Input()
  set size(value: UndDateRangeInputElement['size']) {
    this.#el.size = value;
  }
  get size(): UndDateRangeInputElement['size'] {
    return this.#el.size;
  }

  /** Makes the values read-only. */
  @Input({ transform: booleanAttribute })
  set readOnly(value: boolean) {
    this.#el.readOnly = value;
  }
  get readOnly(): UndDateRangeInputElement['readOnly'] {
    return this.#el.readOnly;
  }

  /** Prompt shown while the range is empty and the field is not being edited. Defaults to "Select date range". */
  @Input()
  set placeholder(value: UndDateRangeInputElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndDateRangeInputElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** First day of the week in the calendar, 0 (Sunday) to 6. */
  @Input()
  set weekStart(value: UndDateRangeInputElement['weekStart']) {
    this.#el.weekStart = value;
  }
  get weekStart(): UndDateRangeInputElement['weekStart'] {
    return this.#el.weekStart;
  }

  /** Months shown side by side in the calendar (1 to 3). Two is the default. */
  @Input()
  set months(value: UndDateRangeInputElement['months']) {
    this.#el.months = value;
  }
  get months(): UndDateRangeInputElement['months'] {
    return this.#el.months;
  }

  /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
  @Input()
  set isDateDisabled(value: UndDateRangeInputElement['isDateDisabled']) {
    this.#el.isDateDisabled = value;
  }
  get isDateDisabled(): UndDateRangeInputElement['isDateDisabled'] {
    return this.#el.isDateDisabled;
  }

  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  @Input()
  set label(value: UndDateRangeInputElement['label']) {
    this.#el.label = value;
  }
  get label(): UndDateRangeInputElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndDateRangeInputElement['description']) {
    this.#el.description = value;
  }
  get description(): UndDateRangeInputElement['description'] {
    return this.#el.description;
  }

  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  @Input()
  set error(value: UndDateRangeInputElement['error']) {
    this.#el.error = value;
  }
  get error(): UndDateRangeInputElement['error'] {
    return this.#el.error;
  }

  /** Requires a value before the form submits (native constraint validation). */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndDateRangeInputElement['required'] {
    return this.#el.required;
  }

  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndDateRangeInputElement['optional'] {
    return this.#el.optional;
  }

  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndDateRangeInputElement['disabled'] {
    return this.#el.disabled;
  }

  /** Name submitted with the form data. */
  @Input()
  set name(value: UndDateRangeInputElement['name']) {
    this.#el.name = value;
  }
  get name(): UndDateRangeInputElement['name'] {
    return this.#el.name;
  }

  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  @Input()
  set status(value: UndDateRangeInputElement['status']) {
    this.#el.status = value;
  }
  get status(): UndDateRangeInputElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  @Input()
  set statusMessage(value: UndDateRangeInputElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndDateRangeInputElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  @Input()
  set statusVariant(value: UndDateRangeInputElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndDateRangeInputElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndDateRangeInputElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  @Input()
  set labelTooltip(value: UndDateRangeInputElement['labelTooltip']) {
    this.#el.labelTooltip = value;
  }
  get labelTooltip(): UndDateRangeInputElement['labelTooltip'] {
    return this.#el.labelTooltip;
  }

  /** The range was committed: both dates are set or both are empty. */
  @Output() readonly undChange = new EventEmitter<CustomEvent<{ start: string; end: string }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-change', (event) =>
      zone.run(() => this.undChange.emit(event as CustomEvent<{ start: string; end: string }>)),
    );
  }
}
