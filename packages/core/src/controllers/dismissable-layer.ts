/**
 * Dismissable layer for overlays (popover, menu, non-modal dialog, tooltip):
 * Escape or a pointer-down outside dismisses the top-most active layer only,
 * so nested overlays close one at a time. Escape is ignored during IME
 * composition.
 *
 * The handled Escape keydown is also default-prevented. Browsers skip their own
 * close request (a modal `<dialog>`'s `cancel`, an auto popover's light
 * dismiss) for a cancelled Escape, so a popover inside a dialog closes alone.
 */
import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { containsComposed, isServer } from '../utils/ssr-safe.js';

export type DismissReason = 'escape' | 'outside-pointer';

export interface DismissableLayerOptions {
  onDismiss: (reason: DismissReason, event: Event) => void;
  /** Extra elements that count as "inside" (for example the trigger). */
  getInsideElements?: () => (Element | null | undefined)[];
  /** Dismiss on outside pointer-down (default `true`). */
  dismissOnOutsidePointer?: boolean;
}

type Host = ReactiveControllerHost & HTMLElement;

const stack: DismissableLayerController[] = [];

export class DismissableLayerController implements ReactiveController {
  readonly #host: Host;
  readonly #options: DismissableLayerOptions;
  #active = false;

  constructor(host: Host, options: DismissableLayerOptions) {
    this.#host = host;
    this.#options = options;
    host.addController(this);
  }

  get active(): boolean {
    return this.#active;
  }

  /** True when this layer is the top-most active layer. */
  get isTopLayer(): boolean {
    return stack.at(-1) === this;
  }

  activate(): void {
    if (this.#active || isServer) return;
    this.#active = true;
    stack.push(this);
    document.addEventListener('keydown', this.#onKeydown, true);
    document.addEventListener('pointerdown', this.#onPointerDown, true);
  }

  deactivate(): void {
    if (!this.#active) return;
    this.#active = false;
    const index = stack.indexOf(this);
    if (index !== -1) stack.splice(index, 1);
    document.removeEventListener('keydown', this.#onKeydown, true);
    document.removeEventListener('pointerdown', this.#onPointerDown, true);
  }

  hostDisconnected(): void {
    this.deactivate();
  }

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || event.isComposing || !this.isTopLayer) return;
    event.stopPropagation();
    event.preventDefault();
    this.#options.onDismiss('escape', event);
  };

  #onPointerDown = (event: PointerEvent): void => {
    if (this.#options.dismissOnOutsidePointer === false || !this.isTopLayer) return;
    const target = event.composedPath()[0];
    if (!(target instanceof Node)) return;
    const inside = [this.#host, ...(this.#options.getInsideElements?.() ?? [])];
    if (inside.some((el) => el && containsComposed(el, target))) return;
    this.#options.onDismiss('outside-pointer', event);
  };
}
