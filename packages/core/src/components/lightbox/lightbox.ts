/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { warnOnce } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { isServer } from '../../utils/ssr-safe.js';
import { safeImageSrc } from '../../utils/safe-url.js';
import { UndDialog } from '../dialog/dialog.js';
import { dialogStyles } from '../dialog/dialog.styles.js';
import { lightboxStyles } from './lightbox.styles.js';

/** One image in the lightbox. */
export interface LightboxImage {
  /** Image URL (`http:`, `https:`, `blob:`, `data:image/...` or relative). */
  src: string;
  /** What the image shows. Required for any image that carries information. */
  alt: string;
  /** A caption shown under the image. */
  caption?: string;
}

/**
 * A modal image viewer on top of `und-dialog`: it fills the screen, traps
 * focus, locks scrolling and returns focus to what opened it. Previous and Next
 * buttons (and the Left and Right Arrow keys, mirrored in right-to-left pages)
 * move between images; Home and End jump to the first and last; Escape or the
 * close button closes it. Each image is announced with its position, and its
 * caption is shown below it.
 *
 * Declare images as `<img src alt data-caption>` children, or set `images`.
 * Image URLs are checked against the allowed schemes (never `javascript:`).
 * `zoomable` adds a button, and a click on the image, that toggles a 200%
 * view you can scroll with the keyboard.
 *
 * @summary A full-screen viewer for one or more images.
 * @tag und-lightbox
 *
 * @slot - `<img>` elements (with `alt` and optional `data-caption`) that declare the images.
 *
 * @csspart dialog - The native `<dialog>` element.
 * @csspart bar - The top bar with the counter and buttons.
 * @csspart counter - The "2 of 5" text.
 * @csspart previous - The Previous button.
 * @csspart next - The Next button.
 * @csspart zoom - The zoom button.
 * @csspart viewport - The scrollable area that holds the image.
 * @csspart image - The image.
 * @csspart caption - The caption.
 * @csspart close-button - The close button.
 *
 * @cssprop [--und-lightbox-bg] - Stage background (default transparent: the image floats over the dimmed page).
 * @cssprop [--und-lightbox-fg] - Text and icon colour of the controls and caption.
 * @cssprop [--und-lightbox-control-bg] - Backing of the counter and the round buttons.
 * @cssprop [--und-lightbox-caption-bg] - Backing of the caption band.
 * @cssprop [--und-lightbox-backdrop-filter] - Filter on the page behind (default `blur(2px)`).
 *
 * @cssstate open - The lightbox is open.
 *
 * @fires {CustomEvent<{ index: number }>} und-index-change - The shown image changed.
 * @fires {CustomEvent<{ open: boolean; reason: string }>} und-open-change - The user asked to open or close the lightbox. Cancelable.
 * @fires {CustomEvent<undefined>} und-after-open - The lightbox opened and its entry animation finished.
 * @fires {CustomEvent<undefined>} und-after-close - The lightbox closed and its exit animation finished.
 */
export class UndLightbox extends UndDialog {
  static override tagName = 'und-lightbox';
  static override styles = [dialogStyles, lightboxStyles];

  static override properties = {
    ...UndDialog.properties,
    images: { attribute: false },
    index: { type: Number, reflect: true },
    zoomable: { type: Boolean, reflect: true },
    zoomed: { type: Boolean, reflect: true },
    previousLabel: { attribute: 'previous-label' },
    nextLabel: { attribute: 'next-label' },
    zoomLabel: { attribute: 'zoom-label' },
    errorLabel: { attribute: 'error-label' },
    counterLabel: { attribute: false },
  };

  /** The images, instead of `<img>` children. */
  declare images: LightboxImage[] | undefined;

  /**
   * Index of the shown image.
   * @attr index
   */
  declare index: number;

  /**
   * Adds the zoom button and click-to-zoom.
   * @attr zoomable
   */
  declare zoomable: boolean;

  /**
   * Whether the image is shown at 200%.
   * @attr zoomed
   */
  declare zoomed: boolean;

  /**
   * Accessible name of the Previous button.
   * @attr previous-label
   */
  declare previousLabel: string;

  /**
   * Accessible name of the Next button.
   * @attr next-label
   */
  declare nextLabel: string;

  /**
   * Accessible name of the zoom button.
   * @attr zoom-label
   */
  declare zoomLabel: string;

  /**
   * Text shown when an image cannot be loaded.
   * @attr error-label
   */
  declare errorLabel: string;

  /** Builds the position text ("2 of 5"), shown and announced on every change. */
  declare counterLabel: (index: number, total: number) => string;

  #locale = new LocaleDirController(this);
  #declared: LightboxImage[] = [];
  #observer: MutationObserver | undefined;
  #failed = false;

  constructor() {
    super();
    this.size = 'full';
    this.label = 'Image viewer';
    this.noCloseButton = false;
    this.images = undefined;
    this.index = 0;
    this.zoomable = false;
    this.zoomed = false;
    this.previousLabel = 'Previous image';
    this.nextLabel = 'Next image';
    this.zoomLabel = 'Zoom';
    this.errorLabel = 'This image could not be loaded.';
    this.counterLabel = (index, total) => `${index} of ${total}`;
    this.#failed = false;
  }

  get #all(): LightboxImage[] {
    return this.images ?? this.#declared;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.#readDeclared();
    this.#observer = new MutationObserver(() => {
      this.#readDeclared();
      this.requestUpdate();
    });
    this.#observer.observe(this, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['src', 'alt', 'data-caption'],
    });
    this.addEventListener('keydown', this.#onKey);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
    this.removeEventListener('keydown', this.#onKey);
  }

  #readDeclared(): void {
    this.#declared = [...this.querySelectorAll('img')].map((img) => ({
      src: img.getAttribute('src') ?? '',
      alt: img.getAttribute('alt') ?? '',
      ...(img.dataset['caption'] ? { caption: img.dataset['caption'] } : {}),
    }));
  }

  /** Opens the lightbox on the image at `index`. */
  showImage(index: number): void {
    this.index = index;
    this.open = true;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    super.willUpdate(changed);
    const last = Math.max(this.#all.length - 1, 0);
    const clamped = Math.min(Math.max(Math.trunc(this.index) || 0, 0), last);
    if (clamped !== this.index) this.index = clamped;
    if (changed.has('index') || changed.has('images')) this.#failed = false;
    if (changed.has('open') && !this.open) this.zoomed = false;
    if (changed.has('index')) this.zoomed = false;
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    if (changed.has('index') && changed.get('index') !== undefined) {
      this.emit('und-index-change', { index: this.index });
    }
    const image = this.#all[this.index];
    if (image && !image.alt) {
      warnOnce(
        'lightbox-alt',
        '<und-lightbox> images need an `alt` text that says what they show.',
      );
    }
  }

  #go(index: number): void {
    const last = this.#all.length - 1;
    const next = Math.min(Math.max(index, 0), last);
    if (next !== this.index) this.index = next;
  }

  #onKey = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const rtl = this.#locale.isRtl;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      // Arrow keys scroll a zoomed image; navigation is for the unzoomed view and the buttons.
      if (this.zoomed) return;
      event.preventDefault();
      this.#go(this.index + ((event.key === 'ArrowRight') !== rtl ? 1 : -1));
    } else if (event.key === 'Home' || event.key === 'End') {
      if (this.zoomed) return;
      event.preventDefault();
      this.#go(event.key === 'Home' ? 0 : this.#all.length - 1);
    }
  };

  #toggleZoom = (): void => {
    if (this.zoomable) this.zoomed = !this.zoomed;
  };

  protected override renderContent(): TemplateResult {
    const images = this.#all;
    const total = images.length;
    const image = images[this.index];
    const src = image ? safeImageSrc(image.src) : undefined;
    const position = total > 0 ? this.counterLabel(this.index + 1, total) : '';
    const atStart = this.index <= 0;
    const atEnd = this.index >= total - 1;
    const multiple = total > 1;
    return html`<h2 id="title" class="visually-hidden" tabindex="-1">${this.label}</h2>
      <div part="bar" class="bar">
        <span part="counter" class="counter" ?hidden=${!multiple}>${position}</span>
        ${
          this.zoomable
            ? html`<button
                type="button"
                part="zoom"
                class="control"
                aria-label=${this.zoomLabel}
                aria-pressed=${this.zoomed ? 'true' : 'false'}
                @click=${this.#toggleZoom}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.75" />
                  <path
                    d="M16 16l4 4M8.5 11h5"
                    stroke="currentColor"
                    stroke-width="1.75"
                    stroke-linecap="round"
                  />
                  ${this.zoomed ? nothing : svg`<path d="M11 8.5v5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />`}
                </svg>
              </button>`
            : nothing
        }
        ${this.renderCloseButton()}
      </div>
      <div class="stage">
        ${
          multiple
            ? html`<button
                type="button"
                part="previous"
                class="control flip"
                aria-label=${this.previousLabel}
                aria-disabled=${atStart ? 'true' : 'false'}
                @click=${() => this.#go(this.index - 1)}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M15 5l-7 7 7 7"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>`
            : nothing
        }
        <figure class="figure">
          <div part="viewport" class="viewport" tabindex=${this.zoomed ? '0' : '-1'}>
            ${
              src && !this.#failed
                ? html`<img
                    part="image"
                    class="image"
                    src=${src}
                    alt=${image?.alt ?? ''}
                    ?data-zoomable=${this.zoomable}
                    @click=${this.#toggleZoom}
                    @error=${() => {
                      this.#failed = true;
                      this.requestUpdate();
                    }}
                  />`
                : html`<p class="error" role="alert">${this.errorLabel}</p>`
            }
          </div>
          <figcaption part="caption" class="caption" ?hidden=${!image?.caption}>
            ${image?.caption}
          </figcaption>
        </figure>
        ${
          multiple
            ? html`<button
                type="button"
                part="next"
                class="control flip"
                aria-label=${this.nextLabel}
                aria-disabled=${atEnd ? 'true' : 'false'}
                @click=${() => this.#go(this.index + 1)}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 5l7 7-7 7"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>`
            : nothing
        }
      </div>
      <div class="visually-hidden" role="status">${this.open ? position : ''}</div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-lightbox': UndLightbox;
  }
}
