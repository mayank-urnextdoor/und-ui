import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

export type SpinnerSize = 'sm' | 'md' | 'lg';

/**
 * An indeterminate loading indicator. It is a polite status (`role="status"`)
 * named by `label` ("Loading" by default; localize it). Inside something that
 * already announces its busy state, such as a loading button, set
 * `decorative`. Under reduced motion it stops turning and pulses
 * its opacity instead.
 *
 * @summary Shows that something is loading.
 * @tag und-spinner
 *
 * @csspart base - The spinning ring.
 *
 * @cssprop [--und-spinner-size] - Diameter (md).
 * @cssprop [--und-spinner-color] - Color of the moving arc.
 * @cssprop [--und-spinner-track] - Color of the track.
 */
export class UndSpinner extends UndElement {
  static override tagName = 'und-spinner';

  static override properties = {
    size: { reflect: true },
    label: {},
    decorative: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      .spinner {
        --_size: var(--und-spinner-size, var(--und-size-icon-md, 1.25rem));

        box-sizing: border-box;
        display: inline-block;
        inline-size: var(--_size);
        block-size: var(--_size);
        border: calc(var(--_size) / 8) solid var(--und-spinner-track, var(--und-bg-muted, #f1f2f6));
        border-block-start-color: var(--und-spinner-color, var(--und-accent-solid, #504bf2));
        border-radius: 50%;
        animation: und-spinner-spin var(--und-motion-spinner, 800ms) linear infinite;
      }

      :host([size='sm']) .spinner {
        --_size: var(--und-spinner-size-sm, var(--und-size-icon-sm, 1rem));
      }

      :host([size='lg']) .spinner {
        --_size: var(--und-spinner-size-lg, var(--und-size-icon-lg, 1.5rem));
      }

      @keyframes und-spinner-spin {
        to {
          transform: rotate(1turn);
        }
      }

      @keyframes und-spinner-pulse {
        50% {
          opacity: 0.35;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        /* No rotation: a slow opacity pulse still shows that work is going on. */
        .spinner {
          animation: und-spinner-pulse var(--und-motion-spinner, 1600ms) ease-in-out infinite;
        }
      }

      @media (forced-colors: active) {
        .spinner {
          border-color: GrayText;
          border-block-start-color: CanvasText;
        }
      }
    }
  `;

  /**
   * Size of the spinner.
   * @attr size
   */
  declare size: SpinnerSize;

  /**
   * Accessible name. Localize it.
   * @attr label
   */
  declare label: string;

  /**
   * Hides the spinner from assistive technology, for places that already
   * expose the busy state (a loading button, an `aria-busy` region).
   * @attr decorative
   */
  declare decorative: boolean;

  constructor() {
    super();
    this.size = 'md';
    this.label = 'Loading';
    this.decorative = false;
  }

  protected override render(): TemplateResult {
    return html`<span
      part="base"
      class="spinner"
      role=${this.decorative ? nothing : 'status'}
      aria-label=${this.decorative ? nothing : this.label}
      aria-hidden=${this.decorative ? 'true' : nothing}
    ></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-spinner': UndSpinner;
  }
}
