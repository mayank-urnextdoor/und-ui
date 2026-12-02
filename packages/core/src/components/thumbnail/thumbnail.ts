import { css, html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { safeImageSrc } from '../../utils/safe-url.js';

export type ThumbnailFit = 'cover' | 'contain';

/** `16/9`, `16:9`, `1.5`: two positive numbers or one. */
const RATIO = /^(\d+(?:\.\d+)?)\s*(?:[/:]\s*(\d+(?:\.\d+)?))?$/;

/** The CSS `aspect-ratio` for a `ratio` value, or `undefined` when it is junk. */
export function toAspectRatio(value: string | undefined): string | undefined {
  const match = RATIO.exec((value ?? '').trim());
  if (!match) return undefined;
  const w = Number(match[1]);
  const h = Number(match[2] ?? 1);
  return w > 0 && h > 0 ? `${w} / ${h}` : undefined;
}

const PLACEHOLDER = svg`<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m21 16-5-5-9 9"/>`;

/**
 * An image in a box with a fixed aspect ratio (so the page does not jump
 * while it loads) and a fallback when there is no `src` or it fails. The
 * source goes through the URL allowlist (`http(s)`, `blob:`, `data:image/`
 * and relative URLs). `alt` is required: use `alt=""` only when a caption
 * next to the image already says what it shows. The fallback slot (or a
 * default picture icon) takes the image's place and keeps its name.
 *
 * @summary An image with an aspect ratio and a fallback.
 * @tag und-thumbnail
 *
 * @slot fallback - Shown when the image is missing or fails (default: a picture icon).
 *
 * @csspart base - The box.
 * @csspart image - The `img` element.
 * @csspart fallback - Wrapper of the fallback.
 *
 * @cssprop [--und-thumbnail-width] - Inline size of the box.
 * @cssprop [--und-thumbnail-radius] - Corner radius.
 * @cssprop [--und-thumbnail-bg] - Background behind the image and the fallback.
 *
 * @fires {CustomEvent<undefined>} und-load - The image loaded.
 * @fires {CustomEvent<undefined>} und-error - The image failed; the fallback is shown.
 */
export class UndThumbnail extends UndElement {
  static override tagName = 'und-thumbnail';

  static override properties = {
    src: {},
    alt: {},
    ratio: {},
    fit: { reflect: true },
    loading: {},
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
        inline-size: var(--und-thumbnail-width, 100%);
        max-inline-size: 100%;
      }

      :host([hidden]) {
        display: none;
      }

      .base {
        position: relative;
        display: grid;
        place-items: center;
        box-sizing: border-box;
        inline-size: 100%;
        aspect-ratio: var(--_ratio, 1 / 1);
        overflow: hidden;
        border-radius: var(--und-thumbnail-radius, var(--und-radius-md, 0.5rem));
        background-color: var(--und-thumbnail-bg, var(--und-bg-muted, #f1f2f6));
        color: var(--und-fg-subtle, #62646e);
      }

      .image {
        grid-area: 1 / 1;
        inline-size: 100%;
        block-size: 100%;
        object-fit: cover;
      }

      :host([fit='contain']) .image {
        object-fit: contain;
      }

      .fallback {
        grid-area: 1 / 1;
        display: grid;
        place-items: center;
        inline-size: 100%;
        block-size: 100%;
        font-size: 2rem;
      }

      .fallback svg {
        inline-size: 1em;
        block-size: 1em;
      }

      @media (forced-colors: active) {
        .base {
          border: 1px solid CanvasText;
        }

        .fallback {
          color: CanvasText;
        }
      }
    }
  `;

  /**
   * Image URL. Only http(s), blob, `data:image/...` and relative URLs load.
   * @attr src
   */
  declare src: string | undefined;

  /**
   * Text alternative. Required; `""` marks the image decorative.
   * @attr alt
   */
  declare alt: string | undefined;

  /**
   * Aspect ratio as `16/9`, `4:3` or a number (width over height). Default 1.
   * @attr ratio
   */
  declare ratio: string | undefined;

  /**
   * How the image fills the box.
   * @attr fit
   */
  declare fit: ThumbnailFit;

  /**
   * Image loading strategy.
   * @attr loading
   */
  declare loading: 'lazy' | 'eager';

  #failed = false;

  constructor() {
    super();
    this.fit = 'cover';
    this.loading = 'lazy';
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    // A new source gets a fresh chance to load.
    if (changed.has('src')) this.#failed = false;
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (!changed.has('ratio')) return;
    const base = this.renderRoot.querySelector<HTMLElement>('.base');
    const ratio = toAspectRatio(this.ratio);
    // CSSOM write: a style attribute binding would fail under a strict CSP.
    if (ratio) base?.style.setProperty('--_ratio', ratio);
    else base?.style.removeProperty('--_ratio');
  }

  protected override firstUpdated(): void {
    if (this.alt === undefined) {
      warnOnce('thumbnail-alt', '<und-thumbnail> needs `alt` (use alt="" for a decorative image).');
    }
  }

  #onLoad = (): void => {
    this.emit('und-load');
  };

  #onError = (): void => {
    this.#failed = true;
    this.requestUpdate();
    this.emit('und-error');
  };

  protected override render(): TemplateResult {
    const src = safeImageSrc(this.src);
    const showImage = Boolean(src) && !this.#failed;
    const name = this.alt ?? '';
    return html`<div part="base" class="base">
      ${
        showImage
          ? html`<img
              part="image"
              class="image"
              src=${ifDefined(src)}
              alt=${name}
              loading=${this.loading}
              decoding="async"
              @load=${this.#onLoad}
              @error=${this.#onError}
            />`
          : html`<div
              part="fallback"
              class="fallback"
              role=${name ? 'img' : nothing}
              aria-label=${name || nothing}
            >
              <slot name="fallback"
                ><svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  ${PLACEHOLDER}
                </svg></slot
              >
            </div>`
      }
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-thumbnail': UndThumbnail;
  }
}
