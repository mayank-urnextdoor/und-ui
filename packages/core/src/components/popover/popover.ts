/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, type PropertyValues, type TemplateResult } from 'lit';
import { installInvokerCommands } from '../../utils/invoker-commands.js';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { PositionerController, type Placement } from '../../controllers/positioner.js';
import { containsComposed, deepActiveElement, isServer } from '../../utils/ssr-safe.js';
import {
  animationsSettled,
  ariaTargetOf,
  byIdInScope,
  commandOf,
  defaultRole,
  syncLabel,
} from '../../internal/overlay.js';
import { popoverStyles } from './popover.styles.js';

/**
 * Side, plus an alignment: a bare side aligns the popover with the trigger's
 * start edge (Astryx), `-end` with its end edge, `-center` centres it. Start
 * and end are logical in RTL.
 */
export type PopoverPlacement =
  | 'top-center'
  | 'bottom-center'
  | 'left-center'
  | 'right-center'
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
export type PopoverMode = 'auto' | 'manual';
/** Inner padding step of the spacing scale (`3` = 0.75rem, the default). */
export type PopoverPadding = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '8';

/** Writes a `width` attribute (a CSS length, or a number of pixels) to a custom property. */
function syncWidth(host: HTMLElement, property: string, width: string | undefined): void {
  const value = String(width ?? '').trim();
  if (!value) host.style.removeProperty(property);
  else host.style.setProperty(property, /^\d+(\.\d+)?$/.test(value) ? `${value}px` : value);
}

type ToggleEventLike = Event & { newState?: string; source?: Element | null };

/** A bare side starts at the trigger's start edge; `-center` is the positioner's centred side. */
function toPositionerPlacement(placement: PopoverPlacement): Placement {
  if (placement.endsWith('-center')) return placement.slice(0, -7) as Placement;
  return (placement.includes('-') ? placement : `${placement}-start`) as Placement;
}

/**
 * A non-modal floating panel anchored to a trigger, built on the Popover API:
 * the host itself is the popover, so it renders in the top layer, and native
 * invokers work with no script:
 * `<button popovertarget="p">` or `<button commandfor="p" command="toggle-popover">`.
 * The `for` attribute links any button (including `und-button`) as the
 * trigger instead. Placement uses CSS anchor positioning where supported, with
 * a lazily loaded Floating UI fallback.
 *
 * In `auto` mode the browser closes it on Escape and outside clicks, and opening
 * another auto popover closes it (unless nested). It is exposed as a non-modal
 * `dialog`; give it a name with `label`.
 *
 * @summary A floating panel anchored to a trigger.
 * @tag und-popover
 *
 * @slot - The popover content.
 *
 * @cssprop [--und-popover-width] - Inline size (default `max-content`; set by the `width` attribute).
 * @cssprop [--und-popover-max-width] - Maximum inline size.
 * @cssprop [--und-popover-radius] - Corner radius.
 * @cssprop [--und-popover-border-width] - Border width (default `0`: the shadow is the edge).
 *
 * @cssstate open - The popover is open.
 *
 * @fires {CustomEvent<{ open: boolean; reason: string }>} und-open-change - The popover is about to open or close. Cancelable only when opening.
 * @fires {CustomEvent<undefined>} und-after-open - The popover opened and its entry animation finished.
 * @fires {CustomEvent<undefined>} und-after-close - The popover closed and its exit animation finished.
 */
export class UndPopover extends UndElement {
  static override tagName = 'und-popover';

  /** Registers the element and the invoker commands fallback where it is needed. */
  static override define(this: typeof UndElement, tagName?: string): void {
    super.define(tagName);
    void installInvokerCommands();
  }
  static override styles = popoverStyles;

  static override properties = {
    open: { type: Boolean, reflect: true },
    placement: { reflect: true },
    offset: { type: Number },
    htmlFor: { attribute: 'for' },
    mode: { reflect: true },
    label: {},
    padding: { reflect: true },
    width: {},
  };

  /**
   * Whether the popover is open. Mirrors the native popover state.
   * @attr open
   */
  declare open: boolean;

  /**
   * Preferred side and alignment relative to the trigger. It flips when there
   * is not enough room. A bare side (`bottom`) lines the popover up with the
   * trigger's start edge, `-end` with its end edge and `-center` centres it;
   * start and end follow the text direction.
   * @attr placement
   */
  declare placement: PopoverPlacement;

  /**
   * Gap between the trigger and the popover, in pixels.
   * @attr offset
   */
  declare offset: number;

  /**
   * Id of the trigger in the same tree. The trigger becomes a native popover
   * invoker (it toggles the popover and exposes `aria-expanded`). Without it,
   * the first `[popovertarget]` or `[commandfor]` pointing at the popover is used.
   * @attr for
   */
  declare htmlFor: string | undefined;

  /**
   * `auto` (default): light dismiss (Escape, outside click) and one auto
   * popover open at a time. `manual`: only explicit actions open and close it.
   * @attr mode
   */
  declare mode: PopoverMode;

  /**
   * Accessible name of the popover (it is exposed as a non-modal dialog).
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Inner padding as a spacing-scale step: `0`, `1`, `2`, `3` (default,
   * 0.75rem), `4`, `5`, `6` or `8`. Use `0` for edge-to-edge content.
   * @attr padding
   */
  declare padding: PopoverPadding | undefined;

  /**
   * Fixed inline size: a CSS length (`18rem`) or a number of pixels. It is
   * still capped to the viewport. Without it the popover fits its content.
   * @attr width
   */
  declare width: string | undefined;

  #locale = new LocaleDirController(this);
  #trigger: Element | null = null;
  #invoker: Element | null = null;

  #programmatic = false;

  // Getters keep placement and offset live: the positioner reads them on start.
  #positioner = ((host: UndPopover) =>
    new PositionerController(host, {
      getAnchor: () => host.#anchor(),
      getFloating: () => host,
      getDirection: () => host.#locale.dir,
      get placement() {
        return toPositionerPlacement(host.placement);
      },
      get offset() {
        return host.offset;
      },
    }))(this);

  #layer = new DismissableLayerController(this, {
    onDismiss: () => this.#dismiss(),
    // The browser's light dismiss handles outside clicks for auto popovers.
    dismissOnOutsidePointer: false,
  });

  constructor() {
    super();
    this.open = false;
    this.placement = 'bottom';
    this.offset = 4;
    this.mode = 'auto';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    defaultRole(this, 'dialog');
    this.addEventListener('beforetoggle', this.#onBeforeToggle);
    this.addEventListener('toggle', this.#onToggle);
    this.addEventListener('command', this.#onCommand);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('beforetoggle', this.#onBeforeToggle);
    this.removeEventListener('toggle', this.#onToggle);
    this.removeEventListener('command', this.#onCommand);
    this.#unlinkTrigger();
  }

  /** Opens the popover. */
  show(): void {
    this.open = true;
  }

  /** Closes the popover. */
  hide(): void {
    this.open = false;
  }

  /** Toggles the popover. */
  toggle(): void {
    this.open = !this.open;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('mode') && !isServer) this.popover = this.mode === 'manual' ? 'manual' : 'auto';
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('htmlFor')) this.#linkTrigger();
    if (changed.has('label')) syncLabel(this, this.label, changed.get('label'));
    if (changed.has('width')) syncWidth(this, '--und-popover-width', this.width);
    if (changed.has('placement') && this.open) void this.#positioner.start();
    if (changed.has('open')) {
      const showing = this.matches(':popover-open');
      this.#programmatic = true;
      try {
        if (this.open && !showing) this.showPopover();
        else if (!this.open && showing) this.hidePopover();
      } catch {
        // Not connected yet (or the document is not active): stay closed.
        this.open = this.matches(':popover-open');
      } finally {
        this.#programmatic = false;
      }
    }
  }

  protected override firstUpdated(): void {
    const named =
      this.label || this.hasAttribute('aria-label') || this.hasAttribute('aria-labelledby');
    if (!named) {
      warnOnce('popover-label', '<und-popover> needs a `label` (it is exposed as a dialog).');
    }
  }

  #linkTrigger(): void {
    this.#unlinkTrigger();
    const trigger = byIdInScope(this, this.htmlFor);
    if (!trigger) return;
    this.#trigger = trigger;
    const control = ariaTargetOf(trigger) as Partial<HTMLButtonElement>;
    if ('popoverTargetElement' in control) control.popoverTargetElement = this;
  }

  #unlinkTrigger(): void {
    if (!this.#trigger) return;
    const control = ariaTargetOf(this.#trigger) as Partial<HTMLButtonElement>;
    if (control.popoverTargetElement === this) control.popoverTargetElement = null;
    this.#trigger = null;
  }

  /** The element the popover is anchored to. */
  #anchor(): Element | null {
    if (this.#trigger) return this.#trigger;
    if (this.#invoker) return this.#invoker;
    if (!this.id) return null;
    const root = this.getRootNode() as Document | ShadowRoot;
    const selector = `[popovertarget="${CSS.escape(this.id)}"], [commandfor="${CSS.escape(this.id)}"]`;
    return root.querySelector(selector);
  }

  #dismiss(): void {
    const focusInside = containsComposed(this, deepActiveElement());
    // A user dismissal: hide natively so `und-open-change` fires.
    if (this.matches(':popover-open')) this.hidePopover();
    const anchor = this.#anchor();
    if (focusInside && anchor instanceof HTMLElement) anchor.focus();
  }

  #onCommand = (event: Event): void => {
    // Native toggle-popover/show-popover/hide-popover already act on the host.
    const command = commandOf(event);
    if (command === '--und-open') this.open = true;
    else if (command === '--und-close') this.open = false;
    else if (command === '--und-toggle') this.open = !this.open;
  };

  #onBeforeToggle = (event: Event): void => {
    const { newState, source } = event as ToggleEventLike;
    const opening = newState === 'open';
    if (opening && source) this.#invoker = source;
    if (this.#programmatic) return;
    const allowed = this.emit(
      'und-open-change',
      { open: opening, reason: opening ? 'toggle' : 'dismiss' },
      { cancelable: opening },
    );
    if (!allowed && opening) event.preventDefault();
  };

  #onToggle = (event: Event): void => {
    const open = (event as ToggleEventLike).newState === 'open';
    // A stale toggle event (the state changed again since) is ignored.
    if (open !== this.matches(':popover-open')) return;
    this.open = open;
    this.setCustomState('open', open);
    if (open) {
      void this.#positioner.start();
      if (this.mode !== 'manual') this.#layer.activate();
      void animationsSettled(this).then(() => {
        if (this.open) this.emit('und-after-open');
      });
    } else {
      this.#positioner.stop();
      this.#layer.deactivate();
      this.#invoker = null;
      void animationsSettled(this).then(() => {
        if (!this.open) this.emit('und-after-close');
      });
    }
  };

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-popover': UndPopover;
  }
}
