import { css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';

export type ProgressVariant = 'linear' | 'circular';
export type ProgressTone = 'primary' | 'success' | 'warning' | 'danger';
export type ProgressSize = 'sm' | 'md' | 'lg';

/**
 * Shows how far a task has progressed (`role="progressbar"`). Without a
 * `value` it is indeterminate: `aria-valuenow` is omitted and the indicator
 * animates. The value text is a locale-formatted percentage
 * (`Intl.NumberFormat`), unless `value-text` overrides it.
 *
 * @summary Determinate or indeterminate progress, as a bar or a ring.
 * @tag und-progress
 *
 * @csspart base - The progressbar element (track).
 * @csspart indicator - The filled part.
 *
 * @cssprop [--und-progress-color] - Indicator color.
 * @cssprop [--und-progress-track] - Track color.
 * @cssprop [--und-progress-thickness] - Bar height or ring stroke (md).
 * @cssprop [--und-progress-size] - Ring diameter (circular, md).
 */
export class UndProgress extends UndElement {
  static override tagName = 'und-progress';

  static override properties = {
    value: { type: Number },
    max: { type: Number },
    variant: { reflect: true },
    tone: { reflect: true },
    size: { reflect: true },
    label: {},
    valueText: { attribute: 'value-text' },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_color: var(--und-progress-color, var(--und-accent-solid, #504bf2));
        --_track: var(--und-progress-track, var(--und-bg-muted, #f1f2f6));
        --_thickness: var(--und-progress-thickness, 0.5rem);
        --_size: var(--und-progress-size, 2.5rem);

        display: block;
      }

      :host([variant='circular']) {
        display: inline-block;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      :host([tone='success']) {
        --_color: var(--und-progress-color, var(--und-status-success-solid, #018241));
      }

      :host([tone='warning']) {
        --_color: var(--und-progress-color, var(--und-status-warning-solid, #f9b306));
      }

      :host([tone='danger']) {
        --_color: var(--und-progress-color, var(--und-status-danger-solid, #dd1d2c));
      }

      :host([size='sm']) {
        --_thickness: var(--und-progress-thickness-sm, 0.25rem);
        --_size: var(--und-progress-size-sm, 1.5rem);
      }

      :host([size='lg']) {
        --_thickness: var(--und-progress-thickness-lg, 0.75rem);
        --_size: var(--und-progress-size-lg, 3.5rem);
      }

      .track {
        position: relative;
        display: block;
        block-size: var(--_thickness);
        overflow: hidden;
        border-radius: var(--und-radius-full, 9999px);
        background-color: var(--_track);
      }

      .bar {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        inline-size: var(--_value, 0%);
        border-radius: inherit;
        background-color: var(--_color);
        transition: inline-size var(--und-motion-reveal, 250ms) var(--und-ease-linear, linear);
      }

      .indeterminate .bar {
        inline-size: 40%;
        animation: und-progress-slide calc(2.5 * var(--und-motion-spinner, 800ms)) ease-in-out
          infinite;
      }

      @keyframes und-progress-slide {
        from {
          inset-inline-start: -40%;
        }

        to {
          inset-inline-start: 100%;
        }
      }

      .ring {
        display: block;
        inline-size: var(--_size);
        block-size: var(--_size);
      }

      .ring circle {
        fill: none;
        stroke-width: 4;
      }

      .ring .ring-track {
        stroke: var(--_track);
      }

      .ring .ring-bar {
        stroke: var(--_color);
        stroke-linecap: round;
        transform: rotate(-90deg);
        transform-origin: center;
        transition: stroke-dashoffset var(--und-motion-reveal, 250ms) var(--und-ease-linear, linear);
      }

      .rtl .ring {
        transform: scaleX(-1);
      }

      .indeterminate .ring {
        animation: und-progress-spin var(--und-motion-spinner, 800ms) linear infinite;
      }

      @keyframes und-progress-spin {
        to {
          transform: rotate(1turn);
        }
      }

      @keyframes und-progress-pulse {
        50% {
          opacity: 0.35;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .bar,
        .ring .ring-bar {
          transition: none;
        }

        /* No sliding or spinning: a full bar and a still ring pulse their opacity. */
        .indeterminate .bar {
          inset-inline-start: 0;
          inline-size: 100%;
          animation: und-progress-pulse var(--und-motion-spinner, 1600ms) ease-in-out infinite;
        }

        .indeterminate .ring {
          animation: und-progress-pulse var(--und-motion-spinner, 1600ms) ease-in-out infinite;
        }
      }

      @media (forced-colors: active) {
        .track {
          border: 1px solid CanvasText;
          background-color: Canvas;
        }

        .bar {
          background-color: Highlight;
        }

        .ring .ring-track {
          stroke: GrayText;
        }

        .ring .ring-bar {
          stroke: Highlight;
        }
      }
    }
  `;

  /**
   * Current value, from 0 to `max`. Leave it unset for an indeterminate
   * indicator.
   * @attr value
   */
  declare value: number | undefined;

  /**
   * Value at completion.
   * @attr max
   */
  declare max: number;

  /**
   * A horizontal bar or a ring.
   * @attr variant
   */
  declare variant: ProgressVariant;

  /**
   * Color intent of the indicator.
   * @attr tone
   */
  declare tone: ProgressTone;

  /**
   * Thickness (linear) or diameter (circular).
   * @attr size
   */
  declare size: ProgressSize;

  /**
   * Accessible name, such as "Uploading photo". Required.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Overrides the spoken value, such as "3 of 10 files".
   * @attr value-text
   */
  declare valueText: string | undefined;

  readonly #locale = new LocaleDirController(this);

  constructor() {
    super();
    this.max = 100;
    this.variant = 'linear';
    this.tone = 'primary';
    this.size = 'md';
  }

  protected override firstUpdated(changed: PropertyValues<this>): void {
    super.firstUpdated(changed);
    if (!this.label) {
      warnOnce('progress-label', '<und-progress> needs a `label` (its accessible name).');
    }
  }

  /**
   * The bar width is set through the CSSOM, not a `style` attribute: a strict
   * `style-src` CSP (no `'unsafe-inline'`) blocks style attributes written by
   * the template, which would leave the bar empty.
   */
  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    const bar = this.renderRoot.querySelector<HTMLElement>('.bar');
    if (!bar) return;
    const current = this.#current;
    const max = this.max > 0 ? this.max : 100;
    if (current === undefined) bar.style.removeProperty('--_value');
    else bar.style.setProperty('--_value', `${(current / max) * 100}%`);
  }

  /** The value clamped to 0..max, or `undefined` when indeterminate. */
  get #current(): number | undefined {
    const { value } = this;
    if (value == null || Number.isNaN(value)) return undefined;
    const max = this.max > 0 ? this.max : 100;
    return Math.min(Math.max(value, 0), max);
  }

  #valueText(current: number, max: number): string {
    if (this.valueText) return this.valueText;
    try {
      return new Intl.NumberFormat(this.#locale.lang || undefined, {
        style: 'percent',
        maximumFractionDigits: 0,
      }).format(current / max);
    } catch {
      return `${Math.round((current / max) * 100)}%`;
    }
  }

  protected override render(): TemplateResult {
    const current = this.#current;
    const max = this.max > 0 ? this.max : 100;
    const determinate = current !== undefined;
    const fraction = determinate ? current / max : 0;
    const classes = `${determinate ? '' : 'indeterminate'} ${this.#locale.isRtl ? 'rtl' : ''}`;
    const circumference = 2 * Math.PI * 18;
    const indicator =
      this.variant === 'circular'
        ? html`<svg class="ring" viewBox="0 0 44 44" aria-hidden="true" focusable="false">
            <circle class="ring-track" cx="22" cy="22" r="18"></circle>
            <circle
              part="indicator"
              class="ring-bar"
              cx="22"
              cy="22"
              r="18"
              stroke-dasharray=${circumference}
              stroke-dashoffset=${
                determinate ? circumference * (1 - fraction) : circumference * 0.7
              }
            ></circle>
          </svg>`
        : html`<span part="indicator" class="bar"></span>`;
    return html`<div
      part="base"
      class="${this.variant === 'circular' ? 'circular' : 'track'} ${classes}"
      role="progressbar"
      aria-label=${this.label || nothing}
      aria-valuemin="0"
      aria-valuemax=${max}
      aria-valuenow=${determinate ? current : nothing}
      aria-valuetext=${determinate ? this.#valueText(current, max) : nothing}
    >
      ${indicator}
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-progress': UndProgress;
  }
}
