// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/calendar.js';
import type { UndCalendar as UndCalendarElement } from '@und-ui/core';

/** A month grid for choosing a date or a date range. */
@Component({
  selector: 'und-calendar',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCalendar {
  readonly #el: UndCalendarElement = inject<ElementRef<UndCalendarElement>>(ElementRef).nativeElement;

  /** `single` selects one date, `range` selects a start and an end. */
  @Input()
  set mode(value: UndCalendarElement['mode']) {
    this.#el.mode = value;
  }
  get mode(): UndCalendarElement['mode'] {
    return this.#el.mode;
  }

  /** Selected date in single mode, `YYYY-MM-DD`. */
  @Input()
  set value(value: UndCalendarElement['value']) {
    this.#el.value = value;
  }
  get value(): UndCalendarElement['value'] {
    return this.#el.value;
  }

  /** Range start in range mode, `YYYY-MM-DD`. */
  @Input()
  set start(value: UndCalendarElement['start']) {
    this.#el.start = value;
  }
  get start(): UndCalendarElement['start'] {
    return this.#el.start;
  }

  /** Range end in range mode, `YYYY-MM-DD`. */
  @Input()
  set end(value: UndCalendarElement['end']) {
    this.#el.end = value;
  }
  get end(): UndCalendarElement['end'] {
    return this.#el.end;
  }

  /** Earliest selectable date, `YYYY-MM-DD`. */
  @Input()
  set min(value: UndCalendarElement['min']) {
    this.#el.min = value;
  }
  get min(): UndCalendarElement['min'] {
    return this.#el.min;
  }

  /** Latest selectable date, `YYYY-MM-DD`. */
  @Input()
  set max(value: UndCalendarElement['max']) {
    this.#el.max = value;
  }
  get max(): UndCalendarElement['max'] {
    return this.#el.max;
  }

  /** Number of months shown side by side (1 to 3). */
  @Input()
  set months(value: UndCalendarElement['months']) {
    this.#el.months = value;
  }
  get months(): UndCalendarElement['months'] {
    return this.#el.months;
  }

  /** BCP 47 tag for names and week data. Defaults to the language of the page. */
  @Input()
  set locale(value: UndCalendarElement['locale']) {
    this.#el.locale = value;
  }
  get locale(): UndCalendarElement['locale'] {
    return this.#el.locale;
  }

  /** First day of the week, 0 (Sunday) to 6 (Saturday). Defaults to the locale's. */
  @Input()
  set weekStart(value: UndCalendarElement['weekStart']) {
    this.#el.weekStart = value;
  }
  get weekStart(): UndCalendarElement['weekStart'] {
    return this.#el.weekStart;
  }

  /** Hides the days of neighbouring months. */
  @Input({ transform: booleanAttribute })
  set hideOutsideDays(value: boolean) {
    this.#el.hideOutsideDays = value;
  }
  get hideOutsideDays(): UndCalendarElement['hideOutsideDays'] {
    return this.#el.hideOutsideDays;
  }

  /** Overrides "today" (`YYYY-MM-DD`), for tests and server rendering. */
  @Input()
  set today(value: UndCalendarElement['today']) {
    this.#el.today = value;
  }
  get today(): UndCalendarElement['today'] {
    return this.#el.today;
  }

  /** Date (`YYYY-MM-DD`) whose month is shown, and which holds the focus, while nothing is selected. Defaults to today. */
  @Input()
  set focusDate(value: UndCalendarElement['focusDate']) {
    this.#el.focusDate = value;
  }
  get focusDate(): UndCalendarElement['focusDate'] {
    return this.#el.focusDate;
  }

  /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. Disabled days stay reachable by keyboard and are exposed as `aria-disabled`. */
  @Input()
  set isDateDisabled(value: UndCalendarElement['isDateDisabled']) {
    this.#el.isDateDisabled = value;
  }
  get isDateDisabled(): UndCalendarElement['isDateDisabled'] {
    return this.#el.isDateDisabled;
  }

  /** A date was chosen. In range mode it fires after each of the two clicks. */
  @Output() readonly undChange = new EventEmitter<CustomEvent<unknown>>();
  /** The first visible month changed. */
  @Output() readonly undViewChange = new EventEmitter<CustomEvent<{ year: number; month: number }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-change', (event) =>
      zone.run(() => this.undChange.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-view-change', (event) =>
      zone.run(() => this.undViewChange.emit(event as CustomEvent<{ year: number; month: number }>)),
    );
  }
}
