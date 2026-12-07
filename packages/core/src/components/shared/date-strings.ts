/**
 * Built-in English strings of the date and time components. Override any of
 * them with `setDateStrings()` (for example with a Hindi bundle). Messages use
 * `{name}` placeholders that are replaced when the message is shown.
 */
export interface DateStrings {
  /** Accessible name of the calendar button and the calendar dialog. */
  chooseDate: string;
  /** Accessible name of the calendar dialog of a range field. */
  chooseDates: string;
  /** Accessible name of the previous-month button. */
  previousMonth: string;
  /** Accessible name of the next-month button. */
  nextMonth: string;
  /** Accessible name of the calendar grid when no month heading names it. */
  calendar: string;
  /** Labels of the two inputs of a range field, and of a date-time field. */
  startDate: string;
  endDate: string;
  date: string;
  time: string;
  /** Pattern words, for the placeholder (`dd/mm/yyyy`). */
  day: string;
  month: string;
  year: string;
  /** Placeholder of an empty range field that is not being edited. */
  selectRange: string;
  /** Placeholder words of a time field. */
  hourMinute: string;
  /** Hidden hint read with the field. `{pattern}`: the expected format. */
  formatHint: string;
  /** `{pattern}`: the expected format. */
  invalidDate: string;
  /** `{pattern}`: the expected format. */
  invalidTime: string;
  /** `{date}` */
  dateBeforeMin: string;
  /** `{date}` */
  dateAfterMax: string;
  /** `{time}` */
  timeBeforeMin: string;
  /** `{time}` */
  timeAfterMax: string;
  dateUnavailable: string;
  rangeOrder: string;
}

const strings: DateStrings = {
  chooseDate: 'Choose date',
  chooseDates: 'Choose dates',
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  calendar: 'Calendar',
  startDate: 'Start date',
  endDate: 'End date',
  date: 'Date',
  time: 'Time',
  day: 'dd',
  month: 'mm',
  year: 'yyyy',
  selectRange: 'Select date range',
  hourMinute: 'hh:mm',
  formatHint: 'Format: {pattern}',
  invalidDate: 'Enter a date as {pattern}.',
  invalidTime: 'Enter a time such as {pattern}.',
  dateBeforeMin: 'Enter a date on or after {date}.',
  dateAfterMax: 'Enter a date on or before {date}.',
  timeBeforeMin: 'Enter a time at or after {time}.',
  timeAfterMax: 'Enter a time at or before {time}.',
  dateUnavailable: 'This date is not available.',
  rangeOrder: 'The end date must not be before the start date.',
};

const KEYS = Object.keys(strings) as (keyof DateStrings)[];

/** Replaces built-in strings. Only known keys with string values are read. */
export function setDateStrings(next: Partial<DateStrings>): void {
  for (const key of KEYS) {
    if (!Object.hasOwn(next, key)) continue;
    const value: unknown = next[key];
    if (typeof value === 'string') strings[key] = value;
  }
}

/** The current built-in strings. */
export function getDateStrings(): Readonly<DateStrings> {
  return strings;
}

/** Fills `{name}` placeholders. */
export function fillMessage(message: string, values: Record<string, string>): string {
  return message.replace(/\{(\w+)\}/g, (whole, name: string) => values[name] ?? whole);
}
