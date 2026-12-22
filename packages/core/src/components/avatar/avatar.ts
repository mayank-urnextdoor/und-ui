/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { linkRel, safeHref, safeImageSrc } from '../../utils/safe-url.js';
import { isServer } from '../../utils/ssr-safe.js';

export type AvatarSize = 'xs' | 'xsm' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'circle' | 'rounded' | 'square';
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
 * With `href` it is a link and with `interactive` a button (listen for
 * `click`); both are named by `name` and show a focus ring. `fallback-src` is
 * tried when `src` fails. `tooltip` shows the name (or the given text) on
 * hover and keyboard focus; a static avatar with a tooltip becomes a Tab stop
 * so keyboard users can reach it.
 *
 * @summary Picture, initials or icon for a person.
 * @tag und-avatar
 *
 * @csspart base - The avatar box (`role="img"`, or the `<a>`/`<button>` when interactive).
 * @csspart image - The `<img>`.
 * @csspart initials - The initials fallback.
 * @csspart icon - The generic person icon fallback.
 * @csspart status - The status indicator.
 *
 * @cssprop [--und-avatar-size] - Diameter (overrides `size`).
 * @cssprop [--und-avatar-size-xs] - Diameter at `xs` (20px).
 * @cssprop [--und-avatar-size-sm] - Diameter at `sm` (24px).
 * @cssprop [--und-avatar-size-md] - Diameter at `md` (36px).
 * @cssprop [--und-avatar-size-lg] - Diameter at `lg` (48px).
 * @cssprop [--und-avatar-size-xl] - Diameter at `xl` (128px).
 * @cssprop [--und-avatar-bg] - Fallback background.
 * @cssprop [--und-avatar-fg] - Fallback text color.
 * @cssprop [--und-avatar-ring] - Ring color around the status dot (and around avatars in a group).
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
    fallbackSrc: { attribute: 'fallback-src' },
    href: {},
    target: {},
    rel: {},
    interactive: { type: Boolean, reflect: true },
    tooltip: {},
    drawInitials: { type: Boolean, attribute: false },
    loading: {},
    referrerPolicy: { attribute: 'referrerpolicy' },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_size: var(--und-avatar-size, var(--und-avatar-size-md, 36px));
        --_radius: var(--und-radius-full, 9999px);
        --_dot: 10px;
        --_dot-ring: 1px;
        --_glyph: 1px;
        --_dot-offset: calc(var(--_size) * 0.1464 - var(--_dot) / 2);

        display: inline-flex;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      :host([size='xs']),
      :host([size='xsm']) {
        --_size: var(--und-avatar-size, var(--und-avatar-size-xs, 20px));
      }

      :host([size='sm']) {
        --_size: var(--und-avatar-size, var(--und-avatar-size-sm, 24px));
      }

      :host([size='lg']) {
        --_size: var(--und-avatar-size, var(--und-avatar-size-lg, 48px));
        --_dot: 20px;
        --_dot-ring: 2px;
        --_glyph: 1.5px;
      }

      :host([size='xl']) {
        --_size: var(--und-avatar-size, var(--und-avatar-size-xl, 128px));
        --_dot: 32px;
        --_dot-ring: 4px;
        --_glyph: 2px;
      }

      :host([shape='rounded']) {
        --_radius: var(--und-radius-lg, 8px);
        --_dot-offset: calc(var(--_dot) * -0.25);
      }

      :host([shape='square']) {
        --_radius: 0;
        --_dot-offset: calc(var(--_dot) * -0.25);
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
        border-radius: var(--_radius);
        background-color: var(--und-avatar-bg, var(--und-bg-muted, #0000000f));
        color: var(--und-avatar-fg, var(--und-fg-default, #0a1317));
        font-size: calc(var(--_size) * 0.4);
        font-weight: var(--und-font-weight-medium, 500);
        line-height: 1;
        text-transform: uppercase;
        user-select: none;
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

      .initials.drawn::before {
        content: attr(data-initials);
        content: attr(data-initials) / '';
      }

      a.avatar,
      button.avatar {
        margin: 0;
        padding: 0;
        border: 0;
        font-family: inherit;
        text-decoration: none;
        cursor: pointer;
        appearance: none;
      }

      .avatar:focus-visible {
        outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #0064e0);
        outline-offset: var(--und-focus-offset, 2px);
      }

      /* A hover and press tint over the picture of a link or button avatar. */
      a.avatar .clip::after,
      button.avatar .clip::after {
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background-color: transparent;
        content: '';
        transition: background-color var(--und-motion-hover, 150ms) ease-out;
      }

      a.avatar:hover .clip::after,
      button.avatar:hover .clip::after {
        background-color: var(--und-bg-hover, #0000000d);
      }

      a.avatar:active .clip::after,
      button.avatar:active .clip::after {
        background-color: var(--und-bg-pressed, #0000001a);
      }

      .clip {
        position: relative;
      }

      .status {
        position: absolute;
        inset-block-end: var(--_dot-offset);
        inset-inline-end: var(--_dot-offset);
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: center;
        inline-size: var(--_dot);
        block-size: var(--_dot);
        border: var(--_dot-ring) solid var(--und-avatar-ring, var(--und-bg-surface, #fff));
        border-radius: 50%;
        background-color: var(--und-bg-surface, #fff);
        color: var(--und-fg-muted, #445564);
      }

      /* Offline (default): a hollow ring, so the status differs by shape, not colour alone. */
      .status::after {
        box-sizing: border-box;
        inline-size: 100%;
        block-size: 100%;
        border: var(--_glyph) solid currentcolor;
        border-radius: 50%;
        content: '';
      }

      :host([status='online']) .status {
        background-color: var(--und-status-success-solid, #0d8626);
        color: var(--und-status-success-on-solid, #fff);
      }

      :host([status='away']) .status {
        background-color: var(--und-status-warning-solid, #e9af08);
        color: var(--und-status-warning-on-solid, #0a1317);
      }

      :host([status='online']) .status::after,
      :host([status='away']) .status::after {
        content: none;
      }

      /* Busy: a minus bar. */
      :host([status='busy']) .status {
        background-color: var(--und-status-danger-solid, #e3193b);
        color: var(--und-status-danger-on-solid, #fff);
      }

      :host([status='busy']) .status::after {
        inline-size: 75%;
        block-size: var(--_glyph);
        border: 0;
        border-radius: var(--und-radius-full, 9999px);
        background-color: currentcolor;
      }

      @media (forced-colors: active) {
        .avatar {
          border: 1px solid CanvasText;
        }

        .status {
          border-color: Canvas;
          background-color: CanvasText;
          color: Canvas;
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
   * Size of the avatar: `xs` 20px, `sm` 24px, `md` 36px, `lg` 48px, `xl` 128px.
   * @attr size
   */
  declare size: AvatarSize;

  /**
   * Corner style: `circle`, `rounded` (8px corners) or `square`.
   * @attr shape
   */
  declare shape: AvatarShape;

  /**
   * Presence indicator. It is part of the accessible name, and each status
   * has its own look besides colour (offline is a hollow ring, busy a minus bar).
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
   * Image tried when `src` fails to load; the initials show when it fails too.
   * @attr fallback-src
   */
  declare fallbackSrc: string | undefined;

  /**
   * Makes the avatar a link to this URL (named by `name`).
   * @attr href
   */
  declare href: string | undefined;

  /**
   * Link target (with `href`). A new-context target adds `noopener noreferrer`.
   * @attr target
   */
  declare target: string | undefined;

  /**
   * Link `rel` (with `href`).
   * @attr rel
   */
  declare rel: string | undefined;

  /**
   * Makes the avatar a button (named by `name`); listen for `click`.
   * @attr interactive
   */
  declare interactive: boolean;

  /**
   * Tooltip on hover and keyboard focus: the name when the attribute is
   * present and empty, otherwise its text. Omit it for no tooltip.
   * @attr tooltip
   */
  declare tooltip: string | undefined;

  /**
   * Draws the initials as generated content (no text), for an avatar inside
   * another control, whose name must contain its visible text.
   * @internal
   */
  declare drawInitials: boolean;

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

  /** 0: `src`, 1: `fallback-src`, 2: neither loaded. */
  #stage = 0;

  constructor() {
    super();
    this.size = 'md';
    this.shape = 'circle';
    this.decorative = false;
    this.loading = 'lazy';
    this.interactive = false;
    this.drawInitials = false;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('tooltip') && this.tooltip != null && !isServer) {
      void import('../../tooltip.js');
    }
    if (changed.has('src') || changed.has('fallbackSrc')) {
      this.#stage = 0;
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
    this.#stage += 1;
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
    const primary = safeImageSrc(this.src);
    const fallback = safeImageSrc(this.fallbackSrc);
    if (this.#stage === 0 && !primary) this.#stage = 1;
    if (this.#stage === 1 && !fallback) this.#stage = 2;
    const src = this.#stage === 0 ? primary : this.#stage === 1 ? fallback : undefined;
    if (src) {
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
      // On a link or button the initials are drawn (alt text ""), so they are
      // part of the picture, not text that must appear in the control's name.
      content =
        this.href || this.interactive || this.drawInitials
          ? html`<span part="initials" class="initials drawn" data-initials=${initials}></span>`
          : html`<span part="initials" class="initials">${initials}</span>`;
    } else {
      content = html`<svg part="icon" class="icon" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="8" r="4.5"></circle>
        <path d="M3 21.5c0-4.6 4-8 9-8s9 3.4 9 8z"></path>
      </svg>`;
    }
    const inner = html`<span class="clip">${content}</span>${
        this.status ? html`<span part="status" class="status"></span>` : nothing
      }`;
    const tip =
      this.tooltip != null && (this.tooltip || this.name?.trim())
        ? html`<und-tooltip for="avatar">${this.tooltip || this.name}</und-tooltip>`
        : nothing;
    const href = safeHref(this.href);
    if (href !== undefined) {
      return html`<a
          part="base"
          class="avatar"
          id="avatar"
          href=${href}
          target=${this.target || nothing}
          rel=${linkRel(this.target, this.rel) ?? nothing}
          aria-label=${label || nothing}
          >${inner}</a
        >${tip}`;
    }
    if (this.interactive) {
      return html`<button
          part="base"
          class="avatar"
          id="avatar"
          type="button"
          aria-label=${label || nothing}
        >
          ${inner}</button
        >${tip}`;
    }
    return html`<span
        part="base"
        class="avatar"
        id="avatar"
        role=${hidden ? nothing : 'img'}
        aria-label=${hidden ? nothing : label}
        aria-hidden=${hidden ? 'true' : nothing}
        tabindex=${tip !== nothing && !hidden ? '0' : nothing}
        >${inner}</span
      >${tip}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-avatar': UndAvatar;
  }
}
