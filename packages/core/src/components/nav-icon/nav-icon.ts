/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

/**
 * A circular accent badge around an icon, the logo mark of a navigation
 * heading (a top bar or side navigation title). Decorative by default: the
 * heading beside it carries the name. Give it `label` to expose the icon as an
 * image with that name.
 *
 * @summary A round accent-colored container for a navigation logo icon.
 * @tag und-nav-icon
 *
 * @slot - The icon (an `und-icon` or an inline SVG).
 *
 * @csspart base - The circle.
 *
 * @cssprop [--und-nav-icon-size] - Diameter of the circle.
 * @cssprop [--und-nav-icon-background] - Fill of the circle.
 * @cssprop [--und-nav-icon-color] - Color of the icon.
 */
export class UndNavIcon extends UndElement {
  static override tagName = 'und-nav-icon';

  static override properties = {
    label: {},
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: inline-flex;
        flex: none;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      .base {
        box-sizing: border-box;
        display: flex;
        flex: none;
        align-items: center;
        justify-content: center;
        inline-size: var(--und-nav-icon-size, 2rem);
        block-size: var(--und-nav-icon-size, 2rem);
        /* The mark stays a circle in every theme. */
        border-radius: 50%;
        background-color: var(--und-nav-icon-background, var(--und-accent-solid, #504bf2));
        color: var(--und-nav-icon-color, var(--und-fg-on-accent, #fff));
      }

      ::slotted(*) {
        flex: none;
        inline-size: var(--und-size-icon-md, 1.25rem);
        block-size: var(--und-size-icon-md, 1.25rem);
      }

      /* An icon without its own size draws at 20px with a 2px stroke, as
         Astryx's mark (an explicit size, such as a 16px logo, is kept). */
      ::slotted(und-icon:not([size])) {
        --und-icon-size: var(--und-size-icon-md, 1.25rem);
        --und-icon-stroke-width: 2;
      }

      @media (forced-colors: active) {
        .base {
          border: var(--und-border-width-thin, 1px) solid CanvasText;
          background-color: Canvas;
          color: CanvasText;
        }
      }
    }
  `;

  /**
   * Accessible name. Without it the icon is decorative and hidden from
   * assistive technology.
   * @attr label
   */
  declare label: string | undefined;

  protected override render(): TemplateResult {
    return html`<span
      part="base"
      class="base"
      role=${this.label ? 'img' : 'presentation'}
      aria-label=${this.label || nothing}
      aria-hidden=${this.label ? nothing : 'true'}
      ><slot></slot
    ></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-nav-icon': UndNavIcon;
  }
}
