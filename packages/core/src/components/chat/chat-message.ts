/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { linkRel, safeHref } from '../../utils/safe-url.js';
import { formatString } from '../shared/strings.js';
import { chatDensityVars, type ChatDensity } from './chat-context.js';
import { CHAT_GLYPHS, chatIcon } from './chat-icons.js';
import { chatMessageStyles } from './chat-message.styles.js';

export type ChatMessageVariant = 'user' | 'assistant' | 'system';
export type ChatMessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'error';
export type ChatMessageFormat = 'auto' | 'markdown' | 'plain';
/** `filled` draws the bubble; `ghost` keeps its padding but no background. */
export type ChatMessageBubble = 'filled' | 'ghost';
/** Position in a run of messages from the same sender (tightens the sender-side corners). */
export type ChatMessageGroup = 'first' | 'middle' | 'last';

export interface ChatCitation {
  title?: string;
  href?: string;
}

export interface ChatToolCall {
  name: string;
  status?: 'running' | 'done' | 'error';
  /** What the call acted on (a file path, a command, a query), shown after the name. */
  target?: string;
  /** How long the call took, already formatted (for example `120ms`). */
  duration?: string;
  input?: string;
  output?: string;
}

/** Built-in strings. Override any of them through `strings`. */
export interface ChatMessageStrings {
  sending: string;
  sent: string;
  delivered: string;
  read: string;
  error: string;
  streaming: string;
  sources: string;
  /** Summary of a group of tool calls; `{count}` is replaced. */
  toolCalls: string;
  toolInput: string;
  toolOutput: string;
  toolRunning: string;
  toolDone: string;
  toolError: string;
}

const DEFAULT_STRINGS: ChatMessageStrings = {
  sending: 'Sending',
  sent: 'Sent',
  delivered: 'Delivered',
  read: 'Read',
  error: 'Not sent',
  streaming: 'Responding',
  sources: 'Sources',
  toolCalls: '{count} tool calls',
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
 * One message in a conversation: avatar, a bubble, a metadata line (time,
 * author and delivery status) below it, optional tool calls,
 * sources and actions. Content is the `text` property (plain or safe
 * Markdown) and/or the default slot.
 *
 * User and assistant bubbles share one neutral fill; user messages sit at
 * the inline end with their avatar mirrored. `bubble="ghost"` drops the fill
 * but keeps the padding (for long assistant answers), `group` tightens the
 * sender-side corners of consecutive messages, and the system variant is a
 * small centred notice (`divider` adds rules on both sides, for dates).
 *
 * Composed messages: put `und-chat-message-bubble` elements (and anything
 * else, such as tokens or `und-chat-tool-calls`) in the default slot and the
 * message only lays them out: avatar, an optional `name` above, the parts
 * stacked with the density gap. `sender` is an alias of `variant`.
 *
 * For streaming, set `streaming`, call `appendText(chunk)` for every chunk and
 * `finish()` (or clear `streaming`) at the end. While nothing has arrived the
 * bubble shows a typing indicator, then a cursor (both still under reduced
 * motion). On completion the element fires `und-message-complete`, which
 * `und-chat-layout` turns into one screen reader announcement instead of a
 * stream of partial updates.
 *
 * @summary A chat message bubble with author, time, status, tool calls and sources.
 * @tag und-chat-message
 *
 * @slot - Extra message content, after `text`.
 * @slot avatar - The author's avatar (for example `und-avatar`).
 * @slot name - The name above a composed message (overrides `name`).
 * @slot metadata - Extra items on the metadata line (for example "Edited" or a model name).
 * @slot actions - Buttons below the message (copy, regenerate).
 *
 * @fires {CustomEvent<{ streaming: boolean }>} und-message-streaming - `streaming` changed.
 * @fires {CustomEvent<{ author: string, text: string }>} und-message-complete - Streaming finished.
 *
 * @csspart base - The message layout.
 * @csspart avatar - The avatar column.
 * @csspart bubble - The bubble.
 * @csspart header - Empty row above the bubble (kept for styling compatibility; the author is in the metadata row).
 * @csspart author - The author name.
 * @csspart metadata - The time and status line below the bubble.
 * @csspart time - The time.
 * @csspart status - The delivery or streaming status.
 * @csspart typing - The typing indicator shown before the first streamed chunk.
 * @csspart tools - The tool call list.
 * @csspart sources - The source list.
 * @csspart actions - The actions row.
 *
 * @cssprop [--und-chat-bubble-bg] - Bubble background.
 * @cssprop [--und-chat-bubble-fg] - Bubble text color.
 * @cssprop [--und-chat-user-bubble-bg] - Bubble background of user messages.
 * @cssprop [--und-chat-user-bubble-fg] - Bubble text color of user messages.
 * @cssprop [--und-chat-bubble-max-width] - Widest the bubble grows (default `max(80%, 280px)`).
 * @cssprop [--und-chat-bubble-padding] - Bubble padding.
 * @cssprop [--und-chat-bubble-radius] - Bubble corner radius (default 20px, scaled by `--und-radius-factor`).
 * @cssprop [--und-chat-bubble-radius-inner] - Tightened corner of grouped bubbles.
 * @cssprop [--und-chat-message-gap] - Space between the avatar and the message.
 */
export class UndChatMessage extends UndElement {
  static override tagName = 'und-chat-message';
  static override styles = [chatDensityVars, chatMessageStyles];

  static override properties = {
    variant: { reflect: true },
    sender: { reflect: true },
    name: {},
    density: { reflect: true },
    author: {},
    time: {},
    status: { reflect: true },
    text: {},
    format: {},
    bubble: { reflect: true },
    group: { reflect: true },
    divider: { type: Boolean, reflect: true },
    streaming: { type: Boolean, reflect: true },
    citations: { attribute: false },
    toolCalls: { attribute: false },
    strings: { attribute: false },
    hasAvatar: { state: true, attribute: false },
    hasSlotted: { state: true, attribute: false },
    hasMeta: { state: true, attribute: false },
    hasActions: { state: true, attribute: false },
    composed: { state: true, attribute: false },
    namedBubble: { state: true, attribute: false },
    hasName: { state: true, attribute: false },
  };

  /**
   * Who the message is from. System messages are centred and muted.
   * @attr variant
   */
  declare variant: ChatMessageVariant;

  /**
   * Alias of `variant` (the Astryx name): who the message is from.
   * @attr sender
   */
  declare sender: ChatMessageVariant | undefined;

  /**
   * Name shown above a composed message.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Spacing preset; inherits the list's when unset.
   * @attr density
   */
  declare density: ChatDensity | undefined;

  /**
   * Display name of the author, shown in the metadata row after the time.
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
   * Delivery state, shown with an icon next to the time.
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
   * `filled` (default) draws the bubble; `ghost` keeps the padding without a
   * background, for long answers that read better as page text.
   * @attr bubble
   */
  declare bubble: ChatMessageBubble;

  /**
   * Position in a run of consecutive messages from the same sender: tightens
   * the sender-side corners so the bubbles read as one group.
   * @attr group
   */
  declare group: ChatMessageGroup | undefined;

  /**
   * System messages only: draws a rule on both sides (a date separator).
   * @attr divider
   */
  declare divider: boolean;

  /**
   * The message is still arriving: shows a typing indicator, then a cursor.
   * @attr streaming
   */
  declare streaming: boolean;

  /** Sources listed under the message (links go through the URL allowlist). */
  declare citations: ChatCitation[];

  /** Tool calls listed under the message; calls with input or output expand. */
  declare toolCalls: ChatToolCall[];

  /** Overrides for the built-in English strings. */
  declare strings: Partial<ChatMessageStrings>;

  declare private hasAvatar: boolean;
  declare private hasSlotted: boolean;
  declare private hasMeta: boolean;
  declare private hasActions: boolean;
  declare private composed: boolean;
  declare private namedBubble: boolean;
  declare private hasName: boolean;

  readonly #locale = new LocaleDirController(this);

  constructor() {
    super();
    this.variant = 'assistant';
    this.author = '';
    this.text = '';
    this.format = 'auto';
    this.bubble = 'filled';
    this.divider = false;
    this.streaming = false;
    this.citations = [];
    this.toolCalls = [];
    this.strings = {};
    this.hasAvatar = false;
    this.hasSlotted = false;
    this.hasMeta = false;
    this.hasActions = false;
    this.composed = false;
    this.namedBubble = false;
    this.hasName = false;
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

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('sender') && this.sender) this.variant = this.sender;
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('variant') && changed.get('variant') !== undefined) {
      for (const part of this.querySelectorAll<Element & { syncSender?: () => void }>(
        'und-chat-message-bubble, und-chat-message-metadata',
      ))
        part.syncSender?.();
    }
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

  #slotFlag =
    (key: 'hasAvatar' | 'hasMeta' | 'hasActions') =>
    (event: Event): void => {
      this[key] = (event.target as HTMLSlotElement).assignedNodes().length > 0;
    };

  #onDefaultSlot = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    this.hasSlotted = slot
      .assignedNodes()
      .some((node) => node.nodeType === Node.ELEMENT_NODE || node.textContent?.trim());
    const bubbles = slot
      .assignedElements()
      .filter((element) => element.localName === 'und-chat-message-bubble');
    this.composed = bubbles.length > 0;
    this.namedBubble = bubbles.some(
      (bubble) => bubble.hasAttribute('name') || bubble.querySelector(':scope > [slot="name"]'),
    );
  };

  #onName = (event: Event): void => {
    this.hasName = (event.target as HTMLSlotElement).assignedNodes().length > 0;
  };

  #renderComposed(strings: ChatMessageStrings): TemplateResult {
    const showName = this.variant !== 'system' && (this.hasName || Boolean(this.name));
    const classes = [
      'base',
      'composed',
      this.hasAvatar && this.variant !== 'system' ? '' : 'no-avatar',
      this.namedBubble || showName ? 'named' : '',
    ].join(' ');
    return html`<div class=${classes} part="base">
      <div class="avatar ${this.hasAvatar ? 'has-avatar' : ''}" part="avatar">
        <slot name="avatar" @slotchange=${this.#slotFlag('hasAvatar')}></slot>
      </div>
      <div class="main">
        <div class="name ${showName ? '' : 'empty'}" part="name" dir="auto">
          <slot name="name" @slotchange=${this.#onName}>${this.name ?? ''}</slot>
        </div>
        <div class="children" part="bubble"><slot @slotchange=${this.#onDefaultSlot}></slot></div>
        ${this.#renderTools(strings)} ${this.#renderMeta(strings)}
        <div class="actions ${this.hasActions ? '' : 'empty'}" part="actions">
          <slot name="actions" @slotchange=${this.#slotFlag('hasActions')}></slot>
        </div>
      </div>
    </div>`;
  }

  #renderStatus(strings: ChatMessageStrings): TemplateResult | typeof nothing {
    const status = this.status;
    if (!status) return nothing;
    const glyph =
      status === 'sending'
        ? CHAT_GLYPHS.clock
        : status === 'error'
          ? CHAT_GLYPHS.alert
          : status === 'sent'
            ? CHAT_GLYPHS.check
            : CHAT_GLYPHS.checkDouble;
    const label = status === 'error' ? strings.error : strings[status];
    return html`<span class="status" part="status" data-status=${status}
      >${chatIcon(glyph)}${label}</span
    >`;
  }

  #renderContent(): TemplateResult | typeof nothing {
    if (this.text === '' && !this.streaming) return nothing;
    if (this.text === '' && !this.hasSlotted) {
      // Nothing has arrived yet: a typing indicator stands in for the text.
      return html`<span class="typing" part="typing" aria-hidden="true"
        ><span></span><span></span><span></span
      ></span>`;
    }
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

  #renderCall(call: ChatToolCall, strings: ChatMessageStrings): TemplateResult {
    const status = call.status ?? 'done';
    const label =
      status === 'running'
        ? strings.toolRunning
        : status === 'error'
          ? strings.toolError
          : strings.toolDone;
    const row = html`<span class="tool-icon" data-status=${status}
        >${
          status === 'running'
            ? html`<span class="tool-spinner"></span>`
            : chatIcon(status === 'error' ? CHAT_GLYPHS.failed : CHAT_GLYPHS.done)
        }</span
      ><span class="tool-name" dir="auto">${call.name}</span
      ><span class="tool-status" data-status=${status}>${label}</span>${
        call.target ? html`<span class="tool-target" dir="auto">${call.target}</span>` : nothing
      }${call.duration ? html`<span class="tool-duration">${call.duration}</span>` : nothing}`;
    if (call.input === undefined && call.output === undefined) {
      return html`<div class="tool"><div class="tool-row">${row}</div></div>`;
    }
    return html`<details class="tool">
      <summary class="tool-row">
        ${row}<span class="chevron">${chatIcon(CHAT_GLYPHS.chevron)}</span>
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
  }

  #renderTools(strings: ChatMessageStrings): TemplateResult | typeof nothing {
    const calls = this.toolCalls;
    if (calls.length === 0) return nothing;
    const list = calls.map((call) => this.#renderCall(call, strings));
    if (calls.length === 1) return html`<div class="tools" part="tools">${list}</div>`;
    return html`<div class="tools" part="tools">
      <details class="tool-group" open>
        <summary class="tool-row group-row">
          <span class="tool-icon">${chatIcon(CHAT_GLYPHS.wrench)}</span
          ><span class="group-label"
            >${formatString(strings.toolCalls, { count: calls.length })}</span
          ><span class="chevron">${chatIcon(CHAT_GLYPHS.chevron)}</span>
        </summary>
        <div class="tool-list">${list}</div>
      </details>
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

  #renderMeta(strings: ChatMessageStrings): TemplateResult {
    const date = this.#date();
    const time = date
      ? html`<time part="time" datetime=${date.toISOString()} title=${this.#formatTime(date, true)}
          >${this.#formatTime(date, false)}</time
        >`
      : nothing;
    const streaming = this.streaming
      ? html`<span class="status" part="status" data-status="streaming">${strings.streaming}</span>`
      : nothing;
    const status = this.#renderStatus(strings);
    // The author sits in the metadata row after the time, as in Astryx.
    const author = this.author
      ? html`<span class="author" part="author" dir="auto">${this.author}</span>`
      : nothing;
    // User metadata reads from the bubble edge inward: status first, then time.
    const items =
      this.variant === 'user'
        ? [status, streaming, time, author]
        : [time, author, status, streaming];
    const empty = !date && !this.status && !this.streaming && !this.hasMeta && !this.author;
    return html`<div class="meta ${empty ? 'empty' : ''}" part="metadata">
      ${items}<span class="meta-extra ${this.hasMeta ? '' : 'empty'}"
        ><slot name="metadata" @slotchange=${this.#slotFlag('hasMeta')}></slot
      ></span>
    </div>`;
  }

  protected override render(): TemplateResult {
    const strings = this.#t();
    // Astryx composition: `sender` (or a bubble child) means the message only lays out its parts.
    if (this.composed || this.sender) return this.#renderComposed(strings);
    const empty = this.text === '' && !this.streaming && !this.hasSlotted;
    const classes = ['base', this.hasAvatar ? '' : 'no-avatar'].join(' ');
    return html`<div class=${classes} part="base">
      <div class="avatar ${this.hasAvatar ? 'has-avatar' : ''}" part="avatar">
        <slot name="avatar" @slotchange=${this.#slotFlag('hasAvatar')}></slot>
      </div>
      <div class="main">
        <div class="header empty" part="header"></div>
        <div
          class="bubble ${empty ? 'empty' : ''}"
          part="bubble"
          aria-busy=${this.streaming ? 'true' : 'false'}
        >
          ${this.#renderContent()}<slot @slotchange=${this.#onDefaultSlot}></slot>
        </div>
        ${this.#renderTools(strings)} ${this.#renderSources(strings)} ${this.#renderMeta(strings)}
        <div class="actions ${this.hasActions ? '' : 'empty'}" part="actions">
          <slot name="actions" @slotchange=${this.#slotFlag('hasActions')}></slot>
        </div>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-message': UndChatMessage;
  }
}
