/**
 * Internal helpers shared by the overlay components (dialog, drawer, popover,
 * tooltip, menu, toast). Not part of the public API, and not in the shared
 * runtime: each overlay entry point bundles what it uses.
 */
import type { ComplexAttributeConverter } from 'lit';
import type { UndElement } from '../base/UndElement.js';

/**
 * Boolean attribute that defaults to `true`: absent means `true`, and only the
 * literal `"false"` turns it off (`<und-dialog modal="false">`).
 */
export const defaultTrue: ComplexAttributeConverter<boolean> = {
  fromAttribute: (value) => value !== 'false',
  toAttribute: (value) => (value ? '' : 'false'),
};

let scrollLocks = 0;
let savedOverflow = '';
let savedGutter = '';

/**
 * Locks document scrolling while a modal overlay is open. Reference-counted, so
 * nested modals unlock only when the last one closes. When the page has a
 * classic scrollbar, `scrollbar-gutter: stable` keeps its space so the layout
 * does not shift; without one, no gutter is added.
 */
export function lockScroll(): () => void {
  const root = document.documentElement;
  if (scrollLocks === 0) {
    savedOverflow = root.style.overflow;
    savedGutter = root.style.getPropertyValue('scrollbar-gutter');
    const hasScrollbar = window.innerWidth > root.clientWidth;
    root.style.overflow = 'hidden';
    if (hasScrollbar) root.style.setProperty('scrollbar-gutter', 'stable');
  }
  scrollLocks += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    scrollLocks -= 1;
    if (scrollLocks === 0) {
      root.style.overflow = savedOverflow;
      if (savedGutter) root.style.setProperty('scrollbar-gutter', savedGutter);
      else root.style.removeProperty('scrollbar-gutter');
    }
  };
}

/**
 * Overlay hosts carry their role and ARIA state as attributes rather than
 * through `ElementInternals`: axe-core and Playwright's ARIA snapshots read
 * attributes only, so internals-only semantics could not be verified (and axe
 * would flag a menu's required children). An author-provided role wins.
 */
export function defaultRole(host: Element, role: string): void {
  if (!host.hasAttribute('role')) host.setAttribute('role', role);
}

/** Sets an ARIA attribute, or removes it for `null`. */
export function setAria(host: Element, name: `aria-${string}`, value: string | null): void {
  if (value === null) host.removeAttribute(name);
  else if (host.getAttribute(name) !== value) host.setAttribute(name, value);
}

/**
 * Mirrors a `label` property to `aria-label`, leaving an author-set
 * `aria-label` alone while no label is given.
 */
export function syncLabel(host: Element, label: string | undefined, previous: unknown): void {
  if (label) host.setAttribute('aria-label', label);
  else if (previous) host.removeAttribute('aria-label');
}

/**
 * Resolves when the CSS transitions and animations on `element` (and its
 * subtree, including `::backdrop`) have finished. Infinite animations (a
 * spinner in a dialog's body) are ignored, and the wait is capped at the
 * longest remaining duration: frames and animation timelines are throttled in
 * hidden or busy pages, and the after-open/after-close events must still fire.
 */
export async function animationsSettled(element: Element): Promise<void> {
  // A task (not a frame) lets the style change that starts the animations land.
  await new Promise((resolve) => setTimeout(resolve));
  let longest = 0;
  const finite = (element.getAnimations?.({ subtree: true }) ?? []).filter((animation) => {
    const end = Number(animation.effect?.getComputedTiming().endTime ?? 0);
    if (!Number.isFinite(end)) return false;
    longest = Math.max(longest, end - Number(animation.currentTime ?? 0));
    return true;
  });
  if (finite.length === 0) return;
  await Promise.race([
    Promise.allSettled(finite.map((animation) => animation.finished)),
    new Promise((resolve) => setTimeout(resolve, longest + 100)),
  ]);
}

/**
 * The element that carries ARIA state for a trigger. UND elements that wrap a
 * native control in their shadow root (`und-button`) declare it through
 * `referenceTarget`; ARIA set on their host would not reach the control.
 */
export function ariaTargetOf(trigger: Element): Element {
  const target = (trigger.constructor as Partial<typeof UndElement>).referenceTarget;
  return (target && trigger.shadowRoot?.getElementById(target)) || trigger;
}

type RefProperty = 'ariaDescribedByElements' | 'ariaLabelledByElements';
type RefAttribute = 'aria-describedby' | 'aria-labelledby';

type Reflecting = Element & Partial<Record<RefProperty, Element[] | null>>;

/**
 * Adds `target` to an ID-reference relationship of `source`. Uses the
 * attribute when both share a tree; otherwise element reflection, which may
 * point from a shadow root to its host's tree (never into a shadow root).
 * Returns an undo function.
 */
export function addAriaRef(
  source: Element,
  attribute: RefAttribute,
  property: RefProperty,
  target: Element,
): () => void {
  if (source.getRootNode() === target.getRootNode() && target.id) {
    const ids = (source.getAttribute(attribute) ?? '').split(/\s+/).filter(Boolean);
    if (!ids.includes(target.id)) source.setAttribute(attribute, [...ids, target.id].join(' '));
    return () => {
      const rest = (source.getAttribute(attribute) ?? '')
        .split(/\s+/)
        .filter((id) => id && id !== target.id);
      if (rest.length > 0) source.setAttribute(attribute, rest.join(' '));
      else source.removeAttribute(attribute);
    };
  }
  const reflecting = source as Reflecting;
  if (!(property in reflecting)) return () => undefined;
  const existing = reflecting[property] ?? [];
  reflecting[property] = [...existing.filter((el) => el !== target), target];
  return () => {
    const rest = (reflecting[property] ?? []).filter((el) => el !== target);
    reflecting[property] = rest.length > 0 ? rest : null;
  };
}

/** Resolves an id in the tree that contains `host` (light DOM or a shadow root). */
export function byIdInScope(host: Element, id: string | undefined): HTMLElement | null {
  if (!id) return null;
  const root = host.getRootNode() as Document | ShadowRoot;
  return (root.getElementById?.(id) as HTMLElement | null) ?? null;
}

/** True when the effective direction of `element` is right-to-left. */
export const isRtl = (element: Element): boolean => getComputedStyle(element).direction === 'rtl';

/** The `command` of an invoker `CommandEvent` (`--und-open`, `toggle-popover`, ...). */
export const commandOf = (event: Event): string =>
  (event as Event & { command?: string }).command ?? '';

const openModals = new Set<Element>();
const modalSubscribers = new Set<() => void>();

/**
 * Records that a UND UI modal overlay (`und-dialog`, `und-drawer`) opened or
 * closed, and tells subscribers. Its native `<dialog>` lives in a shadow root,
 * where `document.querySelector(':modal')` cannot see it.
 */
export function trackModal(element: Element, open: boolean): void {
  if (open === openModals.has(element)) return;
  if (open) openModals.add(element);
  else openModals.delete(element);
  for (const notify of modalSubscribers) notify();
}

/** True while a modal dialog (UND UI or a light-DOM `<dialog>`) is open. */
export function isModalOpen(): boolean {
  for (const element of openModals) if (!element.isConnected) openModals.delete(element);
  if (openModals.size > 0) return true;
  try {
    return document.querySelector('dialog:modal') !== null;
  } catch {
    return false;
  }
}

/**
 * Calls `notify` when a modal dialog may have opened or closed: UND UI modals
 * report through `trackModal()`, light-DOM `<dialog>`s through their
 * `toggle` and `close` events. Returns the unsubscribe function.
 */
export function onModalChange(notify: () => void): () => void {
  const onDialogEvent = (event: Event): void => {
    if (event.target instanceof HTMLDialogElement) notify();
  };
  modalSubscribers.add(notify);
  document.addEventListener('toggle', onDialogEvent, true);
  document.addEventListener('close', onDialogEvent, true);
  return () => {
    modalSubscribers.delete(notify);
    document.removeEventListener('toggle', onDialogEvent, true);
    document.removeEventListener('close', onDialogEvent, true);
  };
}
