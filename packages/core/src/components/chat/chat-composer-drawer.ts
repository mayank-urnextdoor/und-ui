/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

/**
 * A muted panel tucked behind the top edge of `und-chat-composer` (put it in
 * the composer's `drawer` slot): attachments, a question for the user, a
 * suggestion. With `count` it gets a handle that collapses it to a summary
 * ("3 Attachments").
 *
 * @summary Collapsible panel tucked behind the top of a chat composer.
 * @tag und-chat-composer-drawer
 *
 * @slot - The drawer content (tokens, thumbnails, a list).
 * @slot summary - Replaces the collapsed summary (count badge and label).
 *
 * @fires {CustomEvent<{ collapsed: boolean }>} und-toggle - The drawer was collapsed or expanded.
 *
 * @csspart toggle - The handle row.
 * @csspart content - The content.
 */
export class UndChatComposerDrawer extends UndElement {
  static override tagName = 'und-chat-composer-drawer';

  static override properties = {
    count: { type: Number, reflect: true },
    label: {},
    collapsed: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_r: var(--_und-chat-composer-radius, var(--und-radius-chat, 28px));

        position: relative;
        z-index: 1;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        margin-block-end: calc(var(--_r) * -1);
        padding: var(--und-space-3, 0.75rem) var(--und-space-4, 1rem)
          calc(var(--und-space-3, 0.75rem) + var(--_r));
        border-start-start-radius: var(--_r);
        border-start-end-radius: var(--_r);
        background-color: var(--und-bg-surface, #fff);
        background-image: linear-gradient(
          var(--und-bg-subtle, rgb(0 0 0 / 6%)),
          var(--und-bg-subtle, rgb(0 0 0 / 6%))
        );
        color: var(--und-fg-default, #000);
        font-size: var(--und-type-body-size, 0.875rem);
        line-height: var(--und-type-body-leading, 1.25rem);
      }

      :host([hidden]) {
        display: none;
      }

      .toggle {
        display: grid;
        grid-template-columns: 1fr;
        align-items: center;
        block-size: var(--und-space-5, 1.25rem);
        margin-inline: calc(var(--und-space-4, 1rem) * -1);
        padding-inline: var(--und-space-4, 1rem);
        cursor: pointer;
        outline: none;
        user-select: none;
      }

      .toggle:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: calc(var(--und-focus-ring-width, 2px) * -1);
      }

      .summary,
      .handle {
        grid-row: 1;
        grid-column: 1;
      }

      .summary {
        display: inline-flex;
        gap: var(--und-space-2, 0.5rem);
        align-items: center;
        justify-self: start;
        block-size: var(--und-space-5, 1.25rem);
        pointer-events: none;
      }

      .count {
        display: inline-flex;
        align-items: center;
        block-size: 20px;
        padding-inline: var(--und-space-2, 0.5rem);
        border-radius: var(--und-radius-full, 9999px);
        background: var(--und-bg-muted-hover, rgb(0 0 0 / 11%));
        font-size: var(--und-type-supporting-size, 0.75rem);
        font-weight: var(--und-font-weight-medium, 500);
      }

      .label {
        color: var(--und-fg-muted, #474747);
      }

      .handle {
        align-self: start;
        justify-self: center;
        inline-size: var(--und-space-5, 1.25rem);
        block-size: 2px;
        border-radius: var(--und-radius-full, 9999px);
        background: var(--und-fg-muted, #474747);
      }

      @media (hover: hover) {
        .toggle:hover .label {
          color: var(--und-fg-default, #000);
        }

        .toggle:hover .handle {
          background: var(--und-fg-default, #000);
        }
      }

      :host(:not([collapsed])) .summary,
      :host([collapsed]) .handle {
        opacity: 0;
      }

      .grid {
        display: grid;
        grid-template-rows: 1fr;
      }

      :host([collapsed]) .grid {
        grid-template-rows: 0fr;
      }

      .content {
        display: flex;
        flex-wrap: wrap;
        gap: var(--und-space-1, 0.25rem);
        align-items: flex-start;
        min-block-size: 0;
      }

      :host([collapsed]) .content {
        opacity: 0;
      }

      @media (prefers-reduced-motion: no-preference) {
        .grid {
          transition: grid-template-rows var(--und-duration-medium, 250ms) ease;
        }

        .summary,
        .handle,
        .content {
          transition: opacity var(--und-duration-fast, 175ms) ease;
        }
      }

      @media (forced-colors: active) {
        :host {
          border: 1px solid CanvasText;
        }

        .handle {
          background: CanvasText;
        }
      }
    }
  `;

  /**
   * Number of items; makes the drawer collapsible and shows in the summary.
   * @attr count
   */
  declare count: number | undefined;

  /**
   * What the items are ("Attachments"), for the summary and the handle's name.
   * @attr label
   */
  declare label: string;

  /**
   * The drawer is collapsed to its summary.
   * @attr collapsed
   */
  declare collapsed: boolean;

  constructor() {
    super();
    this.label = 'Attachments';
    this.collapsed = false;
  }

  #toggle = (): void => {
    this.collapsed = !this.collapsed;
    this.emit('und-toggle', { collapsed: this.collapsed });
  };

  #onKey = (event: KeyboardEvent): void => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    this.#toggle();
  };

  protected override render(): TemplateResult {
    const collapsible = this.count != null;
    const collapsed = collapsible && this.collapsed;
    return html`${
        collapsible
          ? html`<div
              class="toggle"
              part="toggle"
              role="button"
              tabindex="0"
              aria-expanded=${collapsed ? 'false' : 'true'}
              aria-controls="content"
              aria-label=${`${collapsed ? 'Expand' : 'Collapse'} ${this.label}`}
              @click=${this.#toggle}
              @keydown=${this.#onKey}
            >
              <div class="summary" aria-hidden="true">
                <slot name="summary"
                  ><span class="count">${this.count}</span
                  ><span class="label">${this.label}</span></slot
                >
              </div>
              <div class="handle"></div>
            </div>`
          : nothing
      }
      <div id="content" class="grid" ?inert=${collapsed}>
        <div class="content" part="content"><slot></slot></div>
      </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-composer-drawer': UndChatComposerDrawer;
  }
}
