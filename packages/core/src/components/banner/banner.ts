import { css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { CLOSE_GLYPH, TONE_GLYPHS, strokeIcon } from '../shared/status-icons.js';

export type BannerTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral';
export type BannerLive = 'off' | 'polite' | 'assertive';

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
 * the whole page or app: it spans the available width, has no radius, sits in
 * a single row that wraps on narrow screens, can stay at the top while
 * scrolling (`sticky`), and is a named region when it has a `label` so people
 * can jump to it. Like an alert it never moves focus, and `live` is `off` by
 * default so a banner that is there on load is not announced.
 *
 * @summary A full-width, page-level message bar.
 * @tag und-banner
 *
 * @slot - The message.
 * @slot icon - Replaces the default decorative tone icon.
 * @slot actions - Buttons or links related to the message.
 *
 * @csspart base - The bar.
 * @csspart icon - The icon wrapper.
 * @csspart message - The message wrapper.
 * @csspart actions - The actions wrapper.
 * @csspart dismiss - The dismiss button.
 *
 * @cssprop [--und-banner-padding-block] - Block padding.
 * @cssprop [--und-banner-padding-inline] - Inline padding.
 * @cssprop [--und-banner-gap] - Gap between icon, message, actions and the button.
 * @cssprop [--und-banner-z-index] - Stacking order when `sticky`.
 *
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
        --_bg: var(--und-status-info-bg, #ecf3fb);
        --_border: var(--und-status-info-border, #b0cdef);
        --_fg: var(--und-status-info-fg, #0065b7);

        box-sizing: border-box;
        display: flex;
        flex-wrap: wrap;
        gap: var(--und-banner-gap, var(--und-space-2, 0.5rem) var(--und-space-3, 0.75rem));
        align-items: center;
        padding-block: var(--und-banner-padding-block, var(--und-space-2, 0.5rem));
        padding-inline: var(--und-banner-padding-inline, var(--und-space-4, 1rem));
        border-block-end: var(--und-border-width, 1px) solid var(--_border);
        background-color: var(--_bg);
        color: var(--und-fg-default, #23252c);
        font-size: var(--und-text-body-md-size, 1rem);
        line-height: var(--und-text-body-md-lh, 1.5);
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
        --_bg: var(--und-status-success-bg, #edf5ef);
        --_border: var(--und-status-success-border, #b4d3bb);
        --_fg: var(--und-status-success-fg, #03793c);
      }

      :host([tone='warning']) .banner {
        --_bg: var(--und-status-warning-bg, #f7f2ea);
        --_border: var(--und-status-warning-border, #dcc7a5);
        --_fg: var(--und-status-warning-fg, #835d02);
      }

      :host([tone='danger']) .banner {
        --_bg: var(--und-status-danger-bg, #fdefed);
        --_border: var(--und-status-danger-border, #f2bab4);
        --_fg: var(--und-status-danger-fg, #b81e27);
      }

      :host([tone='neutral']) .banner {
        --_bg: var(--und-bg-subtle, #f9f9fb);
        --_border: var(--und-border-subtle, #d6d8dd);
        --_fg: var(--und-fg-muted, #62646e);
      }

      .icon {
        display: inline-flex;
        flex: none;
        align-items: center;
        color: var(--_fg);
      }

      .icon svg {
        inline-size: 1.25em;
        block-size: 1.25em;
      }

      .message {
        flex: 1 1 16rem;
        min-inline-size: 0;
        overflow-wrap: anywhere;
      }

      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: var(--und-space-2, 0.5rem);
        align-items: center;
      }

      .actions.empty {
        display: none;
      }

      .dismiss {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        min-inline-size: var(--und-target-min, 24px);
        min-block-size: var(--und-target-min, 24px);
        margin: 0;
        margin-inline-start: auto;
        padding: 0;
        border: 0;
        border-radius: var(--und-radius-control, 0.375rem);
        background: transparent;
        color: inherit;
        font: inherit;
        cursor: pointer;
      }

      .dismiss:hover {
        background-color: color-mix(in srgb, var(--_fg) 12%, transparent);
      }

      .dismiss:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: var(--und-focus-ring-offset, 2px);
      }

      .dismiss svg {
        inline-size: 1em;
        block-size: 1em;
      }

      @media (pointer: coarse) {
        .dismiss {
          min-inline-size: var(--und-target-min-coarse, 44px);
          min-block-size: var(--und-target-min-coarse, 44px);
        }
      }

      @media (forced-colors: active) {
        .banner {
          border-block-end-color: CanvasText;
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

  #ownedRole: string | null = null;
  #ownsLabel = false;

  #hasActions = false;

  constructor() {
    super();
    this.tone = 'info';
    this.live = 'off';
    this.dismissible = false;
    this.sticky = false;
    this.dismissLabel = 'Dismiss';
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

  #onActions = (event: Event): void => {
    this.#hasActions = (event.target as HTMLSlotElement).assignedNodes().length > 0;
    this.requestUpdate();
  };

  protected override render(): TemplateResult {
    return html`<div part="base" class="banner">
      <span part="icon" class="icon"
        ><slot name="icon">${strokeIcon(TONE_GLYPHS[this.tone] ?? TONE_GLYPHS.info)}</slot></span
      >
      <div part="message" class="message"><slot></slot></div>
      <div part="actions" class="actions ${this.#hasActions ? '' : 'empty'}">
        <slot name="actions" @slotchange=${this.#onActions}></slot>
      </div>
      ${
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
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-banner': UndBanner;
  }
}
