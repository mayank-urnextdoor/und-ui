/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

export type SwipeActionVariant = 'accent' | 'neutral' | 'danger' | 'success' | 'warning';

/**
 * One action of an `und-swipe` panel: a native button that fills the
 * revealed area, with an optional icon above its label. Listen for `click`
 * (or the `und-swipe-action` event on the row, which also closes it).
 *
 * @summary An action revealed by swiping an `und-swipe` row.
 * @tag und-swipe-action
 *
 * @slot - The label.
 * @slot start - An icon above the label.
 *
 * @csspart base - The button.
 *
 * @cssprop [--und-swipe-action-min-width] - Minimum width of the action (default 4.5rem).
 */
export class UndSwipeAction extends UndElement {
  static override tagName = 'und-swipe-action';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override shadowRootOptions: ShadowRootInit = {
    ...UndElement.shadowRootOptions,
    delegatesFocus: true,
  };

  static override properties = {
    variant: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    label: {},
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_bg: var(--und-accent-solid, #504bf2);
        --_fg: var(--und-fg-on-accent, #fff);

        display: flex;
        min-inline-size: var(--und-swipe-action-min-width, 4.5rem);
      }

      :host([hidden]) {
        display: none;
      }

      :host([variant='neutral']) {
        --_bg: var(--und-bg-inverse, #23252c);
        --_fg: var(--und-fg-inverse, #fff);
      }

      :host([variant='danger']) {
        --_bg: var(--und-status-danger-solid, #dd1d2c);
      }

      :host([variant='success']) {
        --_bg: var(--und-status-success-solid, #018241);
      }

      :host([variant='warning']) {
        --_bg: var(--und-status-warning-solid, #f9b306);
        --_fg: var(--und-fg-default, #1c2024);
      }

      .base {
        box-sizing: border-box;
        display: flex;
        flex: 1;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--und-space-1, 0.25rem);
        padding-inline: var(--und-space-3, 0.75rem);
        border: 0;
        background-color: var(--_bg);
        color: var(--_fg);
        cursor: pointer;
        font: inherit;
        font-size: var(--und-text-body-sm-size, 0.875rem);
        font-weight: var(--und-font-weight-medium, 500);
        white-space: nowrap;
        -webkit-tap-highlight-color: transparent;
      }

      .base:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
      }

      .base:disabled {
        cursor: default;
        opacity: var(--und-disabled-opacity, 0.5);
      }

      ::slotted([slot='start']) {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      @media (forced-colors: active) {
        .base {
          border: var(--und-border-width-thin, 1px) solid ButtonText;
          background-color: ButtonFace;
          color: ButtonText;
        }
      }
    }
  `;

  /**
   * Color: `accent`, `neutral`, `danger`, `success` or `warning`.
   * @attr variant
   */
  declare variant: SwipeActionVariant;

  /**
   * Disables the action.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Accessible name when the visible label is an icon only.
   * @attr label
   */
  declare label: string | undefined;

  constructor() {
    super();
    this.variant = 'accent';
    this.disabled = false;
  }

  protected override render(): TemplateResult {
    return html`<button
      part="base"
      class="base"
      type="button"
      ?disabled=${this.disabled}
      aria-label=${this.label || nothing}
    >
      <slot name="start"></slot><slot></slot>
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-swipe-action': UndSwipeAction;
  }
}
