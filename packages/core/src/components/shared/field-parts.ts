/**
 * Label, description and error for components that keep their control in a
 * shadow root or render it themselves (`und-select`, `und-combobox`). The
 * parts are light-DOM children placed in named slots, built with the same
 * helpers and CSS as `und-text-field` and `und-form-field`, so the three look
 * and read alike. `mirrorText()` copies the text of ID-referenced elements
 * (an outside label or hint, a wrapping `und-form-field`) into a shadow-root
 * control, which cannot reference light-DOM ids itself.
 */
import { createId } from '../../controllers/id.js';
import { createPart, renderError, renderLabel } from '../form-field/field-helpers.js';

export interface HostFieldParts {
  label: HTMLLabelElement;
  description: HTMLElement;
  error: HTMLElement;
}

export interface HostFieldState {
  label: string | undefined;
  description: string | undefined;
  /** The message to show (the `error` property or a native message). */
  error: string;
  marker: 'required' | 'optional' | undefined;
  /** Id of the control the label points at. */
  forId: string;
}

/** Creates the three parts in `host` (label and description first, error last). */
export function createHostParts(host: HTMLElement): HostFieldParts {
  const base = createId('und-field');
  const label = createPart('label', 'und-field__label', 'label');
  label.slot = 'label';
  const description = createPart('p', 'und-field__description', 'description');
  description.id = `${base}-description`;
  description.slot = 'description';
  const error = createPart('p', 'und-field__error', 'error');
  error.id = `${base}-error`;
  error.slot = 'error';
  error.hidden = true;
  host.prepend(label, description);
  host.append(error);
  return { label, description, error };
}

/** Writes the state into the parts. Every write is skipped when unchanged. */
export function syncHostParts(parts: HostFieldParts, state: HostFieldState): void {
  const text = state.label ?? '';
  if (parts.label.hidden !== !text) parts.label.hidden = !text;
  if (text) {
    renderLabel(parts.label, text, state.marker);
    if (parts.label.htmlFor !== state.forId) parts.label.htmlFor = state.forId;
  }
  const description = state.description ?? '';
  if (parts.description.textContent !== description) parts.description.textContent = description;
  if (parts.description.hidden !== !description) parts.description.hidden = !description;
  renderError(parts.error, state.error);
}

/** Elements that the space-separated `ids` name, resolved in the root of `host`. */
export function idrefTargets(host: Element, ids: string | null | undefined): HTMLElement[] {
  const root = host.getRootNode() as Document | ShadowRoot;
  const found: HTMLElement[] = [];
  for (const id of (ids ?? '').split(/\s+/)) {
    const element = id ? root.getElementById?.(id) : null;
    if (element) found.push(element);
  }
  return found;
}

/**
 * Watches `targets` that live outside `host` (the host's own observer already
 * covers its subtree), so mirrored text follows edits to a label or hint.
 */
export function watchTargets(
  observer: MutationObserver,
  host: Element,
  targets: readonly Element[],
): void {
  observer.disconnect();
  for (const target of targets) {
    if (host.contains(target)) continue;
    observer.observe(target, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['hidden', 'aria-hidden'],
    });
  }
}
