/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { linkRel, safeHref, safeImageSrc } from '../../utils/safe-url.js';

/**
 * A numbered inline reference that links to a source, as in `...a claim [1]`
 * (`variant="number"`, a small badge), or a pill with the source title and an
 * optional favicon (`variant="label"`).
 * The link goes through the URL allowlist (an unsafe or missing `href` renders
 * the number as plain text) and gets `rel="noopener noreferrer"` when it opens
 * a new tab. Content in the `preview` slot appears on hover or keyboard focus
 * as a description of the link (Escape hides it).
 *
 * @summary Numbered source reference that links out, with an optional preview.
 * @tag und-citation
 *
 * @slot preview - Optional preview text shown on hover or focus (title, snippet).
 * @slot icon - Source icon before the title in the `label` variant (an `und-icon` or SVG); `src` is the image alternative.
 *
 * @csspart link - The link (or the number when there is no safe link).
 * @csspart preview - The preview bubble.
 *
 * @cssprop [--und-citation-size] - Minimum size of the number badge (default 1.25rem).
 * @cssprop [--und-citation-hover-bg] - Hover background of a linked citation (default a 5% tint of the text color).
 */
export class UndCitation extends UndElement {
  static override tagName = 'und-citation';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    index: { type: Number, reflect: true },
    href: {},
    target: {},
    label: {},
    sourceTitle: { attribute: 'source-title' },
    variant: { reflect: true },
    src: {},
    hasPreview: { state: true, attribute: false },
    hasIcon: { state: true, attribute: false },
    dismissed: { state: true, attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        position: relative;
        display: inline-block;
        line-height: 1;
        vertical-align: super;
      }

      :host([variant='label']) {
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      .ref {
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: var(--und-citation-size, 1.25rem);
        block-size: max(var(--und-citation-size, 1.25rem), min(1lh, 1.5em));
        padding-inline: var(--und-space-1, 0.25rem);
        border-radius: var(--und-radius-full, 9999px);
        background-color: var(--und-accent-bg, #0082fb33);
        color: var(--und-fg-muted, #445564);
        font-size: var(--und-text-caption-size, 0.75rem);
        font-variant-numeric: tabular-nums;
        font-weight: var(--und-font-weight-semibold, 600);
        line-height: 1.6667;
        text-decoration: none;
        transition-duration: var(--und-duration-fast, 175ms);
        transition-property: background-color, border-color, color;
        transition-timing-function: var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
      }

      .label {
        gap: var(--und-space-1, 0.25rem);
        max-inline-size: 15em;
        min-inline-size: 0;
        margin-inline-start: 0.125rem;
        padding-inline: var(--und-space-2, 0.5rem);
        overflow: hidden;
        border: var(--und-border-width-thin, 1px) solid var(--und-border-subtle, #00000014);
        border-radius: var(--und-radius-element, 0.625rem);
        background-color: transparent;
        font-weight: var(--und-font-weight-regular, 400);
      }

      .label.with-icon {
        padding-inline-start: 0.125rem;
      }

      .title {
        min-inline-size: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .icon {
        box-sizing: border-box;
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        justify-content: center;
        inline-size: var(--und-space-4, 1rem);
        block-size: var(--und-space-4, 1rem);
        overflow: hidden;
        border: var(--und-border-width-thin, 1px) solid var(--und-border-subtle, #05365919);
        border-radius: var(--und-radius-full, 9999px);
        background-color: var(--und-bg-surface, #fff);
      }

      .icon[hidden] {
        display: none;
      }

      .icon ::slotted(*) {
        inline-size: var(--und-space-3, 0.75rem);
        block-size: var(--und-space-3, 0.75rem);
      }

      .icon img {
        inline-size: var(--und-space-3, 0.75rem);
        block-size: var(--und-space-3, 0.75rem);
      }

      @media (hover: hover) {
        a.ref:hover {
          background-color: var(
            --und-citation-hover-bg,
            color-mix(in srgb, var(--und-fg-default, #0a1317) 5%, transparent)
          );
          color: var(--und-fg-default, #0a1317);
        }
      }

      a.ref:focus-visible {
        outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #0064e0);
        outline-offset: var(--und-focus-offset, 3px);
      }

      .preview {
        position: absolute;
        z-index: 1;
        inset-block-start: 100%;
        inset-inline-start: 0;
        box-sizing: border-box;
        inline-size: max-content;
        max-inline-size: min(20rem, 80vw);
        margin-block-start: var(--und-space-1, 0.25rem);
        padding-block: var(--und-space-2, 0.5rem);
        padding-inline: var(--und-space-3, 0.75rem);
        border: var(--und-border-width-thin, 1px) solid var(--und-border-subtle, #05365919);
        border-radius: var(--und-radius-lg, 8px);
        background: var(--und-bg-raised, #fff);
        box-shadow: var(--und-shadow-2, 0 4px 12px rgb(0 0 0 / 15%));
        color: var(--und-fg-default, #0a1317);
        font-size: var(--und-text-body-sm-size, 0.875rem);
        line-height: 1.4286;
        vertical-align: baseline;
        visibility: hidden;
      }

      :host(:hover) .preview:not(.dismissed),
      :host(:focus-within) .preview:not(.dismissed) {
        visibility: visible;
      }

      @media (prefers-reduced-motion: reduce) {
        .ref {
          transition-duration: 0s;
        }
      }

      @media (forced-colors: active) {
        .ref {
          border: 1px solid CanvasText;
          background: Canvas;
          color: LinkText;
        }

        span.ref {
          color: CanvasText;
        }

        .preview {
          border-color: CanvasText;
        }
      }
    }
  `;

  /**
   * The citation number (1-based).
   * @attr index
   */
  declare index: number;

  /**
   * Link to the source. Only http, https, mailto, tel and relative URLs
   * render as a link.
   * @attr href
   */
  declare href: string | undefined;

  /**
   * Link target (default `_blank`).
   * @attr target
   */
  declare target: string;

  /**
   * Accessible name of the link, with `{n}` for the number (default
   * `Source {n}`). The source title is appended when set.
   * @attr label
   */
  declare label: string;

  /**
   * Title of the source, used in the accessible name.
   * @attr source-title
   */
  declare sourceTitle: string | undefined;

  /**
   * `number` (default) shows a small numbered badge; `label` shows a pill
   * with the source title (or the number) and an optional `src` icon.
   * @attr variant
   */
  declare variant: 'number' | 'label';

  /**
   * Image URL of a favicon or logo for the `label` variant. Only safe image
   * URLs are used.
   * @attr src
   */
  declare src: string | undefined;

  declare private hasPreview: boolean;
  declare private hasIcon: boolean;
  declare private dismissed: boolean;

  readonly #locale = new LocaleDirController(this);
  readonly #previewId = createId('und-citation-preview');

  constructor() {
    super();
    this.index = 1;
    this.variant = 'number';
    this.target = '_blank';
    this.label = 'Source {n}';
    this.hasPreview = false;
    this.hasIcon = false;
    this.dismissed = false;
    this.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.hasPreview && !this.dismissed) {
        this.dismissed = true;
        event.stopPropagation();
      }
    });
    this.addEventListener('pointerleave', () => (this.dismissed = false));
    this.addEventListener('focusout', () => (this.dismissed = false));
  }

  #number(): string {
    try {
      return new Intl.NumberFormat(this.#locale.lang || undefined).format(this.index);
    } catch {
      return String(this.index);
    }
  }

  #onSlot = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    this.hasPreview = slot.assignedNodes({ flatten: true }).some((n) => n.textContent?.trim());
  };

  #onIconSlot = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    this.hasIcon = slot.assignedElements({ flatten: true }).length > 0;
  };

  #content(number: string): TemplateResult {
    if (this.variant === 'label') {
      const src = safeImageSrc(this.src);
      return html`<span class="icon" aria-hidden="true" ?hidden=${!src && !this.hasIcon}
          >${src ? html`<img src=${src} alt="" />` : nothing}<slot
            name="icon"
            @slotchange=${this.#onIconSlot}
          ></slot></span
        ><span class="title">${this.sourceTitle || number}</span>`;
    }
    return html`${number}`;
  }

  protected override render(): TemplateResult {
    const href = safeHref(this.href);
    const number = this.#number();
    const name = this.label.replaceAll('{n}', number);
    const label = this.sourceTitle ? `${name}: ${this.sourceTitle}` : name;
    const isLabel = this.variant === 'label';
    const icon = isLabel && (safeImageSrc(this.src) || this.hasIcon) ? ' with-icon' : '';
    const cls = isLabel ? `ref label${icon}` : 'ref';
    return html`${
        href === undefined
          ? html`<span class=${cls} part="link">${this.#content(number)}</span>`
          : html`<a
              class=${cls}
              part="link"
              href=${href}
              target=${this.target || nothing}
              rel=${linkRel(this.target, undefined) ?? nothing}
              aria-label=${label}
              aria-describedby=${this.hasPreview ? this.#previewId : nothing}
              >${this.#content(number)}</a
            >`
      }<span
        class=${this.dismissed ? 'preview dismissed' : 'preview'}
        part="preview"
        id=${this.#previewId}
        role="tooltip"
        ?hidden=${!this.hasPreview}
        ><slot name="preview" @slotchange=${this.#onSlot}></slot
      ></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-citation': UndCitation;
  }
}
