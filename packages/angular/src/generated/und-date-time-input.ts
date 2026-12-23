// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/date-time-input.js';
import type { UndDateTimeInput as UndDateTimeInputElement } from '@und-ui/core';

/** A date and a time field in one group, with a local date-time value. */
@Component({
  selector: 'und-date-time-input',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndDateTimeInput {
  readonly #el: UndDateTimeInputElement = inject<ElementRef<UndDateTimeInputElement>>(ElementRef).nativeElement;

  /** The local date and time, `YYYY-MM-DDTHH:MM`, or empty. */
  @Input()
  set value(value: UndDateTimeInputElement['value']) {
    this.#el.value = value;
  }
  get value(): UndDateTimeInputElement['value'] {
    return this.#el.value;
  }

  /** Value restored on form reset (defaults to the initial `value`). */
  @Input()
  set defaultValue(value: UndDateTimeInputElement['defaultValue']) {
    this.#el.defaultValue = value;
  }
  get defaultValue(): UndDateTimeInputElement['defaultValue'] {
    return this.#el.defaultValue;
  }

  /** Validation status that does not block submission: `error`, `warning` or `success`. Both parts take the status colour and the message shows in a box under the row. */
  @Input()
  set status(value: UndDateTimeInputElement['status']) {
    this.#el.status = value;
  }
  get status(): UndDateTimeInputElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status`. */
  @Input()
  set statusMessage(value: UndDateTimeInputElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndDateTimeInputElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Shows a clear button in the date part while there is a value; it clears both parts. */
  @Input({ transform: booleanAttribute })
  set clearable(value: boolean) {
    this.#el.clearable = value;
  }
  get clearable(): UndDateTimeInputElement['clearable'] {
    return this.#el.clearable;
  }

  /** Display format of the date part (`locale`, `iso`, `date`, `date_long`, `date_weekday`, `system_date`). */
  @Input()
  set format(value: UndDateTimeInputElement['format']) {
    this.#el.format = value;
  }
  get format(): UndDateTimeInputElement['format'] {
    return this.#el.format;
  }

  /** Visible label of the group. */
  @Input()
  set label(value: UndDateTimeInputElement['label']) {
    this.#el.label = value;
  }
  get label(): UndDateTimeInputElement['label'] {
    return this.#el.label;
  }

  /** Help text, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndDateTimeInputElement['description']) {
    this.#el.description = value;
  }
  get description(): UndDateTimeInputElement['description'] {
    return this.#el.description;
  }

  /** Error message shown under the group, after a visually hidden "Error:". */
  @Input()
  set error(value: UndDateTimeInputElement['error']) {
    this.#el.error = value;
  }
  get error(): UndDateTimeInputElement['error'] {
    return this.#el.error;
  }

  /** Requires both parts. */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndDateTimeInputElement['required'] {
    return this.#el.required;
  }

  /** Disables both parts. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndDateTimeInputElement['disabled'] {
    return this.#el.disabled;
  }

  /** Makes both parts read-only. */
  @Input({ transform: booleanAttribute })
  set readOnly(value: boolean) {
    this.#el.readOnly = value;
  }
  get readOnly(): UndDateTimeInputElement['readOnly'] {
    return this.#el.readOnly;
  }

  /** Name submitted with the form data (`YYYY-MM-DDTHH:MM`). */
  @Input()
  set name(value: UndDateTimeInputElement['name']) {
    this.#el.name = value;
  }
  get name(): UndDateTimeInputElement['name'] {
    return this.#el.name;
  }

  /** Earliest allowed date-time, `YYYY-MM-DDTHH:MM`. */
  @Input()
  set min(value: UndDateTimeInputElement['min']) {
    this.#el.min = value;
  }
  get min(): UndDateTimeInputElement['min'] {
    return this.#el.min;
  }

  /** Latest allowed date-time, `YYYY-MM-DDTHH:MM`. */
  @Input()
  set max(value: UndDateTimeInputElement['max']) {
    this.#el.max = value;
  }
  get max(): UndDateTimeInputElement['max'] {
    return this.#el.max;
  }

  /** BCP 47 tag for both parts. Defaults to the page language. */
  @Input()
  set locale(value: UndDateTimeInputElement['locale']) {
    this.#el.locale = value;
  }
  get locale(): UndDateTimeInputElement['locale'] {
    return this.#el.locale;
  }

  /** `auto`, `12` or `24` for the time part. */
  @Input()
  set hourCycle(value: UndDateTimeInputElement['hourCycle']) {
    this.#el.hourCycle = value;
  }
  get hourCycle(): UndDateTimeInputElement['hourCycle'] {
    return this.#el.hourCycle;
  }

  /** Size of both parts. */
  @Input()
  set size(value: UndDateTimeInputElement['size']) {
    this.#el.size = value;
  }
  get size(): UndDateTimeInputElement['size'] {
    return this.#el.size;
  }

  /** First day of the week in the calendar. */
  @Input()
  set weekStart(value: UndDateTimeInputElement['weekStart']) {
    this.#el.weekStart = value;
  }
  get weekStart(): UndDateTimeInputElement['weekStart'] {
    return this.#el.weekStart;
  }

  /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
  @Input()
  set isDateDisabled(value: UndDateTimeInputElement['isDateDisabled']) {
    this.#el.isDateDisabled = value;
  }
  get isDateDisabled(): UndDateTimeInputElement['isDateDisabled'] {
    return this.#el.isDateDisabled;
  }

  /** A part was committed and the combined value changed. `value` is `YYYY-MM-DDTHH:MM`, or empty. */
  @Output() readonly undChange = new EventEmitter<CustomEvent<{ value: string }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-change', (event) =>
      zone.run(() => this.undChange.emit(event as CustomEvent<{ value: string }>)),
    );
  }
}
