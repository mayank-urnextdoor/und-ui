/**
 * Locale-aware number parsing and formatting for `und-number-input`, built on
 * `Intl.NumberFormat` only (no locale tables of our own). Parsing reverses the
 * locale's own symbols: its decimal and group separators, its digits (for
 * example Devanagari or Arabic-Indic) and its minus sign, so a value typed
 * the way the locale writes it ("12,34,567.5" in `en-IN`, "1.234,5" in
 * `de-DE`) reads back exactly.
 */

export interface NumberFormatOptions {
  locale: string | undefined;
  currency: string | undefined;
  minimumFractionDigits: number | undefined;
  maximumFractionDigits: number | undefined;
  grouping: boolean;
}

export interface LocaleSymbols {
  decimal: string;
  group: string;
  minus: string;
  /** Maps each of the locale's digits to its ASCII digit. */
  digits: Map<string, string>;
  /** Currency, percent and other literal text to ignore while parsing. */
  noise: string[];
}

function makeFormat(options: NumberFormatOptions): Intl.NumberFormat {
  const base: Intl.NumberFormatOptions = {
    style: options.currency ? 'currency' : 'decimal',
    useGrouping: options.grouping,
  };
  if (options.currency) base.currency = options.currency;
  if (options.minimumFractionDigits !== undefined) {
    base.minimumFractionDigits = options.minimumFractionDigits;
  }
  if (options.maximumFractionDigits !== undefined) {
    base.maximumFractionDigits = Math.max(
      options.maximumFractionDigits,
      options.minimumFractionDigits ?? 0,
    );
  } else if (!options.currency) {
    base.maximumFractionDigits = Math.max(3, options.minimumFractionDigits ?? 0);
  }
  try {
    return new Intl.NumberFormat(options.locale, base);
  } catch {
    // An unknown locale or currency code: fall back to the page default.
    return new Intl.NumberFormat(undefined, { useGrouping: options.grouping });
  }
}

/** Formats `value` the way the locale writes it. */
export function formatNumber(value: number, options: NumberFormatOptions): string {
  return makeFormat(options).format(value);
}

const symbolCache = new Map<string, LocaleSymbols>();

/** The locale's decimal and group separators, minus sign, digits and literal noise. */
export function localeSymbols(options: NumberFormatOptions): LocaleSymbols {
  const key = `${options.locale ?? ''}|${options.currency ?? ''}`;
  const cached = symbolCache.get(key);
  if (cached) return cached;
  const format = makeFormat({ ...options, grouping: true });
  const parts = format.formatToParts(-12345.6);
  const find = (type: string): string => parts.find((part) => part.type === type)?.value ?? '';
  const digitFormat = new Intl.NumberFormat(format.resolvedOptions().locale, {
    useGrouping: false,
  });
  const digits = new Map<string, string>();
  for (let digit = 0; digit <= 9; digit += 1) digits.set(digitFormat.format(digit), String(digit));
  const noise = parts
    .filter((part) => part.type === 'currency' || part.type === 'literal')
    .map((part) => part.value)
    .filter(Boolean);
  const symbols: LocaleSymbols = {
    decimal: find('decimal') || '.',
    group: find('group'),
    minus: find('minusSign') || '-',
    digits,
    noise,
  };
  symbolCache.set(key, symbols);
  return symbols;
}

/** `\s` covers the no-break, narrow no-break and thin spaces that locales use as group separators. */
const SPACES = /\s/g;
const MINUS_SIGNS = /[−‒–—﹣－]/g;

/**
 * Parses `text` as the locale writes numbers. Returns `null` for empty
 * text, `NaN` when the text is not a number, else the number.
 */
export function parseNumber(text: string, options: NumberFormatOptions): number | null {
  let source = text.trim();
  if (!source) return null;
  const symbols = localeSymbols(options);
  for (const noise of symbols.noise) source = source.split(noise).join('');
  source = source.replace(/%/g, '');
  // Locale digits to ASCII.
  let mapped = '';
  for (const char of source) mapped += symbols.digits.get(char) ?? char;
  mapped = mapped.replace(SPACES, '').replace(MINUS_SIGNS, '-');
  if (symbols.minus && symbols.minus !== '-') mapped = mapped.split(symbols.minus).join('-');
  if (symbols.group) mapped = mapped.split(symbols.group.replace(SPACES, '')).join('');
  if (symbols.decimal !== '.') mapped = mapped.split(symbols.decimal).join('.');
  // After a decimal comma locale removed '.', any remaining ',' is a typo, not a separator.
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(mapped)) return Number.NaN;
  return Number(mapped);
}

/** Number of digits after the decimal point in the shortest form of `value`. */
export function decimalPlaces(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const text = String(value);
  const exponent = /e-(\d+)$/.exec(text);
  if (exponent) {
    return Number(exponent[1]) + (text.split('e')[0]?.split('.')[1]?.length ?? 0);
  }
  return text.split('.')[1]?.length ?? 0;
}

/** Rounds away binary floating point noise (0.1 + 0.2) to `places` decimals. */
export function roundTo(value: number, places: number): number {
  const factor = 10 ** Math.min(places, 15);
  return Math.round(value * factor) / factor;
}
