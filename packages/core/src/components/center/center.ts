import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

export type CenterMax = 'prose' | 'content' | 'wide' | 'none';

/**
 * Centers a column of content horizontally with a readable maximum width
 * and side gutters. Pure layout: no role, no semantics.
 *
 * @summary Centers content with a maximum width and gutters.
 * @tag und-center
 *
 * @slot - The content to center.
 *
 * @cssprop [--und-center-max] - Maximum inline size (overrides `max`).
 * @cssprop [--und-center-gutter] - Inline padding on each side.
 */
export class UndCenter extends UndElement {
  static override tagName = 'und-center';

  static override properties = {
    max: { reflect: true },
    intrinsic: { type: Boolean, reflect: true },
    text: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
        box-sizing: border-box;
        inline-size: 100%;
        max-inline-size: var(--und-center-max, var(--und-container-content, 75rem));
        margin-inline: auto;
        padding-inline: var(--und-center-gutter, var(--und-space-4, 1rem));
      }

      :host([hidden]) {
        display: none;
      }

      :host([max='prose']) {
        max-inline-size: var(--und-center-max, var(--und-container-prose, 68ch));
      }

      :host([max='wide']) {
        max-inline-size: var(--und-center-max, var(--und-container-wide, 90rem));
      }

      :host([max='none']) {
        max-inline-size: var(--und-center-max, none);
      }

      :host([intrinsic]) {
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      :host([text]) {
        text-align: center;
      }
    }
  `;

  /**
   * Maximum width: `content` (default), `prose`, `wide`, or `none`.
   * @attr max
   */
  declare max: CenterMax | undefined;

  /**
   * Centers each child by its own width instead of stretching it.
   * @attr intrinsic
   */
  declare intrinsic: boolean;

  /**
   * Centers the text too.
   * @attr text
   */
  declare text: boolean;

  constructor() {
    super();
    this.intrinsic = false;
    this.text = false;
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}
