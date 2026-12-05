import { css, type PropertyValues } from 'lit';
import { warnOnce } from '../../base/UndElement.js';
import { buttonStyles } from '../button/button.styles.js';
import { UndButton } from '../button/button.js';

/**
 * Square, icon-only button. Same API as `und-button` (variants, tones,
 * sizes, toggle, link mode, commands), but `label` is required: it becomes
 * the accessible name, because an icon has no text to read.
 *
 * @summary An icon-only button with a required accessible label.
 * @tag und-icon-button
 *
 * @slot - The icon (decorative; mark it `aria-hidden="true"`).
 *
 * @csspart base - The native `<button>` (or `<a>` in link mode).
 * @csspart spinner - The loading indicator.
 *
 * @fires {CustomEvent<{ pressed: boolean }>} und-pressed-change - A toggle button is about to change its pressed state. Cancelable.
 *
 * @cssprop [--und-icon-button-size] - Inline and block size (md).
 * @cssprop [--und-icon-button-icon-size] - Size of the slotted icon (md).
 */
export class UndIconButton extends UndButton {
  static override tagName = 'und-icon-button';
  static override styles = [
    buttonStyles,
    css`
      @layer und.components {
        .button {
          --_height: var(--und-icon-button-size, var(--und-button-element-md, 2rem));

          inline-size: var(--_height);
          padding-inline: 0;
          font-size: var(--und-icon-button-icon-size, var(--und-size-icon-md, 1.25rem));
          line-height: 1;
        }

        :host([size='sm']) .button {
          --_height: var(--und-icon-button-size-sm, var(--und-button-element-sm, 1.75rem));

          padding-inline: 0;
          font-size: var(--und-icon-button-icon-size-sm, var(--und-size-icon-sm, 1rem));
        }

        :host([size='lg']) .button {
          --_height: var(--und-icon-button-size-lg, var(--und-button-element-lg, 2.25rem));

          padding-inline: 0;
          font-size: var(--und-icon-button-icon-size-lg, var(--und-size-icon-lg, 1.5rem));
        }

        ::slotted(svg) {
          inline-size: 1em;
          block-size: 1em;
        }

        @media (pointer: coarse) {
          .button {
            min-inline-size: max(var(--_height), var(--und-size-target-touch, 44px));
          }
        }
      }
    `,
  ];

  constructor() {
    super();
    this.variant = 'ghost';
    this.tone = 'neutral';
  }

  protected override firstUpdated(changed: PropertyValues<this>): void {
    super.firstUpdated(changed);
    if (!this.label) {
      warnOnce(
        'icon-button-label',
        '<und-icon-button> needs a `label`: it is the accessible name of an icon-only button.',
      );
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-icon-button': UndIconButton;
  }
}
