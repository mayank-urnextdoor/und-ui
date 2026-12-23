/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
/**
 * The data model of `und-power-search`, kept free of DOM so apps (and
 * servers) can parse and format the same query text the element uses.
 *
 * Query syntax: space-separated terms. A term is either
 * `field<symbol>value` (for example `status:open`, `priority>=2`,
 * `title~"road repair"`) or free text. Values with spaces or quotes are
 * double-quoted, with `\"` and `\\` escapes.
 */

/** The kind of value a field holds; picks the default operators and validation. */
export type PowerSearchValueType = 'text' | 'number' | 'enum' | 'date';

/** An operator a field supports. */
export interface PowerSearchOperator {
  /** Stable key, stored in filters (`is`, `gt`, or your own). */
  key: string;
  /** Visible label (defaults to the built-in label for built-in keys). */
  label?: string;
  /** Symbol used in query text (defaults to the built-in symbol for built-in keys). */
  symbol?: string;
}

/** One allowed value of an `enum` field. */
export interface PowerSearchValue {
  value: string;
  label: string;
}

/** A field the user can filter by. */
export interface PowerSearchField {
  /** Stable key, stored in filters and used in query text. */
  key: string;
  /** Visible label. */
  label: string;
  /** Value kind. Default `text`. */
  type?: PowerSearchValueType;
  /** Operators, as built-in keys or full definitions. Defaults depend on `type`. */
  operators?: (string | PowerSearchOperator)[];
  /** Allowed values of an `enum` field (also suggested while typing). */
  values?: PowerSearchValue[];
  /** Group heading in the field list. */
  group?: string;
  /** Other words that find this field while typing. */
  aliases?: string[];
  /**
   * Registered icon shown before the field in the suggestions. Defaults by
   * `type` (Astryx): `search` for text and number, `menu` for enum,
   * `calendar` for date; nothing shows unless that icon is registered.
   */
  icon?: string;
}

/** One applied filter. Free-text filters use the field key `''` (or `content-field`). */
export interface PowerSearchFilter {
  field: string;
  operator: string;
  value: string;
  /** The user cannot edit or remove it. */
  readOnly?: boolean;
}

/** Built-in operator keys with their query symbols. */
export const BUILTIN_SYMBOLS: Readonly<Record<string, string>> = {
  is: ':',
  'is-not': '!:',
  contains: '~',
  gt: '>',
  gte: '>=',
  lt: '<',
  lte: '<=',
};

const DEFAULT_OPERATORS: Record<PowerSearchValueType, string[]> = {
  text: ['contains', 'is', 'is-not'],
  number: ['is', 'is-not', 'gt', 'gte', 'lt', 'lte'],
  enum: ['is', 'is-not'],
  date: ['is', 'gt', 'lt'],
};

/** The operator definitions of a field, with symbols filled in. */
export function fieldOperators(field: PowerSearchField): Required<PowerSearchOperator>[] {
  const list = field.operators ?? DEFAULT_OPERATORS[field.type ?? 'text'];
  return list.map((entry) => {
    const op = typeof entry === 'string' ? { key: entry } : entry;
    return {
      key: op.key,
      label: op.label ?? '',
      symbol: op.symbol ?? BUILTIN_SYMBOLS[op.key] ?? '',
    };
  });
}

/** Normalises a typed value for a field, or returns `null` when it is not valid. */
export function normalizeValue(field: PowerSearchField, raw: string): string | null {
  const text = raw.trim();
  if (!text) return null;
  switch (field.type ?? 'text') {
    case 'number':
      return /^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(text) ? String(Number(text)) : null;
    case 'date': {
      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
      if (!match) return null;
      const [y, m, d] = [Number(match[1]), Number(match[2]), Number(match[3])];
      const date = new Date(Date.UTC(y, m - 1, d));
      return date.getUTCDate() === d && date.getUTCMonth() === m - 1 ? text : null;
    }
    case 'enum': {
      const lower = text.toLowerCase();
      const hit = field.values?.find(
        (v) =>
          v.value === text || v.label.toLowerCase() === lower || v.value.toLowerCase() === lower,
      );
      return hit ? hit.value : null;
    }
    default:
      return text;
  }
}

/** Splits query text into raw terms, keeping quoted runs (with their quotes) together. */
function splitTerms(text: string): string[] {
  const terms: string[] = [];
  let current = '';
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text.charAt(i);
    if (quoted && char === '\\' && i + 1 < text.length) {
      current += char + text.charAt(i + 1);
      i += 1;
    } else if (char === '"') {
      quoted = !quoted;
      current += char;
    } else if (!quoted && /\s/.test(char)) {
      if (current) terms.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  if (current) terms.push(current);
  return terms;
}

/** Removes surrounding quotes and escapes. */
export function unquote(text: string): string {
  if (!text.includes('"')) return text;
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const char = text.charAt(i);
    if (char === '\\' && i + 1 < text.length) {
      out += text.charAt(i + 1);
      i += 1;
    } else if (char !== '"') {
      out += char;
    }
  }
  return out;
}

/** Quotes a value when it has spaces, quotes or backslashes (or is empty). */
export function quote(value: string): string {
  return value && !/[\s"\\]/.test(value) ? value : `"${value.replace(/[\\"]/g, (c) => `\\${c}`)}"`;
}

const findField = (
  fields: readonly PowerSearchField[],
  name: string,
): PowerSearchField | undefined => {
  const lower = name.toLowerCase();
  return fields.find(
    (f) =>
      f.key.toLowerCase() === lower ||
      f.label.toLowerCase() === lower ||
      (f.aliases ?? []).some((a) => a.toLowerCase() === lower),
  );
};

export interface ParsedTerm {
  /** The raw term. */
  term: string;
  /** The filter, when the term is valid. */
  filter?: PowerSearchFilter;
  /** Why the term was rejected: `unknown` (no field and free text off) or `invalid` (bad value). */
  error?: 'unknown' | 'invalid';
}

export interface ParseOptions {
  /** Field key for free-text terms; `null` rejects free text. Default `''`. */
  contentField?: string | null;
}

/**
 * Parses one term. `field<symbol>value` with a known field and a symbol it
 * supports becomes a structured filter; anything else is free text.
 */
export function parseTerm(
  term: string,
  fields: readonly PowerSearchField[],
  options: ParseOptions = {},
): ParsedTerm {
  const match = /^([^\s:!<>=~"]+)(!:|>=|<=|:|>|<|~)(.*)$/s.exec(term);
  if (match) {
    const [, name = '', symbol, rest = ''] = match;
    const field = findField(fields, name);
    const op = field && fieldOperators(field).find((o) => o.symbol === symbol);
    if (field && op) {
      const value = normalizeValue(field, unquote(rest));
      return value === null
        ? { term, error: 'invalid' }
        : { term, filter: { field: field.key, operator: op.key, value } };
    }
  }
  const contentField = options.contentField === undefined ? '' : options.contentField;
  if (contentField === null) return { term, error: 'unknown' };
  const text = unquote(term).trim();
  if (!text) return { term, error: 'invalid' };
  const field = fields.find((f) => f.key === contentField);
  const operator = field ? (fieldOperators(field)[0]?.key ?? 'contains') : 'contains';
  return { term, filter: { field: contentField, operator, value: text } };
}

/** Parses query text into terms (each with a filter or an error). */
export function parsePowerSearchQuery(
  text: string,
  fields: readonly PowerSearchField[],
  options: ParseOptions = {},
): ParsedTerm[] {
  return splitTerms(text).map((term) => parseTerm(term, fields, options));
}

/** Formats filters as query text (the inverse of `parsePowerSearchQuery`). */
export function formatPowerSearchQuery(
  filters: readonly PowerSearchFilter[],
  fields: readonly PowerSearchField[],
): string {
  return filters
    .map((filter) => {
      const field = fields.find((f) => f.key === filter.field);
      const symbol = field
        ? fieldOperators(field).find((o) => o.key === filter.operator)?.symbol
        : undefined;
      if (!field || !symbol) return quote(filter.value);
      return `${filter.field}${symbol}${quote(filter.value)}`;
    })
    .join(' ');
}
