/**
 * Stable JSON formatter for token files: objects and arrays that fit within
 * the line budget and contain no nested objects-with-children stay on one line.
 */
const MAX = 100;

export function formatJson(value: unknown): string {
  return `${format(value, 0)}\n`;
}

function inline(value: unknown): string {
  return JSON.stringify(value, null, 1)
    .replace(/\n\s*/g, ' ')
    .replace(/\[ /g, '[')
    .replace(/ \]/g, ']')
    .replace(/\{ /g, '{ ')
    .replace(/ \}/g, ' }');
}

function isLeafish(value: unknown): boolean {
  if (Array.isArray(value))
    return value.every((v) => typeof v !== 'object' || v === null || isLeafish(v));
  if (typeof value === 'object' && value !== null) {
    return Object.values(value).every(
      (v) =>
        typeof v !== 'object' ||
        v === null ||
        (Array.isArray(v) && isLeafish(v)) ||
        (!Array.isArray(v) &&
          Object.values(v as object).every(
            (x) => typeof x !== 'object' || x === null || Array.isArray(x),
          )),
    );
  }
  return true;
}

const NUMERIC = /^\d+(_\d+)?$/;

/**
 * Key order: `$`-properties first, then numeric-like names (`0`, `0_5`, `12`)
 * in numeric order, then the rest in insertion order. JS objects always put
 * integer keys first, so this restores a human order for scales.
 */
function orderedEntries(obj: Record<string, unknown>): [string, unknown][] {
  const all = Object.entries(obj);
  const dollar = all.filter(([k]) => k.startsWith('$'));
  const numeric = all
    .filter(([k]) => NUMERIC.test(k))
    .sort(([a], [b]) => Number(a.replace('_', '.')) - Number(b.replace('_', '.')));
  const rest = all.filter(([k]) => !k.startsWith('$') && !NUMERIC.test(k));
  return [...dollar, ...numeric, ...rest];
}

function format(value: unknown, indent: number): string {
  if (typeof value !== 'object' || value === null) return JSON.stringify(value);
  const pad = '  '.repeat(indent);
  const one = inline(value);
  if (isLeafish(value) && one.length + pad.length <= MAX) return one;
  if (Array.isArray(value)) {
    const items = value.map((v) => `${pad}  ${format(v, indent + 1)}`);
    return `[\n${items.join(',\n')}\n${pad}]`;
  }
  const entries = orderedEntries(value as Record<string, unknown>).map(
    ([k, v]) => `${pad}  ${JSON.stringify(k)}: ${format(v, indent + 1)}`,
  );
  if (entries.length === 0) return '{}';
  return `{\n${entries.join(',\n')}\n${pad}}`;
}
