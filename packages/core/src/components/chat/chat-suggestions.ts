/* Behaviour ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

/** An inline token in the composer: an atomic chip that serialises to `value`. */
export interface ChatComposerToken {
  /** What the token becomes in the composer value (`@cindy`). */
  value: string;
  /** What the chip shows (`Cindy Zhang`); also its accessible name. */
  label: string;
  /** Chip colour: `blue`, `cyan`, `gray`, `green`, `orange`, `pink`, `purple`, `red`, `teal`, `yellow`. */
  color?: string;
  /** Tooltip text of the chip. */
  title?: string;
  /** Escape hatch: builds the chip content yourself (DOM nodes, never HTML strings). */
  render?: () => Node;
}

/** One suggestion row. */
export interface ChatSuggestion {
  /** Identifier; the inserted token value is the trigger plus this (`@cindy`). */
  value: string;
  /** Row text and token label (defaults to `value`). */
  label?: string;
  /** Secondary line under the label. */
  description?: string;
  /** Group heading the row is listed under. */
  group?: string;
  /** Shown but not selectable. */
  disabled?: boolean;
  /** Overrides parts of the token this row inserts. */
  token?: Partial<ChatComposerToken>;
}

/** Returns suggestions for a query, synchronously or as a Promise. */
export type ChatSuggestionSource = (
  query: string,
) => readonly ChatSuggestion[] | Promise<readonly ChatSuggestion[]>;

function parseItems(value: string | null): ChatSuggestion[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as ChatSuggestion[]) : [];
  } catch {
    return [];
  }
}

/**
 * Configures a trigger of the enclosing `und-chat-composer`: typing the
 * `trigger` character (`@` by default, `/` for commands) after a space or at
 * the start of a line opens a listbox of suggestions at the caret, filtered
 * as you type. Picking one inserts an atomic token chip (or plain text with
 * `insert="text"`). Place it as a direct child of the composer; it renders
 * nothing.
 *
 * Suggestions come from `items` (property, or JSON in the attribute; filtered
 * by label), from a `source` function (sync or async, debounced), or from a
 * listener of the composer's `und-chat-trigger` event that calls
 * `event.detail.respond(itemsOrPromise)`.
 *
 * @summary Trigger (@ mentions, / commands) and suggestions for the chat composer.
 * @tag und-chat-suggestions
 */
export class UndChatSuggestions extends UndElement {
  static override tagName = 'und-chat-suggestions';

  static override properties = {
    trigger: { reflect: true },
    items: { attribute: 'items', converter: { fromAttribute: parseItems } },
    color: { reflect: true },
    insert: { reflect: true },
    showTrigger: { type: Boolean, attribute: 'show-trigger', reflect: true },
    multiWord: { type: Boolean, attribute: 'multi-word', reflect: true },
    label: {},
    emptyText: { attribute: 'empty-text' },
    loadingText: { attribute: 'loading-text' },
    debounce: { type: Number },
    disabled: { type: Boolean, reflect: true },
  };

  static override styles = css`
    :host {
      display: none !important;
    }
  `;

  /**
   * The character that opens the suggestions.
   * @attr trigger
   */
  declare trigger: string;

  /** Static suggestions (property, or JSON in the `items` attribute). */
  declare items: ChatSuggestion[];

  /**
   * Chip colour of the inserted tokens.
   * @attr color
   */
  declare color: string | undefined;

  /**
   * `token` (default) inserts a chip; `text` inserts the value as plain text.
   * @attr insert
   */
  declare insert: 'token' | 'text';

  /**
   * Prefixes the chip label with the trigger (`/summarize`).
   * @attr show-trigger
   */
  declare showTrigger: boolean;

  /**
   * The query continues past spaces (names with spaces). It ends at a line
   * break or after 64 characters, and the listbox hides when nothing matches
   * unless `empty-text` is set.
   * @attr multi-word
   */
  declare multiWord: boolean;

  /**
   * Accessible name of the listbox (default "Suggestions").
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Text shown when nothing matches (default "No results"; empty hides it).
   * @attr empty-text
   */
  declare emptyText: string | undefined;

  /**
   * Text shown while an async search runs (default "Searching…").
   * @attr loading-text
   */
  declare loadingText: string | undefined;

  /**
   * Delay in ms before calling an async `source` (default 150).
   * @attr debounce
   */
  declare debounce: number;

  /**
   * Turns this trigger off.
   * @attr disabled
   */
  declare disabled: boolean;

  /** Search function; takes precedence over `items`. */
  declare source: ChatSuggestionSource | undefined;

  /**
   * Turns a serialised word back into a token when the composer `value` is
   * set (editing a sent message). Default: matches trigger + item value.
   */
  declare deserialize: ((word: string) => ChatComposerToken | null) | undefined;

  constructor() {
    super();
    this.trigger = '@';
    this.items = [];
    this.insert = 'token';
    this.showTrigger = false;
    this.multiWord = false;
    this.debounce = 150;
    this.disabled = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('aria-hidden', 'true');
    // Tell a composer that upgraded before this element.
    const parent = this.parentElement as (HTMLElement & { refreshInput?: () => void }) | null;
    parent?.refreshInput?.();
  }

  protected override render(): TemplateResult {
    return html``;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-suggestions': UndChatSuggestions;
  }
}
