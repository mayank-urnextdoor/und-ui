/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { setAria } from '../../internal/overlay.js';
import { isServer } from '../../utils/ssr-safe.js';
import { activateLink } from '../shared/activate-link.js';
import { SlotPresenceController } from '../shared/slot-presence.js';

/**
 * A row of an `und-nav-menu`: an optional icon, a label and an optional
 * description. With `href` it follows the link (http(s), mailto, tel and
 * relative URLs only; a modified click opens a new tab) and closes the menu;
 * without it, listen for `click`. A disabled item takes focus but does
 * nothing, so it stays discoverable.
 *
 * @summary An item of a navigation menu.
 * @tag und-nav-menu-item
 *
 * @slot - The label.
 * @slot description - Secondary text under the label.
 * @slot start - An icon before the label.
 *
 * @csspart label - Wraps the label.
 * @csspart description - Wraps the description.
 */
export class UndNavMenuItem extends UndElement {
  static override tagName = 'und-nav-menu-item';

  static override properties = {
    href: {},
    target: {},
    rel: {},
    disabled: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: var(--und-space-2, 0.5rem);
        padding-block: var(--_menu-pad-block, var(--und-space-2, 0.5rem));
        padding-inline: var(--_menu-pad-inline, var(--und-space-2, 0.5rem));
        border-radius: var(--und-radius-control, 6px);
        color: var(--und-fg-default, #1c2024);
        cursor: pointer;
        text-align: start;
        text-decoration: none;
        -webkit-tap-highlight-color: transparent;
      }

      :host([hidden]) {
        display: none;
      }

      :host(:focus) {
        background-color: var(--und-bg-subtle, #f1f2f5);
      }

      @media (hover: hover) {
        :host(:hover:not([disabled])) {
          background-color: var(--und-bg-subtle, #f1f2f5);
        }
      }

      /* The fill alone does not reach 3:1; the ring sits inside the row. */
      :host(:focus-visible) {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
      }

      :host([disabled]) {
        cursor: default;
        opacity: var(--und-disabled-opacity, 0.5);
      }

      .start {
        display: inline-flex;
        flex: none;
        color: var(--und-fg-muted, #60646c);
      }

      .start[hidden],
      .description[hidden] {
        display: none;
      }

      .content {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-inline-size: 0;
      }

      .label,
      .description {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .label {
        font-size: var(--und-text-body-md-size, 1rem);
        line-height: var(--und-text-body-md-lh, 1.5);
      }

      .description {
        color: var(--und-fg-muted, #60646c);
        font-size: var(--und-text-body-sm-size, 0.875rem);
        line-height: var(--und-text-body-sm-lh, 1.45);
      }

      @media (forced-colors: active) {
        :host(:focus) {
          background-color: Highlight;
          color: HighlightText;
        }

        .start,
        :host(:focus) .description {
          color: inherit;
        }
      }
    }
  `;

  /**
   * Follows this address when chosen. Only http(s), mailto, tel and relative
   * URLs are followed.
   * @attr href
   */
  declare href: string | undefined;

  /**
   * Link target. Any target other than `_self`, `_parent` or `_top` adds
   * `rel="noopener noreferrer"`.
   * @attr target
   */
  declare target: string | undefined;

  /**
   * Link relationship.
   * @attr rel
   */
  declare rel: string | undefined;

  /**
   * Disables the item. It takes focus but cannot be chosen.
   * @attr disabled
   */
  declare disabled: boolean;

  readonly #presence = new SlotPresenceController(this);

  constructor() {
    super();
    this.disabled = false;
    this.addEventListener('click', this.#onClick);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!isServer) {
      this.setAttribute('role', 'menuitem');
      this.tabIndex = -1;
      // A press that slides across rows must not start a link drag.
      this.draggable = false;
    }
  }

  protected override updated(): void {
    setAria(this, 'aria-disabled', this.disabled ? 'true' : null);
  }

  #onClick = (event: MouseEvent): void => {
    if (this.disabled) {
      event.stopImmediatePropagation();
      return;
    }
    if (this.href !== undefined) activateLink(this.href, this.target, this.rel, event);
    this.emit('und-nav-menu-choose', {});
  };

  protected override render(): TemplateResult {
    return html`<span class="start" ?hidden=${!this.#presence.has('start')}
        ><slot name="start" @slotchange=${this.#presence.onSlotChange}></slot></span
      ><span class="content"
        ><span part="label" class="label"><slot></slot></span
        ><span part="description" class="description" ?hidden=${!this.#presence.has('description')}
          ><slot name="description" @slotchange=${this.#presence.onSlotChange}></slot></span
      ></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-nav-menu-item': UndNavMenuItem;
  }
}
