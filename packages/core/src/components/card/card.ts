import { css, html, nothing, type CSSResultGroup, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { linkRel, safeHref } from '../../utils/safe-url.js';

export type CardVariant = 'elevated' | 'outlined' | 'filled';

/**
 * A surface that groups related content: media, a heading, body and actions.
 * The heading level is configurable (`heading-level`), never hardcoded.
 *
 * With `href` the card becomes interactive through the block-link pattern:
 * the heading is the one real link, and its hit area stretches over the whole
 * card. Actions in the `footer` slot sit above that area and stay separately
 * clickable. The card itself is never a button that contains other controls.
 *
 * @summary Groups related content and actions on a surface.
 * @tag und-card
 *
 * @slot - Body content.
 * @slot media - Image or video at the top (decorative images need `alt=""`).
 * @slot heading - Heading text. Use a `span`: a slotted `h1` to `h6` is used as the heading as it is (its own level), and the card adds no heading role then.
 * @slot footer - Actions and meta information.
 *
 * @csspart base - The card surface.
 * @csspart media - The media wrapper.
 * @csspart header - The header wrapper.
 * @csspart heading - The heading (`role="heading"` with `aria-level`).
 * @csspart link - The heading link (with `href`).
 * @csspart body - The body wrapper.
 * @csspart footer - The footer wrapper.
 *
 * @cssprop [--und-card-padding] - Inner padding.
 * @cssprop [--und-card-radius] - Corner radius.
 * @cssprop [--und-card-bg] - Background.
 */
export class UndCard extends UndElement {
  static override tagName = 'und-card';

  static override properties = {
    variant: { reflect: true },
    headingLevel: { type: Number, attribute: 'heading-level' },
    href: {},
    target: {},
    rel: {},
  };

  static override styles: CSSResultGroup = css`
    @layer und.components {
      :host {
        display: block;
      }

      :host([hidden]) {
        display: none;
      }

      .card {
        --_pad: var(--und-card-padding, var(--und-inset-card, 1rem));
        --_gap: var(--und-gap-stack-sm, 0.5rem);

        position: relative;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: var(--_gap);
        block-size: 100%;
        padding: var(--_pad);
        overflow: hidden;
        border: var(--und-border-width-thin, 1px) solid transparent;
        border-radius: var(--und-card-radius, var(--und-shape-card, 0.75rem));
        background-color: var(--und-card-bg, var(--und-bg-surface, #fff));
        box-shadow: var(
          --und-shadow-1,
          0 1px 2px 0 rgb(19 21 31 / 6%),
          0 1px 3px 0 rgb(19 21 31 / 8%)
        );
        color: var(--und-fg-default, #23252c);
      }

      :host([variant='outlined']) .card {
        border-color: var(--und-border-subtle, #d6d8dd);
        box-shadow: none;
      }

      :host([variant='filled']) .card {
        background-color: var(--und-card-bg, var(--und-bg-subtle, #f9f9fb));
        box-shadow: none;
      }

      .media {
        margin-block: calc(-1 * var(--_pad)) calc(var(--_pad) - var(--_gap));
        margin-inline: calc(-1 * var(--_pad));
      }

      .media ::slotted(*) {
        display: block;
        inline-size: 100%;
      }

      .body {
        flex: 1 1 auto;
        color: var(--und-fg-muted, #62646e);
      }

      .footer {
        position: relative;
        z-index: 1;
        display: flex;
        flex-wrap: wrap;
        gap: var(--und-gap-inline-sm, 0.5rem);
        align-items: center;
        margin-block-start: var(--_gap);
      }

      .heading {
        margin: 0;
        font-size: var(--und-text-heading-sm-size, 1.125rem);
        font-weight: var(--und-font-weight-semibold, 600);
        line-height: 1.4;
      }

      .link {
        color: inherit;
        text-decoration: none;
      }

      /* The ring is drawn around the whole card instead (transparent here, so
         forced-colors mode still paints one). */
      .link:focus-visible {
        outline: var(--und-focus-width, 2px) solid transparent;
      }

      .link::after {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 0;
        border-radius: inherit;
      }

      .link:hover {
        text-decoration: underline;
      }

      .interactive:has(.link:hover) {
        border-color: var(--und-border-strong, #b2b4bd);
      }

      .interactive:has(.link:focus-visible) {
        outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
        outline-offset: var(--und-focus-offset, 2px);
      }

      @supports not selector(:has(*)) {
        .link:focus-visible {
          outline-color: var(--und-focus-ring, #4b4dd5);
        }
      }

      .empty {
        display: none;
      }

      @media (forced-colors: active) {
        .card {
          border-color: CanvasText;
        }

        .interactive:has(.link:focus-visible) {
          outline-color: Highlight;
        }
      }
    }
  `;

  /**
   * Surface style.
   * @attr variant
   */
  declare variant: CardVariant;

  /**
   * Level of the heading (1 to 6), so the card fits the page outline.
   * @attr heading-level
   */
  declare headingLevel: number;

  /**
   * Makes the card interactive: the heading becomes a link whose hit area
   * covers the card. Only http(s), mailto, tel and
   * relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`).
   * @attr href
   */
  declare href: string | undefined;

  /**
   * Link target (with `href`). Any target other than `_self`, `_parent` or `_top` adds
   * `rel="noopener noreferrer"`.
   * @attr target
   */
  declare target: string | undefined;

  /**
   * Link relationship (with `href`).
   * @attr rel
   */
  declare rel: string | undefined;

  /** Slots with content; all are assumed filled until the client checks. */
  #slots = 'media heading body footer';

  /** True when a heading element (h1 to h6) is slotted: it supplies the role itself. */
  #nativeHeading = false;

  #checkNativeHeading(): boolean {
    return [...this.children].some(
      (child) => child.slot === 'heading' && /^H[1-6]$/.test(child.tagName),
    );
  }

  constructor() {
    super();
    this.variant = 'elevated';
    this.headingLevel = 3;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    // Read the light DOM before the first render, so empty sections never flash.
    const names = new Set<string>();
    for (const node of this.childNodes) {
      if (node instanceof Element) names.add(node.slot || 'body');
      else if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) names.add('body');
    }
    this.#slots = [...names].join(' ');
    this.#nativeHeading = this.#checkNativeHeading();
  }

  /** Records which slots have content, so empty sections collapse. */
  #onSlotChange = (): void => {
    const filled = [...this.renderRoot.querySelectorAll('slot')]
      .filter((slot) =>
        slot
          .assignedNodes({ flatten: true })
          .some((node) => node.nodeType === Node.ELEMENT_NODE || node.textContent?.trim()),
      )
      .map((slot) => slot.name || 'body')
      .join(' ');
    const nativeHeading = this.#checkNativeHeading();
    if (filled !== this.#slots || nativeHeading !== this.#nativeHeading) {
      this.#slots = filled;
      this.#nativeHeading = nativeHeading;
      this.requestUpdate();
    }
  };

  #has(name: string): boolean {
    return this.#slots.split(' ').includes(name);
  }

  /** Whether the card acts as one control (subclasses add a button mode). */
  protected isInteractive(href: string | undefined): boolean {
    return href !== undefined;
  }

  /** Wraps the heading in the card's one real control (a link with `href`). */
  protected renderControl(href: string | undefined, heading: TemplateResult): TemplateResult {
    return href !== undefined
      ? html`<a
          part="link"
          class="link"
          href=${href}
          target=${this.target || nothing}
          rel=${linkRel(this.target, this.rel) ?? nothing}
          >${heading}</a
        >`
      : heading;
  }

  protected override render(): TemplateResult {
    const level = Math.min(Math.max(Math.round(this.headingLevel) || 3, 1), 6);
    const href = safeHref(this.href);
    const heading = html`<slot name="heading" @slotchange=${this.#onSlotChange}></slot>`;
    return html`<div part="base" class="card ${this.isInteractive(href) ? 'interactive' : ''}">
      <div part="media" class="media ${this.#has('media') ? '' : 'empty'}">
        <slot name="media" @slotchange=${this.#onSlotChange}></slot>
      </div>
      <div part="header" class="header ${this.#has('heading') ? '' : 'empty'}">
        <div
          part="heading"
          class="heading"
          role=${this.#nativeHeading ? nothing : 'heading'}
          aria-level=${this.#nativeHeading ? nothing : level}
        >
          ${this.renderControl(href, heading)}
        </div>
      </div>
      <div part="body" class="body ${this.#has('body') ? '' : 'empty'}">
        <slot @slotchange=${this.#onSlotChange}></slot>
      </div>
      <div part="footer" class="footer ${this.#has('footer') ? '' : 'empty'}">
        <slot name="footer" @slotchange=${this.#onSlotChange}></slot>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-card': UndCard;
  }
}
