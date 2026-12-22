/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

/**
 * The "+N" circle at the end of an `und-avatar-group`, for people the group
 * does not show. It takes the group's size, shape and overlap. The default
 * text is `+{count}`; put your own text (such as "12+") or an icon inside to
 * replace it. With `interactive` it is a button (listen for `click`, for
 * example to open the full list); otherwise it is an image named by `label`.
 *
 * @summary The "+N" overflow counter of an avatar group.
 * @tag und-avatar-group-overflow
 *
 * @slot - Custom content in place of `+{count}`.
 *
 * @csspart base - The counter (a `<button>` with `interactive`).
 *
 * @cssprop [--und-avatar-group-overflow-bg] - Fill of the counter.
 * @cssprop [--und-avatar-group-overflow-fg] - Text color of the counter.
 */
export class UndAvatarGroupOverflow extends UndElement {
  static override tagName = 'und-avatar-group-overflow';

  static override properties = {
    count: { type: Number },
    label: {},
    interactive: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_size: var(--_und-avatar-group-size, var(--und-avatar-size-md, 36px));
        --_radius: var(--_und-avatar-group-radius, var(--und-radius-full, 9999px));
        --_ring: var(--und-avatar-ring, var(--und-bg-surface, #fff));

        display: inline-flex;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      .overflow {
        position: relative;
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: calc(var(--_size) + 4px);
        block-size: calc(var(--_size) + 4px);
        margin: 0;
        padding-block: 0;
        padding-inline: var(--und-space-2, 0.5rem);
        border: 2px solid var(--_ring);
        border-radius: var(--_radius);
        background-color: var(--_ring);
        background-image: linear-gradient(
          var(--und-avatar-group-overflow-bg, var(--und-bg-muted, #0000000f)),
          var(--und-avatar-group-overflow-bg, var(--und-bg-muted, #0000000f))
        );
        color: var(--und-avatar-group-overflow-fg, var(--und-fg-muted, #445564));
        font: inherit;
        font-family: var(--und-typeface-body, inherit);
        font-size: max(var(--und-text-caption-size, 0.75rem), calc(var(--_size) * 0.35));
        font-weight: var(--und-font-weight-medium, 500);
        line-height: var(--und-text-caption-lh, 1rem);
        white-space: nowrap;
        user-select: none;
        appearance: none;
      }

      button.overflow {
        cursor: pointer;
      }

      button.overflow:hover {
        background-image:
          linear-gradient(var(--und-bg-hover, #0000000d), var(--und-bg-hover, #0000000d)),
          linear-gradient(
            var(--und-avatar-group-overflow-bg, var(--und-bg-muted, #0000000f)),
            var(--und-avatar-group-overflow-bg, var(--und-bg-muted, #0000000f))
          );
      }

      button.overflow:active {
        background-image:
          linear-gradient(var(--und-bg-pressed, #0000001a), var(--und-bg-pressed, #0000001a)),
          linear-gradient(
            var(--und-avatar-group-overflow-bg, var(--und-bg-muted, #0000000f)),
            var(--und-avatar-group-overflow-bg, var(--und-bg-muted, #0000000f))
          );
      }

      button.overflow:focus-visible {
        outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #0064e0);
        outline-offset: var(--und-focus-offset, 1px);
      }

      ::slotted(*) {
        flex: none;
      }

      @media (forced-colors: active) {
        .overflow {
          border-color: CanvasText;
        }
      }
    }
  `;

  /**
   * Number of people the group does not show.
   * @attr count
   */
  declare count: number;

  /**
   * Accessible name; `{count}` is replaced by the count (default
   * `{count} more`). Localize it.
   * @attr label
   */
  declare label: string;

  /**
   * Renders the counter as a button (listen for `click`).
   * @attr interactive
   */
  declare interactive: boolean;

  constructor() {
    super();
    this.count = 0;
    this.label = '{count} more';
    this.interactive = false;
  }

  protected override render(): TemplateResult {
    const count = Math.max(0, Math.floor(Number(this.count) || 0));
    const formatted = new Intl.NumberFormat(this.lang || undefined).format(count);
    const name = this.label.replace('{count}', formatted);
    const content = html`<slot>+${formatted}</slot>`;
    return this.interactive
      ? html`<button part="base" class="overflow" type="button" aria-label=${name}>
          ${content}
        </button>`
      : html`<span part="base" class="overflow" role="img" aria-label=${name || nothing}
          >${content}</span
        >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-avatar-group-overflow': UndAvatarGroupOverflow;
  }
}
