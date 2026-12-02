/** Parsing and validation of typed dates, shared by the date inputs. */
import { fillMessage, getDateStrings } from './date-strings.js';
import {
  compareDates,
  formatMediumDate,
  parseIso,
  toIso,
  type DateTextFormat,
} from './date-utils.js';

export interface DateCheck {
  /** `YYYY-MM-DD`, or empty when the text is empty or not a date. */
  iso: string;
  /** Validation message, empty when the text is fine. */
  message: string;
}

export interface DateCheckOptions {
  format: DateTextFormat;
  locale: string;
  min?: string | undefined;
  max?: string | undefined;
  isDisabled?: ((date: string) => boolean) | undefined;
}

/** The pattern shown to people, for example `dd/mm/yyyy`. */
export function datePattern(format: DateTextFormat): string {
  const { day, month, year } = getDateStrings();
  return format.pattern({ d: day, m: month, y: year });
}

export function checkDateText(text: string, options: DateCheckOptions): DateCheck {
  const strings = getDateStrings();
  const value = text.trim();
  if (!value) return { iso: '', message: '' };
  const date = options.format.parse(value);
  if (!date) {
    return {
      iso: '',
      message: fillMessage(strings.invalidDate, { pattern: datePattern(options.format) }),
    };
  }
  const iso = toIso(date);
  const min = parseIso(options.min);
  const max = parseIso(options.max);
  let message = '';
  if (min && compareDates(date, min) < 0) {
    message = fillMessage(strings.dateBeforeMin, { date: formatMediumDate(options.locale, min) });
  } else if (max && compareDates(date, max) > 0) {
    message = fillMessage(strings.dateAfterMax, { date: formatMediumDate(options.locale, max) });
  } else {
    let unavailable: boolean;
    try {
      unavailable = Boolean(options.isDisabled?.(iso));
    } catch {
      unavailable = false;
    }
    if (unavailable) message = strings.dateUnavailable;
  }
  return { iso, message };
}
