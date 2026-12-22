/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { safeImageSrc } from '../../utils/safe-url.js';

export type ThumbnailFit = 'cover' | 'contain';
export type ThumbnailShowRemoveOn = 'hover' | 'always';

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

const PLACEHOLDER = svg`<path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2M8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-5.5z"/>`;

/**
 * An image in a box with a fixed aspect ratio (so the page does not jump
 * while it loads) and a fallback when there is no `src` or it fails. The
 * source goes through the URL allowlist (`http(s)`, `blob:`, `data:image/`
 * and relative URLs). `alt` is required: use `alt=""` only when a caption
 * next to the image already says what it shows. The fallback slot (or a
 * default picture icon) takes the image's place and keeps its name.
 *
 * For attachments, `removable` adds an overlaid remove button (shown on hover
 * and keyboard focus, or always with `show-remove-on="always"`; always shown
 * on touch screens) that fires `und-remove`, and `busy` shows an upload
 * spinner over the image (or a shimmer while there is no image yet).
 *
 * @summary An image with an aspect ratio and a fallback.
 * @tag und-thumbnail
 *
 * @slot fallback - Shown when the image is missing or fails (default: a picture icon).
 *
 * @csspart base - The box.
 * @csspart image - The `img` element.
 * @csspart fallback - Wrapper of the fallback.
 * @csspart remove - The remove button (with `removable`).
 * @csspart busy - The upload scrim and spinner (with `busy` and an image).
 *
 * @cssprop [--und-thumbnail-width] - Inline size of the box.
 * @cssprop [--und-thumbnail-radius] - Corner radius.
 * @cssprop [--und-thumbnail-bg] - Background behind the image and the fallback.
 * @cssprop [--und-thumbnail-scrim] - Scrim behind the remove button and the upload spinner.
 * @cssprop [--und-thumbnail-on-scrim] - Icon colour on the scrim.
 *
 * @fires {CustomEvent<undefined>} und-load - The image loaded.
 * @fires {CustomEvent<undefined>} und-error - The image failed; the fallback is shown.
 * @fires {CustomEvent<undefined>} und-remove - The remove button was pressed (remove the thumbnail yourself).
 */
export class UndThumbnail extends UndElement {
  static override tagName = 'und-thumbnail';

  static override properties = {
    src: {},
    alt: {},
    label: {},
    ratio: {},
    fit: { reflect: true },
    loading: {},
    busy: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    removable: { type: Boolean, reflect: true },
    showRemoveOn: { reflect: true, attribute: 'show-remove-on' },
    removeLabel: { attribute: 'remove-label' },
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

      :host([disabled]) {
        opacity: var(--und-disabled-opacity, 0.5);
      }

      .base {
        position: relative;
        isolation: isolate;
        display: grid;
        place-items: center;
        box-sizing: border-box;
        inline-size: 100%;
        aspect-ratio: var(--_ratio, 1 / 1);
        overflow: hidden;
        border-radius: var(--und-thumbnail-radius, var(--und-radius-element, 0.625rem));
        background-color: var(--und-thumbnail-bg, var(--und-bg-muted, #0000000f));
        color: var(--und-icon-muted, #6a6a6a);
      }

      /* A hairline inside the edge, so a light image keeps its shape. */
      .has-image::after {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 1;
        border-radius: inherit;
        box-shadow: inset 0 0 0 1px var(--und-border-subtle, #05365919);
        pointer-events: none;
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
        font-size: 1.5rem;
      }

      .fallback svg {
        inline-size: 1em;
        block-size: 1em;
      }

      .skeleton {
        background-color: var(--und-skeleton-color, var(--und-bg-skeleton, #d4d4d4));
        background-image: linear-gradient(
          90deg,
          transparent 0%,
          color-mix(in srgb, var(--und-bg-surface, #fff) 50%, transparent) 50%,
          transparent 100%
        );
        background-size: 200% 100%;
        animation: und-thumbnail-shimmer 1.5s linear infinite;
      }

      @keyframes und-thumbnail-shimmer {
        from {
          background-position: 100% 0;
        }

        to {
          background-position: -100% 0;
        }
      }

      .busy {
        position: absolute;
        inset: 0;
        z-index: 2;
        display: grid;
        place-items: center;
        border-radius: inherit;
        background-color: var(--und-thumbnail-scrim, var(--und-bg-overlay, #01122866));
      }

      .spinner {
        box-sizing: border-box;
        inline-size: 1rem;
        block-size: 1rem;
        border: 2px solid color-mix(in srgb, var(--und-thumbnail-on-scrim, #fff) 30%, transparent);
        border-block-start-color: var(--und-thumbnail-on-scrim, #fff);
        border-radius: 50%;
        animation: und-thumbnail-spin 0.8s linear infinite;
      }

      @keyframes und-thumbnail-spin {
        to {
          transform: rotate(1turn);
        }
      }

      .remove {
        position: absolute;
        inset-block-start: var(--und-space-1, 0.25rem);
        inset-inline-end: var(--und-space-1, 0.25rem);
        z-index: 3;
        display: grid;
        place-items: center;
        box-sizing: border-box;
        inline-size: 20px;
        block-size: 20px;
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: calc(var(--und-radius-lg, 8px) - var(--und-space-1, 0.25rem));
        background-color: var(--und-thumbnail-scrim, var(--und-bg-overlay, #01122866));
        color: var(--und-thumbnail-on-scrim, #fff);
        cursor: pointer;
        transition: opacity var(--und-duration-fast, 175ms)
          var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
      }

      /* A larger hit area than the 20px glyph box. */
      .remove::after {
        content: '';
        position: absolute;
        inset: -2px;
      }

      .remove svg {
        inline-size: 0.75rem;
        block-size: 0.75rem;
      }

      .remove:focus-visible {
        outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #0064e0);
        outline-offset: var(--und-focus-offset, 3px);
      }

      .remove[aria-disabled='true'] {
        cursor: default;
      }

      :host(:not([show-remove-on='always'])) .remove {
        opacity: 0;
      }

      :host(:not([show-remove-on='always'])) .base:is(:hover, :focus-within) .remove {
        opacity: 1;
      }

      @media (pointer: coarse) {
        :host(:not([show-remove-on='always'])) .remove {
          opacity: 1;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .remove {
          transition: none;
        }

        .skeleton {
          animation: none;
        }

        .spinner {
          animation-duration: 2.4s;
        }
      }

      @media (forced-colors: active) {
        .base {
          border: 1px solid CanvasText;
        }

        .fallback {
          color: CanvasText;
        }

        .remove {
          border: 1px solid ButtonText;
          background-color: ButtonFace;
          color: ButtonText;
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
   * Accessible name when there is no `alt` (a placeholder or file chip, for
   * example the file name). Shown to assistive technology only.
   * @attr label
   */
  declare label: string | undefined;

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

  /**
   * Shows that the image is uploading or loading: a spinner over the image,
   * or a shimmer while there is no image. Sets `aria-busy` on the host.
   * @attr busy
   */
  declare busy: boolean;

  /**
   * Dims the thumbnail and makes the remove button inert.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Adds an overlaid remove button that fires `und-remove`.
   * @attr removable
   */
  declare removable: boolean;

  /**
   * When the remove button shows: `hover` (on hover and keyboard focus, and
   * always on touch screens) or `always`.
   * @attr show-remove-on
   */
  declare showRemoveOn: ThumbnailShowRemoveOn;

  /**
   * Accessible name of the remove button (localise it, and name the file,
   * for example "Remove beach.jpg").
   * @attr remove-label
   */
  declare removeLabel: string;

  #failed = false;

  constructor() {
    super();
    this.fit = 'cover';
    this.loading = 'lazy';
    this.busy = false;
    this.disabled = false;
    this.removable = false;
    this.showRemoveOn = 'hover';
    this.removeLabel = 'Remove';
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    // A new source gets a fresh chance to load.
    if (changed.has('src')) this.#failed = false;
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('busy')) {
      if (this.busy) this.setAttribute('aria-busy', 'true');
      else if (changed.get('busy')) this.removeAttribute('aria-busy');
    }
    if (!changed.has('ratio')) return;
    const base = this.renderRoot.querySelector<HTMLElement>('.base');
    const ratio = toAspectRatio(this.ratio);
    // CSSOM write: a style attribute binding would fail under a strict CSP.
    if (ratio) base?.style.setProperty('--_ratio', ratio);
    else base?.style.removeProperty('--_ratio');
  }

  protected override firstUpdated(): void {
    if (this.alt === undefined && this.label === undefined) {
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

  #onRemove = (event: Event): void => {
    event.stopPropagation();
    if (this.disabled) return;
    this.emit('und-remove');
  };

  #onRemoveKey = (event: KeyboardEvent): void => {
    // An inert (disabled) button keeps focus but does not activate.
    if (this.disabled && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
  };

  #renderRemove(): TemplateResult | typeof nothing {
    if (!this.removable) return nothing;
    return html`<button
      part="remove"
      class="remove"
      type="button"
      aria-label=${this.removeLabel}
      aria-disabled=${this.disabled ? 'true' : nothing}
      @click=${this.#onRemove}
      @keydown=${this.#onRemoveKey}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    </button>`;
  }

  protected override render(): TemplateResult {
    const src = safeImageSrc(this.src);
    const showImage = Boolean(src) && !this.#failed;
    const skeleton = this.busy && !showImage;
    const name = this.alt ?? this.label ?? '';
    return html`<div part="base" class="base ${showImage ? 'has-image' : ''}">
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
              class="fallback ${skeleton ? 'skeleton' : ''}"
              role=${name ? 'img' : nothing}
              aria-label=${name || nothing}
            >
              ${
                skeleton
                  ? nothing
                  : html`<slot name="fallback"
                      ><svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        focusable="false"
                      >
                        ${PLACEHOLDER}
                      </svg></slot
                    >`
              }
            </div>`
      }
      ${
        this.busy && showImage
          ? html`<div part="busy" class="busy"><span class="spinner"></span></div>`
          : nothing
      }
      ${this.#renderRemove()}
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-thumbnail': UndThumbnail;
  }
}
