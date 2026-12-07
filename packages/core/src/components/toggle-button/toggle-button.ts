/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';
import { UndButton } from '../button/button.js';
import { buttonStyles } from '../button/button.styles.js';

/**
 * A button that toggles between pressed and unpressed. It is `und-button`
 * with `toggle` always on and the Astryx look: a quiet ghost button that
 * takes a soft neutral fill and a semibold label when pressed (Highlight in
 * forced colors). Use it for toolbar actions, view modes and formatting
 * controls. For an on/off setting use `und-switch`.
 *
 * Swap icons with `data-when="pressed"` and
 * `data-when="unpressed"` on elements in the `start` slot.
 *
 * Everything else (`size`, `disabled`, `loading`, `href`-less form behaviour,
 * `und-pressed-change`, `pressed`, `label` for icon-only use) is inherited
 * from `und-button`. Inside `und-toggle-button-group` the group owns the
 * pressed state.
 *
 * @summary A button with a pressed state.
 * @tag und-toggle-button
 *
 * @slot - The label.
 * @slot start - An icon before the label (elements with `data-when` swap on press).
 * @slot end - Content after the label.
 *
 * @fires {CustomEvent<{ pressed: boolean }>} und-pressed-change - About to change the pressed state. Cancelable.
 */
export class UndToggleButton extends UndButton {
  static override tagName = 'und-toggle-button';

  static override styles = [
    buttonStyles,
    css`
      @layer und.components {
        :host(und-toggle-button) .button[aria-pressed='true'] {
          --_bg: var(--und-bg-pressed, color-mix(in srgb, currentcolor 12%, transparent));
          --_bg-hover: var(--und-bg-pressed, color-mix(in srgb, currentcolor 12%, transparent));
          --_fg: var(--und-fg-default, #1c2024);
          --_border: transparent;

          box-shadow: none;
          font-weight: var(--und-font-weight-semibold, 600);
        }

        :host(:not([pressed])) ::slotted([data-when='pressed']),
        :host([pressed]) ::slotted([data-when='unpressed']) {
          display: none;
        }

        @media (forced-colors: active) {
          :host(und-toggle-button) .button[aria-pressed='true'],
          :host(und-toggle-button) .button[aria-pressed='true']:hover {
            border-color: Highlight;
            background-color: Highlight;
            color: HighlightText;
            forced-color-adjust: none;
          }
        }
      }
    `,
  ];

  constructor() {
    super();
    this.toggle = true;
    this.variant = 'ghost';
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-toggle-button': UndToggleButton;
  }
}
