/**
 * Invoker commands (`command` / `commandfor` on buttons) are Baseline since
 * Dec 2025 but not yet "widely available". In browsers without them, UND UI
 * loads its own small fallback (`invoker-commands-fallback.ts`) through a
 * dynamic import, so supporting browsers never download it. See that file for
 * what it does and deliberately does not do (no `oncommand`, no `eval` or
 * `new Function`, no patches to built-in prototypes or globals).
 *
 * Elements inside a shadow root cannot point `commandfor` across the boundary;
 * set the target with `setCommandForElement()` (UND UI's button does this).
 */
import { isServer } from './ssr-safe.js';

/** Targets set through `setCommandForElement()` while the fallback is in use. */
const explicitTargets = new WeakMap<HTMLButtonElement, Element>();

let loading: Promise<void> | undefined;

/** The shape of the `command` event both native and fallback dispatch. */
export interface InvokerCommandEvent extends Event {
  readonly command: string;
  readonly source: Element | null;
}

/** Feature detection for native invoker commands. */
export function supportsInvokerCommands(): boolean {
  if (isServer) return false;
  const proto = globalThis.HTMLButtonElement?.prototype;
  return proto !== undefined && 'command' in proto && 'commandForElement' in proto;
}

/**
 * Points `button` at `target` (or clears it with `null`). Uses the native
 * `commandForElement` when the browser has it, the fallback's own record
 * otherwise. Use it where an id reference cannot reach the target, such as
 * across a shadow boundary.
 */
export function setCommandForElement(button: HTMLButtonElement, target: Element | null): void {
  if ('commandForElement' in button) {
    const native = button as HTMLButtonElement & { commandForElement: Element | null };
    if (native.commandForElement !== target) native.commandForElement = target;
    return;
  }
  if (target) explicitTargets.set(button, target);
  else explicitTargets.delete(button);
}

/** The element `button` acts on: the explicit target first, then `commandfor`. */
export function commandTargetOf(button: HTMLButtonElement): Element | null {
  const explicit =
    explicitTargets.get(button) ??
    (button as HTMLButtonElement & { commandForElement?: Element | null }).commandForElement;
  if (explicit) return explicit;
  const id = button.getAttribute('commandfor');
  if (!id) return null;
  const root = button.getRootNode() as Partial<Document | ShadowRoot>;
  return root.getElementById?.(id) ?? null;
}

/**
 * Installs the fallback once, only when the browser lacks native invoker
 * commands: its module is imported lazily and listens for clicks on the
 * document. Safe to call on the server (no-op) and more than once. Resolves
 * when the fallback is active (or not needed).
 */
export function installInvokerCommands(): Promise<void> {
  if (isServer || supportsInvokerCommands()) return Promise.resolve();
  const doc = globalThis.document as Document | undefined;
  if (!doc) return Promise.resolve();
  loading ??= import('./invoker-commands-fallback.js')
    .then(({ handleInvokerClick }) => {
      // Bubble phase on the document: runs after the page's own listeners, so
      // a `preventDefault()` on the click cancels the command, as natively.
      doc.addEventListener('click', handleInvokerClick);
    })
    .catch((error: unknown) => {
      loading = undefined;
      console.warn('[und-ui] invoker commands fallback failed to load', error);
    });
  return loading;
}

/** @deprecated Kept for compatibility; use `installInvokerCommands()`. */
export function ensureInvokerCommands(): Promise<void> {
  return installInvokerCommands();
}
