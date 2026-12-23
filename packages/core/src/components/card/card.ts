/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, unsafeCSS, type CSSResultGroup, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { linkRel, safeHref } from '../../utils/safe-url.js';
import { SPACE_STEPS, spaceValue } from '../shared/layout.js';

export type CardTint =
  'blue' | 'cyan' | 'gray' | 'green' | 'orange' | 'pink' | 'purple' | 'red' | 'teal' | 'yellow';
export type CardVariant =
  'default' | 'elevated' | 'outlined' | 'filled' | 'muted' | 'transparent' | CardTint;

const TINTS: readonly CardTint[] = [
  'blue',
  'cyan',
  'gray',
  'green',
  'orange',
  'pink',
  'purple',
  'red',
  'teal',
  'yellow',
];
const tintRules = TINTS.map(
  (tint) => css`
    :host([variant='${unsafeCSS(tint)}']) .card {
      --_border: transparent;
      --_border-hover: transparent;

      background-color: var(
        --und-card-bg,
        var(--und-tone-${unsafeCSS(tint)}-bg, var(--und-bg-subtle, #f1f1f1))
      );
    }
  `,
);
const paddingRules = SPACE_STEPS.map(
  (step) => css`
    :host([padding='${unsafeCSS(step)}']) .card {
      --_pad: ${unsafeCSS(step === '0' ? '0px' : spaceValue(step))};
    }
  `,
);
export type CardElevation = 'none' | 'low' | 'med' | 'high';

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
 * @cssprop [--und-card-padding] - Inner padding (the border is drawn inside it).
 * @cssprop [--und-card-radius] - Corner radius.
 * @cssprop [--und-card-bg] - Background.
 * @cssprop [--und-card-heading-size] - Font size of the heading (17px by default).
 * @cssprop [--und-card-overlay-hover] - Tint over an interactive card on hover.
 * @cssprop [--und-card-overlay-pressed] - Tint over an interactive card while pressed.
 */
export class UndCard extends UndElement {
  static override tagName = 'und-card';

  static override properties = {
    variant: { reflect: true },
    padding: { reflect: true },
    elevation: { reflect: true },
    headingLevel: { type: Number, attribute: 'heading-level' },
    href: {},
    target: {},
    rel: {},
  };

  static override styles: CSSResultGroup = [
    css`
      @layer und.components {
        :host {
          display: block;
        }

        :host([hidden]) {
          display: none;
        }

        .card {
          --_pad: var(--und-card-padding, var(--und-space-3, 0.75rem));
          --_bw: var(--und-border-width-thin, 1px);
          /* The border is drawn inside the padding: border + padding = the padding token. */
          --_inset: max(0px, calc(var(--_pad) - var(--_bw)));
          /* Read by a nested und-layout, which bleeds to the card edges and keeps this inset. */
          --und-container-inset: var(--_inset);
          --und-container-pad: var(--_pad);
          --_gap: var(--und-gap-stack-sm, var(--und-space-2, 0.5rem));
          --_border: var(--und-border-subtle, #05365919);

          position: relative;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          gap: var(--_gap);
          block-size: 100%;
          min-inline-size: 0;
          padding: var(--_inset);
          overflow: hidden;
          border: var(--_bw) solid var(--_border);
          border-radius: var(--und-card-radius, var(--und-shape-card, 12px));
          background-color: var(--und-card-bg, var(--und-bg-card, #fff));
          box-shadow: var(--_elevation, none);
          color: var(--und-fg-default, #0a1317);
          font-size: var(--und-text-body-sm-size, 0.875rem);
          line-height: 1.4286;
        }

        :host([variant='elevated']) .card {
          --_elevation: var(--und-shadow-1, 0 1px 1px rgb(0 0 0 / 10%), 0 2px 8px rgb(0 0 0 / 10%));
        }

        :host(:is([variant='filled'], [variant='muted'])) .card {
          --_bw: 0px;
          --_border: transparent;
          --_border-hover: transparent;

          background-color: var(--und-card-bg, var(--und-bg-subtle, #f1f1f1));
        }

        :host([variant='transparent']) .card {
          --_bw: 0px;
          --_border: transparent;
          --_border-hover: transparent;

          background-color: var(--und-card-bg, transparent);
        }

        :host([elevation='none']) .card {
          --_elevation: none;
        }

        :host([elevation='low']) .card {
          --_elevation: var(--und-shadow-1, 0 1px 1px rgb(0 0 0 / 10%), 0 2px 8px rgb(0 0 0 / 10%));
        }

        :host([elevation='med']) .card {
          --_elevation: var(
            --und-shadow-2,
            0 1px 2px rgb(0 0 0 / 10%),
            0 2px 12px rgb(0 0 0 / 10%)
          );
        }

        :host([elevation='high']) .card {
          --_elevation: var(
            --und-shadow-3,
            0 2px 2px rgb(0 0 0 / 10%),
            0 8px 24px rgb(0 0 0 / 10%)
          );
        }

        .media {
          margin-block: calc(-1 * var(--_inset)) calc(var(--_inset) - var(--_gap));
          margin-inline: calc(-1 * var(--_inset));
        }

        .media ::slotted(*) {
          display: block;
          inline-size: 100%;
        }

        /* A table runs to the card's edges, under the hairline border, bleeding
         through the card padding (block edges only when it is the
         first or last child). */
        ::slotted(und-table) {
          max-inline-size: calc(100% + 2 * var(--_pad));
          margin-inline: calc(-1 * var(--_pad));
        }

        ::slotted(und-table:first-child) {
          margin-block-start: calc(-1 * var(--_pad));
        }

        ::slotted(und-table:last-child) {
          margin-block-end: calc(-1 * var(--_pad));
        }

        .body {
          flex: 1 1 auto;
          min-block-size: 0;
          color: var(--und-fg-default, #0a1317);
        }

        .footer {
          position: relative;
          z-index: 1;
          display: flex;
          flex-wrap: wrap;
          gap: var(--und-gap-inline-sm, var(--und-space-2, 0.5rem));
          align-items: center;
          margin-block-start: var(--_gap);
        }

        .heading {
          margin: 0;
          font-size: var(--und-card-heading-size, var(--und-text-heading-sm-size, 1.0625rem));
          font-weight: var(--und-text-heading-sm-weight, 700);
          line-height: var(--und-text-heading-sm-lh, 1.4118);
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

        /* Hover and press tint the whole card from a layer above its content. */
        .interactive {
          transition: border-color var(--und-duration-fast, 175ms)
            var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
        }

        .interactive::after {
          content: '';
          position: absolute;
          inset: 0;
          z-index: 2;
          border-radius: inherit;
          background-color: var(--_overlay, transparent);
          pointer-events: none;
          transition: background-color var(--und-duration-fast, 175ms)
            var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
        }

        @media (hover: hover) {
          .interactive:has(.link:hover) {
            --_overlay: var(
              --und-card-overlay-hover,
              color-mix(in srgb, var(--und-fg-default, #0a1317) 5%, transparent)
            );

            border-color: var(--_border-hover, var(--und-border-default, #ccd3db));
          }
        }

        .interactive:has(.link:active) {
          --_overlay: var(
            --und-card-overlay-pressed,
            color-mix(in srgb, var(--und-fg-default, #0a1317) 10%, transparent)
          );
        }

        .interactive:has(.link:focus-visible) {
          outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #0064e0);
          outline-offset: var(--und-focus-offset, 3px);
        }

        @supports not selector(:has(*)) {
          .link:focus-visible {
            outline-color: var(--und-focus-ring, #0064e0);
          }
        }

        .empty {
          display: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .interactive,
          .interactive::after {
            transition: none;
          }
        }

        @media (forced-colors: active) {
          .card {
            border-color: CanvasText;
            transition: none;
          }

          /* Borderless variants keep a hairline in forced colours so the card edge stays visible. */
          :host(:is([variant='filled'], [variant='muted'], [variant='transparent'])) .card {
            --_bw: var(--und-border-width-thin, 1px);
          }

          .interactive:has(.link:focus-visible) {
            outline-color: Highlight;
          }
        }
      }
    `,
    ...tintRules,
    ...paddingRules,
  ];

  /**
   * Surface style. `default` (and its alias `outlined`) is a surface with a
   * hairline border; `muted` (alias `filled`) is a tinted surface without a
   * border; `transparent` has neither; `elevated` is `default` with a low shadow.
   * @attr variant
   */
  declare variant: CardVariant;

  /**
   * Inner padding as a space step (`0`, `0.5`, `1` ... `10`), the same scale as
   * `und-stack`. Unset keeps `--und-card-padding`.
   * @attr padding
   */
  declare padding: string | undefined;

  /**
   * Resting shadow depth (`none`, `low`, `med`, `high`). Overrides the shadow
   * of `variant="elevated"`.
   * @attr elevation
   */
  declare elevation: CardElevation | undefined;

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
    this.variant = 'default';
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
