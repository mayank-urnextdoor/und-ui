// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/timestamp.js';
import type { UndTimestamp as UndTimestampElement } from '@und-ui/core';

/** A formatted date and time in a time element. */
@Component({
  selector: 'und-timestamp',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTimestamp {
  readonly #el: UndTimestampElement = inject<ElementRef<UndTimestampElement>>(ElementRef).nativeElement;

  /** The moment: an ISO 8601 string, a `Date` or epoch milliseconds. */
  @Input()
  set datetime(value: UndTimestampElement['datetime']) {
    this.#el.datetime = value;
  }
  get datetime(): UndTimestampElement['datetime'] {
    return this.#el.datetime;
  }

  /** `absolute` writes the date and time, `relative` writes "3 hours ago" and keeps it current while the element is visible. */
  @Input()
  set mode(value: UndTimestampElement['mode']) {
    this.#el.mode = value;
  }
  get mode(): UndTimestampElement['mode'] {
    return this.#el.mode;
  }

  /** What an absolute timestamp shows: `datetime` ("Feb 19, 2026, 10:30 PM"), `date` ("Feb 19, 2026"), `time` ("10:30 PM"), `date-long` ("February 19, 2026"), `date-weekday` ("Thu, Feb 19, 2026"), or the locale-independent `system-date` ("2026-02-19"), `system-datetime` ("2026-02-19 22:30:00"), `system-time` ("22:30:00") and `unix-seconds`. `date-style` and `time-style` refine `datetime`, `date` and `time`. */
  @Input()
  set format(value: UndTimestampElement['format']) {
    this.#el.format = value;
  }
  get format(): UndTimestampElement['format'] {
    return this.#el.format;
  }

  /** `Intl.DateTimeFormat` date style (default `medium`). */
  @Input()
  set dateStyle(value: UndTimestampElement['dateStyle']) {
    this.#el.dateStyle = value;
  }
  get dateStyle(): UndTimestampElement['dateStyle'] {
    return this.#el.dateStyle;
  }

  /** `Intl.DateTimeFormat` time style (default `short`). */
  @Input()
  set timeStyle(value: UndTimestampElement['timeStyle']) {
    this.#el.timeStyle = value;
  }
  get timeStyle(): UndTimestampElement['timeStyle'] {
    return this.#el.timeStyle;
  }

  /** Width of relative text ("3 hours ago", "3 hr. ago", "3h ago"). */
  @Input()
  set relativeStyle(value: UndTimestampElement['relativeStyle']) {
    this.#el.relativeStyle = value;
  }
  get relativeStyle(): UndTimestampElement['relativeStyle'] {
    return this.#el.relativeStyle;
  }

  /** `auto` says "yesterday" and "now"; `always` says "1 day ago" and "0 seconds ago". */
  @Input()
  set numeric(value: UndTimestampElement['numeric']) {
    this.#el.numeric = value;
  }
  get numeric(): UndTimestampElement['numeric'] {
    return this.#el.numeric;
  }

  /** Adds the short zone name ("GMT+5:30") to a user-facing time. System formats never carry a zone. */
  @Input({ transform: booleanAttribute })
  set showTimeZone(value: boolean) {
    this.#el.showTimeZone = value;
  }
  get showTimeZone(): UndTimestampElement['showTimeZone'] {
    return this.#el.showTimeZone;
  }

  /** IANA time zone for absolute text (`Asia/Kolkata`). Default: the viewer's. */
  @Input()
  set timeZone(value: UndTimestampElement['timeZone']) {
    this.#el.timeZone = value;
  }
  get timeZone(): UndTimestampElement['timeZone'] {
    return this.#el.timeZone;
  }

  /** BCP 47 language tag. Default: the `lang` of the page or an ancestor. */
  @Input()
  set locale(value: UndTimestampElement['locale']) {
    this.#el.locale = value;
  }
  get locale(): UndTimestampElement['locale'] {
    return this.#el.locale;
  }

  /** Text style: `supporting` (12px), `body` (14px), `code` (14px monospace, for system formats) or `inherit` (the surrounding text). */
  @Input()
  set type(value: UndTimestampElement['type']) {
    this.#el.type = value;
  }
  get type(): UndTimestampElement['type'] {
    return this.#el.type;
  }

  /** Text colour: `secondary`, `primary` or `inherit`. */
  @Input()
  set color(value: UndTimestampElement['color']) {
    this.#el.color = value;
  }
  get color(): UndTimestampElement['color'] {
    return this.#el.color;
  }
}
