import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { linkRel, safeHref } from '../../utils/safe-url.js';
import { chatMessageStyles } from './chat-message.styles.js';

export type ChatMessageVariant = 'user' | 'assistant' | 'system';
export type ChatMessageStatus = 'sending' | 'sent' | 'error';
export type ChatMessageFormat = 'auto' | 'markdown' | 'plain';

export interface ChatCitation {
  title?: string;
  href?: string;
}

export interface ChatToolCall {
  name: string;
  status?: 'running' | 'done' | 'error';
  input?: string;
  output?: string;
}

/** Built-in strings. Override any of them through `strings`. */
export interface ChatMessageStrings {
  sending: string;
  sent: string;
  error: string;
  streaming: string;
  sources: string;
  toolInput: string;
  toolOutput: string;
  toolRunning: string;
  toolDone: string;
  toolError: string;
}

const DEFAULT_STRINGS: ChatMessageStrings = {
  sending: 'Sending',
  sent: 'Sent',
  error: 'Not sent',
  streaming: 'Responding',
  sources: 'Sources',
  toolInput: 'Input',
  toolOutput: 'Output',
  toolRunning: 'Running',
  toolDone: 'Done',
  toolError: 'Failed',
};

export interface ChatMessageStreamingDetail {
  streaming: boolean;
}

export interface ChatMessageCompleteDetail {
  author: string;
  text: string;
}

/**
 * One message in a conversation: avatar, author, time, status, a bubble, an
 * optional list of tool calls and a list of sources. Content is the `text`
 * property (plain or safe Markdown) and/or the default slot.
 *
 * For streaming, set `streaming`, call `appendText(chunk)` for every chunk and
 * `finish()` (or clear `streaming`) at the end. A typing cursor shows while
 * streaming (still under reduced motion). On completion the element fires
 * `und-message-complete`, which `und-chat-layout` turns into one screen reader
 * announcement instead of a stream of partial updates.
 *
 * @summary A chat message bubble with author, time, status, tool calls and sources.
 * @tag und-chat-message
 *
 * @slot - Extra message content, after `text`.
 * @slot avatar - The author's avatar (for example `und-avatar`).
 * @slot actions - Buttons below the message (copy, regenerate).
 *
 * @fires {CustomEvent<{ streaming: boolean }>} und-message-streaming - `streaming` changed.
 * @fires {CustomEvent<{ author: string, text: string }>} und-message-complete - Streaming finished.
 *
 * @csspart base - The message layout.
 * @csspart bubble - The bubble.
 * @csspart header - Author, time and status.
 * @csspart author - The author name.
 *
 * @cssprop [--und-chat-bubble-bg] - Bubble background.
 * @cssprop [--und-chat-bubble-fg] - Bubble text color.
 * @cssprop [--und-chat-user-bubble-bg] - Bubble background of user messages.
 * @cssprop [--und-chat-user-bubble-fg] - Bubble text color of user messages.
 * @cssprop [--und-chat-bubble-max-width] - Widest the bubble grows.
 * @cssprop [--und-chat-bubble-padding] - Bubble padding.
 */
export class UndChatMessage extends UndElement {
  static override tagName = 'und-chat-message';
  static override styles = chatMessageStyles;

  static override properties = {
    variant: { reflect: true },
    author: {},
    time: {},
    status: { reflect: true },
    text: {},
    format: {},
    streaming: { type: Boolean, reflect: true },
    citations: { attribute: false },
    toolCalls: { attribute: false },
    strings: { attribute: false },
    hasAvatar: { state: true, attribute: false },
    hasSlotted: { state: true, attribute: false },
  };

  /**
   * Who the message is from. System messages are centred and muted.
   * @attr variant
   */
  declare variant: ChatMessageVariant;

  /**
   * Display name of the author.
   * @attr author
   */
  declare author: string;

  /**
   * When the message was sent: an ISO 8601 string or epoch milliseconds.
   * Formatted with `Intl.DateTimeFormat` in the page language.
   * @attr time
   */
  declare time: string | number | Date | undefined;

  /**
   * Delivery state, shown next to the time.
   * @attr status
   */
  declare status: ChatMessageStatus | undefined;

  /**
   * Message text. Use `appendText()` to add streamed chunks.
   * @attr text
   */
  declare text: string;

  /**
   * `markdown` renders safe Markdown, `plain` keeps the text as typed; `auto`
   * (default) is `plain` for user messages and `markdown` for the rest.
   * @attr format
   */
  declare format: ChatMessageFormat;

  /**
   * The message is still arriving: shows a typing cursor.
   * @attr streaming
   */
  declare streaming: boolean;

  /** Sources listed under the message (links go through the URL allowlist). */
  declare citations: ChatCitation[];

  /** Tool calls shown as disclosures under the message. */
  declare toolCalls: ChatToolCall[];

  /** Overrides for the built-in English strings. */
  declare strings: Partial<ChatMessageStrings>;

  declare private hasAvatar: boolean;
  declare private hasSlotted: boolean;

  readonly #locale = new LocaleDirController(this);

  constructor() {
    super();
    this.variant = 'assistant';
    this.author = '';
    this.text = '';
    this.format = 'auto';
    this.streaming = false;
    this.citations = [];
    this.toolCalls = [];
    this.strings = {};
    this.hasAvatar = false;
    this.hasSlotted = false;
  }

  /** Appends a streamed chunk to `text`. */
  appendText(chunk: string): void {
    this.text += chunk;
  }

  /** Ends streaming. Same as `streaming = false`. */
  finish(): void {
    this.streaming = false;
  }

  #t(): ChatMessageStrings {
    return { ...DEFAULT_STRINGS, ...this.strings };
  }

  #isMarkdown(): boolean {
    return this.format === 'markdown' || (this.format === 'auto' && this.variant !== 'user');
  }

  #date(): Date | undefined {
    if (this.time === undefined || this.time === '') return undefined;
    const date = this.time instanceof Date ? this.time : new Date(this.time);
    return Number.isNaN(date.getTime()) ? undefined : date;
  }

  #formatTime(date: Date, full: boolean): string {
    const lang = this.#locale.lang || undefined;
    const options: Intl.DateTimeFormatOptions = full
      ? { dateStyle: 'full', timeStyle: 'medium' }
      : date.toDateString() === new Date().toDateString()
        ? { timeStyle: 'short' }
        : { dateStyle: 'medium', timeStyle: 'short' };
    try {
      return new Intl.DateTimeFormat(lang, options).format(date);
    } catch {
      return new Intl.DateTimeFormat(undefined, options).format(date);
    }
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (!changed.has('streaming')) return;
    const before = changed.get('streaming');
    if (before === undefined && !this.streaming) return;
    if (before === this.streaming) return;
    this.emit<ChatMessageStreamingDetail>('und-message-streaming', { streaming: this.streaming });
    if (before === true && !this.streaming) {
      this.emit<ChatMessageCompleteDetail>('und-message-complete', {
        author: this.author,
        text: this.text,
      });
    }
  }

  #onAvatarSlot = (event: Event): void => {
    this.hasAvatar = (event.target as HTMLSlotElement).assignedNodes().length > 0;
  };

  #onDefaultSlot = (event: Event): void => {
    this.hasSlotted = (event.target as HTMLSlotElement)
      .assignedNodes()
      .some((node) => node.nodeType === Node.ELEMENT_NODE || node.textContent?.trim());
  };

  #renderStatus(strings: ChatMessageStrings): TemplateResult | typeof nothing {
    if (!this.status) return nothing;
    const label =
      this.status === 'sending'
        ? strings.sending
        : this.status === 'error'
          ? strings.error
          : strings.sent;
    return html`<span class="status" part="status" data-status=${this.status}>${label}</span>`;
  }

  #renderContent(): TemplateResult | typeof nothing {
    if (this.text === '' && !this.streaming) return nothing;
    // The plain text sits in a pre-wrap box: no whitespace around the bindings.
    const cursor = this.streaming ? html`<span class="cursor" aria-hidden="true"></span>` : nothing;
    return this.#isMarkdown()
      ? html`<und-markdown
          .value=${this.text}
          ?streaming=${this.streaming}
          heading-offset="3"
        ></und-markdown>`
      : html`<div class="plain" part="text">${this.text}${cursor}</div>`;
  }

  #renderTools(strings: ChatMessageStrings): TemplateResult | typeof nothing {
    if (this.toolCalls.length === 0) return nothing;
    return html`<div class="tools" part="tools">
      ${this.toolCalls.map((call) => {
        const status = call.status ?? 'done';
        const label =
          status === 'running'
            ? strings.toolRunning
            : status === 'error'
              ? strings.toolError
              : strings.toolDone;
        return html`<details class="tool">
          <summary>
            <span class="tool-name" dir="auto">${call.name}</span>
            <span class="tool-status" data-status=${status}>${label}</span>
          </summary>
          <div class="tool-body">
            ${
              call.input === undefined
                ? nothing
                : html`<h4>${strings.toolInput}</h4>
                    <pre dir="auto">${call.input}</pre>`
            }
            ${
              call.output === undefined
                ? nothing
                : html`<h4>${strings.toolOutput}</h4>
                    <pre dir="auto">${call.output}</pre>`
            }
          </div>
        </details>`;
      })}
    </div>`;
  }

  #renderSources(strings: ChatMessageStrings): TemplateResult | typeof nothing {
    if (this.citations.length === 0) return nothing;
    return html`<div class="sources" part="sources">
      <div class="sources-title">${strings.sources}</div>
      <ol>
        ${this.citations.map((citation) => {
          const href = safeHref(citation.href);
          const label = citation.title ?? citation.href ?? '';
          return html`<li>
            ${
              href === undefined
                ? label
                : html`<a
                    href=${href}
                    target="_blank"
                    rel=${linkRel('_blank', 'nofollow ugc') ?? 'noopener noreferrer'}
                    referrerpolicy="no-referrer"
                    >${label}</a
                  >`
            }
          </li>`;
        })}
      </ol>
    </div>`;
  }

  protected override render(): TemplateResult {
    const strings = this.#t();
    const date = this.#date();
    return html`<div class="base ${this.hasAvatar ? '' : 'no-avatar'}" part="base">
      <div class="avatar ${this.hasAvatar ? 'has-avatar' : ''}" part="avatar">
        <slot name="avatar" @slotchange=${this.#onAvatarSlot}></slot>
      </div>
      <div class="main">
        <div class="header" part="header">
          ${
            this.author
              ? html`<span class="author" part="author" dir="auto">${this.author}</span>`
              : nothing
          }
          ${
            date
              ? html`<time
                  part="time"
                  datetime=${date.toISOString()}
                  title=${this.#formatTime(date, true)}
                  >${this.#formatTime(date, false)}</time
                >`
              : nothing
          }
          ${this.#renderStatus(strings)}
          ${
            this.streaming
              ? html`<span class="status" part="status" data-status="streaming"
                  >${strings.streaming}</span
                >`
              : nothing
          }
        </div>
        <div
          class="bubble ${this.text === '' && !this.streaming && !this.hasSlotted ? 'empty' : ''}"
          part="bubble"
          aria-busy=${this.streaming ? 'true' : 'false'}
        >
          ${this.#renderContent()}<slot @slotchange=${this.#onDefaultSlot}></slot>
        </div>
        ${this.#renderTools(strings)} ${this.#renderSources(strings)}
        <div class="actions" part="actions"><slot name="actions"></slot></div>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-message': UndChatMessage;
  }
}
