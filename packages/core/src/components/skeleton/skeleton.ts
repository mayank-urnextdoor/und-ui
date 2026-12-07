/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

export type SkeletonShape = 'text' | 'circle' | 'rect';
export type SkeletonRadius = 'none' | '0' | '1' | '2' | '3' | '4' | 'rounded';
export type SkeletonEffect = 'pulse' | 'shimmer' | 'none';

/**
 * A placeholder that reserves the space of content that is still loading, so
 * nothing shifts when it arrives. Skeletons are hidden from assistive
 * technology: put `aria-busy="true"` and a visually hidden "Loading..." text
 * on the region that is loading. The fill fades in steps (or, with
 * `effect="shimmer"`, a highlight sweeps across); the animation stops under
 * reduced motion. Give a row of skeletons rising `index` values (0, 1, 2...)
 * so they fade in a wave.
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
 * @cssprop [--und-skeleton-highlight] - Shimmer highlight (`effect="shimmer"`).
 * @cssprop [--und-skeleton-radius] - Corner radius (rect, text; default 12px).
 * @cssprop [--und-skeleton-delay] - Delay before the fade starts (1000ms; `index` adds 100ms each).
 */
export class UndSkeleton extends UndElement {
  static override tagName = 'und-skeleton';

  static override properties = {
    shape: { reflect: true },
    lines: { type: Number, reflect: true },
    radius: { reflect: true },
    effect: { reflect: true },
    index: { type: Number },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
      }

      /* The host owns the size (a width or height set on it wins); the bone fills it. */
      :host([shape='rect']) {
        inline-size: var(--und-skeleton-width, 100%);
        block-size: var(--und-skeleton-height, 6rem);
      }

      :host([shape='circle']) {
        display: inline-block;
        inline-size: var(--und-skeleton-width, 2.5rem);
        block-size: var(--und-skeleton-height, 2.5rem);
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
        --_base: var(--und-skeleton-color, var(--und-bg-skeleton, #d4d4d4));
        --_shine: var(--und-skeleton-highlight, var(--und-bg-surface, #fff));

        display: block;
        block-size: 1em;
        margin-block: calc((1lh - 1em) / 2);
        border-radius: var(--und-skeleton-radius, var(--und-radius-xl, 12px));
        background-color: var(--_base);
        opacity: 0.25;
        animation: und-skeleton-fade var(--und-duration-medium-max, 550ms) steps(10, jump-end)
          calc(var(--und-skeleton-delay, 1000ms) + 100ms * var(--_index, 0)) infinite alternate;
      }

      .bone:last-child:not(:first-child) {
        inline-size: 60%;
      }

      :host([shape='rect']) .skeleton,
      :host([shape='circle']) .skeleton {
        block-size: 100%;
      }

      :host([shape='rect']) .bone,
      :host([shape='circle']) .bone {
        flex: 1 1 auto;
        inline-size: 100%;
        block-size: auto;
        margin-block: 0;
      }

      :host([shape='circle']) .bone {
        border-radius: var(--und-radius-full, 9999px);
      }

      :host([radius='none']) .bone,
      :host([radius='0']) .bone {
        border-radius: 0;
      }

      :host([radius='1']) .bone {
        border-radius: var(--und-radius-sm, 4px);
      }

      :host([radius='2']) .bone {
        border-radius: var(--und-radius-lg, 8px);
      }

      :host([radius='rounded']) .bone {
        border-radius: var(--und-radius-full, 9999px);
      }

      :host([effect='shimmer']) .bone {
        background: linear-gradient(90deg, var(--_base) 30%, var(--_shine) 50%, var(--_base) 70%) 0
          0 / 300% 100% var(--_base);
        opacity: 0.5;
        animation: und-skeleton-shimmer 1.6s linear infinite;
      }

      :host([effect='shimmer']:dir(rtl)) .bone {
        animation-direction: reverse;
      }

      :host([effect='none']) .bone {
        animation: none;
      }

      @keyframes und-skeleton-fade {
        from {
          opacity: 0.25;
        }

        to {
          opacity: 1;
        }
      }

      @keyframes und-skeleton-shimmer {
        from {
          background-position: 100% 0;
        }

        to {
          background-position: 0 0;
        }
      }

      @media (prefers-contrast: more) {
        .bone {
          --_base: color-mix(
            in srgb,
            var(--und-skeleton-color, var(--und-bg-skeleton, #d4d4d4)),
            var(--und-fg-default, #0a1317) 30%
          );
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .bone {
          animation: none;
        }

        :host([effect='shimmer']) .bone {
          background: var(--_base);
        }
      }

      @media (forced-colors: active) {
        .bone {
          border: 1px solid GrayText;
          background: GrayText;
          opacity: 1;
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

  /**
   * Corner radius: `none`/`0` square, `1` 4px, `2` 8px, `3`/`4` 12px
   * (the default), `rounded` a pill. A circle stays round.
   * @attr radius
   */
  declare radius: SkeletonRadius | undefined;

  /**
   * Animation: `pulse` (a stepped fade), `shimmer` (a moving highlight) or
   * `none`.
   * @attr effect
   */
  declare effect: SkeletonEffect;

  /**
   * Position in a group of skeletons; each step delays the fade by 100ms so
   * the group fades in a wave.
   * @attr index
   */
  declare index: number;

  constructor() {
    super();
    this.shape = 'text';
    this.lines = 1;
    this.effect = 'pulse';
    this.index = 0;
  }

  /** Stagger through the CSSOM (no style attribute, so a strict CSP is fine). */
  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    const start = Number.isFinite(this.index) ? Math.max(0, Math.floor(this.index)) : 0;
    this.renderRoot.querySelectorAll<HTMLElement>('.bone').forEach((bone, line) => {
      bone.style.setProperty('--_index', String(start + line));
    });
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
