/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { announce } from '../../controllers/live-announcer.js';
import { containsComposed, deepActiveElement, isServer } from '../../utils/ssr-safe.js';
import {
  defaultRole,
  isModalOpen,
  onModalChange,
  setAria,
  syncLabel,
} from '../../internal/overlay.js';
import { UndToast, type ToastPriority, type ToastTone, type ToastVariant } from './toast.js';
import { toasterStyles } from './toast.styles.js';

export type ToasterPlacement =
  'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end';

type PauseReason = 'hover' | 'focus' | 'window' | 'modal';

/** True when `event` matches a hotkey such as `F8` or `Alt+T`. */
function matchesHotkey(event: KeyboardEvent, hotkey: string): boolean {
  const parts = hotkey
    .toLowerCase()
    .split('+')
    .map((part) => part.trim());
  const key = parts.pop();
  if (!key || event.key.toLowerCase() !== key) return false;
  return (
    event.altKey === parts.includes('alt') &&
    event.ctrlKey === parts.includes('ctrl') &&
    event.shiftKey === parts.includes('shift') &&
    event.metaKey === parts.includes('meta')
  );
}

/**
 * The region that stacks `und-toast` notifications. It is a labelled landmark
 * (`role="region"`, "Notifications" by default) in the top layer, so landmark
 * navigation finds it, and its hotkey (F8 by default) moves focus to the
 * newest toast; Escape or closing the last toast returns focus to where it
 * was. Hovering or focusing the region, or leaving the window, pauses every
 * toast's timer (WCAG 2.2.1).
 *
 * While a modal dialog is open the page behind it is inert, so the region
 * stays hidden (toasts queue with their timers paused) and reappears above
 * everything once the modal closes.
 *
 * Each new toast is announced once through the shared, pre-rendered live
 * region, so announcements work across shadow roots.
 *
 * @summary The region that shows toast notifications.
 * @tag und-toaster
 *
 * @slot - `und-toast` elements (use `toast()` to add them from code).
 */
export class UndToaster extends UndElement {
  static override tagName = 'und-toaster';
  static override styles = toasterStyles;

  static override properties = {
    placement: { reflect: true },
    label: {},
    hotkey: {},
  };

  /**
   * Corner or edge of the viewport where toasts appear.
   * @attr placement
   */
  declare placement: ToasterPlacement;

  /**
   * Accessible name of the region.
   * @attr label
   */
  declare label: string;

  /**
   * Key (with optional `Alt+`, `Ctrl+`, `Shift+`, `Meta+`) that moves focus to
   * the newest toast. Set it to an empty string to turn it off.
   * @attr hotkey
   */
  declare hotkey: string;

  #pauses = new Set<PauseReason>();
  #seen = new WeakSet<UndToast>();
  #returnFocus: HTMLElement | null = null;
  #unsubscribeModal: (() => void) | undefined;

  constructor() {
    super();
    this.placement = 'bottom-end';
    this.label = 'Notifications';
    this.hotkey = 'F8';
  }

  /** The toasts currently shown, oldest first. */
  get toasts(): UndToast[] {
    return [...this.children].filter(
      (child): child is UndToast =>
        child instanceof UndToast && !child.hasAttribute('data-closing'),
    );
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.popover = 'manual';
    defaultRole(this, 'region');
    this.tabIndex = -1;
    this.addEventListener('pointerover', this.#onPointerOver);
    this.addEventListener('pointerout', this.#onPointerOut);
    this.addEventListener('focusin', this.#onFocusIn);
    this.addEventListener('focusout', this.#onFocusOut);
    this.addEventListener('und-dismiss', this.#onDismiss);
    document.addEventListener('keydown', this.#onDocumentKeydown, true);
    window.addEventListener('blur', this.#onWindowBlur);
    window.addEventListener('focus', this.#onWindowFocus);
    this.#unsubscribeModal ??= onModalChange(this.#onModalChange);
    // Toasts already in the markup when the element upgrades.
    queueMicrotask(() => {
      if (this.isConnected) this.#onSlotChange();
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('pointerover', this.#onPointerOver);
    this.removeEventListener('pointerout', this.#onPointerOut);
    this.removeEventListener('focusin', this.#onFocusIn);
    this.removeEventListener('focusout', this.#onFocusOut);
    this.removeEventListener('und-dismiss', this.#onDismiss);
    document.removeEventListener('keydown', this.#onDocumentKeydown, true);
    window.removeEventListener('blur', this.#onWindowBlur);
    window.removeEventListener('focus', this.#onWindowFocus);
    this.#unsubscribeModal?.();
    this.#unsubscribeModal = undefined;
    this.#reserveScrollSpace(false);
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('label')) syncLabel(this, this.label, changed.get('label'));
    if (changed.has('hotkey')) setAria(this, 'aria-keyshortcuts', this.hotkey || null);
  }

  #setPaused(reason: PauseReason, paused: boolean): void {
    const was = this.#pauses.size > 0;
    if (paused) this.#pauses.add(reason);
    else this.#pauses.delete(reason);
    const now = this.#pauses.size > 0;
    if (was === now) return;
    for (const toast of this.toasts) {
      if (now) toast.pause();
      else toast.resume();
    }
  }

  /** Resyncs once `und-toast` is defined, for toasts added before it upgraded. */
  #waitingForToast = false;

  #awaitToastDefinition(): void {
    if (this.#waitingForToast || isServer) return;
    const pending = [...this.children].some(
      (child) => child.localName === 'und-toast' && !(child instanceof UndToast),
    );
    if (!pending) return;
    this.#waitingForToast = true;
    void customElements.whenDefined('und-toast').then(() => {
      this.#waitingForToast = false;
      this.#onSlotChange();
    });
  }

  #onSlotChange = (): void => {
    this.#awaitToastDefinition();
    const toasts = this.toasts;
    for (const toast of toasts) {
      if (this.#seen.has(toast)) continue;
      this.#seen.add(toast);
      void toast.updateComplete.then(() => {
        const message = toast.announcement;
        if (message) void announce(message, { politeness: toast.priority as ToastPriority });
        toast.start(this.#pauses.size > 0);
      });
    }
    this.#syncVisibility();
  };

  #syncVisibility(): void {
    const hasToasts = [...this.children].some((child) => child instanceof UndToast);
    // Shown while a modal is open, the region would paint above the modal
    // yet be inert, and clicks would fall through to the dialog. Queue the
    // toasts instead, with their timers paused, until the modal closes.
    const blocked = hasToasts && isModalOpen();
    this.#setPaused('modal', blocked);
    const showing = this.matches(':popover-open');
    try {
      if (hasToasts && !blocked && !showing) this.showPopover();
      else if ((!hasToasts || blocked) && showing) this.hidePopover();
    } catch {
      // Not in a document yet.
    }
    this.#reserveScrollSpace(hasToasts && !blocked);
  }

  /**
   * WCAG 2.4.11: browsers scroll a focused element to the viewport edge, where
   * the toasts sit. While they show, reserve their block size on the root as
   * scroll padding (so focus scrolls clear of them) and as padding (so the
   * last elements of the page can scroll clear too), then restore both.
   */
  #reserveScrollSpace(show: boolean): void {
    const style = document.documentElement.style;
    const edge = this.placement.startsWith('top') ? 'start' : 'end';
    const properties = [`scroll-padding-block-${edge}`, `padding-block-${edge}`];
    if (!show || this.#spaceEdge !== edge) {
      this.#spaceObserver?.disconnect();
      this.#spaceObserver = undefined;
      document.removeEventListener('focusin', this.#onPageFocusIn, true);
      for (const [property, value] of this.#spaceBefore) style.setProperty(property, value);
      this.#spaceBefore = [];
      this.#spaceEdge = undefined;
      if (!show) return;
    }
    this.#spaceEdge = edge;
    if (!this.#spaceBefore.length) {
      this.#spaceBefore = properties.map((p) => [p, style.getPropertyValue(p)]);
    }
    const apply = (): void => {
      for (const property of properties) style.setProperty(property, `${this.offsetHeight + 8}px`);
    };
    apply();
    this.#spaceObserver ??= new ResizeObserver(apply);
    this.#spaceObserver.observe(this);
    document.addEventListener('focusin', this.#onPageFocusIn, true);
  }

  /**
   * Some engines do not scroll a focused element that is already inside the
   * viewport, even when a toast covers it: scroll it clear (this honours the
   * scroll padding set above).
   */
  #onPageFocusIn = (event: FocusEvent): void => {
    const target = event.composedPath()[0];
    if (!(target instanceof HTMLElement) || containsComposed(this, target)) return;
    const a = target.getBoundingClientRect();
    const t = this.getBoundingClientRect();
    if (a.top >= t.top && a.bottom <= t.bottom && a.left >= t.left && a.right <= t.right) {
      target.scrollIntoView({ block: 'nearest' });
    }
  };

  #spaceObserver: ResizeObserver | undefined;
  #spaceEdge: 'start' | 'end' | undefined;
  #spaceBefore: [string, string][] = [];

  #onModalChange = (): void => this.#syncVisibility();

  #onDismiss = (event: Event): void => {
    const toast = event.target;
    if (!(toast instanceof UndToast)) return;
    // Move focus off a closing toast before it disappears.
    if (containsComposed(toast, deepActiveElement())) {
      const rest = this.toasts.filter((other) => other !== toast);
      const index = this.toasts.indexOf(toast);
      const next = rest[Math.min(Math.max(index, 0), rest.length - 1)];
      if (next) next.focus();
      else this.#restoreFocus();
    }
    // The toast removes itself after its exit animation; resync then.
    setTimeout(() => this.#syncVisibility());
  };

  #restoreFocus(): void {
    const previous = this.#returnFocus;
    this.#returnFocus = null;
    if (previous?.isConnected) previous.focus();
  }

  #onDocumentKeydown = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || event.isComposing) return;
    if (
      event.key === 'Escape' &&
      this.#returnFocus &&
      containsComposed(this, deepActiveElement())
    ) {
      // Escape on a toast dismisses it (handled by the toast); Escape on the
      // region itself goes back.
      if (deepActiveElement() === this) {
        event.preventDefault();
        this.#restoreFocus();
      }
      return;
    }
    if (!this.hotkey || !matchesHotkey(event, this.hotkey)) return;
    const newest = this.toasts.at(-1);
    if (!newest) return;
    event.preventDefault();
    const active = deepActiveElement();
    if (!containsComposed(this, active)) {
      this.#returnFocus = active instanceof HTMLElement ? active : null;
    }
    newest.focus();
  };

  #onPointerOver = (): void => this.#setPaused('hover', true);

  #onPointerOut = (event: PointerEvent): void => {
    const next = event.relatedTarget;
    if (next instanceof Node && containsComposed(this, next)) return;
    this.#setPaused('hover', false);
  };

  #onFocusIn = (): void => this.#setPaused('focus', true);

  #onFocusOut = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (next instanceof Node && containsComposed(this, next)) return;
    this.#setPaused('focus', false);
  };

  #onWindowBlur = (): void => this.#setPaused('window', true);
  #onWindowFocus = (): void => this.#setPaused('window', false);

  protected override render(): TemplateResult {
    return html`<slot @slotchange=${this.#onSlotChange}></slot>`;
  }
}

export interface ToastAction {
  /** Button text. */
  label: string;
  /** Runs when the button is pressed; the toast then closes. */
  onAction: () => void;
}

export interface ToastOptions {
  label?: string;
  description?: string;
  tone?: ToastTone;
  /** Look of the card: `inverted` (default) or `surface`. */
  variant?: ToastVariant;
  /** Auto-dismiss time in ms; `0` keeps the toast until closed. */
  duration?: number;
  priority?: ToastPriority;
  dismissible?: boolean;
  action?: ToastAction;
}

/**
 * Shows a toast from code and returns the element. Uses the first
 * `und-toaster` in the document (or `toaster`), creating one if needed. Text
 * is set as text, never parsed as HTML.
 */
export function toast(input: string | ToastOptions, toaster?: UndToaster): UndToast {
  const options: ToastOptions = typeof input === 'string' ? { label: input } : input;
  let region = toaster ?? document.querySelector('und-toaster');
  if (!region) {
    region = document.createElement('und-toaster');
    document.body.append(region);
  }
  const element = document.createElement('und-toast');
  if (options.label) element.label = options.label;
  if (options.tone) element.tone = options.tone;
  if (options.variant) element.variant = options.variant;
  if (options.priority) element.priority = options.priority;
  if (options.duration !== undefined) element.duration = options.duration;
  if (options.dismissible === false) element.dismissible = false;
  if (options.description) element.append(options.description);
  const action = options.action;
  if (action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.slot = 'action';
    button.textContent = action.label;
    button.addEventListener('click', () => {
      action.onAction();
      void element.dismiss('action');
    });
    element.append(button);
  }
  region.append(element);
  return element;
}

declare global {
  interface HTMLElementTagNameMap {
    'und-toaster': UndToaster;
  }
}
