/**
 * SSR-safe environment helpers.
 *
 * Rule for the whole library: nothing touches `window`, `document`, `navigator`
 * or layout APIs at module scope. Guard every access with `isServer` (from Lit,
 * which is resolved at build time via package export conditions) or call these
 * helpers from lifecycle callbacks that only run in the browser.
 */
import { isServer } from 'lit';

export { isServer };

/** Returns the global document in the browser, `undefined` on the server. */
export function getDocument(): Document | undefined {
  return isServer ? undefined : globalThis.document;
}

/** `CSS.supports()` that is safe to call on the server (always `false` there). */
export function supportsCss(declaration: string): boolean {
  if (isServer) return false;
  const css = (globalThis as { CSS?: typeof CSS }).CSS;
  return typeof css?.supports === 'function' && css.supports(declaration);
}

/** Runs `callback` only in a browser environment. */
export function onClient(callback: () => void): void {
  if (!isServer) callback();
}

/**
 * The focused element, following focus into open shadow roots.
 * `document.activeElement` stops at the outermost shadow host.
 */
export function deepActiveElement(
  root: Document | ShadowRoot | undefined = getDocument(),
): Element | null {
  let active = root?.activeElement ?? null;
  while (active?.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement;
  }
  return active;
}

/** True when `node` is `ancestor` or is inside it, crossing shadow boundaries. */
export function containsComposed(ancestor: Node, node: Node | null): boolean {
  let current: Node | null = node;
  while (current) {
    if (current === ancestor) return true;
    const parent: Node | null = current.parentNode;
    current = parent ?? (current instanceof ShadowRoot ? current.host : null);
  }
  return false;
}
