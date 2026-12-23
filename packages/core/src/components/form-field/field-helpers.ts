/**
 * Pure helpers shared by the light-DOM form controls (ADR 0002) and by the
 * shadow-root fields (`und-select`, `und-combobox`): built-in strings, part
 * creation, label and error rendering, id lists. They live apart from the
 * `UndFieldElement` class (`field-base.ts`) so components that only need the
 * helpers do not bundle the class: a class with static fields counts as a
 * side effect, so bundlers keep it once its module is imported.
 */

import { warnOnce } from '../../base/UndElement.js';

/** Built-in strings used by every field. Override with `setFieldStrings()`. */
export interface FieldStrings {
  /** Visually hidden prefix read before every error message. */
  errorPrefix: string;
  /** Visible marker after the label of a required field (hidden from AT, which announces `required` natively). */
  required: string;
  /** Visible marker after the label of an optional field. */
  optional: string;
  /** Visually hidden prefix read before a warning status message. */
  warningPrefix: string;
  /** Visually hidden prefix read before a success status message. */
  successPrefix: string;
  /** Accessible name of the clear button in clearable inputs. */
  clear: string;
  /** Name of a field's info button, before the label text ("About Email"). */
  about: string;
}

const strings: FieldStrings = {
  errorPrefix: 'Error:',
  required: 'Required',
  optional: 'Optional',
  warningPrefix: 'Warning:',
  successPrefix: 'Success:',
  clear: 'Clear',
  about: 'About',
};

const FIELD_STRING_KEYS = Object.keys(strings) as (keyof FieldStrings)[];

/**
 * Replaces built-in field strings (for example with a Hindi bundle). Only the
 * known keys (`errorPrefix`, `required`, `optional`, `warningPrefix`,
 * `successPrefix`, `clear`, `about`) with string values are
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
    // The first text node (a label icon may come before it).
    let textNode = [...label.childNodes].find((node): node is Text => node instanceof Text);
    if (!textNode) {
      textNode = document.createTextNode('');
      label.insertBefore(textNode, label.querySelector(':scope > .und-field__indicator'));
    }
    if (textNode.data !== text) textNode.data = text;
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

/** A field status: drives the border colour, the status icon and the message box. */
export type FieldStatusType = 'error' | 'warning' | 'success';

/** Where the status message sits: under the bordered control, or apart from it. */
export type FieldStatusVariant = 'attached' | 'detached';

const SVG_NS = 'http://www.w3.org/2000/svg';

/** Stroke paths of the status glyphs on a 24 grid (Lucide-style, ISC). */
const STATUS_PATHS: Record<FieldStatusType, string[]> = {
  error: ['M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19z', 'm15 9-6 6', 'm9 9 6 6'],
  warning: [
    'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3',
    'M12 9v4',
    'M12 17h.01',
  ],
  success: ['M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19z', 'm8.5 12 2.5 2.5 4.5-5'],
};

/** Builds a decorative status glyph (DOM APIs only, no HTML parsing). */
export function createStatusGlyph(type: FieldStatusType): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.dataset['glyph'] = type;
  for (const d of STATUS_PATHS[type]) {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    svg.append(path);
  }
  return svg;
}

/** The X glyph of a clearable input's clear button (Lucide `x`, ISC). */
export function createClearGlyph(): SVGSVGElement {
  const svg = createStatusGlyph('error');
  svg.replaceChildren();
  for (const d of ['M18 6 6 18', 'm6 6 12 12']) {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    svg.append(path);
  }
  svg.dataset['glyph'] = 'clear';
  return svg;
}

/** Puts the glyph for `type` into `holder` (empties it for no status). */
export function syncStatusGlyph(holder: HTMLElement, type: FieldStatusType | undefined): void {
  if (holder.hidden !== !type) holder.hidden = !type;
  const current = holder.firstElementChild as SVGSVGElement | null;
  if (!type) {
    current?.remove();
    return;
  }
  if (current?.dataset['glyph'] === type) return;
  current?.remove();
  holder.append(createStatusGlyph(type));
}

/**
 * Writes a status message with its visually hidden prefix ("Error:",
 * "Warning:", "Success:") and a decorative status icon; hides it when empty.
 * `variant` sets the `--attached` modifier (box tucked under the control).
 */
export function renderError(
  error: HTMLElement,
  message: string,
  type: FieldStatusType = 'error',
  variant?: FieldStatusVariant,
): void {
  if (error.hidden !== !message) error.hidden = !message;
  if (error.dataset['status'] !== type) error.dataset['status'] = type;
  if (variant) error.classList.toggle('und-field__error--attached', variant === 'attached');
  let icon = error.querySelector<HTMLElement>(':scope > .und-field__status-icon');
  if (!icon) {
    icon = createPart('span', 'und-field__status-icon', 'status-icon');
    icon.setAttribute('aria-hidden', 'true');
    error.prepend(icon);
  }
  syncStatusGlyph(icon, message ? type : undefined);
  let prefix = error.querySelector<HTMLElement>(':scope > .und-field__error-prefix');
  if (!prefix) {
    prefix = createPart('span', 'und-field__error-prefix', 'error-prefix');
    icon.after(prefix);
  }
  const label =
    type === 'warning'
      ? strings.warningPrefix
      : type === 'success'
        ? strings.successPrefix
        : strings.errorPrefix;
  const prefixText = `${label} `;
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

/**
 * Puts an info button after the label: label and button share a row
 * (`.und-field__label-row`), because a button inside a `<label>` would join
 * the control's accessible name and activate it.
 */
export function syncLabelTooltip(
  label: HTMLElement,
  text: string | undefined,
  labelText: string,
): void {
  let row = label.parentElement?.classList.contains('und-field__label-row')
    ? label.parentElement
    : null;
  if (!text) {
    if (row) {
      row.before(label);
      row.remove();
    }
    return;
  }
  if (!row) {
    row = createPart('span', 'und-field__label-row', 'label-row');
    label.before(row);
    row.append(label);
  }
  let tip = row.querySelector<HTMLElement & { label?: string }>(':scope > und-info-tip');
  if (!tip) {
    tip = document.createElement('und-info-tip');
    tip.setAttribute(PART_ATTRIBUTE, 'label-tooltip');
    tip.setAttribute('size', 'sm');
    row.append(tip);
    if (!customElements.get('und-info-tip')) {
      warnOnce(
        'label-tooltip',
        'label-tooltip needs <und-info-tip>: import "@und-ui/core/info-tip.js" or use the autoloader.',
      );
    }
  }
  const about = strings.about;
  tip.setAttribute('label', labelText ? `${about} ${labelText}` : about);
  if (tip.textContent !== text) tip.textContent = text;
  row.hidden = label.hidden;
}
