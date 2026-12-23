/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { CLOSE_GLYPH, TONE_GLYPHS, strokeIcon } from '../shared/status-icons.js';

/** Banner glyphs: the shared tone glyphs, with Astryx's circled cross for danger. */
const BANNER_GLYPHS = {
  ...TONE_GLYPHS,
  danger: svg`<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>`,
};
const CHEVRON_GLYPH = svg`<path d="m6 15 6-6 6 6"/>`;

export type BannerTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral';
export type BannerLive = 'off' | 'polite' | 'assertive';
export type BannerContainer = 'section' | 'card';
export type BannerElevation = 'none' | 'low' | 'med' | 'high';

/** Detail of the cancelable `und-dismiss` event. */
export interface BannerDismissDetail {
  reason: 'button';
}

/**
 * A page-level message bar: full width, square, usually at the top of the
 * page or of a section ("Scheduled maintenance on Sunday", "You are offline",
 * "Verify your email"), with optional actions and a dismiss button.
 *
 * `und-alert` is the other message component. Use an alert for feedback that
 * belongs to one part of the page (a form, a card), in the flow, with a
 * rounded box and a tone accent. Use a banner for something that is true of
 * the whole page or app: it spans the available width, has no radius (unless
 * `container="card"`), sits in
 * a single row that wraps on narrow screens, can stay at the top while
 * scrolling (`sticky`), and is a named region when it has a `label` so people
 * can jump to it. Like an alert it never moves focus, and `live` is `off` by
 * default so a banner that is there on load is not announced.
 *
 * @summary A full-width, page-level message bar.
 * @tag und-banner
 *
 * @slot - The message (set as the description when there is a heading).
 * @slot heading - Rich heading content; replaces the `heading` attribute.
 * @slot icon - Replaces the default decorative tone icon.
 * @slot actions - Buttons or links related to the message.
 * @slot content - Longer content in a panel under the bar (a list of changes).
 *   With `collapsible`, a chevron button shows and hides it.
 *
 * @csspart base - The bar.
 * @csspart icon - The icon wrapper.
 * @csspart message - The message wrapper (heading and text).
 * @csspart heading - The heading line.
 * @csspart actions - The actions wrapper.
 * @csspart dismiss - The dismiss button.
 * @csspart toggle - The expand and collapse button (with `collapsible`).
 * @csspart content - The panel around the `content` slot.
 *
 * @cssprop [--und-banner-padding-block] - Block padding.
 * @cssprop [--und-banner-padding-inline] - Inline padding.
 * @cssprop [--und-banner-gap] - Gap between icon, message, actions and the button.
 * @cssprop [--und-banner-z-index] - Stacking order when `sticky`.
 * @cssprop [--und-banner-radius] - Corner radius with `container="card"`.
 * @cssprop [--und-banner-control-size] - Size of the dismiss button.
 * @cssprop [--und-banner-overlay-hover] - Dismiss button tint on hover.
 * @cssprop [--und-banner-overlay-pressed] - Dismiss button tint while pressed.
 *
 * @fires {CustomEvent<{ open: boolean }>} und-open-change - The collapsible content was shown or hidden with the toggle.
 * @fires {CustomEvent<BannerDismissDetail>} und-dismiss - Before the banner hides after the dismiss button is pressed. Cancelable: call `preventDefault()` to keep it visible.
 */
export class UndBanner extends UndElement {
  static override tagName = 'und-banner';

  static override properties = {
    tone: { reflect: true },
    live: { reflect: true },
    dismissible: { type: Boolean, reflect: true },
    sticky: { type: Boolean, reflect: true },
    label: {},
    dismissLabel: { attribute: 'dismiss-label' },
    heading: {},
    container: { reflect: true },
    elevation: { reflect: true },
    description: {},
    collapsible: { type: Boolean, reflect: true },
    open: { type: Boolean, reflect: true },
    expandLabel: { attribute: 'expand-label' },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
      }

      :host([hidden]) {
        display: none;
      }

      :host([sticky]) {
        position: sticky;
        inset-block-start: 0;
        z-index: var(--und-banner-z-index, 10);
      }

      .banner {
        --_bg: var(--und-status-info-bg, #0082fb33);
        --_fg: var(--und-status-info-fg-strong, var(--und-status-info-fg, #042f97));

        box-sizing: border-box;
        display: flex;
        flex-wrap: wrap;
        gap: var(--und-banner-gap, var(--und-space-3, 0.75rem) var(--und-space-2, 0.5rem));
        align-items: center;
        padding-block: var(--und-banner-padding-block, var(--und-space-3, 0.75rem));
        padding-inline: var(--und-banner-padding-inline, var(--und-space-4, 1rem));
        border-radius: 0;
        background-color: var(--_bg);
        box-shadow: var(--_elevation, none);
        color: var(--_fg);
        font-size: var(--und-text-body-sm-size, 0.875rem);
        line-height: 1.4286;
      }

      :host(
          :is(
            :lang(hi),
            :lang(mr),
            :lang(ne),
            :lang(bn),
            :lang(gu),
            :lang(pa),
            :lang(ta),
            :lang(te),
            :lang(kn),
            :lang(ml),
            :lang(or),
            :lang(as),
            :lang(sa),
            :lang(kok)
          )
        )
        .banner {
        line-height: var(--und-text-body-md-lh-indic, 1.75);
      }

      :host([tone='success']) .banner {
        --_bg: var(--und-status-success-bg, #0b991f33);
        --_fg: var(--und-status-success-fg-strong, var(--und-status-success-fg, #09441f));
      }

      :host([tone='warning']) .banner {
        --_bg: var(--und-status-warning-bg, #e2a40033);
        --_fg: var(--und-status-warning-fg-strong, var(--und-status-warning-fg, #753f07));
      }

      :host([tone='danger']) .banner {
        --_bg: var(--und-status-danger-bg, #e3193b33);
        --_fg: var(--und-status-danger-fg-strong, var(--und-status-danger-fg, #7b0210));
      }

      :host([tone='neutral']) .banner {
        --_bg: var(--und-bg-muted, #0536590c);
        --_fg: var(--und-fg-default, #0a1317);
      }

      .root {
        display: flex;
        flex-direction: column;
      }

      :host([container='card']) .banner,
      :host([container='card']) .root {
        border-radius: var(--und-banner-radius, var(--und-radius-xl, 12px));
      }

      :host([container='card']) .root.with-content .banner {
        border-end-start-radius: 0;
        border-end-end-radius: 0;
      }

      .root.with-content .banner {
        box-shadow: none;
      }

      .root.with-content {
        box-shadow: var(--_elevation, none);
      }

      .content {
        padding-block: var(--und-space-3, 0.75rem);
        padding-inline: var(--und-space-4, 1rem);
        border: var(--und-border-width, 1px) solid var(--und-border-default, #d4d4d4);
        border-block-start: 0;
        background-color: var(--und-bg-card, #fff);
        color: var(--und-fg-default, #0a1317);
        font-size: var(--und-text-body-sm-size, 0.875rem);
      }

      :host([container='card']) .content {
        border-end-start-radius: var(--und-banner-radius, var(--und-radius-xl, 12px));
        border-end-end-radius: var(--und-banner-radius, var(--und-radius-xl, 12px));
      }

      .content[hidden] {
        display: none;
      }

      .toggle svg {
        transition: transform var(--und-duration-fast, 175ms)
          var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
      }

      .toggle[aria-expanded='false'] svg {
        transform: rotate(180deg);
      }

      .description {
        color: var(--und-banner-description-fg, inherit);
      }

      :host([elevation='low']) .banner {
        --_elevation: var(--und-shadow-1, 0 1px 1px rgb(0 0 0 / 10%), 0 2px 8px rgb(0 0 0 / 10%));
      }

      :host([elevation='med']) .banner {
        --_elevation: var(--und-shadow-2, 0 1px 2px rgb(0 0 0 / 10%), 0 2px 12px rgb(0 0 0 / 10%));
      }

      :host([elevation='high']) .banner {
        --_elevation: var(--und-shadow-3, 0 2px 2px rgb(0 0 0 / 10%), 0 8px 24px rgb(0 0 0 / 10%));
      }

      /* With a heading, the icon and the controls line up with its first line. */
      .has-heading {
        align-items: flex-start;
      }

      .icon {
        display: inline-flex;
        flex: none;
        align-items: center;
        color: inherit;
      }

      .icon svg {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      .message {
        flex: 1 1 8rem;
        min-inline-size: 0;
        overflow-wrap: anywhere;
      }

      .heading {
        font-size: var(--und-text-label-md-size, 0.875rem);
        font-weight: var(--und-font-weight-semibold, 600);
      }

      .heading.empty {
        display: none;
      }

      .has-heading .text {
        font-size: var(--und-text-caption-size, 0.75rem);
        line-height: 1.6667;
      }

      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: var(--und-space-2, 0.5rem);
        align-items: center;
        color: var(--und-fg-default, #0a1317);
      }

      /* Under a heading the 28px controls centre on its 20px first line. */
      .has-heading .actions {
        margin-block: calc(var(--und-space-2, 0.5rem) - var(--und-space-3, 0.75rem));
      }

      .actions.empty {
        display: none;
      }

      .dismiss + .dismiss,
      .actions:not(.empty) + .dismiss {
        margin-inline-start: 0;
      }

      /* Like Astryx's end area, the controls sit flush after the message (no gap). */
      .actions.empty + .dismiss {
        margin-inline-start: calc(-1 * var(--und-space-2, 0.5rem));
      }

      .dismiss {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        min-inline-size: var(--und-banner-control-size, 28px);
        min-block-size: var(--und-banner-control-size, 28px);
        margin: calc(var(--und-space-2, 0.5rem) - var(--und-space-3, 0.75rem)) 0;
        margin-inline-start: auto;
        padding: 0;
        border: 0;
        border-radius: var(--und-radius-lg, 8px);
        background-color: transparent;
        color: inherit;
        font: inherit;
        cursor: pointer;
        transition: background-color var(--und-duration-fast, 175ms)
          var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
      }

      @media (hover: hover) {
        .dismiss:hover,
        .toggle:hover {
          background-color: var(
            --und-banner-overlay-hover,
            color-mix(in srgb, var(--und-fg-default, #0a1317) 5%, transparent)
          );
        }
      }

      .dismiss:active {
        background-color: var(
          --und-banner-overlay-pressed,
          color-mix(in srgb, var(--und-fg-default, #0a1317) 10%, transparent)
        );
      }

      .dismiss:focus-visible {
        outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #0064e0);
        outline-offset: var(--und-focus-offset, 3px);
      }

      .dismiss svg {
        inline-size: 1rem;
        block-size: 1rem;
      }

      @media (pointer: coarse) {
        .dismiss {
          min-inline-size: var(--und-target-min-coarse, 44px);
          min-block-size: var(--und-target-min-coarse, 44px);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .dismiss,
        .toggle svg {
          transition: none;
        }
      }

      @media (forced-colors: active) {
        .banner {
          outline: 1px solid CanvasText;
          outline-offset: -1px;
        }

        .icon {
          color: CanvasText;
        }

        .dismiss {
          border: 1px solid ButtonText;
          color: ButtonText;
        }

        .dismiss:focus-visible {
          outline-color: Highlight;
        }
      }
    }
  `;

  /**
   * Color intent and default icon.
   * @attr tone
   */
  declare tone: BannerTone;

  /**
   * Live region behaviour. `off` for a banner that is there on load;
   * `polite` (role `status`) or `assertive` (role `alert`) for one that
   * appears or changes later. A live banner is not also a region.
   * @attr live
   */
  declare live: BannerLive;

  /**
   * Shows a dismiss button; pressing it fires `und-dismiss` and hides the banner.
   * @attr dismissible
   */
  declare dismissible: boolean;

  /**
   * Keeps the banner at the top of its scroll container while scrolling.
   * @attr sticky
   */
  declare sticky: boolean;

  /**
   * Makes the banner a named region (`role="region"`) so it is listed among
   * the page landmarks. Leave it out for a short-lived banner.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Accessible name of the dismiss button (localise it).
   * @attr dismiss-label
   */
  declare dismissLabel: string;

  /**
   * A short heading above the message (use the `heading` slot for rich
   * content). With a heading, the message is set smaller, as its description.
   * @attr heading
   */
  declare heading: string | undefined;

  /**
   * `section` (default): square, for the top of a page or section. `card`:
   * rounded, for a banner inside the page flow.
   * @attr container
   */
  declare container: BannerContainer;

  /**
   * Secondary text under the heading (the default slot adds to it).
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Adds a chevron button that shows and hides the `content` slot.
   * @attr collapsible
   */
  declare collapsible: boolean;

  /**
   * Whether the `content` slot is shown when `collapsible` (it always shows otherwise).
   * @attr open
   */
  declare open: boolean;

  /**
   * Accessible name of the expand and collapse button (localise it).
   * @attr expand-label
   */
  declare expandLabel: string;

  #hasContent = false;

  /**
   * Shadow depth (`none`, `low`, `med`, `high`), for a floating banner.
   * @attr elevation
   */
  declare elevation: BannerElevation | undefined;

  #ownedRole: string | null = null;
  #ownsLabel = false;

  #hasActions = false;
  #hasHeadingSlot = false;

  constructor() {
    super();
    this.tone = 'info';
    this.live = 'off';
    this.dismissible = false;
    this.sticky = false;
    this.dismissLabel = 'Dismiss';
    this.collapsible = false;
    this.open = false;
    this.expandLabel = 'Show details';
    this.container = 'section';
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (!changed.has('live') && !changed.has('label')) return;
    // A role attribute on the host (not ElementInternals) so every engine and
    // assistive technology treats the host and its slotted text as one unit.
    const role =
      this.live === 'assertive'
        ? 'alert'
        : this.live === 'polite'
          ? 'status'
          : this.label
            ? 'region'
            : null;
    if (role) this.setAttribute('role', role);
    else if (this.#ownedRole) this.removeAttribute('role');
    this.#ownedRole = role;
    if (role === 'region' && this.label) {
      this.setAttribute('aria-label', this.label);
      this.#ownsLabel = true;
    } else if (this.#ownsLabel) {
      this.removeAttribute('aria-label');
      this.#ownsLabel = false;
    }
  }

  /** Hides the banner as the dismiss button does (fires `und-dismiss`). */
  dismiss(): void {
    const proceed = this.emit<BannerDismissDetail>(
      'und-dismiss',
      { reason: 'button' },
      { cancelable: true },
    );
    if (proceed) this.hidden = true;
  }

  #toggle = (): void => {
    this.open = !this.open;
    this.emit<{ open: boolean }>('und-open-change', { open: this.open });
  };

  #onContent = (event: Event): void => {
    this.#hasContent = (event.target as HTMLSlotElement).assignedNodes().length > 0;
    this.requestUpdate();
  };

  #onActions = (event: Event): void => {
    this.#hasActions = (event.target as HTMLSlotElement).assignedNodes().length > 0;
    this.requestUpdate();
  };

  #onHeading = (event: Event): void => {
    const filled = (event.target as HTMLSlotElement)
      .assignedNodes()
      .some((node) => node.nodeType === Node.ELEMENT_NODE || Boolean(node.textContent?.trim()));
    if (filled === this.#hasHeadingSlot) return;
    this.#hasHeadingSlot = filled;
    this.requestUpdate();
  };

  protected override render(): TemplateResult {
    const hasHeading = Boolean(this.heading) || this.#hasHeadingSlot;
    const showContent = this.#hasContent && (!this.collapsible || this.open);
    return html`<div class="root ${showContent ? 'with-content' : ''}">
      <div part="base" class="banner ${hasHeading ? 'has-heading' : ''}">
        <span part="icon" class="icon"
          ><slot name="icon"
            >${strokeIcon(BANNER_GLYPHS[this.tone] ?? BANNER_GLYPHS.info)}</slot
          ></span
        >
        <div part="message" class="message">
          <div part="heading" class="heading ${hasHeading ? '' : 'empty'}">
            <slot name="heading" @slotchange=${this.#onHeading}>${this.heading}</slot>
          </div>
          <div class="text">
            ${
              this.description
                ? html`<span class="description">${this.description}</span>`
                : nothing
            }<slot></slot>
          </div>
        </div>
        <div part="actions" class="actions ${this.#hasActions ? '' : 'empty'}">
          <slot name="actions" @slotchange=${this.#onActions}></slot>
        </div>
        ${
          this.collapsible && this.#hasContent
            ? html`<button
                part="toggle"
                class="dismiss toggle"
                type="button"
                aria-label=${this.expandLabel}
                aria-expanded=${this.open ? 'true' : 'false'}
                aria-controls="content"
                @click=${this.#toggle}
              >
                ${strokeIcon(CHEVRON_GLYPH)}
              </button>`
            : nothing
        }${
          this.dismissible
            ? html`<button
                part="dismiss"
                class="dismiss"
                type="button"
                aria-label=${this.dismissLabel}
                @click=${() => this.dismiss()}
              >
                ${strokeIcon(CLOSE_GLYPH)}
              </button>`
            : nothing
        }
      </div>
      <div part="content" class="content" id="content" ?hidden=${!showContent}>
        <slot name="content" @slotchange=${this.#onContent}></slot>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-banner': UndBanner;
  }
}
