import { css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { safeImageSrc } from '../../utils/safe-url.js';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'circle' | 'square';
export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline';

/** Splits text into user-perceived characters (grapheme clusters). */
function graphemes(text: string): string[] {
  const Segmenter = (Intl as { Segmenter?: typeof Intl.Segmenter }).Segmenter;
  if (Segmenter) {
    return Array.from(
      new Segmenter(undefined, { granularity: 'grapheme' }).segment(text),
      (s) => s.segment,
    );
  }
  return Array.from(text);
}

/**
 * Initials for a name: the first grapheme of the first and last words, so
 * Devanagari conjuncts ("कु"), combining marks and emoji stay whole.
 */
export function initialsOf(name: string, locale?: string): string {
  const words = name.trim().split(/\s+/u).filter(Boolean);
  const [head, ...rest] = words;
  if (head === undefined) return '';
  const tail = rest.at(-1);
  const first = graphemes(head)[0] ?? '';
  const last = tail === undefined ? '' : (graphemes(tail)[0] ?? '');
  return (first + last).toLocaleUpperCase(locale);
}

/**
 * A picture or initials that represent a person or entity. The image loads
 * lazily; when it is missing or fails, initials from `name` (grapheme-safe,
 * through `Intl.Segmenter`) are shown, then a generic icon.
 *
 * The avatar is an image named by `name` (plus the status, if any). Next to a
 * visible name, set `decorative` so the name is not read twice.
 *
 * @summary Picture, initials or icon for a person.
 * @tag und-avatar
 *
 * @csspart base - The avatar box (`role="img"`).
 * @csspart image - The `<img>`.
 * @csspart initials - The initials fallback.
 * @csspart icon - The generic person icon fallback.
 * @csspart status - The status indicator.
 *
 * @cssprop [--und-avatar-size] - Diameter (overrides `size`).
 * @cssprop [--und-avatar-bg] - Fallback background.
 * @cssprop [--und-avatar-fg] - Fallback text color.
 * @cssprop [--und-avatar-ring] - Ring color (used in groups).
 */
export class UndAvatar extends UndElement {
  static override tagName = 'und-avatar';

  static override properties = {
    src: {},
    name: {},
    size: { reflect: true },
    shape: { reflect: true },
    status: { reflect: true },
    statusLabel: { attribute: 'status-label' },
    decorative: { type: Boolean, reflect: true },
    loading: {},
    referrerPolicy: { attribute: 'referrerpolicy' },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_size: var(--und-avatar-size, var(--und-size-avatar-md, 2rem));

        display: inline-flex;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      :host([size='xs']) {
        --_size: var(--und-avatar-size, var(--und-size-avatar-xs, 1.25rem));
      }

      :host([size='sm']) {
        --_size: var(--und-avatar-size, var(--und-size-avatar-sm, 1.5rem));
      }

      :host([size='lg']) {
        --_size: var(--und-avatar-size, var(--und-size-avatar-lg, 2.5rem));
      }

      :host([size='xl']) {
        --_size: var(--und-avatar-size, var(--und-size-avatar-xl, 3.5rem));
      }

      .avatar {
        position: relative;
        box-sizing: border-box;
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        inline-size: var(--_size);
        block-size: var(--_size);
        border-radius: var(--und-shape-chip, 9999px);
        background-color: var(--und-avatar-bg, var(--und-accent-bg, #eff2fe));
        color: var(--und-avatar-fg, var(--und-accent-fg, #4b4dd5));
        font-size: calc(var(--_size) * 0.4);
        font-weight: var(--und-font-weight-semibold, 600);
        line-height: 1;
        user-select: none;
      }

      :host([shape='square']) .avatar {
        border-radius: var(--und-radius-md, 6px);
      }

      .clip {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        inline-size: 100%;
        block-size: 100%;
        overflow: hidden;
        border-radius: inherit;
      }

      .image {
        inline-size: 100%;
        block-size: 100%;
        object-fit: cover;
      }

      .icon {
        inline-size: 60%;
        block-size: 60%;
      }

      .status {
        position: absolute;
        inset-block-end: 0;
        inset-inline-end: 0;
        box-sizing: border-box;
        inline-size: max(0.5rem, calc(var(--_size) * 0.3));
        block-size: max(0.5rem, calc(var(--_size) * 0.3));
        border: 2px solid var(--und-avatar-ring, var(--und-bg-canvas, #fcfdfe));
        border-radius: 50%;
        background-color: var(--und-fg-subtle, #7d808a);
      }

      :host([status='online']) .status {
        background-color: var(--und-status-success-solid, #018241);
      }

      :host([status='away']) .status {
        background-color: var(--und-status-warning-solid, #f9b306);
      }

      :host([status='busy']) .status {
        background-color: var(--und-status-danger-solid, #dd1d2c);
      }

      @media (forced-colors: active) {
        .avatar {
          border: 1px solid CanvasText;
        }

        .status {
          border-color: Canvas;
          background-color: CanvasText;
        }
      }
    }
  `;

  /**
   * Image URL. Loaded lazily; on error the initials are shown. Only http(s),
   * blob, `data:image/...` and relative URLs are loaded (see
   * `setAllowedUrlSchemes()`).
   * @attr src
   */
  declare src: string | undefined;

  /**
   * Name of the person or entity: the accessible name and the source of the
   * initials.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Size of the avatar.
   * @attr size
   */
  declare size: AvatarSize;

  /**
   * Corner style.
   * @attr shape
   */
  declare shape: AvatarShape;

  /**
   * Presence indicator. It is part of the accessible name, not color only.
   * @attr status
   */
  declare status: AvatarStatus | undefined;

  /**
   * Spoken text for `status` (defaults to the status value). Localize it.
   * @attr status-label
   */
  declare statusLabel: string | undefined;

  /**
   * Hides the avatar from assistive technology (it sits next to a visible name).
   * @attr decorative
   */
  declare decorative: boolean;

  /**
   * Image loading strategy.
   * @attr loading
   */
  declare loading: 'lazy' | 'eager';

  /**
   * Referrer policy for the image request.
   * @attr referrerpolicy
   */
  declare referrerPolicy: string | undefined;

  #failed = false;

  constructor() {
    super();
    this.size = 'md';
    this.shape = 'circle';
    this.decorative = false;
    this.loading = 'lazy';
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('src')) {
      this.#failed = false;
      if (this.src && safeImageSrc(this.src) === undefined) {
        warnOnce('unsafe-src:und-avatar', '<und-avatar> ignored an unsafe src.');
      }
    }
  }

  protected override firstUpdated(changed: PropertyValues<this>): void {
    super.firstUpdated(changed);
    if (!this.name && !this.decorative) {
      warnOnce(
        'avatar-name',
        '<und-avatar> needs a `name` (its accessible name), or `decorative` next to a visible name.',
      );
    }
  }

  #onError = (): void => {
    this.#failed = true;
    this.requestUpdate();
  };

  /** The accessible name: the name plus the spoken status. */
  get #accessibleName(): string {
    const name = this.name?.trim() ?? '';
    const status = this.status ? (this.statusLabel ?? this.status) : '';
    return [name, status].filter(Boolean).join(', ');
  }

  protected override render(): TemplateResult {
    const label = this.#accessibleName;
    const hidden = this.decorative || !label;
    const initials = this.name ? initialsOf(this.name, this.lang || undefined) : '';
    let content: TemplateResult;
    const src = safeImageSrc(this.src);
    if (src && !this.#failed) {
      content = html`<img
        part="image"
        class="image"
        src=${src}
        alt=""
        loading=${this.loading}
        decoding="async"
        referrerpolicy=${this.referrerPolicy ?? nothing}
        @error=${this.#onError}
      />`;
    } else if (initials) {
      content = html`<span part="initials" class="initials">${initials}</span>`;
    } else {
      content = html`<svg part="icon" class="icon" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="8" r="4.5"></circle>
        <path d="M3 21.5c0-4.6 4-8 9-8s9 3.4 9 8z"></path>
      </svg>`;
    }
    return html`<span
      part="base"
      class="avatar"
      role=${hidden ? nothing : 'img'}
      aria-label=${hidden ? nothing : label}
      aria-hidden=${hidden ? 'true' : nothing}
      ><span class="clip">${content}</span>${
        this.status ? html`<span part="status" class="status"></span>` : nothing
      }</span
    >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-avatar': UndAvatar;
  }
}
