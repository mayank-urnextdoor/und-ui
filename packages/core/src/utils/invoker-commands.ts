/**
 * Invoker commands (`command` / `commandfor` on buttons) are Baseline since
 * Dec 2025 but not yet "widely available". In browsers without them, UND UI
 * installs this small fallback, written for the library and limited to what
 * its components use:
 *
 * - a click on a `<button command commandfor>` (light DOM or inside a shadow
 *   root) fires a cancelable `command` event at the target, carrying
 *   `command` and `source`;
 * - unless that event is cancelled, the built-in commands run: `show-modal`,
 *   `close` and `request-close` on a `<dialog>`, and `toggle-popover`,
 *   `show-popover` and `hide-popover` on an element with `popover`;
 * - `--custom` commands only fire the event.
 *
 * Deliberately left out: the `oncommand` event handler attribute (it would
 * need to compile attribute text into a function, which strict CSP and Trusted
 * Types forbid), any `eval` or `new Function`, and patches to built-in
 * prototypes or globals. Nothing is installed when the browser supports
 * invoker commands natively. Listen with `addEventListener('command', ...)`.
 *
 * Elements inside a shadow root cannot point `commandfor` across the boundary;
 * set the target with `setCommandForElement()` (UND UI's button does this).
 */
import { containsComposed, isServer } from './ssr-safe.js';

/** Built-in commands, by the kind of target they apply to. */
const DIALOG_COMMANDS = new Set(['show-modal', 'close', 'request-close']);
const POPOVER_COMMANDS = new Set(['toggle-popover', 'show-popover', 'hide-popover']);

/** Targets set through `setCommandForElement()` while the fallback is in use. */
const explicitTargets = new WeakMap<HTMLButtonElement, Element>();

let installed = false;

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
 * Normalizes a `command` attribute value: built-in keywords are matched
 * case-insensitively, custom commands must start with `--` and keep their
 * case. Anything else is unknown (`undefined`).
 */
export function normalizeCommand(value: string | null): string | undefined {
  if (!value) return undefined;
  if (value.startsWith('--')) return value;
  const keyword = value.toLowerCase();
  return DIALOG_COMMANDS.has(keyword) || POPOVER_COMMANDS.has(keyword) ? keyword : undefined;
}

/**
 * `source` as the target's listeners see it: retargeted out of shadow roots
 * that do not contain the target, as native events are.
 */
function retarget(source: Element, target: Element): Element {
  let node = source;
  for (;;) {
    const root = node.getRootNode();
    if (!(root instanceof ShadowRoot) || containsComposed(root, target)) return node;
    node = root.host;
  }
}

/** Builds a `command` event without touching the global `CommandEvent`. */
function createCommandEvent(command: string, source: Element): InvokerCommandEvent {
  const event = new Event('command', { cancelable: true, composed: true });
  Object.defineProperties(event, {
    command: { value: command, enumerable: true },
    source: { value: source, enumerable: true },
  });
  return event as InvokerCommandEvent;
}

function isPopover(target: Element): target is HTMLElement {
  return (
    target instanceof HTMLElement &&
    target.hasAttribute('popover') &&
    typeof target.showPopover === 'function'
  );
}

function runBuiltIn(target: Element, command: string, button: HTMLButtonElement): void {
  if (POPOVER_COMMANDS.has(command)) {
    if (!isPopover(target)) return;
    const showing = target.matches(':popover-open');
    if (command === 'hide-popover' || (command === 'toggle-popover' && showing)) {
      if (showing) target.hidePopover();
    } else if (!showing) {
      target.showPopover();
    }
    return;
  }
  if (!(target instanceof HTMLDialogElement)) return;
  if (command === 'show-modal') {
    if (!target.open && target.isConnected) target.showModal();
  } else if (target.open) {
    const value = button.value;
    const requestClose = (target as { requestClose?: (value?: string) => void }).requestClose;
    if (command === 'request-close' && typeof requestClose === 'function') {
      requestClose.call(target, value);
    } else {
      target.close(value);
    }
  }
}

/**
 * Runs the invoker behaviour of `button` as a click would. Returns `true`
 * when a `command` event was dispatched. Exported for tests; pages use
 * `installInvokerCommands()`.
 */
export function invoke(button: HTMLButtonElement): boolean {
  if (button.disabled) return false;
  const target = commandTargetOf(button);
  const command = normalizeCommand(button.getAttribute('command'));
  if (!target || !command) return false;
  const custom = command.startsWith('--');
  // As natively: a built-in command on an element it does not apply to fires
  // nothing (popovers receive every command; dialogs only the dialog ones).
  const valid =
    custom ||
    isPopover(target) ||
    (target instanceof HTMLDialogElement && DIALOG_COMMANDS.has(command));
  if (!valid) return false;
  const event = createCommandEvent(command, retarget(button, target));
  const proceed = target.dispatchEvent(event);
  if (proceed && !custom && target.isConnected) {
    try {
      runBuiltIn(target, command, button);
    } catch {
      // Invalid state (for example a popover in a closed dialog): ignored, as natively.
    }
  }
  return true;
}

/** The button a click activates: the innermost `<button>` on the composed path. */
function invokerOf(event: Event): HTMLButtonElement | undefined {
  for (const node of event.composedPath()) {
    if (node instanceof HTMLButtonElement) return node;
    if (node instanceof HTMLAnchorElement || node instanceof HTMLLabelElement) return undefined;
  }
  return undefined;
}

/**
 * The fallback's click listener. Exported for tests (call it with a click
 * event to exercise the dispatch without a native click).
 */
export function handleInvokerClick(event: Event): void {
  if (event.defaultPrevented) return;
  const button = invokerOf(event);
  if (!button?.hasAttribute('command')) return;
  if (!button.hasAttribute('commandfor') && !explicitTargets.has(button)) return;
  // A command button in a form defaults to type="button": it must not submit.
  if (button.form && !button.hasAttribute('type')) event.preventDefault();
  else if (button.form && button.type !== 'button') return;
  invoke(button);
}

/**
 * Installs the fallback once, only when the browser lacks native invoker
 * commands. Safe to call on the server (no-op) and more than once.
 */
export function installInvokerCommands(): void {
  if (installed || isServer || supportsInvokerCommands()) return;
  const doc = globalThis.document as Document | undefined;
  if (!doc) return;
  installed = true;
  // Bubble phase on the document: runs after the page's own listeners, so a
  // `preventDefault()` on the click cancels the command, as natively.
  doc.addEventListener('click', handleInvokerClick);
}

/** @deprecated Kept for compatibility; use `installInvokerCommands()`. */
export function ensureInvokerCommands(): Promise<void> {
  installInvokerCommands();
  return Promise.resolve();
}
