import { html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import { tokenStyles } from './token.styles.js';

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
 *
 * @csspart base - The token box.
 * @csspart label - The text.
 * @csspart remove - The remove button.
 *
 * @cssprop [--und-token-bg] - Background color.
 * @cssprop [--und-token-fg] - Text color.
 * @cssprop [--und-token-border] - Border color.
 * @cssprop [--und-token-radius] - Corner radius.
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
  };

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

  #text = '';

  constructor() {
    super();
    this.removable = false;
    this.disabled = false;
    this.removeLabel = 'Remove {label}';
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
    return html`<span part="base" class="token" ?data-removable=${this.removable}
      ><span part="label" class="label"><slot @slotchange=${this.#onSlotChange}></slot></span>${
        this.removable
          ? html`<button
              part="remove"
              class="remove"
              type="button"
              aria-label=${this.removeLabel.replace('{label}', this.#text || this.label)}
              ?disabled=${this.disabled}
              @click=${this.#onRemove}
            ></button>`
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
