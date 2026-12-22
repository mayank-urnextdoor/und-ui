/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { chatSenderOf, type ChatSender } from './chat-context.js';

/** `filled` draws the neutral bubble; `ghost` keeps the padding without a fill. */
export type ChatMessageBubbleVariant = 'filled' | 'ghost';

/**
 * One bubble of a composed `und-chat-message`, with an optional name row
 * above it and a metadata row below it (usually `und-chat-message-metadata`).
 * Several bubbles in one message stack with the message's density gap; set
 * `group` on each to tighten the sender-side corners into one run.
 *
 * The sender (alignment, which corners tighten) and the density (padding,
 * radius) come from the enclosing `und-chat-message` and list.
 *
 * @summary A chat bubble with an optional name and metadata row.
 * @tag und-chat-message-bubble
 *
 * @slot - The bubble content (text, Markdown, a code block, a card).
 * @slot name - The name row above the bubble (overrides `name`).
 * @slot metadata - The row below the bubble (for example `und-chat-message-metadata`).
 *
 * @csspart name - The name row.
 * @csspart bubble - The bubble.
 * @csspart metadata - The metadata row.
 *
 * @cssprop [--und-chat-bubble-bg] - Bubble background (default the neutral fill).
 * @cssprop [--und-chat-bubble-fg] - Bubble text color.
 * @cssprop [--und-chat-bubble-max-width] - Widest the bubble grows (default `max(80%, 280px)`).
 */
export class UndChatMessageBubble extends UndElement {
  static override tagName = 'und-chat-message-bubble';

  static override properties = {
    variant: { reflect: true },
    name: {},
    group: { reflect: true },
    width: {},
    sender: { reflect: true, attribute: 'data-sender' },
    hasName: { state: true, attribute: false },
    hasMetadata: { state: true, attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--_und-chat-child-gap, var(--und-space-1, 0.25rem));
        align-items: flex-start;
        align-self: stretch;
        min-inline-size: 0;
        color: var(--und-fg-default, #1b1d22);
        font-family: var(--und-typeface-body, inherit);
        font-size: var(--und-type-body-size, 0.875rem);
        line-height: var(--und-type-body-leading, 1.25rem);
      }

      :host([hidden]) {
        display: none;
      }

      :host([data-sender='user']) {
        align-items: flex-end;
      }

      :host([data-sender='system']) {
        align-items: center;
      }

      .name {
        display: flex;
        align-items: center;
        block-size: var(--und-space-5, 1.25rem);
        margin-block-end: calc(var(--und-space-1-5, 0.375rem) * -1);
        padding-inline: var(--_und-chat-pad-inline, var(--und-space-4, 1rem));
      }

      .metadata {
        margin-block-start: calc(var(--und-space-1-5, 0.375rem) * -1);
        padding-inline: var(--_und-chat-pad-inline, var(--und-space-4, 1rem));
      }

      :host([data-sender='user']) .name,
      :host([data-sender='user']) .metadata {
        text-align: end;
      }

      .name.empty,
      .metadata.empty {
        display: none;
      }

      .bubble {
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        max-inline-size: var(--und-chat-bubble-max-width, max(80%, 280px));
        padding: var(--_und-chat-pad-block, var(--und-space-3, 0.75rem))
          var(--_und-chat-pad-inline, var(--und-space-4, 1rem));
        border-radius: var(--_und-chat-bubble-radius, var(--und-radius-chat, 1.25rem));
        background: var(--und-chat-bubble-bg, var(--und-bg-muted, #eceef2));
        color: var(--und-chat-bubble-fg, var(--und-fg-default, #1b1d22));
        overflow-wrap: anywhere;
      }

      .bubble.sized {
        inline-size: var(--_width);
        max-inline-size: none;
      }

      :host([variant='ghost']) .bubble {
        padding-block: 0;
        background: transparent;
        color: var(--und-fg-default, #1b1d22);
      }

      /* Grouped bubbles: the sender-side corners tighten. */
      :host([group='first']:not([data-sender='user'])) .bubble {
        border-end-start-radius: var(--und-radius-inner, 6px);
      }

      :host([group='middle']:not([data-sender='user'])) .bubble {
        border-start-start-radius: var(--und-radius-inner, 6px);
        border-end-start-radius: var(--und-radius-inner, 6px);
      }

      :host([group='last']:not([data-sender='user'])) .bubble {
        border-start-start-radius: var(--und-radius-inner, 6px);
      }

      :host([group='first'][data-sender='user']) .bubble {
        border-end-end-radius: var(--und-radius-inner, 6px);
      }

      :host([group='middle'][data-sender='user']) .bubble {
        border-start-end-radius: var(--und-radius-inner, 6px);
        border-end-end-radius: var(--und-radius-inner, 6px);
      }

      :host([group='last'][data-sender='user']) .bubble {
        border-start-end-radius: var(--und-radius-inner, 6px);
      }

      @media (forced-colors: active) {
        .bubble {
          border: 1px solid CanvasText;
        }

        :host([variant='ghost']) .bubble {
          border-color: transparent;
        }
      }
    }
  `;

  /**
   * `filled` (default) or `ghost` (no fill, same alignment padding).
   * @attr variant
   */
  declare variant: ChatMessageBubbleVariant;

  /**
   * Text of the name row above the bubble (use the `name` slot for rich content).
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Position in a run of bubbles from one sender.
   * @attr group
   */
  declare group: 'first' | 'middle' | 'last' | undefined;

  /**
   * A fixed bubble width (any CSS length, for example `100%`); lifts the width cap.
   * @attr width
   */
  declare width: string | undefined;

  /** The sender, read from the enclosing `und-chat-message`. */
  declare sender: ChatSender;

  declare private hasName: boolean;
  declare private hasMetadata: boolean;

  constructor() {
    super();
    this.variant = 'filled';
    this.sender = 'assistant';
    this.hasName = false;
    this.hasMetadata = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.sender = chatSenderOf(this);
  }

  /** Re-reads the sender from the enclosing message (called by the message). */
  syncSender(): void {
    this.sender = chatSenderOf(this);
  }

  #onName = (event: Event): void => {
    this.hasName = (event.target as HTMLSlotElement).assignedNodes().length > 0;
  };

  #onMetadata = (event: Event): void => {
    this.hasMetadata = (event.target as HTMLSlotElement).assignedNodes().length > 0;
  };

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('width')) {
      const bubble = this.renderRoot.querySelector<HTMLElement>('.bubble');
      if (this.width) bubble?.style.setProperty('--_width', this.width);
      else bubble?.style.removeProperty('--_width');
    }
  }

  protected override render(): TemplateResult {
    const showName = this.hasName || Boolean(this.name);
    return html`<div
        class="name ${showName ? '' : 'empty'}"
        part="name"
        data-chat-name=${showName ? '' : nothing}
      >
        <slot name="name" @slotchange=${this.#onName}>${this.name ?? ''}</slot>
      </div>
      <div class="bubble ${this.width ? 'sized' : ''}" part="bubble"><slot></slot></div>
      <div class="metadata ${this.hasMetadata ? '' : 'empty'}" part="metadata">
        <slot name="metadata" @slotchange=${this.#onMetadata}></slot>
      </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-message-bubble': UndChatMessageBubble;
  }
}
