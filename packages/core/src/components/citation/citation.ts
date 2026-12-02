import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { linkRel, safeHref } from '../../utils/safe-url.js';

/**
 * A numbered inline reference that links to a source, as in `...a claim [1]`.
 * The link goes through the URL allowlist (an unsafe or missing `href` renders
 * the number as plain text) and gets `rel="noopener noreferrer"` when it opens
 * a new tab. Content in the `preview` slot appears on hover or keyboard focus
 * as a description of the link (Escape hides it).
 *
 * @summary Numbered source reference that links out, with an optional preview.
 * @tag und-citation
 *
 * @slot preview - Optional preview text shown on hover or focus (title, snippet).
 *
 * @csspart link - The link (or the number when there is no safe link).
 * @csspart preview - The preview bubble.
 *
 * @cssprop [--und-citation-size] - Minimum target size of the number.
 */
export class UndCitation extends UndElement {
  static override tagName = 'und-citation';

  static override properties = {
    index: { type: Number, reflect: true },
    href: {},
    target: {},
    label: {},
    sourceTitle: { attribute: 'source-title' },
    hasPreview: { state: true, attribute: false },
    dismissed: { state: true, attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        position: relative;
        display: inline-block;
        font-size: 0.75em;
        line-height: 1;
        vertical-align: super;
      }

      :host([hidden]) {
        display: none;
      }

      .ref {
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: var(--und-citation-size, 1.5em);
        min-block-size: var(--und-citation-size, 1.5em);
        padding-inline: 0.25em;
        border-radius: var(--und-radius-sm, 0.25rem);
        background: var(--und-bg-muted, #eceef2);
        color: var(--und-accent-fg, #3f3ac0);
        font-variant-numeric: tabular-nums;
        text-decoration: none;
      }

      a.ref:hover {
        background: var(--und-bg-muted-hover, #e1e4ea);
        text-decoration: underline;
      }

      a.ref:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: var(--und-focus-ring-offset, 2px);
      }

      span.ref {
        color: var(--und-fg-muted, #4a5059);
      }

      .preview {
        position: absolute;
        z-index: 1;
        inset-block-start: 100%;
        inset-inline-start: 0;
        box-sizing: border-box;
        inline-size: max-content;
        max-inline-size: min(20rem, 80vw);
        margin-block-start: 0.25rem;
        padding: 0.5rem 0.75rem;
        border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d4d6dd);
        border-radius: var(--und-radius-control, 0.375rem);
        background: var(--und-bg-raised, #fff);
        box-shadow: var(--und-shadow-2, 0 4px 12px rgb(0 0 0 / 15%));
        color: var(--und-fg-default, #1b1d22);
        font-size: 1rem;
        line-height: 1.4;
        vertical-align: baseline;
        visibility: hidden;
      }

      :host(:hover) .preview:not(.dismissed),
      :host(:focus-within) .preview:not(.dismissed) {
        visibility: visible;
      }

      @media (forced-colors: active) {
        .ref {
          background: Canvas;
          border: 1px solid CanvasText;
          color: LinkText;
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

  declare private hasPreview: boolean;
  declare private dismissed: boolean;

  readonly #locale = new LocaleDirController(this);
  readonly #previewId = createId('und-citation-preview');

  constructor() {
    super();
    this.index = 1;
    this.target = '_blank';
    this.label = 'Source {n}';
    this.hasPreview = false;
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

  protected override render(): TemplateResult {
    const href = safeHref(this.href);
    const number = this.#number();
    const name = this.label.replaceAll('{n}', number);
    const label = this.sourceTitle ? `${name}: ${this.sourceTitle}` : name;
    const text = `[${number}]`;
    return html`${
        href === undefined
          ? html`<span class="ref" part="link">${text}</span>`
          : html`<a
              class="ref"
              part="link"
              href=${href}
              target=${this.target || nothing}
              rel=${linkRel(this.target, undefined) ?? nothing}
              aria-label=${label}
              aria-describedby=${this.hasPreview ? this.#previewId : nothing}
              >${text}</a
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
