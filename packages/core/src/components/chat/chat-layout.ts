/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, type PropertyValues, type ReactiveElement, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { announce } from '../../controllers/live-announcer.js';
import { isServer } from '../../utils/ssr-safe.js';
import { CHAT_GLYPHS, chatIcon } from './chat-icons.js';
import { chatLayoutStyles } from './chat-layout.styles.js';
import type { ChatMessageCompleteDetail, ChatMessageStreamingDetail } from './chat-message.js';

/** Pixels from the bottom that still count as "at the bottom". */
const BOTTOM_THRESHOLD = 24;

/**
 * The frame of a conversation: a scrolling message list and a composer
 * region. The list is a `role="log"` region. It follows new content while the
 * reader is at the bottom, stops following as soon as they scroll up, and then
 * shows a round scroll-to-bottom button, which widens to "New messages" when
 * content arrives below the fold. Short conversations sit at the bottom, next
 * to the composer, and an `empty` slot fills the log while it has no messages.
 *
 * Streaming does not spam screen readers: while any `und-chat-message` inside
 * is `streaming`, the log is `aria-live="off"` and `aria-busy`. When the
 * message completes, the log announces it once (author and the start of the
 * text, through the shared live announcer). Messages that are not streamed
 * are announced by the log itself (`polite`).
 *
 * With an `und-chat-message-list` inside (the Astryx composition), the
 * list is the log and sets the spacing: the layout adds no padding or
 * background of its own, and the composer dock pads by `density`.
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
 * @slot empty - Shown in place of the messages while there are none (for example `und-empty-state`).
 *
 * @fires {CustomEvent<{ pinned: boolean }>} und-scroll-state - The reader scrolled away from or back to the bottom.
 *
 * @csspart scroller - The scrolling `role="log"` region.
 * @csspart content - The column of messages.
 * @csspart jump - The scroll-to-bottom button.
 * @csspart composer - The composer region.
 * @csspart empty - The empty-state region.
 *
 * @cssprop [--und-chat-layout-height] - Block size (default 100%).
 * @cssprop [--und-chat-layout-max-width] - Widest the message column and composer grow (default 50rem).
 * @cssprop [--und-chat-layout-gap] - Space between messages (default `--und-space-4`).
 * @cssprop [--und-chat-layout-bg] - Background.
 * @cssprop [--und-chat-layout-padding-block] - Block padding of the message list.
 * @cssprop [--und-chat-layout-padding-inline] - Inline padding of the message list and composer.
 */
export class UndChatLayout extends UndElement {
  static override tagName = 'und-chat-layout';
  static override styles = chatLayoutStyles;

  static override properties = {
    label: {},
    density: { reflect: true },
    jumpLabel: { attribute: 'jump-label' },
    newLabel: { attribute: 'new-label' },
    announceMaxLength: { type: Number, attribute: 'announce-max-length' },
    noAnnounce: { type: Boolean, attribute: 'no-announce' },
    pinned: { state: true, attribute: false },
    busy: { state: true, attribute: false },
    hasHeader: { state: true, attribute: false },
    hasComposer: { state: true, attribute: false },
    hasMessages: { state: true, attribute: false },
    hasEmpty: { state: true, attribute: false },
    unseen: { state: true, attribute: false },
    listMode: { state: true, attribute: false },
  };

  /**
   * Accessible name of the message log.
   * @attr label
   */
  declare label: string;

  /**
   * Size of the blur behind the composer: `compact`, `balanced` (default) or `spacious`.
   * @attr density
   */
  declare density: 'compact' | 'balanced' | 'spacious';

  /**
   * Text of the jump button.
   * @attr jump-label
   */
  declare jumpLabel: string;

  /**
   * Text the jump button widens to when new content arrives below the fold.
   * @attr new-label
   */
  declare newLabel: string;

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
  declare private hasMessages: boolean;
  declare private hasEmpty: boolean;
  declare private unseen: boolean;
  declare private listMode: boolean;

  readonly #streaming = new Set<Element>();
  #resize: ResizeObserver | undefined;
  #lastTop = 0;
  /** Scroll and client height when the list last jumped to the bottom. */
  #pinnedSize = '';

  constructor() {
    super();
    this.label = 'Conversation';
    this.density = 'balanced';
    this.jumpLabel = 'Jump to latest';
    this.newLabel = 'New messages';
    this.hasMessages = false;
    this.hasEmpty = false;
    this.unseen = false;
    this.listMode = false;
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
    this.#setPinned(true);
    if (options.smooth === true && !this.#prefersReducedMotion()) {
      scroller.scrollTo({ top: scroller.scrollHeight, behavior: 'smooth' });
      this.#lastTop = scroller.scrollTop;
    } else this.#pin(scroller);
  }

  /**
   * Jumps (never animates) to the bottom. The position is remembered so the
   * scroll event this causes reads as moving down and never unpins.
   */
  #pin(scroller: HTMLElement): void {
    scroller.scrollTo({ top: scroller.scrollHeight, behavior: 'instant' });
    this.#lastTop = scroller.scrollTop;
    this.#pinnedSize = this.#size(scroller);
  }

  #size({ scrollHeight, clientHeight }: HTMLElement): string {
    return `${String(scrollHeight)}:${String(clientHeight)}`;
  }

  #prefersReducedMotion(): boolean {
    return !isServer && globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  #setPinned(value: boolean): void {
    if (value === this.pinned) return;
    this.pinned = value;
    if (value) this.unseen = false;
    this.emit('und-scroll-state', { pinned: value });
  }

  #onScroll = (): void => {
    const scroller = this.#scroller;
    if (!scroller) return;
    const { scrollTop, scrollHeight, clientHeight } = scroller;
    const movedUp = scrollTop < this.#lastTop - 1;
    this.#lastTop = scrollTop;
    // Within the threshold counts as the bottom (sub-pixel or clamped positions).
    if (scrollHeight - scrollTop - clientHeight <= BOTTOM_THRESHOLD) this.#setPinned(true);
    else if (movedUp) this.#setPinned(false);
  };

  /** Follows the bottom now, while pinned (a synchronous layout read, no frame needed). */
  #follow(): void {
    const scroller = this.#scroller;
    if (scroller && this.pinned) this.#pin(scroller);
  }

  #onJump = (): void => {
    this.scrollToBottom({ smooth: true });
    // The button hides itself; keep keyboard focus in the conversation.
    const list = this.listMode
      ? this.querySelector<HTMLElement>(':scope > und-chat-message-list')
      : null;
    (list ?? this.#scroller)?.focus({ preventScroll: true });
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
    // Content growing (streaming text, images) or the list shrinking (the
    // composer growing) both keep a pinned list at the bottom.
    // A notification for a size already followed (late after a held-back
    // frame) is skipped, so it cannot undo a scroll the reader just made.
    this.#resize = new ResizeObserver((entries) => {
      const scroller = this.#scroller;
      if (this.pinned) {
        if (scroller && this.#size(scroller) !== this.#pinnedSize) this.#pin(scroller);
      } else if (entries.some((entry) => entry.target.classList.contains('content')))
        this.unseen = true;
    });
    this.#observe();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#resize?.disconnect();
    this.#resize = undefined;
  }

  #observe(): void {
    for (const part of this.renderRoot.querySelectorAll('.scroller, .content'))
      this.#resize?.observe(part);
  }

  protected override firstUpdated(): void {
    this.#observe();
    this.scrollToBottom();
  }

  protected override updated(changed: PropertyValues): void {
    // Showing the composer, header or messages resizes the list; follow it now
    // rather than waiting for a ResizeObserver frame.
    if (['hasComposer', 'hasHeader', 'hasMessages', 'hasEmpty'].some((key) => changed.has(key)))
      this.#follow();
  }

  /**
   * ResizeObserver, scroll events and animation frames all wait for a rendered
   * frame, and an engine can hold frames back for a long time (WebKit while it
   * sets up the composited blur layer). New messages are followed without one,
   * once the custom elements among them have rendered.
   */
  #onDefaultSlot = (event: Event): void => {
    const elements = (event.target as HTMLSlotElement).assignedElements();
    this.hasMessages = elements.length > 0;
    this.listMode = elements.some((element) => element.localName === 'und-chat-message-list');
    this.setCustomState('list-mode', this.listMode);
    void Promise.allSettled(
      elements.map((element) => (element as Partial<ReactiveElement>).updateComplete),
    ).then(() => this.#follow());
  };

  protected override render(): TemplateResult {
    const showEmpty = this.hasEmpty && !this.hasMessages;
    return html`<div class="header ${this.hasHeader ? 'has-content' : ''}" part="header">
        <slot
          name="header"
          @slotchange=${(event: Event) =>
            (this.hasHeader = (event.target as HTMLSlotElement).assignedNodes().length > 0)}
        ></slot>
      </div>
      <div class="stage">
        <div
          class="scroller ${this.listMode ? 'list-mode' : ''}"
          part="scroller"
          role=${this.listMode ? nothing : 'log'}
          tabindex=${this.listMode ? nothing : '0'}
          aria-label=${this.listMode ? nothing : this.label}
          aria-live=${this.listMode ? nothing : this.busy ? 'off' : 'polite'}
          aria-busy=${this.listMode ? nothing : this.busy ? 'true' : 'false'}
          aria-relevant=${this.listMode ? nothing : 'additions'}
          @scroll=${this.#onScroll}
        >
          <div class="empty ${showEmpty ? 'has-content' : ''}" part="empty">
            <slot
              name="empty"
              @slotchange=${(event: Event) =>
                (this.hasEmpty = (event.target as HTMLSlotElement).assignedNodes().length > 0)}
            ></slot>
          </div>
          <div class="content" part="content">
            <slot @slotchange=${this.#onDefaultSlot}></slot>
          </div>
        </div>
        <button
          class=${this.unseen ? 'jump expanded' : 'jump'}
          part="jump"
          type="button"
          ?hidden=${this.pinned}
          @click=${this.#onJump}
        >
          ${chatIcon(CHAT_GLYPHS.chevron)}<span class="jump-label"
            >${this.unseen ? this.newLabel : this.jumpLabel}</span
          >
        </button>
      </div>
      <div
        class="composer ${this.hasComposer ? 'has-content' : ''} ${this.listMode ? 'list-mode' : ''}"
        part="composer"
      >
        <div class="dock">
          <slot
            name="composer"
            @slotchange=${(event: Event) =>
              (this.hasComposer = (event.target as HTMLSlotElement).assignedNodes().length > 0)}
          ></slot>
        </div>
      </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-layout': UndChatLayout;
  }
}
