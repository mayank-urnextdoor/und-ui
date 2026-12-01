import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

export type SkeletonShape = 'text' | 'circle' | 'rect';

/**
 * A placeholder that reserves the space of content that is still loading, so
 * nothing shifts when it arrives. Skeletons are hidden from assistive
 * technology: put `aria-busy="true"` and a visually hidden "Loading..." text
 * on the region that is loading. The shimmer stops under reduced motion.
 *
 * Size it like the final content: `text` takes the font's line height, and
 * `circle` / `rect` take `--und-skeleton-width` and `--und-skeleton-height`.
 *
 * @summary Placeholder shapes for loading content.
 * @tag und-skeleton
 *
 * @csspart base - The wrapper.
 * @csspart bone - Each placeholder shape (one per text line).
 *
 * @cssprop [--und-skeleton-width] - Inline size (rect, circle; text lines fill the width).
 * @cssprop [--und-skeleton-height] - Block size (rect, circle).
 * @cssprop [--und-skeleton-color] - Base fill.
 * @cssprop [--und-skeleton-highlight] - Shimmer highlight.
 * @cssprop [--und-skeleton-radius] - Corner radius (rect, text).
 */
export class UndSkeleton extends UndElement {
  static override tagName = 'und-skeleton';

  static override properties = {
    shape: { reflect: true },
    lines: { type: Number, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
      }

      :host([shape='circle']) {
        display: inline-block;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      .skeleton {
        display: flex;
        flex-direction: column;
      }

      .bone {
        --_base: var(--und-skeleton-color, var(--und-bg-muted, #f1f2f6));
        --_shine: var(--und-skeleton-highlight, var(--und-bg-subtle, #f9f9fb));

        display: block;
        block-size: 1em;
        margin-block: calc((1lh - 1em) / 2);
        border-radius: var(--und-skeleton-radius, var(--und-radius-sm, 4px));
        background: linear-gradient(90deg, var(--_base) 30%, var(--_shine) 50%, var(--_base) 70%) 0
          0 / 300% 100% var(--_base);
        animation: und-skeleton-shimmer var(--und-motion-shimmer, 1600ms) linear infinite;
      }

      .bone:last-child:not(:first-child) {
        inline-size: 60%;
      }

      :host(:dir(rtl)) .bone {
        animation-direction: reverse;
      }

      :host([shape='rect']) .bone,
      :host([shape='circle']) .bone {
        inline-size: var(--und-skeleton-width, 100%);
        block-size: var(--und-skeleton-height, 6rem);
        margin-block: 0;
      }

      :host([shape='circle']) .bone {
        inline-size: var(--und-skeleton-width, 2.5rem);
        block-size: var(--und-skeleton-height, 2.5rem);
        border-radius: 50%;
      }

      @keyframes und-skeleton-shimmer {
        from {
          background-position: 100% 0;
        }

        to {
          background-position: 0 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .bone {
          animation: none;
          background: var(--_base);
        }
      }

      @media (forced-colors: active) {
        .bone {
          border: 1px solid GrayText;
        }
      }
    }
  `;

  /**
   * Placeholder shape.
   * @attr shape
   */
  declare shape: SkeletonShape;

  /**
   * Number of text lines (`text` shape). The last of several lines is shorter.
   * @attr lines
   */
  declare lines: number;

  constructor() {
    super();
    this.shape = 'text';
    this.lines = 1;
  }

  protected override render(): TemplateResult {
    const count = this.shape === 'text' ? Math.max(1, Math.floor(this.lines) || 1) : 1;
    return html`<div part="base" class="skeleton" aria-hidden="true">
      ${Array.from({ length: count }, () => html`<span part="bone" class="bone"></span>`)}
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-skeleton': UndSkeleton;
  }
}
