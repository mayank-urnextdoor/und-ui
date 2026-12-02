/**
 * Pure helpers shared by the light-DOM form controls (ADR 0002) and by the
 * shadow-root fields (`und-select`, `und-combobox`): built-in strings, part
 * creation, label and error rendering, id lists. They live apart from the
 * `UndFieldElement` class (`field-base.ts`) so components that only need the
 * helpers do not bundle the class: a class with static fields counts as a
 * side effect, so bundlers keep it once its module is imported.
 */

/** Built-in strings used by every field. Override with `setFieldStrings()`. */
export interface FieldStrings {
  /** Visually hidden prefix read before every error message. */
  errorPrefix: string;
  /** Visible marker after the label of a required field (hidden from AT, which announces `required` natively). */
  required: string;
  /** Visible marker after the label of an optional field. */
  optional: string;
}

const strings: FieldStrings = {
  errorPrefix: 'Error:',
  required: '(required)',
  optional: '(optional)',
};

const FIELD_STRING_KEYS = Object.keys(strings) as (keyof FieldStrings)[];

/**
 * Replaces built-in field strings (for example with a Hindi bundle). Only the
 * known keys (`errorPrefix`, `required`, `optional`) with string values are
 * read, from the object's own properties; anything else is ignored.
 */
export function setFieldStrings(next: Partial<FieldStrings>): void {
  for (const key of FIELD_STRING_KEYS) {
    if (!Object.hasOwn(next, key)) continue;
    const value: unknown = next[key];
    if (typeof value === 'string') strings[key] = value;
  }
}

/** The current built-in field strings. */
export function getFieldStrings(): Readonly<FieldStrings> {
  return strings;
}

/** A light-DOM node created by a field. Consumer nodes never carry this. */
export const PART_ATTRIBUTE = 'data-und-part';

export function createPart<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  part: string,
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  element.className = className;
  element.setAttribute(PART_ATTRIBUTE, part);
  return element;
}

/**
 * Writes label text (unless `text` is `null`, for labels built from consumer
 * children) plus the required/optional marker.
 */
export function renderLabel(
  label: HTMLElement,
  text: string | null,
  marker: 'required' | 'optional' | undefined,
): void {
  if (text !== null) {
    let textNode = label.firstChild;
    if (!(textNode instanceof Text)) {
      textNode = document.createTextNode('');
      label.prepend(textNode);
    }
    if ((textNode as Text).data !== text) (textNode as Text).data = text;
  }
  let indicator = label.querySelector<HTMLElement>(':scope > .und-field__indicator');
  if (!marker) {
    indicator?.remove();
    return;
  }
  if (!indicator) {
    indicator = createPart('span', 'und-field__indicator', 'indicator');
    indicator.setAttribute('aria-hidden', 'true');
    label.append(indicator);
  }
  if (indicator.textContent !== strings[marker]) indicator.textContent = strings[marker];
}

/** Writes an error message with its visually hidden prefix; hides it when empty. */
export function renderError(error: HTMLElement, message: string): void {
  if (error.hidden !== !message) error.hidden = !message;
  let prefix = error.querySelector<HTMLElement>(':scope > .und-field__error-prefix');
  if (!prefix) {
    prefix = createPart('span', 'und-field__error-prefix', 'error-prefix');
    error.prepend(prefix);
  }
  const prefixText = `${strings.errorPrefix} `;
  if (prefix.textContent !== prefixText) prefix.textContent = prefixText;
  let text = prefix.nextSibling;
  if (!(text instanceof Text)) {
    text = document.createTextNode('');
    prefix.after(text);
  }
  if ((text as Text).data !== message) (text as Text).data = message;
}

/** Joins id lists, dropping blanks and duplicates. */
export function idList(...ids: (string | null | undefined)[]): string {
  return [...new Set(ids.flatMap((value) => (value ?? '').split(/\s+/)).filter(Boolean))].join(' ');
}

/**
 * Moves the consumer's light-DOM children (label text, links) into `target`
 * once, on first connection. Created parts and `slot`-ed adornments stay.
 * Frameworks keep their references to the moved nodes, so text updates keep
 * working; prefer the `label` property when the label changes often.
 */
export function adoptChildren(host: HTMLElement, target: HTMLElement): boolean {
  const nodes = [...host.childNodes].filter(
    (node) =>
      !(
        node instanceof Element &&
        (node.hasAttribute(PART_ATTRIBUTE) || node.hasAttribute('slot'))
      ) &&
      !(node instanceof Text && !node.data.trim()) &&
      !(node instanceof Comment),
  );
  target.append(...nodes);
  return nodes.length > 0;
}
