/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import {
  html,
  nothing,
  svg,
  type PropertyValues,
  type SVGTemplateResult,
  type TemplateResult,
} from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { alertStyles } from './alert.styles.js';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral';
export type AlertLive = 'off' | 'polite' | 'assertive';

/** Detail of the cancelable `und-dismiss` event. */
export interface AlertDismissDetail {
  reason: 'button';
}

const ICONS: Record<AlertTone, SVGTemplateResult> = {
  info: svg`<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>`,
  neutral: svg`<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>`,
  success: svg`<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>`,
  warning: svg`<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.5v.5"/>`,
  danger: svg`<path d="M8.3 3h7.4L21 8.3v7.4L15.7 21H8.3L3 15.7V8.3z"/><path d="M12 7.5V13M12 16.5v.5"/>`,
};

const icon = (content: SVGTemplateResult): TemplateResult =>
  html`<svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    ${content}
  </svg>`;

/**
 * An inline message with a tone (info, success, warning, danger, neutral).
 * Static content is not announced; set `live` to make an alert that is
 * inserted or changed later announce itself (`polite` maps to role `status`,
 * `assertive` to role `alert`). The tone icon is decorative, so the text must
 * carry the meaning; color is never the only signal.
 *
 * @summary Shows a short, important message in context.
 * @tag und-alert
 *
 * @slot - The message.
 * @slot title - A short heading for the message (the message is then set smaller, as its description).
 * @slot icon - Replaces the default tone icon (decorative).
 * @slot actions - Buttons or links related to the message.
 *
 * @csspart base - The alert container.
 * @csspart icon - The icon wrapper.
 * @csspart title - The title wrapper.
 * @csspart dismiss - The dismiss button.
 *
 * @cssprop [--und-alert-gap] - Gap between icon, content and dismiss button.
 * @cssprop [--und-alert-padding-block] - Block padding.
 * @cssprop [--und-alert-padding-inline] - Inline padding.
 * @cssprop [--und-alert-accent-width] - Width of the inline-start tone border (none by default).
 * @cssprop [--und-alert-radius] - Corner radius.
 * @cssprop [--und-alert-font-size] - Font size.
 * @cssprop [--und-alert-title-font-weight] - Font weight of the title.
 * @cssprop [--und-alert-control-size] - Size of the dismiss button.
 * @cssprop [--und-alert-overlay-hover] - Dismiss button tint on hover.
 * @cssprop [--und-alert-overlay-pressed] - Dismiss button tint while pressed.
 *
 * @fires {CustomEvent<AlertDismissDetail>} und-dismiss - Before the alert hides after the dismiss button is pressed. Cancelable: call `preventDefault()` to keep it visible.
 */
export class UndAlert extends UndElement {
  static override tagName = 'und-alert';
  static override styles = alertStyles;

  static override properties = {
    tone: { reflect: true },
    live: { reflect: true },
    dismissible: { type: Boolean, reflect: true },
    dismissLabel: { attribute: 'dismiss-label' },
  };

  /**
   * Color intent and default icon.
   * @attr tone
   */
  declare tone: AlertTone;

  /**
   * Live region behaviour. `off` (default) for content present on load;
   * `polite` (role `status`) or `assertive` (role `alert`) for messages that
   * appear or change while the user works.
   * @attr live
   */
  declare live: AlertLive;

  /**
   * Shows a dismiss button. Pressing it fires `und-dismiss` and hides the alert.
   * @attr dismissible
   */
  declare dismissible: boolean;

  /**
   * Accessible name of the dismiss button (localise it).
   * @attr dismiss-label
   */
  declare dismissLabel: string;

  #hasActions = false;
  #hasTitle = false;
  #ownsRole = false;

  constructor() {
    super();
    this.tone = 'info';
    this.live = 'off';
    this.dismissible = false;
    this.dismissLabel = 'Dismiss';
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (!changed.has('live')) return;
    // A role attribute on the host (not ElementInternals) so every engine and
    // assistive technology treats the host and its slotted text as one region.
    const role = this.live === 'assertive' ? 'alert' : this.live === 'polite' ? 'status' : null;
    if (role) this.setAttribute('role', role);
    else if (this.#ownsRole) this.removeAttribute('role');
    this.#ownsRole = role !== null;
  }

  /** Hides the alert as the dismiss button does (fires `und-dismiss`). */
  dismiss(): void {
    const proceed = this.emit<AlertDismissDetail>(
      'und-dismiss',
      { reason: 'button' },
      { cancelable: true },
    );
    if (proceed) this.hidden = true;
  }

  #onTitleChange = (event: Event): void => {
    const filled = (event.target as HTMLSlotElement)
      .assignedNodes()
      .some((node) => node.nodeType === Node.ELEMENT_NODE || Boolean(node.textContent?.trim()));
    if (filled === this.#hasTitle) return;
    this.#hasTitle = filled;
    this.requestUpdate();
  };

  #onActionsChange = (event: Event): void => {
    this.#hasActions = (event.target as HTMLSlotElement).assignedNodes().length > 0;
    this.requestUpdate();
  };

  protected override render(): TemplateResult {
    return html`<div part="base" class="alert ${this.#hasTitle ? 'has-title' : ''}">
      <span part="icon" class="icon"
        ><slot name="icon">${icon(ICONS[this.tone] ?? ICONS.info)}</slot></span
      >
      <div class="content">
        <span part="title" class="title"
          ><slot name="title" @slotchange=${this.#onTitleChange}></slot
        ></span>
        <slot></slot>
        <div class="actions ${this.#hasActions ? '' : 'empty'}">
          <slot name="actions" @slotchange=${this.#onActionsChange}></slot>
        </div>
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
              ${icon(svg`<path d="M6 6l12 12M18 6 6 18"/>`)}
            </button>`
          : nothing
      }
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-alert': UndAlert;
  }
}
