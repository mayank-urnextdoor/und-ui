/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { createId } from '../../controllers/id.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { PositionerController } from '../../controllers/positioner.js';
import { containsComposed, deepActiveElement, isServer } from '../../utils/ssr-safe.js';
import { byIdInScope, defaultRole, syncLabel } from '../../internal/overlay.js';
import { popoverStyles } from '../popover/popover.styles.js';

const hoverCardStyles = css`
  @layer und.components {
    :host {
      max-inline-size: min(var(--und-hover-card-max-width, 22rem), calc(100vw - 1rem));
      background: var(--und-bg-surface, #fff);
      box-shadow: var(--und-shadow-2, 0 1px 2px #0000001a, 0 2px 12px #0000001a);
    }
  }
`;

/** Side, plus an optional `-start`/`-end` alignment (logical in RTL). */
export type HoverCardPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

/** Only one hover card is visible at a time. */
let visible: UndHoverCard | null = null;

/**
 * A rich preview (a profile, a link summary) shown when the pointer rests on
 * a trigger or keyboard focus reaches it. It may hold links and buttons: the
 * pointer can move onto it, and it follows the trigger in the tab order.
 *
 * It is a supplement, never the only home of information: it does not open on
 * touch screens at all (there is no hover, and a tap must keep doing what the
 * trigger does, such as following a link), screen readers reach it through the
 * trigger's `aria-details` only while it is open, and anything essential
 * belongs on the page or in `und-popover`. Escape closes it without moving
 * focus; the delay before opening avoids cards flashing as the pointer passes.
 *
 * Put it directly after its trigger (or point `for` at the trigger's id).
 *
 * @summary A preview card shown on hover and keyboard focus.
 * @tag und-hover-card
 *
 * @slot - The card content.
 *
 * @cssprop [--und-hover-card-max-width] - Maximum inline size.
 * @cssprop [--und-popover-radius] - Corner radius.
 * @cssprop [--und-popover-border-width] - Border width (default `0`: the shadow is the edge).
 *
 * @cssstate open - The card is visible.
 *
 * @fires {CustomEvent<{ open: boolean; reason: string }>} und-open-change - The card was shown or hidden.
 */
export class UndHoverCard extends UndElement {
  static override tagName = 'und-hover-card';
  static override styles = [popoverStyles, hoverCardStyles];

  static override properties = {
    open: { type: Boolean, reflect: true },
    htmlFor: { attribute: 'for' },
    placement: { reflect: true },
    offset: { type: Number },
    openDelay: { type: Number, attribute: 'open-delay' },
    closeDelay: { type: Number, attribute: 'close-delay' },
    disabled: { type: Boolean, reflect: true },
    label: {},
    indication: {},
  };

  /**
   * Whether the card is visible. Set it to show or hide the card from code.
   * @attr open
   */
  declare open: boolean;

  /**
   * Id of the trigger element, in the same tree. Defaults to the previous
   * sibling element.
   * @attr for
   */
  declare htmlFor: string | undefined;

  /**
   * Preferred side; flips when there is not enough room.
   * @attr placement
   */
  declare placement: HoverCardPlacement;

  /**
   * Gap between the trigger and the card, in pixels.
   * @attr offset
   */
  declare offset: number;

  /**
   * Hover delay before showing, in ms. Keyboard focus shows it after the same delay.
   * @attr open-delay
   */
  declare openDelay: number;

  /**
   * Delay before hiding after the pointer or focus leaves, in ms.
   * @attr close-delay
   */
  declare closeDelay: number;

  /**
   * Stops the card from showing.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Accessible name of the card (for example "Asha Rao, profile preview").
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Dashed underline on a plain text trigger, hinting that it opens a card. `auto` (default) marks a trigger that holds only text and is not a link or control; `on` always marks it; `off` never does. A trigger that sets its own `text-decoration` is left alone.
   * @attr indication
   */
  declare indication: 'auto' | 'on' | 'off';

  #locale = new LocaleDirController(this);
  #trigger: Element | null = null;
  #unlinkDetails: (() => void) | undefined;
  #unmark: (() => void) | undefined;
  #timer: ReturnType<typeof setTimeout> | undefined;
  #lastPointerType = '';
  /** True while focus is moved back to the trigger, which must not reopen the card. */
  #quiet = false;

  #positioner = ((host: UndHoverCard) =>
    new PositionerController(host, {
      getAnchor: () => host.#trigger,
      getFloating: () => host,
      getDirection: () => host.#locale.dir,
      get placement() {
        return host.placement;
      },
      get offset() {
        return host.offset;
      },
    }))(this);

  #layer = new DismissableLayerController(this, {
    onDismiss: () => this.#setOpen(false, 'escape'),
    dismissOnOutsidePointer: false,
  });

  constructor() {
    super();
    this.open = false;
    this.placement = 'bottom';
    this.offset = 4;
    this.openDelay = 300;
    this.closeDelay = 200;
    this.disabled = false;
    this.indication = 'auto';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.id ||= createId('und-hover-card');
    this.popover = 'manual';
    defaultRole(this, 'group');
    this.addEventListener('pointerenter', this.#cancelTimer);
    this.addEventListener('pointerleave', this.#onLeave);
    this.addEventListener('focusin', this.#cancelTimer);
    this.addEventListener('focusout', this.#onFocusOut);
    if (this.hasUpdated) this.#link();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#cancelTimer();
    if (visible === this) visible = null;
    this.removeEventListener('pointerenter', this.#cancelTimer);
    this.removeEventListener('pointerleave', this.#onLeave);
    this.removeEventListener('focusin', this.#cancelTimer);
    this.removeEventListener('focusout', this.#onFocusOut);
    this.#unlink();
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('disabled') && this.disabled) this.open = false;
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('label')) syncLabel(this, this.label, changed.get('label'));
    if (changed.has('htmlFor') || changed.has('indication') || !this.#trigger) this.#link();
    if (changed.has('open')) this.#sync();
  }

  #link(): void {
    this.#unlink();
    const trigger = this.htmlFor ? byIdInScope(this, this.htmlFor) : this.previousElementSibling;
    if (!trigger) return;
    this.#trigger = trigger;
    this.#unlinkDetails = this.#pointDetails(trigger);
    this.#mark(trigger);
    for (const [type, listener] of this.#triggerListeners) trigger.addEventListener(type, listener);
  }

  #unlink(): void {
    const trigger = this.#trigger;
    if (!trigger) return;
    for (const [type, listener] of this.#triggerListeners) {
      trigger.removeEventListener(type, listener);
    }
    this.#unlinkDetails?.();
    this.#unlinkDetails = undefined;
    this.#unmark?.();
    this.#unmark = undefined;
    this.#trigger = null;
  }

  /** Dashed underline on a text trigger (set through CSSOM, so it works under a strict CSP). */
  #mark(trigger: Element): void {
    const mode = this.indication;
    if (mode === 'off' || !(trigger instanceof HTMLElement) || trigger.style.textDecorationLine) {
      return;
    }
    const plain =
      trigger.childElementCount === 0 &&
      Boolean(trigger.textContent?.trim()) &&
      !trigger.matches('a,button,input,select,textarea,summary,[role],[tabindex]');
    if (mode !== 'on' && !plain) return;
    const style = trigger.style;
    style.textDecorationLine = 'underline';
    style.textDecorationStyle = 'dashed';
    style.textDecorationColor = 'var(--und-border-strong, currentColor)';
    style.textUnderlineOffset = 'var(--und-space-1, 0.25rem)';
    this.#unmark = () => {
      style.removeProperty('text-decoration-line');
      style.removeProperty('text-decoration-style');
      style.removeProperty('text-decoration-color');
      style.removeProperty('text-underline-offset');
    };
  }

  /** The trigger's `aria-details` points at the card (a long description with structure). */
  #pointDetails(trigger: Element): () => void {
    if (trigger.getRootNode() === this.getRootNode() && this.id) {
      trigger.setAttribute('aria-details', this.id);
      return () => {
        if (trigger.getAttribute('aria-details') === this.id)
          trigger.removeAttribute('aria-details');
      };
    }
    const reflecting = trigger as Element & { ariaDetailsElements?: Element[] | null };
    if (!('ariaDetailsElements' in reflecting)) return () => undefined;
    reflecting.ariaDetailsElements = [this];
    return () => {
      reflecting.ariaDetailsElements = null;
    };
  }

  #cancelTimer = (): void => {
    if (this.#timer !== undefined) clearTimeout(this.#timer);
    this.#timer = undefined;
  };

  #schedule(open: boolean, delay: number, reason: string): void {
    this.#cancelTimer();
    if (open === this.open) return;
    if (delay <= 0) {
      this.#setOpen(open, reason);
      return;
    }
    this.#timer = setTimeout(() => {
      this.#timer = undefined;
      this.#setOpen(open, reason);
    }, delay);
  }

  #setOpen(open: boolean, reason: string): void {
    this.#cancelTimer();
    if (open && this.disabled) return;
    if (open === this.open) return;
    // Focus inside a card that closes would be lost: hand it back to the trigger.
    const refocus =
      !open && reason === 'escape' && containsComposed(this, deepActiveElement()) && this.#trigger;
    this.open = open;
    this.emit('und-open-change', { open, reason });
    if (refocus instanceof HTMLElement) {
      this.#quiet = true;
      refocus.focus();
      this.#quiet = false;
    }
  }

  #sync(): void {
    if (isServer || !this.isConnected) return;
    const showing = this.matches(':popover-open');
    if (this.open && !showing) {
      try {
        this.showPopover();
      } catch {
        this.open = false;
        return;
      }
      void this.#positioner.start();
      this.#layer.activate();
      if (visible && visible !== this) visible.open = false;
      // eslint-disable-next-line @typescript-eslint/no-this-alias -- the one visible card
      visible = this;
    } else if (!this.open && showing) {
      if (visible === this) visible = null;
      this.hidePopover();
      this.#positioner.stop();
      this.#layer.deactivate();
    }
    this.setCustomState('open', this.open);
  }

  /** Focus left the card: close unless it moved back to the trigger. */
  #onFocusOut = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (next instanceof Node && (containsComposed(this, next) || this.#trigger?.contains(next))) {
      return;
    }
    this.#schedule(false, this.closeDelay, 'blur');
  };

  #onLeave = (): void => {
    // Keyboard focus inside the card keeps it open while the pointer wanders.
    if (containsComposed(this, deepActiveElement())) return;
    this.#schedule(false, this.closeDelay, 'leave');
  };

  #triggerListeners: [string, EventListener][] = [
    [
      'pointerdown',
      (event) => {
        this.#lastPointerType = (event as PointerEvent).pointerType;
        // Pressing the trigger (following a link, for example) hides the card.
        this.#setOpen(false, 'press');
      },
    ],
    [
      'pointerenter',
      (event) => {
        // Touch has no hover: the card is not offered on touch screens.
        if ((event as PointerEvent).pointerType === 'touch') return;
        this.#schedule(true, this.openDelay, 'hover');
      },
    ],
    [
      'pointerleave',
      () => {
        this.#schedule(false, this.closeDelay, 'leave');
      },
    ],
    [
      'focusin',
      () => {
        // Keyboard focus only: a tap also focuses, but must not pop a card.
        if (this.#lastPointerType === 'touch' || this.#quiet) return;
        if (deepActiveElement()?.matches(':focus-visible')) {
          this.#schedule(true, this.openDelay, 'focus');
        }
      },
    ],
    [
      'focusout',
      (event) => {
        this.#lastPointerType = '';
        const next = (event as FocusEvent).relatedTarget;
        // Tab from the trigger into the card (the next element in order) stays open.
        if (next instanceof Node && containsComposed(this, next)) return;
        this.#schedule(false, this.closeDelay, 'blur');
      },
    ],
  ];

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-hover-card': UndHoverCard;
  }
}
