/**
 * Built-in English strings that apps can override (for example with a Hindi
 * bundle). Each component keeps its own string table; this factory gives all
 * of them the same safe setter: only known keys with string values are read,
 * from the object's own properties, so a hostile or malformed bundle cannot
 * add keys or inject non-strings.
 */
export interface StringTable<T extends Record<string, string>> {
  /** The current strings. */
  get: () => Readonly<T>;
  /** Replaces some strings. Unknown keys and non-string values are ignored. */
  set: (next: Partial<T>) => void;
}

export function createStrings<T extends Record<string, string>>(defaults: T): StringTable<T> {
  const strings: T = { ...defaults };
  const keys = Object.keys(defaults) as (keyof T & string)[];
  return {
    get: () => strings,
    set(next) {
      for (const key of keys) {
        if (!Object.hasOwn(next, key)) continue;
        const value: unknown = next[key];
        if (typeof value === 'string') (strings as Record<string, string>)[key] = value;
      }
    },
  };
}

/** Replaces `{name}` placeholders in a template. */
export function formatString(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.hasOwn(values, name) ? String(values[name]) : match,
  );
}
