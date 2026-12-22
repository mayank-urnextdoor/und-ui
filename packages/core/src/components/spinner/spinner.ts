/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

export type SpinnerSize = 'sm' | 'md' | 'lg' | 'xl';
export type SpinnerShade = 'default' | 'subtle' | 'on-media' | 'inherit';

/**
 * An indeterminate loading indicator. It is a polite status (`role="status"`)
 * named by `label` ("Loading" by default; localize it). Inside something that
 * already announces its busy state, such as a loading button, set
 * `decorative`. A 135 degree arc with round caps turns on a track; under
 * reduced motion it turns slowly (one turn in three seconds).
 *
 * @summary Shows that something is loading.
 * @tag und-spinner
 *
 * @csspart base - The spinning ring.
 * @csspart label - The visible label (with `show-label` or slotted content).
 *
 * @slot - Rich visible label content, shown under the ring.
 *
 * @cssprop [--und-spinner-size] - Outer diameter at md (17px).
 * @cssprop [--und-spinner-size-sm] - Outer diameter at sm (12px).
 * @cssprop [--und-spinner-size-lg] - Outer diameter at lg (21px).
 * @cssprop [--und-spinner-size-xl] - Outer diameter at xl (32px).
 * @cssprop [--und-spinner-color] - Color of the moving arc.
 * @cssprop [--und-spinner-track] - Color of the track.
 */
export class UndSpinner extends UndElement {
  static override tagName = 'und-spinner';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    size: { reflect: true },
    shade: { reflect: true },
    label: {},
    decorative: { type: Boolean, reflect: true },
    showLabel: { type: Boolean, reflect: true, attribute: 'show-label' },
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

      /* A visible label (show-label or slotted content) sits under the ring. */
      :host(:state(labelled)) {
        flex-direction: column;
        gap: var(--und-space-2, 0.5rem);
        align-items: center;
      }

      .label {
        color: var(--und-fg-default, #000);
        font-size: var(--und-text-body-size, 0.875rem);
        font-weight: var(--und-font-weight-bold, 700);
        line-height: var(--und-text-body-lh, 1.4286);
        text-align: center;
      }

      .label[hidden] {
        display: none;
      }

      .spinner {
        --_size: var(--und-spinner-size, 20px);
        --_stroke: 3px;
        --_arc: var(--und-spinner-color, var(--und-accent-solid, #0064e0));
        --_track: var(--und-spinner-track, var(--und-border-default, #d4d4d4));
        --_cap: calc(50% + (var(--_size) - var(--_stroke)) * 0.3536);

        position: relative;
        box-sizing: border-box;
        display: inline-block;
        inline-size: var(--_size);
        block-size: var(--_size);
        border: var(--_stroke) solid var(--_track);
        border-radius: 50%;
      }

      .spinner::before {
        position: absolute;
        inset: calc(var(--_stroke) * -1);
        border-radius: 50%;
        background:
          radial-gradient(
              circle calc(var(--_stroke) / 2) at 50% calc(var(--_stroke) / 2),
              var(--_arc) 98%,
              transparent
            )
            no-repeat,
          radial-gradient(
              circle calc(var(--_stroke) / 2) at var(--_cap) var(--_cap),
              var(--_arc) 98%,
              transparent
            )
            no-repeat,
          conic-gradient(var(--_arc) 0 135deg, transparent 0);
        content: '';
        mask: radial-gradient(
          farthest-side,
          transparent calc(100% - var(--_stroke)),
          #000 calc(100% - var(--_stroke))
        );
        animation: und-spinner-spin var(--und-duration-slow-min, 730ms) linear infinite;
      }

      :host([size='sm']) .spinner {
        --_size: var(--und-spinner-size-sm, 14px);
        --_stroke: 2px;
      }

      :host([size='lg']) .spinner {
        --_size: var(--und-spinner-size-lg, 24px);
      }

      :host([size='xl']) .spinner {
        --_size: var(--und-spinner-size-xl, 36px);
        --_stroke: 4px;
      }

      :host([shade='subtle']) .spinner {
        --_arc: var(--und-spinner-color, var(--und-fg-muted, #445564));
      }

      :host([shade='on-media']) .spinner {
        --_arc: var(--und-spinner-color, #fff);
        --_track: var(--und-spinner-track, rgb(255 255 255 / 30%));
      }

      :host([shade='inherit']) .spinner {
        --_arc: currentcolor;
        --_track: color-mix(in srgb, currentcolor 30%, transparent);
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
        /* No turning: the ring stays still and pulses its opacity. */
        .spinner {
          animation: und-spinner-pulse var(--und-duration-slow-max, 1600ms) ease-in-out infinite;
        }

        .spinner::before {
          animation: none;
        }
      }

      @media (forced-colors: active) {
        .spinner {
          --_arc: CanvasText;

          border-color: GrayText;
        }

        .spinner::before {
          forced-color-adjust: none;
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
   * Colour: `default` (accent), `subtle` (secondary text colour), `on-media`
   * (white, for dark or photo backgrounds) or `inherit` (the current text
   * colour, such as inside a button).
   * @attr shade
   */
  declare shade: SpinnerShade;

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

  /**
   * Shows the `label` text under the ring. Rich content (a title and a
   * hint) can be slotted instead; the `label` attribute stays the spoken name.
   * @attr show-label
   */
  declare showLabel: boolean;

  #slotted = false;

  constructor() {
    super();
    this.size = 'md';
    this.shade = 'default';
    this.label = 'Loading';
    this.decorative = false;
    this.showLabel = false;
  }

  #onSlotChange = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    const filled = slot
      .assignedNodes({ flatten: true })
      .some((node) => node.nodeType === 1 || node.textContent?.trim());
    if (filled !== this.#slotted) {
      this.#slotted = filled;
      this.requestUpdate();
    }
  };

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    this.setCustomState('labelled', this.showLabel || this.#slotted);
  }

  protected override render(): TemplateResult {
    return html`<span
        part="base"
        class="spinner"
        role=${this.decorative ? nothing : 'status'}
        aria-label=${this.decorative ? nothing : this.label}
        aria-hidden=${this.decorative ? 'true' : nothing}
      ></span
      ><span
        part="label"
        class="label"
        aria-hidden="true"
        ?hidden=${!this.showLabel && !this.#slotted}
        >${this.showLabel && !this.#slotted ? this.label : nothing}<slot
          @slotchange=${this.#onSlotChange}
        ></slot
      ></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-spinner': UndSpinner;
  }
}
