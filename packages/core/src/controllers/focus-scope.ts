/**
 * Focus scope for overlays: optionally traps Tab inside a container (modal
 * patterns only; WCAG 2.1.2 forbids traps elsewhere), moves initial focus in,
 * and restores focus to the previously focused element on deactivate.
 * Tabbable discovery walks the composed tree (open shadow roots and slots).
 */
import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { deepActiveElement, isServer } from '../utils/ssr-safe.js';

export interface FocusScopeOptions {
  /** Container to scope focus to (default: the host). */
  getContainer?: () => Element | ShadowRoot | null;
  /** Trap Tab and Shift+Tab inside the container (default `false`). */
  trap?: boolean;
  /** Restore focus to the previously focused element on deactivate (default `true`). */
  restoreFocus?: boolean;
  /** Element to focus on activate (default: the first tabbable). */
  getInitialFocus?: () => HTMLElement | null;
}

type Host = ReactiveControllerHost & HTMLElement;

const TABBABLE =
  'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, audio[controls], video[controls], summary, [contenteditable]:not([contenteditable="false"]), [tabindex]';

function isTabbable(el: Element): el is HTMLElement {
  if (!(el instanceof HTMLElement) || !el.matches(TABBABLE)) return false;
  if (el.tabIndex < 0 || el.hasAttribute('inert') || el.closest('[inert]')) return false;
  // Hidden elements are not focusable; checkVisibility is Baseline 2024.
  return typeof el.checkVisibility === 'function' ? el.checkVisibility() : true;
}

/** Tabbable elements in composed-tree order, crossing open shadow roots and slots. */
export function getTabbables(root: Element | ShadowRoot): HTMLElement[] {
  const result: HTMLElement[] = [];
  const visit = (node: Element): void => {
    if (isTabbable(node)) {
      // A shadow host with delegatesFocus forwards focus inward: skip the host.
      if (!(node.shadowRoot?.delegatesFocus ?? false)) result.push(node);
    }
    if (node.shadowRoot) {
      for (const child of node.shadowRoot.children) visit(child);
      return;
    }
    if (node instanceof HTMLSlotElement) {
      for (const assigned of node.assignedElements({ flatten: true })) visit(assigned);
      return;
    }
    for (const child of node.children) visit(child);
  };
  for (const child of root.children) visit(child);
  return result;
}

export class FocusScopeController implements ReactiveController {
  readonly #host: Host;
  readonly #options: FocusScopeOptions;
  #previouslyFocused: HTMLElement | null = null;
  #active = false;

  constructor(host: Host, options: FocusScopeOptions = {}) {
    this.#host = host;
    this.#options = options;
    host.addController(this);
  }

  get active(): boolean {
    return this.#active;
  }

  activate(): void {
    if (this.#active || isServer) return;
    this.#active = true;
    const previous = deepActiveElement();
    this.#previouslyFocused = previous instanceof HTMLElement ? previous : null;
    if (this.#options.trap) this.#host.addEventListener('keydown', this.#onKeydown);
    const initial = this.#options.getInitialFocus?.() ?? getTabbables(this.#container())[0];
    initial?.focus();
  }

  deactivate(): void {
    if (!this.#active) return;
    this.#active = false;
    this.#host.removeEventListener('keydown', this.#onKeydown);
    const previous = this.#previouslyFocused;
    this.#previouslyFocused = null;
    if ((this.#options.restoreFocus ?? true) && previous?.isConnected) previous.focus();
  }

  hostConnected(): void {}

  hostDisconnected(): void {
    this.deactivate();
  }

  #container(): Element | ShadowRoot {
    return this.#options.getContainer?.() ?? this.#host.shadowRoot ?? this.#host;
  }

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return;
    const tabbables = getTabbables(this.#container());
    const first = tabbables[0];
    const last = tabbables.at(-1);
    if (!first || !last) {
      event.preventDefault();
      return;
    }
    const current = deepActiveElement();
    if (event.shiftKey && current === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && current === last) {
      event.preventDefault();
      first.focus();
    }
  };
}
