/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

/** `default` is a centred muted line; `divider` draws rules on both sides (a date). */
export type ChatSystemMessageVariant = 'default' | 'divider';

/**
 * A notice in a conversation that nobody sent: someone joined, the topic
 * changed, a date separator (`variant="divider"`).
 *
 * @summary A centred system notice or date divider in a chat.
 * @tag und-chat-system-message
 *
 * @slot - The notice text.
 * @slot icon - An icon before the text (for example `und-icon`).
 *
 * @csspart base - The notice row.
 * @csspart icon - The icon wrapper.
 * @csspart line - Each rule of the divider variant.
 */
export class UndChatSystemMessage extends UndElement {
  static override tagName = 'und-chat-system-message';

  static override properties = {
    variant: { reflect: true },
    hasIcon: { state: true, attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
        color: var(--und-fg-muted, #4a5059);
        font-family: var(--und-typeface-body, inherit);
        font-size: var(--und-type-supporting-size, 0.75rem);
        font-weight: var(--und-font-weight-regular, 400);
        line-height: var(--und-type-supporting-leading, 1rem);
        text-align: center;
      }

      :host([hidden]) {
        display: none;
      }

      .base {
        display: flex;
        gap: var(--und-space-2, 0.5rem);
        align-items: center;
        justify-content: center;
        padding-block: var(--und-space-1, 0.25rem);
      }

      .content {
        display: inline-flex;
        gap: var(--und-space-1-5, 0.375rem);
        align-items: center;
      }

      .icon {
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
      }

      .icon.empty,
      .line {
        display: none;
      }

      ::slotted([slot='icon']) {
        font-size: var(--und-size-icon-md, 20px);
      }

      :host([variant='divider']) .base {
        gap: 0;
        padding-block: 0;
      }

      :host([variant='divider']) .content {
        flex-shrink: 0;
        padding-inline: var(--und-space-3, 0.75rem);
      }

      :host([variant='divider']) .line {
        display: block;
        flex: 1 1 0;
        block-size: var(--und-border-width, 1px);
        background: var(--und-border-subtle, #d4d6dd);
      }

      @media (forced-colors: active) {
        :host([variant='divider']) .line {
          background: CanvasText;
        }
      }
    }
  `;

  /**
   * `default` or `divider`.
   * @attr variant
   */
  declare variant: ChatSystemMessageVariant;

  declare private hasIcon: boolean;

  constructor() {
    super();
    this.variant = 'default';
    this.hasIcon = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'note');
  }

  #onIcon = (event: Event): void => {
    this.hasIcon = (event.target as HTMLSlotElement).assignedNodes().length > 0;
  };

  protected override render(): TemplateResult {
    return html`<div class="base" part="base">
      <span class="line" part="line"></span
      ><span class="content"
        ><span class="icon ${this.hasIcon ? '' : 'empty'}" part="icon" aria-hidden="true"
          ><slot name="icon" @slotchange=${this.#onIcon}></slot></span
        ><slot></slot></span
      ><span class="line" part="line"></span>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-system-message': UndChatSystemMessage;
  }
}
