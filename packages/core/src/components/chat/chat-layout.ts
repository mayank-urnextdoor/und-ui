import { html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { announce } from '../../controllers/live-announcer.js';
import { isServer } from '../../utils/ssr-safe.js';
import { chatLayoutStyles } from './chat-layout.styles.js';
import type { ChatMessageCompleteDetail, ChatMessageStreamingDetail } from './chat-message.js';

/** Pixels from the bottom that still count as "at the bottom". */
const BOTTOM_THRESHOLD = 24;

/**
 * The frame of a conversation: a scrolling message list and a composer
 * region. The list is a `role="log"` region. It follows new content while the
 * reader is at the bottom, stops following as soon as they scroll up, and then
 * shows a "Jump to latest" button.
 *
 * Streaming does not spam screen readers: while any `und-chat-message` inside
 * is `streaming`, the log is `aria-live="off"` and `aria-busy`. When the
 * message completes, the log announces it once (author and the start of the
 * text, through the shared live announcer). Messages that are not streamed
 * are announced by the log itself (`polite`).
 *
 * Give the element a height (`--und-chat-layout-height`, or a sized parent):
 * the list scrolls inside it and the composer stays at the bottom.
 *
 * @summary Scrolling conversation frame with stick-to-bottom, a jump button and a composer region.
 * @tag und-chat-layout
 *
 * @slot - `und-chat-message` elements, oldest first.
 * @slot header - Optional header above the list.
 * @slot composer - The composer (`und-chat-composer`) below the list.
 *
 * @fires {CustomEvent<{ pinned: boolean }>} und-scroll-state - The reader scrolled away from or back to the bottom.
 *
 * @csspart scroller - The scrolling `role="log"` region.
 * @csspart content - The column of messages.
 * @csspart jump - The "Jump to latest" button.
 * @csspart composer - The composer region.
 *
 * @cssprop [--und-chat-layout-height] - Block size (default 100%).
 * @cssprop [--und-chat-layout-max-width] - Widest the message column grows.
 * @cssprop [--und-chat-layout-gap] - Space between messages.
 * @cssprop [--und-chat-layout-bg] - Background.
 */
export class UndChatLayout extends UndElement {
  static override tagName = 'und-chat-layout';
  static override styles = chatLayoutStyles;

  static override properties = {
    label: {},
    jumpLabel: { attribute: 'jump-label' },
    announceMaxLength: { type: Number, attribute: 'announce-max-length' },
    noAnnounce: { type: Boolean, attribute: 'no-announce' },
    pinned: { state: true, attribute: false },
    busy: { state: true, attribute: false },
    hasHeader: { state: true, attribute: false },
    hasComposer: { state: true, attribute: false },
  };

  /**
   * Accessible name of the message log.
   * @attr label
   */
  declare label: string;

  /**
   * Text of the jump button.
   * @attr jump-label
   */
  declare jumpLabel: string;

  /**
   * Longest text announced when a streamed message completes (characters).
   * @attr announce-max-length
   */
  declare announceMaxLength: number;

  /**
   * Turns off the completion announcement (for apps that announce themselves).
   * @attr no-announce
   */
  declare noAnnounce: boolean;

  declare private pinned: boolean;
  declare private busy: boolean;
  declare private hasHeader: boolean;
  declare private hasComposer: boolean;

  readonly #streaming = new Set<Element>();
  #resize: ResizeObserver | undefined;
  #lastTop = 0;

  constructor() {
    super();
    this.label = 'Conversation';
    this.jumpLabel = 'Jump to latest';
    this.announceMaxLength = 400;
    this.noAnnounce = false;
    this.pinned = true;
    this.busy = false;
    this.hasHeader = false;
    this.hasComposer = false;
    this.addEventListener('und-message-streaming', this.#onStreaming as EventListener);
    this.addEventListener('und-message-complete', this.#onComplete as EventListener);
  }

  /** Whether the list follows new content (the reader is at the bottom). */
  get isPinned(): boolean {
    return this.pinned;
  }

  get #scroller(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>('.scroller');
  }

  /** Scrolls to the newest message and resumes following. */
  scrollToBottom(options: { smooth?: boolean } = {}): void {
    const scroller = this.#scroller;
    if (!scroller) return;
    const smooth = options.smooth === true && !this.#prefersReducedMotion();
    scroller.scrollTo({ top: scroller.scrollHeight, behavior: smooth ? 'smooth' : 'instant' });
    this.#lastTop = scroller.scrollTop;
    this.#setPinned(true);
  }

  #prefersReducedMotion(): boolean {
    return !isServer && globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  #setPinned(value: boolean): void {
    if (value === this.pinned) return;
    this.pinned = value;
    this.emit('und-scroll-state', { pinned: value });
  }

  #onScroll = (): void => {
    const scroller = this.#scroller;
    if (!scroller) return;
    const distance = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight;
    const movedUp = scroller.scrollTop < this.#lastTop - 1;
    this.#lastTop = scroller.scrollTop;
    if (distance <= BOTTOM_THRESHOLD) this.#setPinned(true);
    else if (movedUp) this.#setPinned(false);
  };

  #onJump = (): void => {
    this.scrollToBottom({ smooth: true });
    // The button hides itself; keep keyboard focus in the conversation.
    this.#scroller?.focus({ preventScroll: true });
  };

  #onStreaming = (event: CustomEvent<ChatMessageStreamingDetail>): void => {
    const target = event.target as Element;
    if (event.detail.streaming) this.#streaming.add(target);
    else this.#streaming.delete(target);
    this.#prune();
  };

  #onComplete = (event: CustomEvent<ChatMessageCompleteDetail>): void => {
    this.#streaming.delete(event.target as Element);
    this.#prune();
    if (this.noAnnounce) return;
    const { author, text } = event.detail;
    const max = Math.max(1, this.announceMaxLength);
    const body = text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
    const message = author ? `${author}: ${body}` : body;
    if (!body) return;
    // Restore the live region first, then speak once through the shared announcer.
    void this.updateComplete.then(() => announce(message));
  };

  #prune(): void {
    for (const element of this.#streaming)
      if (!element.isConnected) this.#streaming.delete(element);
    this.busy = this.#streaming.size > 0;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer || typeof ResizeObserver === 'undefined') return;
    this.#resize = new ResizeObserver(() => {
      if (this.pinned) this.scrollToBottom();
    });
    const content = this.renderRoot.querySelector('.content');
    if (content) this.#resize.observe(content);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#resize?.disconnect();
    this.#resize = undefined;
  }

  protected override firstUpdated(): void {
    const content = this.renderRoot.querySelector('.content');
    if (content) this.#resize?.observe(content);
    this.scrollToBottom();
  }

  protected override render(): TemplateResult {
    return html`<div class="header ${this.hasHeader ? 'has-content' : ''}" part="header">
        <slot
          name="header"
          @slotchange=${(event: Event) =>
            (this.hasHeader = (event.target as HTMLSlotElement).assignedNodes().length > 0)}
        ></slot>
      </div>
      <div class="stage">
        <div
          class="scroller"
          part="scroller"
          role="log"
          tabindex="0"
          aria-label=${this.label}
          aria-live=${this.busy ? 'off' : 'polite'}
          aria-busy=${this.busy ? 'true' : 'false'}
          aria-relevant="additions"
          @scroll=${this.#onScroll}
        >
          <div class="content" part="content"><slot></slot></div>
        </div>
        <button
          class="jump"
          part="jump"
          type="button"
          ?hidden=${this.pinned}
          @click=${this.#onJump}
        >
          ${this.jumpLabel}
        </button>
      </div>
      <div class="composer ${this.hasComposer ? 'has-content' : ''}" part="composer">
        <slot
          name="composer"
          @slotchange=${(event: Event) =>
            (this.hasComposer = (event.target as HTMLSlotElement).assignedNodes().length > 0)}
        ></slot>
      </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-layout': UndChatLayout;
  }
}
