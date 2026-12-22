/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

/** A run of text to show as a badge. */
export interface ChatTextToken {
  /** The exact text to replace (`@cindy`). */
  value: string;
  /** What the badge shows (`@Cindy`); defaults to `value`. */
  label?: string;
  /** Badge colour (`blue`, `red`, `green` …, as `und-badge`). */
  color?: string;
}

function parseTokens(value: string | null): ChatTextToken[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as ChatTextToken[]) : [];
  } catch {
    return [];
  }
}

const escapeRegExp = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Message text with mentions, tags or file names drawn as inline badges: every
 * occurrence of a token's `value` in the text content becomes an `und-badge`
 * with its `label`. Use it to show a sent message that was composed with
 * tokens. The text stays plain text (no markup is parsed).
 *
 * @summary Plain text with inline token badges.
 * @tag und-chat-tokenized-text
 *
 * @slot - The text (plain text only).
 *
 * @csspart token - The wrapper of each badge.
 */
export class UndChatTokenizedText extends UndElement {
  static override tagName = 'und-chat-tokenized-text';

  static override properties = {
    tokens: { attribute: 'tokens', converter: { fromAttribute: parseTokens } },
    text: { state: true, attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: inline;
      }

      :host([hidden]) {
        display: none;
      }

      .token {
        display: inline-flex;
        align-items: center;
        block-size: 1lh;
        vertical-align: top;
      }

      .source {
        display: none;
      }
    }
  `;

  /** Runs of text to draw as badges (property, or JSON in the `tokens` attribute). */
  declare tokens: ChatTextToken[];

  declare private text: string;

  #observer: MutationObserver | undefined;

  constructor() {
    super();
    this.tokens = [];
    this.text = '';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.#read();
    if (typeof MutationObserver === 'undefined') return;
    this.#observer = new MutationObserver(() => this.#read());
    this.#observer.observe(this, { childList: true, characterData: true, subtree: true });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
  }

  #read(): void {
    this.text = (this.textContent ?? '').replace(/\s+/g, ' ').trim();
  }

  protected override render(): TemplateResult {
    const tokens = this.tokens.filter((token) => token.value);
    const text = this.text;
    const parts: (string | TemplateResult)[] = [];
    if (tokens.length === 0) parts.push(text);
    else {
      const map = new Map(tokens.map((token) => [token.value, token]));
      const regex = new RegExp(
        `(${tokens.map((token) => escapeRegExp(token.value)).join('|')})`,
        'g',
      );
      let last = 0;
      for (const match of text.matchAll(regex)) {
        const index = match.index;
        if (index > last) parts.push(text.slice(last, index));
        const token = map.get(match[0]);
        parts.push(
          html`<span class="token" part="token"
            ><und-badge color=${token?.color ?? 'gray'}
              >${token?.label ?? match[0]}</und-badge
            ></span
          >`,
        );
        last = index + match[0].length;
      }
      if (last < text.length) parts.push(text.slice(last));
    }
    return html`${parts}<span class="source"><slot></slot></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-tokenized-text': UndChatTokenizedText;
  }
}
