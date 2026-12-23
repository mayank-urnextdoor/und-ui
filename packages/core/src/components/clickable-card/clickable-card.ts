/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type CSSResultGroup, type TemplateResult } from 'lit';
import { UndCard } from '../card/card.js';

/**
 * A card that acts as one control: a link with `href`, otherwise a button
 * that fires `click`. It uses the block-link pattern of `und-card`: the
 * heading holds the one real `<a>` or `<button>` and its hit area stretches
 * over the whole card, so there is no interactive element wrapped around
 * other interactive elements and the accessible name is just the heading.
 * Actions in the `footer` slot sit above the stretched area and stay
 * separately clickable (keep them few: a card with several actions is
 * usually better as a plain `und-card`).
 *
 * @summary A whole-card link or button without nested interactive elements.
 * @tag und-clickable-card
 *
 * @slot - Body content (text only; keep links and buttons in `footer`).
 * @slot media - Image or video at the top (decorative images need `alt=""`).
 * @slot heading - Heading text: the name of the link or button. Use a `span`.
 * @slot footer - Meta information and optional separate actions.
 *
 * @csspart base - The card surface.
 * @csspart link - The heading link or button.
 *
 * @cssprop [--und-card-padding] - Inner padding.
 * @cssprop [--und-card-radius] - Corner radius.
 * @cssprop [--und-card-bg] - Background.
 * @cssprop [--und-card-heading-size] - Font size of the heading (14px by default).
 * @cssprop [--und-card-overlay-hover] - Tint over the card on hover.
 * @cssprop [--und-card-overlay-pressed] - Tint over the card while pressed.
 */
export class UndClickableCard extends UndCard {
  static override tagName = 'und-clickable-card';

  static override styles: CSSResultGroup = [
    UndCard.styles ?? [],
    css`
      @layer und.components {
        /* The card title is a level-4 heading: 14/20 bold. */
        .heading {
          font-size: var(--und-card-heading-size, var(--und-type-heading-4-size, 0.875rem));
          font-weight: var(--und-type-heading-4-weight, 700);
          line-height: var(--und-type-heading-4-leading, 1.4286);
        }

        /* Title and body sit 4px apart; the footer is a further 8px below. */
        .card {
          --_gap: var(--und-space-1, 0.25rem);
        }

        .footer {
          margin-block-start: var(--und-space-2, 0.5rem);
        }

        button.link {
          margin: 0;
          padding: 0;
          border: 0;
          background: transparent;
          font: inherit;
          text-align: start;
          cursor: pointer;
        }

        .interactive {
          cursor: pointer;
        }

        :host([disabled]) .card {
          opacity: var(--und-disabled-opacity, 0.5);
        }

        button.link:disabled {
          cursor: default;
        }

        @media (forced-colors: active) {
          :host([disabled]) .card {
            border-color: GrayText;
            color: GrayText;
            opacity: 1;
          }
        }
      }
    `,
  ];

  static override properties = {
    ...UndCard.properties,
    disabled: { type: Boolean, reflect: true },
  };

  /**
   * Disables the card. A button is disabled natively; a link is not rendered.
   * @attr disabled
   */
  declare disabled: boolean;

  constructor() {
    super();
    this.disabled = false;
  }

  protected override isInteractive(): boolean {
    return !this.disabled;
  }

  protected override renderControl(
    href: string | undefined,
    heading: TemplateResult,
  ): TemplateResult {
    if (this.disabled && href !== undefined) {
      return html`<span part="link" class="link" aria-disabled="true">${heading}</span>`;
    }
    if (href !== undefined) return super.renderControl(href, heading);
    return html`<button part="link" class="link" type="button" ?disabled=${this.disabled}>
      ${heading}
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-clickable-card': UndClickableCard;
  }
}
