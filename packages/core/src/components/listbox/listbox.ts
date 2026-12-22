/**
 * Shared listbox internals for `und-select` (custom mode) and `und-combobox`.
 * Options are declared in the light DOM as native `<option>` / `<optgroup>`
 * elements (or passed as data) and rendered into the component's own shadow
 * root, so the control and its options live in one tree and
 * `aria-activedescendant` / `aria-controls` resolve (ADR 0002).
 */
import { html, nothing, type TemplateResult } from 'lit';
import { isServer } from '../../utils/ssr-safe.js';
import { buildIconNodes, getIcon } from '../icon/icon-registry.js';

/** One option as rendered in a listbox. */
export interface ListboxOption {
  value: string;
  label: string;
  disabled?: boolean;
  /**
   * A placeholder row: kept as the empty value but not shown or reachable
   * (the native `hidden` attribute on the `<option>`).
   */
  hidden?: boolean;
  /** Group label; consecutive options with the same group render in one `role="group"`. */
  group?: string;
  /** Secondary text under the label (`data-description` on an `<option>`). */
  description?: string;
  /** Name of a registered icon shown before the label (`data-icon`). */
  icon?: string;
}

/**
 * A decorative SVG for a registered icon name, built with DOM calls from the
 * icon registry (no HTML parsing), or `nothing` when the name is unknown.
 */
export function iconSvg(name: string | undefined): SVGSVGElement | typeof nothing {
  const icon = isServer ? undefined : getIcon(name);
  if (!icon) return nothing;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', icon.viewBox);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.classList.add('icon');
  svg.append(...buildIconNodes(document, icon.nodes));
  return svg;
}

/** Converts native `<option>` elements (in document order) to listbox options. */
export function readOptions(options: Iterable<HTMLOptionElement>): ListboxOption[] {
  const result: ListboxOption[] = [];
  for (const option of options) {
    const parent = option.parentElement;
    const group = parent instanceof HTMLOptGroupElement ? parent : undefined;
    result.push({
      value: option.value,
      label: option.label || option.value,
      disabled: option.disabled || option.hasAttribute('hidden') || (group?.disabled ?? false),
      ...(option.hasAttribute('hidden') ? { hidden: true } : {}),
      ...(group ? { group: group.label } : {}),
      ...(option.dataset['description'] ? { description: option.dataset['description'] } : {}),
      ...(option.dataset['icon'] ? { icon: option.dataset['icon'] } : {}),
    });
  }
  return result;
}

/** Id of the rendered option at `index`. */
export const optionId = (index: number): string => `option-${index}`;

/**
 * Index of the next enabled option from `from` in direction `step`, without
 * wrapping. `from = -1` with a positive step starts at the first option.
 */
export function nextEnabled(options: ListboxOption[], from: number, step: number): number {
  for (let i = from + step; i >= 0 && i < options.length; i += step) {
    if (!options[i]?.disabled) return i;
  }
  return -1;
}

/** First (`step` 1) or last (`step` -1) enabled option. */
export const edgeEnabled = (options: ListboxOption[], step: 1 | -1): number =>
  nextEnabled(options, step === 1 ? -1 : options.length, step);

/** Moves `count` enabled options from `from`, stopping at the ends (PageUp/PageDown). */
export function jumpEnabled(options: ListboxOption[], from: number, count: number): number {
  let index = from;
  const step = count > 0 ? 1 : -1;
  for (let moved = 0; moved < Math.abs(count); moved += 1) {
    const next = nextEnabled(options, index, step);
    if (next === -1) break;
    index = next;
  }
  return index;
}

export interface RenderOptionsInit {
  /** Index into `options` of the visually focused option, or -1. */
  active: number;
  isSelected: (option: ListboxOption, index: number) => boolean;
  /** Maps a rendered position to the index used for ids and events (default: same). */
  indexOf?: (option: ListboxOption, position: number) => number;
}

/**
 * Renders options as `role="option"` elements, wrapping consecutive options
 * that share a group label in `role="group"`.
 */
export function renderOptions(
  options: ListboxOption[],
  { active, isSelected, indexOf = (_option, position) => position }: RenderOptionsInit,
): TemplateResult[] {
  const out: TemplateResult[] = [];
  let position = 0;
  while (position < options.length) {
    const group = options[position]?.group;
    const start = position;
    const items: TemplateResult[] = [];
    for (
      let option = options[position];
      option && option.group === group;
      option = options[position]
    ) {
      const index = indexOf(option, position);
      const selected = isSelected(option, index);
      if (!option.hidden) {
        items.push(
          html`<div
            id=${optionId(index)}
            part="option"
            class="option"
            role="option"
            data-index=${index}
            aria-selected=${selected ? 'true' : 'false'}
            aria-disabled=${option.disabled ? 'true' : nothing}
            ?data-active=${index === active}
          >
            <span class="check" aria-hidden="true"></span
            >${option.icon ? iconSvg(option.icon) : nothing}${
              option.description
                ? html`<span class="text"
                    ><span class="label">${option.label}</span
                    ><span class="description">${option.description}</span></span
                  >`
                : html`<span class="label">${option.label}</span>`
            }
          </div>`,
        );
      }
      position += 1;
    }
    out.push(
      group === undefined
        ? html`${items}`
        : html`<div part="group" class="group" role="group" aria-labelledby="group-${start}">
            <div id="group-${start}" part="group-label" class="group-label">${group}</div>
            ${items}
          </div>`,
    );
  }
  return out;
}

/** The option index carried by an event target inside a rendered listbox. */
export function indexFromEvent(event: Event): number {
  for (const node of event.composedPath()) {
    if (node instanceof HTMLElement && node.dataset['index'] !== undefined) {
      return Number(node.dataset['index']);
    }
  }
  return -1;
}

const messages = new Map<string, string>();

/**
 * The browser's own localised "value missing" message for a control type, so
 * custom controls report the same text as native ones.
 */
export function valueMissingMessage(kind: 'select' | 'input'): string {
  if (isServer) return '';
  let message = messages.get(kind);
  if (message === undefined) {
    const control = document.createElement(kind);
    control.required = true;
    message = control.validationMessage;
    messages.set(kind, message);
  }
  return message;
}

/**
 * Labels that point at `host` itself: `<label for>` its id in the same tree,
 * or a wrapping `<label>`. (`ElementInternals.labels` is not reliable for
 * form-associated custom elements in every engine.)
 */
export function hostLabels(host: HTMLElement): HTMLLabelElement[] {
  const found = new Set<HTMLLabelElement>();
  const root = host.getRootNode() as Document | ShadowRoot;
  if (host.id && typeof root.querySelectorAll === 'function') {
    for (const label of root.querySelectorAll<HTMLLabelElement>(
      `label[for="${CSS.escape(host.id)}"]`,
    )) {
      found.add(label);
    }
  }
  const wrapping = host.closest('label');
  if (wrapping && !wrapping.htmlFor) found.add(wrapping);
  return [...found];
}

/**
 * Text of `labels`, ignoring text inside `exclude` (a wrapping label also
 * contains the control and its options).
 */
export function labelsText(labels: Iterable<Element>, exclude: Node): string {
  const parts: string[] = [];
  for (const label of labels) {
    let text = '';
    const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!exclude.contains(node) && !node.parentElement?.closest('[aria-hidden="true"]')) {
        text += node.textContent ?? '';
      }
    }
    text = text.replace(/\s+/g, ' ').trim();
    if (text && !parts.includes(text)) parts.push(text);
  }
  return parts.join(' ');
}
