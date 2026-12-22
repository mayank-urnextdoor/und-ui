/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';

export type CommentPinSize = 'sm' | 'md' | 'lg';

/** A person (or agent) on a pin: the same shape the comment components take. */
export interface CommentPinParticipant {
  /** Stable id, used to drop duplicates. */
  id?: string;
  name: string;
  src?: string;
}

/** Grouped pins show at most this many circles, the overflow included. */
const MAX_CIRCLES = 3;

/** `und-avatar-group` loads on first use: only grouped pins (two or more threads) need it. */
let groupLoad: Promise<unknown> | undefined;

const ELLIPSIS = svg`<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>`;

/**
 * An avatar-first marker for a comment thread (or a group of threads) on a
 * document, image or canvas: a small speech-bubble button with the lead
 * participant's face. With `thread-count` above one it shows up to three
 * faces (two and a "…" circle when more people take part) and the total;
 * `unread-count` adds an accent dot. `highlighted` draws the 2px accent ring
 * of the current target (set it while the thread it opens is open).
 *
 * The pin is only the button. You own placement (put it in a margin, or
 * position it absolutely: its bottom-start corner is the anchor), grouping,
 * and what it opens: listen for `click` and open a popover or a side panel.
 * Participants are `und-avatar` children (`name`, `src`), read as data, or
 * the `participants` property. `label` is the button's accessible name and
 * its tooltip; include the unread context ("Open 5 comments, 2 unread").
 *
 * @summary A speech-bubble button that marks a comment thread.
 * @tag und-comment-pin
 *
 * @slot - `und-avatar` elements naming the participants, lead first (not rendered as is).
 *
 * @csspart base - The button.
 * @csspart count - The thread total (grouped pins).
 * @csspart unread - The unread dot.
 *
 * @cssprop [--und-comment-pin-bg] - Fill of the pin.
 * @cssprop [--und-comment-pin-shadow] - Elevation of the pin.
 * @cssprop [--und-comment-pin-ring] - Color of the `highlighted` ring.
 */
export class UndCommentPin extends UndElement {
  static override tagName = 'und-comment-pin';

  static override properties = {
    label: {},
    size: { reflect: true },
    threadCount: { type: Number, attribute: 'thread-count' },
    unreadCount: { type: Number, attribute: 'unread-count' },
    highlighted: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    participants: { attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_h: var(--und-size-element-sm, 28px);
        --_face: 20px;
        --_ring: 2px;

        display: inline-flex;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      :host([size='md']) {
        --_h: var(--und-size-element-md, 32px);
        --_face: 24px;
      }

      :host([size='lg']) {
        --_h: var(--und-size-element-lg, 36px);
        --_face: 28px;
      }

      .pin {
        position: relative;
        box-sizing: border-box;
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        justify-content: center;
        min-inline-size: var(--_h);
        block-size: var(--_h);
        margin: 0;
        padding: calc((var(--_h) - var(--_face)) / 2 - var(--und-border-width, 1px));
        border: var(--und-border-width, 1px) solid transparent;
        /* Speech bubble: a 2px anchor corner, the others half the height. */
        border-radius: calc(var(--_h) / 2);
        border-end-start-radius: 2px;
        background-color: var(--und-comment-pin-bg, var(--und-bg-raised, #fff));
        background-image: none;
        box-shadow: var(--und-comment-pin-shadow, var(--und-shadow-med, 0 2px 8px #0000001f));
        color: var(--und-fg-muted, #525252);
        font-family: var(--und-typeface-body, inherit);
        font-size: var(--und-type-supporting-size, 0.75rem);
        font-weight: var(--und-font-weight-semibold, 600);
        line-height: var(--und-type-supporting-leading, 1rem);
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        appearance: none;
        transform-origin: left bottom;
      }

      :host(:dir(rtl)) .pin {
        transform-origin: right bottom;
      }

      .pin.with-count {
        gap: var(--und-space-1, 0.25rem);
        justify-content: flex-start;
      }

      @media (hover: hover) {
        .pin:not([aria-disabled='true']):hover {
          background-image: linear-gradient(
            var(--und-bg-hover, #0000000d),
            var(--und-bg-hover, #0000000d)
          );
        }
      }

      .pin:not([aria-disabled='true']):active {
        background-image: linear-gradient(
          var(--und-bg-pressed, #0000001a),
          var(--und-bg-pressed, #0000001a)
        );
      }

      .pin:focus-visible {
        outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #0064e0);
        outline-offset: var(--und-focus-offset, 2px);
      }

      :host([highlighted]) .pin {
        box-shadow:
          0 0 0 2px var(--und-comment-pin-ring, var(--und-color-accent, #0064e0)),
          var(--und-comment-pin-shadow, var(--und-shadow-med, 0 2px 8px #0000001f));
      }

      :host([disabled]) .pin {
        cursor: default;
        opacity: 0.5;
      }

      .rail {
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        --und-avatar-size: var(--_face);
        --und-avatar-size-md: var(--_face);
      }

      /* The group's 2px rings sit in the start padding, so the faces keep the same inset. */
      .rail.grouped {
        margin-inline-start: calc(-1 * var(--_ring));
      }

      /* Until the group loads (on first use). */
      .rail und-avatar-group:not(:defined) {
        visibility: hidden;
      }

      .rail und-avatar-group-overflow::part(base) {
        padding-inline: 0;
      }

      .rail svg {
        inline-size: 12px;
        block-size: 12px;
      }

      .trailing {
        display: inline-flex;
        gap: var(--und-space-1, 0.25rem);
        align-items: center;
        padding-inline-end: var(--und-space-1, 0.25rem);
      }

      .count {
        font-variant-numeric: tabular-nums;
      }

      .dot {
        inline-size: 8px;
        block-size: 8px;
        border-radius: 50%;
        background-color: var(--und-color-accent, #0064e0);
      }

      @media (forced-colors: active) {
        .pin {
          border-color: ButtonText;
        }

        :host([highlighted]) .pin {
          border-color: Highlight;
          box-shadow: none;
          forced-color-adjust: none;
          background-color: Highlight;
          color: HighlightText;
        }

        .dot {
          forced-color-adjust: none;
          background-color: currentcolor;
        }

        :host([disabled]) .pin {
          opacity: 1;
          color: GrayText;
          border-color: GrayText;
        }
      }
    }
  `;

  /**
   * Accessible name of the button and its tooltip ("Open comment from Maya Chen").
   * @attr label
   */
  declare label: string;

  /**
   * Pin height: `sm` 28px (default), `md` 32px, `lg` 36px.
   * @attr size
   */
  declare size: CommentPinSize;

  /**
   * Threads this pin stands for; above one, the grouped look with the total.
   * @attr thread-count
   */
  declare threadCount: number;

  /**
   * Threads with unread activity; above zero, an accent dot (capped at `thread-count`).
   * @attr unread-count
   */
  declare unreadCount: number;

  /**
   * Draws the pin as the current target (a 2px accent ring). Visual only.
   * @attr highlighted
   */
  declare highlighted: boolean;

  /**
   * Makes the pin unavailable (it stays focusable and is announced as disabled).
   * @attr disabled
   */
  declare disabled: boolean;

  /** Participants, lead first; when unset, the `und-avatar` children are read. */
  declare participants: CommentPinParticipant[] | undefined;

  #observer: MutationObserver | undefined;

  constructor() {
    super();
    this.label = '';
    this.size = 'sm';
    this.threadCount = 1;
    this.unreadCount = 0;
    this.highlighted = false;
    this.disabled = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.#observer = new MutationObserver(() => this.requestUpdate());
    this.#observer.observe(this, { childList: true, subtree: true, attributes: true });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
    this.#observer = undefined;
  }

  /** Resolves after the update and, for a grouped pin, once the group is defined. */
  protected override async getUpdateComplete(): Promise<boolean> {
    const result = await super.getUpdateComplete();
    if (groupLoad && this.threadCount > 1) await groupLoad;
    return result;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('threadCount') && this.threadCount > 1 && !isServer) {
      void (groupLoad ??= import('../../avatar-group.js'));
    }
    if (changed.has('label') && this.label.trim() !== '' && !this.disabled && !isServer) {
      void import('../../tooltip.js');
    }
  }

  protected override firstUpdated(changed: PropertyValues<this>): void {
    super.firstUpdated(changed);
    if (!this.label.trim())
      warnOnce('comment-pin-label', '<und-comment-pin> needs a `label` (its accessible name).');
  }

  #people(): CommentPinParticipant[] {
    if (this.participants) return this.participants;
    return [...this.children]
      .filter((child) => child.localName === 'und-avatar')
      .map((child) => ({
        id: child.id || undefined,
        name: child.getAttribute('name') ?? '',
        src: child.getAttribute('src') ?? undefined,
      }));
  }

  #onClick = (event: Event): void => {
    // An unavailable pin keeps focus but takes no activation.
    if (this.disabled) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };

  protected override render(): TemplateResult {
    const threads =
      Number.isInteger(this.threadCount) && this.threadCount >= 1 ? this.threadCount : 1;
    const unread =
      Number.isInteger(this.unreadCount) && this.unreadCount > 0
        ? Math.min(this.unreadCount, threads)
        : 0;
    const grouped = threads > 1;
    const seen = new Set<string>();
    const distinct = this.#people().filter((person) => {
      const key = person.id ?? `${person.name}\u0000${person.src ?? ''}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    const people = grouped ? distinct : distinct.slice(0, 1);
    const overflow = grouped && people.length > MAX_CIRCLES;
    const visible = overflow ? people.slice(0, MAX_CIRCLES - 1) : people;
    const faces = (visible.length > 0 ? visible : [{ name: '' }]).map(
      (person) =>
        html`<und-avatar
          name=${person.name || nothing}
          src=${person.src ?? nothing}
          decorative
          .drawInitials=${true}
          loading="eager"
        ></und-avatar>`,
    );
    const hasTip = this.label.trim() !== '' && !this.disabled;
    return html`<button
        part="base"
        id="pin"
        class="pin ${grouped || unread > 0 ? 'with-count' : ''}"
        type="button"
        aria-label=${this.label || nothing}
        aria-disabled=${this.disabled ? 'true' : nothing}
        @click=${this.#onClick}
      >
        <span class="rail ${grouped ? 'grouped' : ''}" aria-hidden="true"
          >${
            grouped
              ? html`<und-avatar-group
                  >${faces}${
                    overflow
                      ? html`<und-avatar-group-overflow
                          count=${people.length - visible.length}
                          label=""
                          ><svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
                            ${ELLIPSIS}
                          </svg></und-avatar-group-overflow
                        >`
                      : nothing
                  }</und-avatar-group
                >`
              : faces
          }</span
        >${
          grouped || unread > 0
            ? html`<span class="trailing" aria-hidden="true"
                >${grouped ? html`<span part="count" class="count">${threads}</span>` : nothing}${
                  unread > 0 ? html`<span part="unread" class="dot"></span>` : nothing
                }</span
              >`
            : nothing
        }</button
      >${hasTip ? html`<und-tooltip for="pin">${this.label}</und-tooltip>` : nothing}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-comment-pin': UndCommentPin;
  }
}
