/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { chatDensityVars, type ChatDensity } from './chat-context.js';

/**
 * The column of a conversation: `und-chat-message` and
 * `und-chat-system-message` elements, oldest first, in a `role="log"` region
 * that is announced politely. `density` sets the spacing at every level (row
 * gap, bubble padding, the gap between a message's parts); `gap` tunes only
 * the row gap. Short conversations sit at the bottom (`align="top"` keeps
 * them at the top), and the `empty` slot fills the list while it has no
 * messages.
 *
 * Put it in `und-chat-layout` for scrolling, stick-to-bottom and a composer.
 *
 * @summary A log of chat messages with density presets.
 * @tag und-chat-message-list
 *
 * @slot - Messages and system messages, oldest first.
 * @slot empty - Shown while the list has no messages.
 *
 * @csspart inner - The column of messages.
 */
export class UndChatMessageList extends UndElement {
  static override tagName = 'und-chat-message-list';

  static override properties = {
    density: { reflect: true },
    gap: { reflect: true },
    align: { reflect: true },
    streaming: { type: Boolean, reflect: true },
    label: {},
    hasMessages: { state: true, attribute: false },
  };

  static override styles = [
    chatDensityVars,
    css`
      @layer und.components {
        :host {
          display: flex;
          flex: 1;
          flex-direction: column;
          min-block-size: 0;
          outline: none;
        }

        :host([hidden]) {
          display: none;
        }

        :host(:focus-visible) {
          outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
          outline-offset: calc(var(--und-focus-ring-width, 2px) * -1);
        }

        .inner {
          box-sizing: border-box;
          display: flex;
          flex: 1;
          flex-direction: column;
          gap: var(--_und-chat-row-gap, var(--und-space-4, 1rem));
          min-block-size: 0;
          padding: var(--_und-chat-list-pad-block, var(--und-space-4, 1rem))
            var(--_und-chat-list-pad-inline, var(--und-space-4, 1rem));
        }

        :host([gap]) .inner {
          gap: var(--_gap);
        }

        /* Pushes a short conversation to the bottom. */
        .spacer {
          flex: 1;
          min-block-size: 0;
        }

        :host([align='top']) .spacer {
          display: none;
        }

        .empty {
          display: flex;
          flex: 1;
          align-items: center;
          justify-content: center;
          min-block-size: 0;
        }

        .empty.hidden {
          display: none;
        }
      }
    `,
  ];

  /**
   * Spacing preset for the list and every message in it.
   * @attr density
   */
  declare density: ChatDensity;

  /**
   * Row gap override, a spacing step (`0`, `0.5`, `1` … `10`).
   * @attr gap
   */
  declare gap: string | undefined;

  /**
   * `bottom` (default) keeps a short conversation next to the composer; `top` starts it at the top.
   * @attr align
   */
  declare align: 'top' | 'bottom';

  /**
   * A reply is streaming: the log reports `aria-busy`.
   * @attr streaming
   */
  declare streaming: boolean;

  /**
   * Accessible name of the log.
   * @attr label
   */
  declare label: string | undefined;

  declare private hasMessages: boolean;

  constructor() {
    super();
    this.density = 'balanced';
    this.align = 'bottom';
    this.streaming = false;
    this.hasMessages = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'log');
    if (!this.hasAttribute('aria-live')) this.setAttribute('aria-live', 'polite');
    if (!this.hasAttribute('tabindex')) this.tabIndex = 0;
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('streaming')) {
      if (this.streaming) this.setAttribute('aria-busy', 'true');
      else this.removeAttribute('aria-busy');
    }
    if (changed.has('label')) {
      if (this.label) this.setAttribute('aria-label', this.label);
    }
    if (changed.has('gap')) {
      const inner = this.renderRoot.querySelector<HTMLElement>('.inner');
      const step = Number(this.gap);
      if (inner && this.gap != null && Number.isFinite(step)) {
        inner.style.setProperty('--_gap', `calc(var(--und-space-1, 0.25rem) * ${String(step)})`);
      }
    }
  }

  #onSlot = (event: Event): void => {
    this.hasMessages = (event.target as HTMLSlotElement).assignedElements().length > 0;
  };

  protected override render(): TemplateResult {
    return html`<div class="inner" part="inner">
      <div class="spacer" aria-hidden="true"></div>
      <slot @slotchange=${this.#onSlot}></slot>
      <div class="empty ${this.hasMessages ? 'hidden' : ''}"><slot name="empty"></slot></div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-message-list': UndChatMessageList;
  }
}
