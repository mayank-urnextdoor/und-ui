/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, svg, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { CHAT_GLYPHS, chatIcon } from './chat-icons.js';

/**
 * The round send button of a chat composer. With `stop` it becomes the
 * stop-generating button (secondary fill, a square icon). Use it on its own
 * or in your own composer layout; `und-chat-composer` draws the same button.
 *
 * @summary Round send / stop-generating button for a chat composer.
 * @tag und-chat-send-button
 *
 * @slot send-icon - Replaces the arrow (decorative).
 * @slot stop-icon - Replaces the square (decorative).
 *
 * @fires {CustomEvent} und-send - The send button was pressed.
 * @fires {CustomEvent} und-stop - The stop button was pressed.
 *
 * @csspart button - The native button.
 */
export class UndChatSendButton extends UndElement {
  static override tagName = 'und-chat-send-button';
  static override referenceTarget = 'button';

  static override properties = {
    stop: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    size: { reflect: true },
    sendLabel: { attribute: 'send-label' },
    stopLabel: { attribute: 'stop-label' },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: inline-flex;
        flex-shrink: 0;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      button {
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        inline-size: var(--und-size-element-md, 2rem);
        block-size: var(--und-size-element-md, 2rem);
        padding: 0;
        border: 0;
        border-radius: var(--und-radius-full, 9999px);
        background: var(--und-accent-solid, #1b1b1b);
        color: var(--und-fg-on-accent, #fff);
        font: inherit;
        font-size: var(--und-size-icon-sm, 16px);
        cursor: pointer;
      }

      :host([size='sm']) button {
        inline-size: var(--und-size-element-sm, 1.75rem);
        block-size: var(--und-size-element-sm, 1.75rem);
      }

      @media (hover: hover) {
        button:not(:disabled):hover {
          background: var(--und-accent-solid-hover, #171717);
        }

        :host([stop]) button:not(:disabled):hover {
          background: var(--und-bg-muted-hover, rgb(0 0 0 / 11%));
        }
      }

      @media (prefers-reduced-motion: no-preference) {
        button {
          transition:
            background-color var(--und-motion-hover, 130ms) ease,
            transform var(--und-motion-press, 90ms) ease;
        }

        button:not(:disabled):active {
          transform: scale(var(--und-motion-press-scale, 0.96));
        }
      }

      button:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: var(--und-focus-ring-offset, 2px);
      }

      button:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }

      :host([stop]) button {
        background: var(--und-bg-muted, rgb(0 0 0 / 6%));
        color: var(--und-fg-default, #000);
      }

      .icon,
      ::slotted(*) {
        inline-size: 1em;
        block-size: 1em;
      }

      @media (forced-colors: active) {
        button {
          border: 1px solid ButtonText;
          background: ButtonFace;
          color: ButtonText;
        }

        button:disabled {
          border-color: GrayText;
          color: GrayText;
        }
      }
    }
  `;

  /**
   * Shows the stop-generating button instead of send.
   * @attr stop
   */
  declare stop: boolean;

  /**
   * Disables the send button (the stop button stays usable).
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * `md` (default, 32px) or `sm`.
   * @attr size
   */
  declare size: 'sm' | 'md';

  /**
   * Accessible name of the send button.
   * @attr send-label
   */
  declare sendLabel: string;

  /**
   * Accessible name of the stop button.
   * @attr stop-label
   */
  declare stopLabel: string;

  constructor() {
    super();
    this.stop = false;
    this.disabled = false;
    this.size = 'md';
    this.sendLabel = 'Send';
    this.stopLabel = 'Stop';
  }

  override focus(options?: FocusOptions): void {
    this.renderRoot.querySelector('button')?.focus(options);
  }

  #onClick = (): void => {
    this.emit(this.stop ? 'und-stop' : 'und-send');
  };

  protected override render(): TemplateResult {
    const icon = this.stop
      ? html`<slot name="stop-icon"
          >${html`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svg`<rect width="18" height="18" x="3" y="3" rx="2"/>`}</svg>`}</slot
        >`
      : html`<slot name="send-icon">${chatIcon(CHAT_GLYPHS.arrowUp)}</slot>`;
    return html`<button
      part="button"
      type="button"
      aria-label=${this.stop ? this.stopLabel : this.sendLabel}
      ?disabled=${!this.stop && this.disabled}
      @click=${this.#onClick}
    >
      ${icon}
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-send-button': UndChatSendButton;
  }
}
