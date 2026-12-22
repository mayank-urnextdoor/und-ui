import { html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import { CLOSE_GLYPH, strokeIcon } from '../shared/status-icons.js';
import { tokenStyles } from './token.styles.js';

export type TokenSize = 'sm' | 'md' | 'lg';
export type TokenColor =
  | 'default'
  | 'blue'
  | 'cyan'
  | 'gray'
  | 'green'
  | 'orange'
  | 'pink'
  | 'purple'
  | 'red'
  | 'teal'
  | 'yellow';

export interface TokenRemoveDetail {
  /** The token value (its text when no value is set). */
  value: string;
}

/**
 * A compact item, such as a tag or a chip: a label with an optional remove
 * button. The remove button is a real button named "Remove {label}", so the
 * token works with keyboard, pointer and assistive technology. Removal is up
 * to the owner: the token fires `und-remove` and stays in the DOM unless the
 * listener (or `und-tokenizer`) removes it.
 *
 * @summary A tag or chip with an optional remove button.
 * @tag und-token
 *
 * @slot - The token text.
 * @slot icon - Optional decorative icon before the text.
 * @slot end - Content after the text, such as a count badge.
 *
 * @csspart base - The token box.
 * @csspart label - The text.
 * @csspart remove - The remove button.
 * @csspart action - The button around icon and text (with `clickable`).
 *
 * @cssprop [--und-token-bg] - Background color.
 * @cssprop [--und-token-fg] - Text color.
 * @cssprop [--und-token-border] - Border color.
 * @cssprop [--und-token-radius] - Corner radius (4px).
 * @cssprop [--und-token-height] - Minimum height (20px sm, 24px md, 28px lg).
 * @cssprop [--und-token-remove-hover] - Remove button fill on hover (5% of the text color).
 * @cssprop [--und-token-remove-pressed] - Remove button fill while pressed (10% of the text color).
 *
 * @fires {CustomEvent<TokenRemoveDetail>} und-remove - The remove button was activated.
 */
export class UndToken extends UndElement {
  static override tagName = 'und-token';
  static override styles = tokenStyles;

  static override properties = {
    value: { reflect: true },
    removable: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    removeLabel: { attribute: 'remove-label' },
    size: { reflect: true },
    color: { reflect: true },
    clickable: { type: Boolean, reflect: true },
  };

  /**
   * Makes the token a button (icon and text): listen for `click`. The
   * remove button stays a separate button after it.
   * @attr clickable
   */
  declare clickable: boolean;

  /**
   * Identifies the token in `und-remove`; defaults to its text.
   * @attr value
   */
  declare value: string | undefined;

  /**
   * Shows the remove button.
   * @attr removable
   */
  declare removable: boolean;

  /**
   * Disables the remove button.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Accessible name of the remove button; `{label}` is replaced by the token text.
   * @attr remove-label
   */
  declare removeLabel: string;

  /**
   * Height: `sm` 20px, `md` 24px, `lg` 28px.
   * @attr size
   */
  declare size: TokenSize;

  /**
   * Colour: `default` (a neutral tint) or a categorical colour (a tinted fill
   * with dark text).
   * @attr color
   */
  declare color: TokenColor;

  #text = '';

  constructor() {
    super();
    this.removable = false;
    this.disabled = false;
    this.removeLabel = 'Remove {label}';
    this.size = 'md';
    this.color = 'default';
    this.clickable = false;
  }

  /** The token text. */
  get label(): string {
    return isServer ? '' : (this.textContent ?? '').replace(/\s+/g, ' ').trim();
  }

  #observer: MutationObserver | undefined;

  override connectedCallback(): void {
    super.connectedCallback();
    // slotchange does not fire when only the text of a slotted node changes.
    this.#observer ??= new MutationObserver(this.#onSlotChange);
    this.#observer.observe(this, { childList: true, characterData: true, subtree: true });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
  }

  #onSlotChange = (): void => {
    const text = this.label;
    if (text === this.#text) return;
    this.#text = text;
    this.requestUpdate();
  };

  #onRemove = (): void => {
    if (this.disabled) return;
    this.emit<TokenRemoveDetail>('und-remove', { value: this.value ?? this.label });
  };

  protected override render(): TemplateResult {
    const content = html`<slot name="icon"></slot
      ><span part="label" class="label"><slot @slotchange=${this.#onSlotChange}></slot></span
      ><slot name="end"></slot>`;
    return html`<span part="base" class="token" ?data-removable=${this.removable}
      >${
        this.clickable
          ? html`<button part="action" class="action" type="button" ?disabled=${this.disabled}>
              ${content}
            </button>`
          : content
      }${
        this.removable
          ? html`<button
              part="remove"
              class="remove"
              type="button"
              aria-label=${this.removeLabel.replace('{label}', this.#text || this.label)}
              ?disabled=${this.disabled}
              @click=${this.#onRemove}
            >
              ${strokeIcon(CLOSE_GLYPH)}
            </button>`
          : nothing
      }</span
    >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-token': UndToken;
  }
}
