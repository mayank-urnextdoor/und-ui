import { css, html, svg, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { UndPopover, type PopoverPlacement } from '../popover/popover.js';
import { containsComposed } from '../../utils/ssr-safe.js';

/** Hover delays, as `und-tooltip`'s defaults. */
const HOVER_OPEN_MS = 200;
const HOVER_CLOSE_MS = 100;

const INFO_GLYPH = svg`<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>`;

/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */

/**
 * A small "i" button with help text. As in Astryx, the text shows like a
 * tooltip (an inverted bubble above the button) while the pointer rests on
 * the button or keyboard focus is on it, and a click or tap pins it open until
 * the next click, Escape or a press outside. Unlike a tooltip its content can
 * hold links (the bubble stays open while the pointer is over it). Built on
 * `und-popover`: top layer, anchor positioning, light dismiss, focus returns
 * to the button.
 *
 * Name the button with `label` ("About this setting"): it is the accessible
 * name of both the button and the popover. Use it for help that is a nice to
 * have; anything people must read to finish the task belongs in the page.
 *
 * @summary An "i" button that opens a help popover.
 * @tag und-info-tip
 *
 * @slot - The help text (plain text and links).
 *
 * @csspart trigger - The "i" button.
 * @csspart popover - The und-popover element.
 *
 * @cssprop [--und-info-tip-size] - Visible size of the icon.
 * @cssprop [--und-info-tip-color] - Icon color.
 *
 * @fires {CustomEvent<{ open: boolean; reason: string }>} und-open-change - The popover is about to open or close (from `und-popover`).
 */
export class UndInfoTip extends UndElement {
  static override tagName = 'und-info-tip';

  /** Registers the element and the popover it is built on. */
  static override define(this: typeof UndElement, tagName?: string): void {
    super.define(tagName);
    UndPopover.define();
  }

  static override properties = {
    label: {},
    placement: { reflect: true },
    open: { type: Boolean, reflect: true },
    size: { reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      .trigger {
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: var(--und-target-min, 24px);
        min-block-size: var(--und-target-min, 24px);
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: var(--und-radius-full, 9999px);
        background: transparent;
        color: var(--und-info-tip-color, var(--und-fg-muted, #62646e));
        font: inherit;
        cursor: pointer;
        transition: color var(--und-duration-fast, 175ms) var(--und-ease-enter, ease);
      }

      @media (hover: hover) {
        .trigger:hover {
          color: var(--und-fg-default, #23252c);
        }
      }

      .trigger:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: var(--und-focus-ring-offset, 2px);
      }

      .trigger svg {
        inline-size: var(--und-info-tip-size, 1rem);
        block-size: var(--und-info-tip-size, 1rem);
      }

      :host([size='xsm']) .trigger svg {
        inline-size: 0.75rem;
        block-size: 0.75rem;
      }

      :host([size='md']) .trigger svg {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      :host([size='lg']) .trigger svg {
        inline-size: 1.5rem;
        block-size: 1.5rem;
      }

      @media (prefers-reduced-motion: reduce) {
        .trigger {
          transition: none;
        }
      }

      /* The bubble: the tooltip surface (inverted, container radius, no shadow). */
      und-popover {
        max-inline-size: min(var(--und-tooltip-max-width, 18.75rem), calc(100vw - 1rem));
        padding-block: var(--und-space-1, 0.25rem);
        padding-inline: var(--und-space-2, 0.5rem);
        border: 0;
        border-radius: var(--und-tooltip-radius, var(--und-radius-container, 0.75rem));
        background: var(--und-bg-inverse, #0a1317);
        color: var(--und-fg-inverse, #fff);
        box-shadow: none;
      }

      .content {
        font-size: var(--und-text-body-sm-size, 0.875rem);
        line-height: 1.4286;
      }

      .content ::slotted(a) {
        color: inherit;
      }

      @media (pointer: coarse) {
        .trigger {
          min-inline-size: var(--und-target-min-coarse, 44px);
          min-block-size: var(--und-target-min-coarse, 44px);
        }
      }

      @media (forced-colors: active) {
        .trigger {
          color: ButtonText;
        }

        .trigger:focus-visible {
          outline-color: Highlight;
        }
      }
    }
  `;

  /**
   * Accessible name of the button and the popover (localise it).
   * @attr label
   */
  declare label: string;

  /**
   * Preferred side of the bubble relative to the button (default `top`).
   * @attr placement
   */
  declare placement: PopoverPlacement;

  /**
   * Icon size: `xsm` (12px), `sm` (16px, default), `md` (20px), `lg` (24px).
   * The hit area stays at least 24px.
   * @attr size
   */
  declare size: 'xsm' | 'sm' | 'md' | 'lg' | undefined;

  /**
   * Whether the popover is open.
   * @attr open
   */
  declare open: boolean;

  constructor() {
    super();
    this.label = 'More information';
    this.placement = 'top';
    this.open = false;
  }

  /** Opened by a click (stays until the next click, Escape or an outside press). */
  #pinned = false;
  #timer: ReturnType<typeof setTimeout> | undefined;

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.#timer);
  }

  #schedule(open: boolean, delay: number): void {
    clearTimeout(this.#timer);
    this.#timer = setTimeout(() => {
      if (!open && this.#pinned) return;
      // The native popover calls report the change as the user's
      // (`und-open-change`), as a click on the button does.
      const popover = this.#popover;
      if (!popover || popover.matches(':popover-open') === open) return;
      try {
        if (open) popover.showPopover();
        else popover.hidePopover();
      } catch {
        // A popover that left the document cannot toggle.
      }
    }, delay);
  }

  #onPointerEnter = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') return;
    this.#schedule(true, this.open ? 0 : HOVER_OPEN_MS);
  };

  #onPointerLeave = (event: PointerEvent): void => {
    if (event.pointerType === 'touch' || this.#pinned) return;
    this.#schedule(false, HOVER_CLOSE_MS);
  };

  #onFocus = (event: FocusEvent): void => {
    const trigger = event.currentTarget as HTMLElement;
    if (trigger.matches(':focus-visible')) this.#schedule(true, 0);
  };

  #onBlur = (event: FocusEvent): void => {
    const next = event.relatedTarget as Node | null;
    if (this.#pinned || (next && containsComposed(this, next))) return;
    this.#schedule(false, 0);
  };

  /**
   * A click pins the bubble open. On a closed or pinned bubble the button's
   * native popover toggle runs (and reports `und-open-change`); a bubble that
   * hover or focus opened only becomes pinned.
   */
  #onClick = (event: MouseEvent): void => {
    clearTimeout(this.#timer);
    if (this.open && !this.#pinned) event.preventDefault();
    this.#pinned = !this.#pinned;
    this.requestUpdate();
  };

  /** Opens the popover. */
  show(): void {
    this.open = true;
  }

  /** Closes the popover. */
  hide(): void {
    this.open = false;
  }

  get #popover(): UndPopover | null {
    return this.renderRoot.querySelector<UndPopover>('und-popover');
  }

  protected override firstUpdated(): void {
    if (!this.label) warnOnce('info-tip-label', '<und-info-tip> needs a `label`.');
  }

  protected override updated(changed: PropertyValues<this>): void {
    const popover = this.#popover;
    if (!popover || !changed.has('open')) return;
    if (this.open === popover.open) return;
    if (this.open) popover.show();
    else popover.hide();
  }

  /**
   * Keeps `open` in step as soon as the native popover state changes (the
   * `toggle` event), not after the entry animation (`und-after-open`).
   */
  #onToggle = (event: Event): void => {
    this.open = (event as Event & { newState?: string }).newState === 'open';
    if (!this.open) this.#pinned = false;
  };

  #onAfterOpen = (): void => {
    this.open = true;
  };

  #onAfterClose = (): void => {
    this.open = false;
  };

  protected override render(): TemplateResult {
    return html`<button
        id="trigger"
        part="trigger"
        class="trigger"
        type="button"
        aria-label=${this.label}
        aria-expanded=${this.#pinned ? 'true' : 'false'}
        @click=${this.#onClick}
        @pointerenter=${this.#onPointerEnter}
        @pointerleave=${this.#onPointerLeave}
        @focus=${this.#onFocus}
        @blur=${this.#onBlur}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          ${INFO_GLYPH}
        </svg></button
      ><und-popover
        part="popover"
        for="trigger"
        label=${this.label}
        placement=${this.placement}
        @toggle=${this.#onToggle}
        @und-after-open=${this.#onAfterOpen}
        @und-after-close=${this.#onAfterClose}
        @pointerenter=${this.#onPointerEnter}
        @pointerleave=${this.#onPointerLeave}
        ><div class="content"><slot></slot></div
      ></und-popover>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-info-tip': UndInfoTip;
  }
}
