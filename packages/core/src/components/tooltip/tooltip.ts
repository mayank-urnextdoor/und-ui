/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { createId } from '../../controllers/id.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { PositionerController } from '../../controllers/positioner.js';
import { deepActiveElement, isServer } from '../../utils/ssr-safe.js';
import { addAriaRef, ariaTargetOf, byIdInScope, defaultRole } from '../../internal/overlay.js';
import { tooltipStyles } from './tooltip.styles.js';

/** Side, plus an optional `-start`/`-end` alignment (logical in RTL). */
export type TooltipPlacement =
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

/** A tooltip that closed this recently lets the next one open without delay. */
const SKIP_DELAY_MS = 300;
let lastClosedAt = -Infinity;
/** Only one tooltip is visible at a time. */
let visible: UndTooltip | null = null;

/**
 * A short text hint for a trigger, shown on hover and on keyboard focus
 * (WCAG 1.4.13: it can be dismissed with Escape without moving focus, the
 * pointer can move onto it, and it stays until the pointer leaves, focus moves
 * or Escape is pressed).
 *
 * Put it next to its trigger and point `for` at the trigger's id. The tooltip
 * is added to the trigger's accessible description (`aria-describedby`); it
 * is never the trigger's name, so give the trigger its own label. Touch
 * screens cannot hover: never hide essential information in a tooltip, and do
 * not put interactive content in it (use `und-popover`).
 *
 * @summary A text hint shown on hover and keyboard focus.
 * @tag und-tooltip
 *
 * @slot - The tooltip text.
 *
 * @cssprop [--und-tooltip-max-width] - Maximum inline size.
 * @cssprop [--und-tooltip-radius] - Corner radius.
 *
 * @cssstate open - The tooltip is visible.
 *
 * @fires {CustomEvent<{ open: boolean; reason: string }>} und-open-change - The tooltip was shown or hidden.
 */
export class UndTooltip extends UndElement {
  static override tagName = 'und-tooltip';
  static override styles = tooltipStyles;

  static override properties = {
    open: { type: Boolean, reflect: true },
    htmlFor: { attribute: 'for' },
    placement: { reflect: true },
    offset: { type: Number },
    openDelay: { type: Number, attribute: 'open-delay' },
    closeDelay: { type: Number, attribute: 'close-delay' },
    disabled: { type: Boolean, reflect: true },
  };

  /**
   * Whether the tooltip is visible. Set it to show or hide the tooltip from code.
   * @attr open
   */
  declare open: boolean;

  /**
   * Id of the trigger element, in the same tree as the tooltip. Defaults to the
   * previous sibling element.
   * @attr for
   */
  declare htmlFor: string | undefined;

  /**
   * Preferred side; flips when there is not enough room.
   * @attr placement
   */
  declare placement: TooltipPlacement;

  /**
   * Gap between the trigger and the tooltip, in pixels.
   * @attr offset
   */
  declare offset: number;

  /**
   * Hover delay before showing, in ms. Keyboard focus shows it immediately.
   * @attr open-delay
   */
  declare openDelay: number;

  /**
   * Delay before hiding after the pointer leaves, in ms, so the pointer can
   * reach the tooltip.
   * @attr close-delay
   */
  declare closeDelay: number;

  /**
   * Stops the tooltip from showing.
   * @attr disabled
   */
  declare disabled: boolean;

  #locale = new LocaleDirController(this);
  #trigger: Element | null = null;
  #unlinkDescription: (() => void) | undefined;
  #timer: ReturnType<typeof setTimeout> | undefined;
  #lastPointerType = '';

  #positioner = ((host: UndTooltip) =>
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
    this.placement = 'top';
    this.offset = 4;
    this.openDelay = 200;
    this.closeDelay = 100;
    this.disabled = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.id ||= createId('und-tooltip');
    this.popover = 'manual';
    defaultRole(this, 'tooltip');
    this.addEventListener('pointerenter', this.#cancelTimer);
    this.addEventListener('pointerleave', this.#onPointerLeave);
    if (this.hasUpdated) this.#link();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#cancelTimer();
    if (visible === this) visible = null;
    this.removeEventListener('pointerenter', this.#cancelTimer);
    this.removeEventListener('pointerleave', this.#onPointerLeave);
    this.#unlink();
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('disabled') && this.disabled) this.open = false;
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('htmlFor') || !this.#trigger) this.#link();
    if (changed.has('open')) this.#sync();
  }

  #link(): void {
    this.#unlink();
    const trigger = this.htmlFor ? byIdInScope(this, this.htmlFor) : this.previousElementSibling;
    if (!trigger) return;
    this.#trigger = trigger;
    this.#unlinkDescription = addAriaRef(
      ariaTargetOf(trigger),
      'aria-describedby',
      'ariaDescribedByElements',
      this,
    );
    for (const [type, listener] of this.#triggerListeners) trigger.addEventListener(type, listener);
    this.#warnIfUnnamed(trigger);
  }

  #unlink(): void {
    const trigger = this.#trigger;
    if (!trigger) return;
    for (const [type, listener] of this.#triggerListeners) {
      trigger.removeEventListener(type, listener);
    }
    this.#unlinkDescription?.();
    this.#unlinkDescription = undefined;
    this.#trigger = null;
  }

  /** The tooltip describes; it must not be the trigger's only label. */
  #warnIfUnnamed(trigger: Element): void {
    const control = ariaTargetOf(trigger);
    const named =
      trigger.textContent?.trim() ||
      ['aria-label', 'aria-labelledby', 'title', 'label'].some(
        (name) => trigger.hasAttribute(name) || control.hasAttribute(name),
      );
    if (!named) {
      warnOnce(
        'tooltip-label',
        '<und-tooltip> describes its trigger but does not name it: give the trigger its own accessible name.',
      );
    }
  }

  #cancelTimer = (): void => {
    if (this.#timer !== undefined) clearTimeout(this.#timer);
    this.#timer = undefined;
  };

  #schedule(open: boolean, delay: number): void {
    this.#cancelTimer();
    if (delay <= 0) {
      this.#setOpen(open, open ? 'hover' : 'leave');
      return;
    }
    this.#timer = setTimeout(() => {
      this.#timer = undefined;
      this.#setOpen(open, open ? 'hover' : 'leave');
    }, delay);
  }

  #setOpen(open: boolean, reason: string): void {
    this.#cancelTimer();
    if (open && this.disabled) return;
    if (open === this.open) return;
    this.open = open;
    this.emit('und-open-change', { open, reason });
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
      // eslint-disable-next-line @typescript-eslint/no-this-alias -- the one visible tooltip
      visible = this;
    } else if (!this.open && showing) {
      if (visible === this) visible = null;
      this.hidePopover();
      this.#positioner.stop();
      this.#layer.deactivate();
      lastClosedAt = performance.now();
    }
    this.setCustomState('open', this.open);
  }

  #onPointerLeave = (): void => {
    this.#schedule(false, this.closeDelay);
  };

  #triggerListeners: [string, EventListener][] = [
    [
      'pointerdown',
      (event) => {
        this.#lastPointerType = (event as PointerEvent).pointerType;
        // Pressing the trigger hides the hint.
        this.#setOpen(false, 'press');
      },
    ],
    [
      'pointerenter',
      (event) => {
        // Touch has no hover; a long press is the platform's own gesture.
        if ((event as PointerEvent).pointerType === 'touch') return;
        const skip = visible !== null || performance.now() - lastClosedAt < SKIP_DELAY_MS;
        this.#schedule(true, skip ? 0 : this.openDelay);
      },
    ],
    ['pointerleave', () => this.#schedule(false, this.closeDelay)],
    [
      'focusin',
      () => {
        // Keyboard focus only: a tap also focuses, but must not pop a hint.
        if (this.#lastPointerType === 'touch') return;
        if (deepActiveElement()?.matches(':focus-visible')) this.#setOpen(true, 'focus');
      },
    ],
    [
      'focusout',
      () => {
        this.#lastPointerType = '';
        this.#setOpen(false, 'blur');
      },
    ],
  ];

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-tooltip': UndTooltip;
  }
}
