/**
 * Client-side sorting helpers for simple data, shared by `und-table` (which
 * sorts its rows by cell text) and by applications that sort an array and
 * re-render, for example in an `und-sort` handler.
 */
import type { TableSortDirection } from './table.js';

/**
 * Compares two values: numbers numerically (numeric strings too), everything
 * else as text with `collator`. Empty values sort before others when
 * ascending.
 */
export function compareValues(a: unknown, b: unknown, collator: Intl.Collator): number {
  const emptyA = a === undefined || a === null || a === '';
  const emptyB = b === undefined || b === null || b === '';
  if (emptyA || emptyB) return Number(!emptyA) - Number(!emptyB);
  const x = typeof a === 'number' ? a : Number(a);
  const y = typeof b === 'number' ? b : Number(b);
  if (Number.isFinite(x) && Number.isFinite(y)) return x - y;
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  return collator.compare(String(a), String(b));
}

/**
 * Returns a sorted copy of `rows`. `key` is a property name or a function
 * that reads the sort value of a row. The sort is stable and text uses
 * `Intl.Collator` for `locale` (the runtime default when omitted).
 *
 * @example
 * sortData(people, 'name', 'ascending', 'hi');
 */
export function sortData<T>(
  rows: readonly T[],
  key: keyof T | ((row: T) => unknown),
  direction: TableSortDirection,
  locale?: string,
): T[] {
  const collator = new Intl.Collator(locale, { numeric: true, sensitivity: 'base' });
  const read = typeof key === 'function' ? key : (row: T): unknown => row[key];
  const sign = direction === 'ascending' ? 1 : -1;
  return rows
    .map((row, index) => ({ row, index, value: read(row) }))
    .sort((a, b) => sign * compareValues(a.value, b.value, collator) || a.index - b.index)
    .map(({ row }) => row);
}
