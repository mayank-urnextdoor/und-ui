/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';

export type ProgressVariant = 'linear' | 'circular';
export type ProgressTone = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';
export type ProgressSize = 'sm' | 'md' | 'lg';

/**
 * Shows how far a task has progressed (`role="progressbar"`). Without a
 * `value` it is indeterminate: `aria-valuenow` is omitted and the indicator
 * animates. The value text is a locale-formatted percentage
 * (`Intl.NumberFormat`), unless `value-text` overrides it. With `show-label`
 * the label is also shown above the bar, and with `show-value` the value
 * text next to it (both hidden from assistive technology, which already gets
 * them from the progressbar). `disabled` dims a cancelled or paused bar.
 *
 * @summary Determinate or indeterminate progress, as a bar or a ring.
 * @tag und-progress
 *
 * @csspart base - The progressbar element (track).
 * @csspart indicator - The filled part.
 * @csspart header - The row above the bar (with `show-label` or `show-value`).
 * @csspart label - The visible label.
 * @csspart value - The visible value text.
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
    showLabel: { type: Boolean, attribute: 'show-label', reflect: true },
    showValue: { type: Boolean, attribute: 'show-value', reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_color: var(--und-progress-color, var(--und-accent-solid, #0064e0));
        --_track: var(--und-progress-track, var(--und-bg-muted, #0536590c));
        --_thickness: var(--und-progress-thickness, 0.5rem);
        --_size: var(--und-progress-size, 2.5rem);

        display: block;
        min-inline-size: 48px;
      }

      :host([variant='circular']) {
        display: inline-block;
        min-inline-size: 0;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      :host([tone='success']) {
        --_color: var(--und-progress-color, var(--und-status-success-fg, #09441f));
      }

      :host([tone='warning']) {
        --_color: var(--und-progress-color, var(--und-status-warning-fg, #753f07));
      }

      :host([tone='danger']) {
        --_color: var(--und-progress-color, var(--und-status-danger-fg, #7b0210));
      }

      :host([tone='neutral']),
      :host([disabled]) {
        --_color: var(--und-progress-color, var(--und-fg-muted, #445564));
      }

      :host([size='sm']) {
        --_thickness: var(--und-progress-thickness-sm, 0.25rem);
        --_size: var(--und-progress-size-sm, 1.5rem);
      }

      :host([size='lg']) {
        --_thickness: var(--und-progress-thickness-lg, 0.75rem);
        --_size: var(--und-progress-size-lg, 3.5rem);
      }

      .header {
        display: flex;
        gap: var(--und-space-2, 0.5rem);
        align-items: baseline;
        justify-content: space-between;
        margin-block-end: var(--und-space-1, 0.25rem);
        font-size: var(--und-text-body-sm-size, 0.875rem);
        line-height: 1.4286;
      }

      .label {
        color: var(--und-fg-default, #0a1317);
        font-weight: var(--und-font-weight-medium, 500);
      }

      .value {
        color: var(--und-fg-muted, #445564);
        font-weight: var(--und-font-weight-regular, 400);
        font-variant-numeric: tabular-nums;
      }

      :host([disabled]) .label,
      :host([disabled]) .value {
        color: var(--und-fg-disabled, #a4b0bc);
      }

      :host([disabled]) .track,
      :host([disabled]) .ring {
        opacity: var(--und-disabled-opacity, 0.5);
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
        transition: inline-size var(--und-duration-medium, 410ms)
          var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
      }

      .indeterminate .bar {
        inline-size: 40%;
        animation: und-progress-slide 1.5s ease-in-out infinite;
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
        transition: stroke-dashoffset var(--und-duration-medium, 410ms)
          var(--und-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
      }

      .rtl .ring {
        transform: scaleX(-1);
      }

      .indeterminate .ring {
        animation: und-progress-spin var(--und-duration-slow-min, 730ms) linear infinite;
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
          animation: und-progress-pulse 1.6s ease-in-out infinite;
        }

        .indeterminate .ring {
          animation: und-progress-pulse 1.6s ease-in-out infinite;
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

        :host([disabled]) .bar {
          background-color: GrayText;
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
   * Color intent of the indicator (`neutral` is the secondary text colour).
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

  /**
   * Shows the label above the bar.
   * @attr show-label
   */
  declare showLabel: boolean;

  /**
   * Shows the value text above the bar, at the inline end (not when
   * indeterminate).
   * @attr show-value
   */
  declare showValue: boolean;

  /**
   * Dims the bar and its text, for a cancelled or paused task.
   * @attr disabled
   */
  declare disabled: boolean;

  readonly #locale = new LocaleDirController(this);

  constructor() {
    super();
    this.max = 100;
    this.variant = 'linear';
    this.tone = 'primary';
    this.size = 'md';
    this.showLabel = false;
    this.showValue = false;
    this.disabled = false;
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
    const valueShown = this.showValue && determinate;
    const header =
      this.showLabel || valueShown
        ? html`<div part="header" class="header" aria-hidden="true">
            <span part="label" class="label">${this.showLabel ? (this.label ?? '') : ''}</span>${
              valueShown
                ? html`<span part="value" class="value">${this.#valueText(current, max)}</span>`
                : nothing
            }
          </div>`
        : nothing;
    return html`${header}
      <div
        part="base"
        class="${this.variant === 'circular' ? 'circular' : 'track'} ${classes}"
        role="progressbar"
        aria-label=${this.label || nothing}
        aria-valuemin="0"
        aria-valuemax=${max}
        aria-valuenow=${determinate ? current : nothing}
        aria-valuetext=${determinate ? this.#valueText(current, max) : nothing}
        aria-disabled=${this.disabled ? 'true' : nothing}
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
