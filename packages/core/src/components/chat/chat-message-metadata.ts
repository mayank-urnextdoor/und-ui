/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { chatSenderOf, type ChatSender } from './chat-context.js';
import { CHAT_GLYPHS, chatIcon } from './chat-icons.js';

export type ChatMetadataStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'error';

/** Built-in strings. Override any of them through `strings`. */
export interface ChatMessageMetadataStrings {
  sending: string;
  sent: string;
  delivered: string;
  read: string;
  error: string;
  /** Accessible name of the status; `{status}` is replaced. */
  statusLabel: string;
}

const DEFAULT_STRINGS: ChatMessageMetadataStrings = {
  sending: 'Sending',
  sent: 'Sent',
  delivered: 'Delivered',
  read: 'Read',
  error: 'Failed',
  statusLabel: 'Message {status}',
};

const STATUS_GLYPH = {
  sending: CHAT_GLYPHS.clock,
  sent: CHAT_GLYPHS.check,
  delivered: CHAT_GLYPHS.checkDouble,
  read: CHAT_GLYPHS.checkDouble,
  error: CHAT_GLYPHS.circleX,
} as const;

/**
 * The line under a chat bubble: a timestamp, a footer (a model name, copy and
 * retry buttons) and a delivery status, joined by middle dots. Reads from the
 * bubble edge inward, so user metadata is mirrored.
 *
 * @summary Timestamp, footer and delivery status under a chat bubble.
 * @tag und-chat-message-metadata
 *
 * @slot timestamp - The time (for example `und-timestamp`); overrides `timestamp`.
 * @slot - The footer: a model name, action buttons.
 *
 * @csspart timestamp - The timestamp.
 * @csspart footer - The footer.
 * @csspart status - The delivery status.
 */
export class UndChatMessageMetadata extends UndElement {
  static override tagName = 'und-chat-message-metadata';

  static override properties = {
    timestamp: {},
    status: { reflect: true },
    strings: { attribute: false },
    sender: { reflect: true, attribute: 'data-sender' },
    hasTimestamp: { state: true, attribute: false },
    hasFooter: { state: true, attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: flex;
        gap: var(--und-space-1, 0.25rem);
        align-items: center;
        margin-block-start: var(--und-space-1, 0.25rem);
        color: var(--und-fg-muted, #4a5059);
        font-size: var(--und-type-supporting-size, 0.75rem);
        font-weight: var(--und-font-weight-regular, 400);
        line-height: var(--und-type-supporting-leading, 1rem);
      }

      :host([hidden]) {
        display: none;
      }

      /* Its own rule: an unsupported :state() must not void the rule above. */
      :host(:state(empty)) {
        display: none;
      }

      :host([data-sender='user']) {
        flex-direction: row-reverse;
      }

      .part {
        display: contents;
      }

      .part.empty {
        display: none;
      }

      .status {
        display: inline-flex;
        gap: var(--und-space-1, 0.25rem);
        align-items: center;
      }

      :host([status='error']) .status {
        color: var(--und-status-danger-fg, #b3261e);
      }

      .icon {
        flex: none;
        inline-size: var(--und-size-icon-xs, 12px);
        block-size: var(--und-size-icon-xs, 12px);
      }

      @media (prefers-reduced-motion: no-preference) {
        :host([status='sending']) .status {
          animation: und-chat-meta-pulse 1.5s ease-in-out infinite;
        }
      }

      @keyframes und-chat-meta-pulse {
        50% {
          opacity: 0.5;
        }
      }
    }
  `;

  /**
   * Plain-text time (use the `timestamp` slot for `und-timestamp`).
   * @attr timestamp
   */
  declare timestamp: string | undefined;

  /**
   * Delivery state, shown with an icon.
   * @attr status
   */
  declare status: ChatMetadataStatus | undefined;

  /** Overrides for the built-in English strings. */
  declare strings: Partial<ChatMessageMetadataStrings>;

  /** The sender, read from the enclosing `und-chat-message`. */
  declare sender: ChatSender;

  declare private hasTimestamp: boolean;
  declare private hasFooter: boolean;

  constructor() {
    super();
    this.strings = {};
    this.sender = 'assistant';
    this.hasTimestamp = false;
    this.hasFooter = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.sender = chatSenderOf(this);
  }

  /** Re-reads the sender from the enclosing message (called by the message). */
  syncSender(): void {
    this.sender = chatSenderOf(this);
  }

  #onTimestamp = (event: Event): void => {
    this.hasTimestamp = (event.target as HTMLSlotElement).assignedNodes().length > 0;
  };

  #onFooter = (event: Event): void => {
    this.hasFooter = (event.target as HTMLSlotElement)
      .assignedNodes()
      .some((node) => node.nodeType === Node.ELEMENT_NODE || node.textContent?.trim());
  };

  protected override render(): TemplateResult {
    const strings = { ...DEFAULT_STRINGS, ...this.strings };
    const status = this.status && this.status in STATUS_GLYPH ? this.status : undefined;
    const time = this.hasTimestamp || Boolean(this.timestamp);
    const footer = this.hasFooter;
    this.setCustomState('empty', !time && !footer && !status);
    const label = status ? strings[status] : '';
    const dot = html`<span aria-hidden="true">·</span>`;
    return html`<span class="part ${time ? '' : 'empty'}" part="timestamp"
        ><span
          ><slot name="timestamp" @slotchange=${this.#onTimestamp}
            >${this.timestamp ?? ''}</slot
          ></span
        >${time && (footer || status) ? dot : nothing}</span
      ><span class="part ${footer ? '' : 'empty'}" part="footer"
        ><slot @slotchange=${this.#onFooter}></slot>${footer && status ? dot : nothing}</span
      >${
        status
          ? html`<span
              class="status"
              part="status"
              title=${label}
              role="img"
              aria-label=${strings.statusLabel.replace('{status}', label.toLowerCase())}
              >${chatIcon(STATUS_GLYPH[status])}<span aria-hidden="true">${label}</span></span
            >`
          : nothing
      }`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-message-metadata': UndChatMessageMetadata;
  }
}
