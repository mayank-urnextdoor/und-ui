/**
 * Pure calendar-date and clock-time helpers for the date and time components.
 * No date library: dates are plain `{ y, m, d }` records (`m` is 1 to 12) that
 * are computed in UTC, so a time zone or a daylight-saving change can never
 * move a day. Names, week data and text formats come from `Intl`, with a
 * fallback where `Intl.Locale` week info is missing. Nothing here touches the
 * DOM, so it is safe on the server.
 */

/** A calendar date. `m` is 1 to 12. */
export interface YMD {
  y: number;
  m: number;
  d: number;
}

/** A clock time, 24 hour. */
export interface HM {
  h: number;
  m: number;
}

const pad = (n: number, length = 2): string => String(n).padStart(length, '0');

/** A UTC `Date` at midnight (years below 100 are not mapped to 19xx). */
function utc(ymd: YMD): Date {
  const date = new Date(0);
  date.setUTCFullYear(ymd.y, ymd.m - 1, ymd.d);
  return date;
}

const fromUtc = (date: Date): YMD => ({
  y: date.getUTCFullYear(),
  m: date.getUTCMonth() + 1,
  d: date.getUTCDate(),
});

export function daysInMonth(y: number, m: number): number {
  return fromUtc(utc({ y, m: m + 1, d: 0 })).d;
}

/** True when `ymd` is a real calendar date. */
export function isRealDate({ y, m, d }: YMD): boolean {
  return (
    Number.isInteger(y) &&
    y >= 1 &&
    y <= 9999 &&
    m >= 1 &&
    m <= 12 &&
    d >= 1 &&
    d <= daysInMonth(y, m)
  );
}

/** `YYYY-MM-DD`. */
export const toIso = ({ y, m, d }: YMD): string => `${pad(y, 4)}-${pad(m)}-${pad(d)}`;

/** Parses a strict `YYYY-MM-DD` string; `null` when it is not a real date. */
export function parseIso(text: string | null | undefined): YMD | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text ?? '');
  if (!match) return null;
  const ymd = { y: Number(match[1]), m: Number(match[2]), d: Number(match[3]) };
  return isRealDate(ymd) ? ymd : null;
}

export const compareDates = (a: YMD, b: YMD): number => a.y - b.y || a.m - b.m || a.d - b.d;

export const sameDate = (a: YMD | null | undefined, b: YMD | null | undefined): boolean =>
  Boolean(a && b && compareDates(a, b) === 0);

export function addDays(ymd: YMD, days: number): YMD {
  const date = utc(ymd);
  date.setUTCDate(date.getUTCDate() + days);
  return fromUtc(date);
}

/** Moves by whole months, keeping the day where it exists and clamping it otherwise. */
export function addMonths(ymd: YMD, months: number): YMD {
  const index = ymd.y * 12 + (ymd.m - 1) + months;
  const y = Math.floor(index / 12);
  const m = (index % 12) + 1;
  return { y, m, d: Math.min(ymd.d, daysInMonth(y, m)) };
}

/** Day of the week, 0 = Sunday. */
export const weekday = (ymd: YMD): number => utc(ymd).getUTCDay();

/** Today in the local time zone. */
export function today(): YMD {
  const now = new Date();
  return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
}

export function clampDate(ymd: YMD, min: YMD | null, max: YMD | null): YMD {
  if (min && compareDates(ymd, min) < 0) return min;
  if (max && compareDates(ymd, max) > 0) return max;
  return ymd;
}

// ---------------------------------------------------------------- locale data

const FALLBACK_LANGUAGE = 'en';

/** A valid BCP 47 tag for `Intl`, falling back to English for junk input. */
export function resolveLocale(tag: string | null | undefined): string {
  if (!tag) return FALLBACK_LANGUAGE;
  try {
    return Intl.getCanonicalLocales(tag)[0] ?? FALLBACK_LANGUAGE;
  } catch {
    return FALLBACK_LANGUAGE;
  }
}

/** Regions whose week starts on Sunday (CLDR), used where `Intl.Locale` has no week info. */
const SUNDAY_REGIONS = new Set(
  'AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW'.split(
    ' ',
  ),
);

interface WeekInfoLocale {
  getWeekInfo?: () => { firstDay: number };
  weekInfo?: { firstDay: number };
  maximize: () => { region?: string };
}

/** First day of the week for `locale`, 0 = Sunday. */
export function firstDayOfWeek(locale: string): number {
  try {
    const info = new Intl.Locale(locale) as unknown as WeekInfoLocale;
    const firstDay = (info.getWeekInfo?.() ?? info.weekInfo)?.firstDay;
    if (typeof firstDay === 'number') return firstDay % 7;
    return SUNDAY_REGIONS.has(info.maximize().region ?? '') ? 0 : 1;
  } catch {
    return 1;
  }
}

const formatters = new Map<string, Intl.DateTimeFormat>();

/** A cached UTC `Intl.DateTimeFormat`. */
function formatter(locale: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `${locale}|${JSON.stringify(options)}`;
  let format = formatters.get(key);
  if (!format) {
    try {
      format = new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' });
    } catch {
      format = new Intl.DateTimeFormat(FALLBACK_LANGUAGE, { ...options, timeZone: 'UTC' });
    }
    formatters.set(key, format);
  }
  return format;
}

/** `January 2027` in the locale (Hindi: `जनवरी 2027`). */
export const formatMonthYear = (locale: string, y: number, m: number): string =>
  formatter(locale, { month: 'long', year: 'numeric' }).format(utc({ y, m, d: 1 }));

/** Weekday name; 2027-01-03 is a Sunday. */
export const weekdayName = (
  locale: string,
  dow: number,
  width: 'short' | 'long' | 'narrow',
): string => formatter(locale, { weekday: width }).format(utc({ y: 2027, m: 1, d: 3 + dow }));

/** The day number as the locale writes it. */
export const formatDayNumber = (locale: string, d: number): string =>
  new Intl.NumberFormat(locale, { useGrouping: false }).format(d);

/** `Tuesday, 12 January 2027`: the accessible name of a day. */
export const formatFullDate = (locale: string, ymd: YMD): string =>
  formatter(locale, { dateStyle: 'full' }).format(utc(ymd));

/** `12 Jan 2027`, for messages. */
export const formatMediumDate = (locale: string, ymd: YMD): string =>
  formatter(locale, { dateStyle: 'medium' }).format(utc(ymd));

// ------------------------------------------------------------ date text format

export type DateOrder = ('d' | 'm' | 'y')[];

/** How dates are typed, shown and parsed in one locale. */
export interface DateTextFormat {
  order: DateOrder;
  separator: string;
  format: (ymd: YMD) => string;
  /** Parses typed text: the locale order, or ISO `YYYY-MM-DD`. `null` when not a real date. */
  parse: (text: string) => YMD | null;
  /** The pattern with the given words, such as `dd/mm/yyyy`. */
  pattern: (words: { d: string; m: string; y: string }) => string;
}

const BIDI_MARKS = /[‎‏؜]/g;
const textFormats = new Map<string, DateTextFormat>();

/**
 * Field order and separator come from `Intl`: `en-IN` gives day, month, year with `/`.
 * `iso` forces `YYYY-MM-DD`. Digits are always Latin on input and output, so the
 * text stays easy to type; `hi-IN` uses Latin digits in CLDR already.
 */
export function dateTextFormat(locale: string, style: 'locale' | 'iso' = 'locale'): DateTextFormat {
  const key = `${locale}|${style}`;
  const cached = textFormats.get(key);
  if (cached) return cached;
  let order: DateOrder = ['y', 'm', 'd'];
  let separator = '-';
  if (style === 'locale') {
    try {
      const parts = new Intl.DateTimeFormat(new Intl.Locale(locale, { numberingSystem: 'latn' }), {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        timeZone: 'UTC',
      }).formatToParts(utc({ y: 2033, m: 11, d: 22 }));
      const found: DateOrder = [];
      for (const part of parts) {
        if (part.type === 'day') found.push('d');
        else if (part.type === 'month') found.push('m');
        else if (part.type === 'year') found.push('y');
      }
      if (found.length === 3) order = found;
      // The first literal is the separator; only `/`, `.` and `-` are accepted.
      const literal = parts
        .find((p) => p.type === 'literal')
        ?.value.replace(BIDI_MARKS, '')
        .trim();
      separator = literal && /^[./-]$/.test(literal) ? literal : '/';
    } catch {
      order = ['d', 'm', 'y'];
      separator = '/';
    }
  }
  const fields = (ymd: YMD): Record<'d' | 'm' | 'y', string> => ({
    d: pad(ymd.d),
    m: pad(ymd.m),
    y: pad(ymd.y, 4),
  });
  const format: DateTextFormat = {
    order,
    separator,
    format: (ymd) => order.map((field) => fields(ymd)[field]).join(separator),
    pattern: (words) => order.map((field) => words[field]).join(separator),
    parse(text) {
      const value = text.trim();
      const iso = /^(\d{4})[-./](\d{1,2})[-./](\d{1,2})$/.exec(value);
      let numbers: number[] | undefined;
      let fieldOrder = order;
      if (iso) {
        numbers = [Number(iso[1]), Number(iso[2]), Number(iso[3])];
        fieldOrder = ['y', 'm', 'd'];
      } else if (/^\d{8}$/.test(value)) {
        const lengths = order.map((field) => (field === 'y' ? 4 : 2));
        let at = 0;
        numbers = lengths.map((length) => Number(value.slice(at, (at += length))));
      } else {
        const pieces = value.split(/\s*[\s./-]\s*/);
        if (pieces.length === 3 && pieces.every((piece) => /^\d+$/.test(piece))) {
          if (pieces[order.indexOf('y')]?.length !== 4) return null;
          numbers = pieces.map(Number);
        }
      }
      if (!numbers) return null;
      const result = { y: 0, m: 0, d: 0 };
      fieldOrder.forEach((field, index) => {
        result[field] = numbers[index] ?? 0;
      });
      return isRealDate(result) ? result : null;
    },
  };
  textFormats.set(key, format);
  return format;
}

// ------------------------------------------------------------- time text format

export type HourCycle = 'auto' | '12' | '24';

export interface TimeTextFormat {
  /** True for a 12-hour clock. */
  hour12: boolean;
  am: string;
  pm: string;
  /** `HH:MM` in 24-hour form, `h:mm am` in 12-hour form. */
  format: (time: HM) => string;
  /** Accepts `14:30`, `2:30 pm`, `2.30pm`, `1430`, `9`. `null` when not a time. */
  parse: (text: string) => HM | null;
}

const timeFormats = new Map<string, TimeTextFormat>();
const periodKey = (text: string): string => text.toLowerCase().replace(/[\s.]/g, '');

export function timeTextFormat(locale: string, cycle: HourCycle = 'auto'): TimeTextFormat {
  const key = `${locale}|${cycle}`;
  const cached = timeFormats.get(key);
  if (cached) return cached;
  let hour12 = false;
  let am = 'am';
  let pm = 'pm';
  try {
    if (cycle === 'auto') {
      const resolved = new Intl.DateTimeFormat(locale, { hour: 'numeric' }).resolvedOptions();
      hour12 = resolved.hourCycle === 'h11' || resolved.hourCycle === 'h12';
    } else {
      hour12 = cycle === '12';
    }
    const period = new Intl.DateTimeFormat(new Intl.Locale(locale, { numberingSystem: 'latn' }), {
      hour: 'numeric',
      hour12: true,
      timeZone: 'UTC',
    });
    const label = (hour: number): string =>
      period.formatToParts(new Date(Date.UTC(2027, 0, 1, hour))).find((p) => p.type === 'dayPeriod')
        ?.value ?? '';
    am = label(9) || am;
    pm = label(15) || pm;
  } catch {
    // Keep the English defaults.
  }
  const amKey = periodKey(am);
  const pmKey = periodKey(pm);
  const format: TimeTextFormat = {
    hour12,
    am,
    pm,
    format: ({ h, m }) =>
      hour12 ? `${h % 12 || 12}:${pad(m)} ${h < 12 ? am : pm}` : `${pad(h)}:${pad(m)}`,
    parse(text) {
      const match = /^(\d{1,4})(?:\s*[:.hH]\s*(\d{1,2}))?\s*([^\d\s].*)?$/.exec(text.trim());
      if (!match?.[1]) return null;
      let h: number;
      let minutes: number;
      if (match[2] !== undefined) {
        if (match[1].length > 2) return null;
        h = Number(match[1]);
        minutes = Number(match[2]);
      } else if (match[1].length <= 2) {
        h = Number(match[1]);
        minutes = 0;
      } else {
        h = Number(match[1].slice(0, -2));
        minutes = Number(match[1].slice(-2));
      }
      if (minutes > 59) return null;
      if (match[3] !== undefined) {
        const word = periodKey(match[3]);
        const isAm = word === amKey || word === 'am' || word === 'a';
        const isPm = word === pmKey || word === 'pm' || word === 'p';
        if ((!isAm && !isPm) || h < 1 || h > 12) return null;
        h = (h % 12) + (isPm ? 12 : 0);
      }
      return h > 23 ? null : { h, m: minutes };
    },
  };
  timeFormats.set(key, format);
  return format;
}

/** `HH:MM`. */
export const toTimeIso = ({ h, m }: HM): string => `${pad(h)}:${pad(m)}`;

/** Parses a strict `HH:MM` value. */
export function parseTimeIso(text: string | null | undefined): HM | null {
  const match = /^(\d{2}):(\d{2})$/.exec(text ?? '');
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  return h > 23 || m > 59 ? null : { h, m };
}

export const timeToMinutes = ({ h, m }: HM): number => h * 60 + m;

export const minutesToTime = (minutes: number): HM => ({
  h: Math.floor(minutes / 60),
  m: minutes % 60,
});
