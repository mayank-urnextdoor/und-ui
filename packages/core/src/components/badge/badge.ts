/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

export type BadgeTone = 'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'danger';
export type BadgeVariant = 'solid' | 'soft' | 'outline';
export type BadgeSize = 'sm' | 'md' | 'lg';
export type BadgeColor =
  'blue' | 'cyan' | 'gray' | 'green' | 'orange' | 'pink' | 'purple' | 'red' | 'teal' | 'yellow';

/**
 * A short, static status or count label. Not interactive (use a button or a
 * future tag/chip for removable items). The text is the content, so a count
 * on an icon needs its meaning in the parent's accessible name
 * ("3 unread notifications"), not in the badge alone.
 *
 * @summary Static status, count or category label.
 * @tag und-badge
 *
 * Long text is cut with an ellipsis when the badge is narrower than its text.
 * `color` picks a categorical colour (team, topic) and overrides `tone`.
 *
 * @slot - Badge text.
 * @slot icon - Optional decorative icon before the text.
 *
 * @csspart base - The badge box.
 * @csspart dot - The status dot (with `dot`).
 * @csspart label - The text wrapper (truncates with an ellipsis).
 *
 * @cssprop [--und-badge-bg] - Background color.
 * @cssprop [--und-badge-fg] - Text color.
 * @cssprop [--und-badge-border] - Border color.
 * @cssprop [--und-badge-radius] - Corner radius.
 * @cssprop [--und-badge-height] - Minimum height (default 20px at md, 16px sm, 24px lg).
 * @cssprop [--und-badge-neutral-bg] - Neutral soft fill (default: 10% of the text color).
 */
export class UndBadge extends UndElement {
  static override tagName = 'und-badge';

  static override properties = {
    tone: { reflect: true },
    variant: { reflect: true },
    size: { reflect: true },
    dot: { type: Boolean, reflect: true },
    color: { reflect: true },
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

      .badge {
        --_solid: var(--und-bg-inverse, #1b1b1b);
        --_on: var(--und-fg-inverse, #fff);
        --_text: var(--und-tone-gray-fg, #1b1b1b);
        --_subtle: var(--und-badge-neutral-bg, var(--und-tone-gray-bg, #e2e2e2));
        --_line: var(--und-border-default, #d4d4d4);
        --_bg: var(--_subtle);
        --_fg: var(--_text);
        --_border: transparent;
        --_bw: 0;
        --_height: var(--und-space-5, 1.25rem);

        box-sizing: border-box;
        display: inline-flex;
        gap: var(--und-space-1, 0.25rem);
        align-items: center;
        justify-content: center;
        min-inline-size: 0;
        max-inline-size: 100%;
        min-block-size: var(--und-badge-height, var(--_height));
        padding-block: 0;
        padding-inline: var(--und-space-2, 0.5rem);
        border: var(--_bw) solid var(--und-badge-border, var(--_border));
        border-radius: var(--und-badge-radius, var(--und-radius-full, 9999px));
        background-color: var(--und-badge-bg, var(--_bg));
        color: var(--und-badge-fg, var(--_fg));
        font: inherit;
        font-size: var(--und-text-caption-size, 0.75rem);
        font-weight: var(--und-font-weight-medium, 500);
        line-height: 1.6667;
        white-space: nowrap;
        unicode-bidi: plaintext;
      }

      :host([tone='primary']) .badge {
        --_solid: var(--und-accent-solid, #1b1b1b);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-accent-fg, #1b1b1b);
        --_subtle: var(--und-accent-bg, #d4d4d4);
        --_line: var(--und-accent-border, #1b1b1b);
      }

      :host([tone='info']) .badge {
        --_solid: var(--und-status-info-solid, #0074e2);
        --_on: var(--und-status-info-on-solid, #fff);
        --_text: var(--und-status-info-fg-strong, #003978);
        --_subtle: var(--und-status-info-bg, #b9d7ff);
        --_line: var(--und-status-info-border, #0067ce);
      }

      :host([tone='success']) .badge {
        --_solid: var(--und-status-success-solid, #198100);
        --_on: var(--und-status-success-on-solid, #fff);
        --_text: var(--und-status-success-fg-strong, #00490b);
        --_subtle: var(--und-status-success-bg, #bce0bb);
        --_line: var(--und-status-success-border, #2f7d33);
      }

      :host([tone='warning']) .badge {
        --_solid: var(--und-status-warning-solid, #ffce2f);
        --_on: var(--und-status-warning-on-solid, #111);
        --_text: var(--und-status-warning-fg-strong, #4b3900);
        --_subtle: var(--und-status-warning-bg, #fae19e);
        --_line: var(--und-status-warning-border, #836700);
      }

      :host([tone='danger']) .badge {
        --_solid: var(--und-status-danger-solid, #c9303a);
        --_on: var(--und-status-danger-on-solid, #fff);
        --_text: var(--und-status-danger-fg-strong, #76000c);
        --_subtle: var(--und-status-danger-bg, #ffc4be);
        --_line: var(--und-status-danger-border, #c0262c);
      }

      :host([color='blue']) .badge {
        --_solid: var(--und-tone-blue-fg, #003978);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-tone-blue-fg, #003978);
        --_subtle: var(--und-tone-blue-bg, #b9d7ff);
        --_line: var(--und-tone-blue-fg, #003978);
      }

      :host([color='cyan']) .badge {
        --_solid: var(--und-tone-cyan-fg, #004351);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-tone-cyan-fg, #004351);
        --_subtle: var(--und-tone-cyan-bg, #9ae2f4);
        --_line: var(--und-tone-cyan-fg, #004351);
      }

      :host([color='gray']) .badge {
        --_solid: var(--und-tone-gray-fg, #1b1b1b);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-tone-gray-fg, #1b1b1b);
        --_subtle: var(--und-tone-gray-bg, #e2e2e2);
        --_line: var(--und-tone-gray-fg, #1b1b1b);
      }

      :host([color='green']) .badge {
        --_solid: var(--und-tone-green-fg, #00490b);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-tone-green-fg, #00490b);
        --_subtle: var(--und-tone-green-bg, #bce0bb);
        --_line: var(--und-tone-green-fg, #00490b);
      }

      :host([color='orange']) .badge {
        --_solid: var(--und-tone-orange-fg, #622700);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-tone-orange-fg, #622700);
        --_subtle: var(--und-tone-orange-bg, #ffc7a1);
        --_line: var(--und-tone-orange-fg, #622700);
      }

      :host([color='pink']) .badge {
        --_solid: var(--und-tone-pink-fg, #70003f);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-tone-pink-fg, #70003f);
        --_subtle: var(--und-tone-pink-bg, #ffc0d7);
        --_line: var(--und-tone-pink-fg, #70003f);
      }

      :host([color='purple']) .badge {
        --_solid: var(--und-tone-purple-fg, #5c0e6c);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-tone-purple-fg, #5c0e6c);
        --_subtle: var(--und-tone-purple-bg, #f7d5ff);
        --_line: var(--und-tone-purple-fg, #5c0e6c);
      }

      :host([color='red']) .badge {
        --_solid: var(--und-tone-red-fg, #76000c);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-tone-red-fg, #76000c);
        --_subtle: var(--und-tone-red-bg, #ffc4be);
        --_line: var(--und-tone-red-fg, #76000c);
      }

      :host([color='teal']) .badge {
        --_solid: var(--und-tone-teal-fg, #00463d);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-tone-teal-fg, #00463d);
        --_subtle: var(--und-tone-teal-bg, #a9e2d6);
        --_line: var(--und-tone-teal-fg, #00463d);
      }

      :host([color='yellow']) .badge {
        --_solid: var(--und-tone-yellow-fg, #4b3900);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-tone-yellow-fg, #4b3900);
        --_subtle: var(--und-tone-yellow-bg, #fae19e);
        --_line: var(--und-tone-yellow-fg, #4b3900);
      }

      :host([tone='info']:not([variant='soft'], [variant='outline'])) .badge,
      :host([tone='success']:not([variant='soft'], [variant='outline'])) .badge,
      :host([tone='warning']:not([variant='soft'], [variant='outline'])) .badge,
      :host([tone='danger']:not([variant='soft'], [variant='outline'])) .badge {
        --_bg: var(--_solid);
        --_fg: var(--_on);
      }

      :host([variant='solid']) .badge {
        --_bg: var(--_solid);
        --_fg: var(--_on);
      }

      :host([variant='outline']) .badge {
        --_bg: transparent;
        --_bw: var(--und-border-width-thin, 1px);
        --_border: var(--_line);
      }

      :host([size='sm']) .badge {
        --_height: var(--und-space-4, 1rem);
        padding-inline: 0.375rem;
        font-size: 0.6875rem;
        line-height: 1.4545;
      }

      :host([size='lg']) .badge {
        --_height: var(--und-space-6, 1.5rem);
        padding-inline: 0.625rem;
        font-size: var(--und-text-label-md-size, 0.875rem);
        line-height: 1.4286;
      }

      .label {
        min-inline-size: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        unicode-bidi: isolate;
      }

      ::slotted([slot='icon']) {
        display: inline-flex;
        flex: none;
        inline-size: 1em;
        block-size: 1em;
      }

      .dot {
        flex: none;
        inline-size: 0.5em;
        block-size: 0.5em;
        border-radius: 50%;
        background-color: var(--_solid);
      }

      :host([variant='solid']) .dot {
        background-color: currentcolor;
      }

      @media (forced-colors: active) {
        .badge {
          border-color: CanvasText;
        }

        .dot {
          background-color: CanvasText;
        }

        :host([variant='solid']) .badge {
          forced-color-adjust: none;
          background-color: CanvasText;
          color: Canvas;
        }

        :host([variant='solid']) .dot {
          background-color: Canvas;
        }
      }
    }
  `;

  /**
   * Color intent.
   * @attr tone
   */
  declare tone: BadgeTone;

  /**
   * Visual style. Unset: status tones (`info`, `success`, `warning`, `danger`) are
   * solid and every other badge is a soft tint (the Astryx look).
   * @attr variant
   */
  declare variant: BadgeVariant | undefined;

  /**
   * Size of the badge.
   * @attr size
   */
  declare size: BadgeSize;

  /**
   * Shows a status dot before the text (decorative; the text carries the meaning).
   * @attr dot
   */
  declare dot: boolean;

  /**
   * Categorical colour (a tinted fill with dark text); overrides `tone`.
   * @attr color
   */
  declare color: BadgeColor | undefined;

  constructor() {
    super();
    this.tone = 'neutral';
    this.size = 'md';
    this.dot = false;
  }

  protected override render(): TemplateResult {
    return html`<span part="base" class="badge"
      >${this.dot ? html`<span part="dot" class="dot" aria-hidden="true"></span>` : nothing}<slot
        name="icon"
      ></slot
      ><span part="label" class="label"><slot></slot></span
    ></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-badge': UndBadge;
  }
}
