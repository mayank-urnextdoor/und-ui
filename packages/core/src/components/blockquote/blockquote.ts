/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type TemplateResult } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { UndElement } from '../../base/UndElement.js';
import { safeHref } from '../../utils/safe-url.js';
import { indicLineHeight } from '../shared/indic.js';

/**
 * A quotation with an optional source. The quote is a real `blockquote`
 * (its `cite` is the URL of the source, checked like any link), and the
 * attribution in the `caption` slot is a `figcaption` of the surrounding
 * `figure`, so assistive technology reads the quote and its author together.
 *
 * @summary A quotation with an optional attribution.
 * @tag und-blockquote
 *
 * @slot - The quoted text.
 * @slot caption - The attribution (author, title of the work).
 *
 * @csspart base - The `figure` wrapper.
 * @csspart quote - The `blockquote` element.
 * @csspart caption - The `figcaption` element.
 *
 * @cssprop [--und-blockquote-accent] - Color of the inline-start rule.
 * @cssprop [--und-blockquote-accent-width] - Width of the inline-start rule (default 4px).
 * @cssprop [--und-blockquote-fg] - Text color of the quote and caption.
 */
export class UndBlockquote extends UndElement {
  static override tagName = 'und-blockquote';

  static override properties = {
    cite: {},
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
      }

      :host([hidden]) {
        display: none;
      }

      .figure {
        margin: 0;
        padding-inline-start: var(--und-space-4, 1rem);
        border-inline-start: var(--und-blockquote-accent-width, 4px) solid
          var(--und-blockquote-accent, var(--und-border-default, #ccd3db));
        color: var(--und-blockquote-fg, var(--und-fg-muted, #445564));
        overflow-wrap: break-word;
      }

      .quote {
        --_lh-indic: var(--und-text-body-md-lh-indic, 1.75);

        margin: 0;
        font-size: inherit;
        line-height: inherit;
      }

      ${indicLineHeight('.quote')}

      .caption {
        margin-block-start: var(--und-space-2, 0.5rem);
        font-size: var(--und-text-caption-size, 0.75rem);
        font-style: normal;
        line-height: 1.6667;
      }

      .caption.empty {
        display: none;
      }

      @media (forced-colors: active) {
        .figure {
          border-inline-start-color: CanvasText;
        }
      }
    }
  `;

  /**
   * URL of the source, set on the `blockquote`. Only http(s), mailto, tel and
   * relative URLs are used; anything else is dropped.
   * @attr cite
   */
  declare cite: string | undefined;

  #hasCaption = false;

  #onCaption = (event: Event): void => {
    this.#hasCaption = (event.target as HTMLSlotElement).assignedNodes().length > 0;
    this.requestUpdate();
  };

  protected override render(): TemplateResult {
    return html`<figure part="base" class="figure">
      <blockquote part="quote" class="quote" cite=${ifDefined(safeHref(this.cite))}>
        <slot></slot>
      </blockquote>
      <figcaption part="caption" class="caption ${this.#hasCaption ? '' : 'empty'}">
        <slot name="caption" @slotchange=${this.#onCaption}></slot>
      </figcaption>
    </figure>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-blockquote': UndBlockquote;
  }
}
