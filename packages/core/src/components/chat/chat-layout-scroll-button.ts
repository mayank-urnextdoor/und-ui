/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { CHAT_GLYPHS, chatIcon } from './chat-icons.js';

/**
 * The floating "scroll to latest" pill of a conversation: a round chevron
 * button that widens to show a `label` ("New messages", "3 unread replies").
 * `und-chat-layout` draws one for you; use this element to build your own
 * layout. Hidden (and inert) until `visible`.
 *
 * @summary Floating scroll-to-bottom button that widens with a label.
 * @tag und-chat-layout-scroll-button
 *
 * @fires {CustomEvent} und-scroll-bottom - The button was pressed.
 *
 * @csspart pill - The floating surface.
 * @csspart button - The native button.
 */
export class UndChatLayoutScrollButton extends UndElement {
  static override tagName = 'und-chat-layout-scroll-button';
  static override referenceTarget = 'button';

  static override properties = {
    visible: { type: Boolean, reflect: true },
    label: {},
    scrollLabel: { attribute: 'scroll-label' },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: flex;
        justify-content: center;
        padding-block-end: var(--und-space-3, 0.75rem);
        pointer-events: none;
      }

      :host([hidden]) {
        display: none;
      }

      .pill {
        max-inline-size: var(--und-size-element-md, 2rem);
        block-size: var(--und-size-element-md, 2rem);
        overflow: hidden;
        border-radius: var(--und-radius-full, 9999px);
        background: var(--und-bg-raised, #fff);
        box-shadow: var(--und-shadow-2, 0 4px 12px rgb(0 0 0 / 15%));
        opacity: 0;
        visibility: hidden;
        contain: layout style;
      }

      :host([visible]) .pill {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
      }

      .pill.labelled {
        max-inline-size: 200px;
      }

      @media (prefers-reduced-motion: no-preference) {
        .pill {
          transition-duration: var(--und-duration-fast-max, 230ms);
          transition-property: opacity, transform, max-inline-size, visibility;
          transition-timing-function: var(--und-motion-ease-enter, ease);
        }
      }

      button {
        box-sizing: border-box;
        display: inline-flex;
        gap: var(--und-space-1-5, 0.375rem);
        align-items: center;
        block-size: var(--und-size-element-md, 2rem);
        min-inline-size: var(--und-size-element-md, 2rem);
        padding: 0 var(--und-space-2, 0.5rem);
        border: 0;
        border-radius: var(--und-radius-full, 9999px);
        background: transparent;
        color: var(--und-fg-default, #000);
        font: inherit;
        font-size: var(--und-type-body-size, 0.875rem);
        font-weight: var(--und-font-weight-medium, 500);
        line-height: var(--und-type-body-leading, 1.25rem);
        white-space: nowrap;
        cursor: pointer;
      }

      .labelled button {
        padding-inline-end: var(--und-space-3, 0.75rem);
      }

      @media (hover: hover) {
        button:hover {
          background: var(--und-bg-hover, rgb(0 0 0 / 5%));
        }
      }

      button:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: calc(var(--und-focus-ring-width, 2px) * -1);
      }

      .icon {
        flex: none;
        inline-size: var(--und-size-icon-md, 20px);
        block-size: var(--und-size-icon-md, 20px);
      }

      @media (forced-colors: active) {
        .pill {
          border: 1px solid CanvasText;
        }
      }
    }
  `;

  /**
   * Shows the button (the reader scrolled away from the latest message).
   * @attr visible
   */
  declare visible: boolean;

  /**
   * Visible text; widens the button (for example "New messages").
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Accessible name without a label.
   * @attr scroll-label
   */
  declare scrollLabel: string;

  constructor() {
    super();
    this.visible = false;
    this.scrollLabel = 'Scroll to bottom';
  }

  #onClick = (): void => {
    this.emit('und-scroll-bottom');
  };

  protected override render(): TemplateResult {
    return html`<div
      class="pill ${this.label ? 'labelled' : ''}"
      part="pill"
      ?inert=${!this.visible}
    >
      <button
        part="button"
        type="button"
        aria-label=${this.label ? nothing : this.scrollLabel}
        @click=${this.#onClick}
      >
        ${chatIcon(CHAT_GLYPHS.chevron)}${this.label ? html`<span>${this.label}</span>` : nothing}
      </button>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-layout-scroll-button': UndChatLayoutScrollButton;
  }
}
