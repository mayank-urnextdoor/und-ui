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
        --_solid: var(--und-bg-inverse, #0a1317);
        --_on: var(--und-fg-inverse, #fff);
        --_text: var(--und-fg-default, #0a1317);
        --_subtle: var(
          --und-badge-neutral-bg,
          color-mix(in srgb, var(--und-fg-default, #0a1317) 10%, transparent)
        );
        --_line: var(--und-border-default, #ccd3db);
        --_bg: var(--_subtle);
        --_fg: var(--_text);
        --_border: transparent;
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
        border: var(--und-border-width-thin, 1px) solid var(--und-badge-border, var(--_border));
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
        --_solid: var(--und-accent-solid, #0064e0);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-accent-fg, #042f97);
        --_subtle: var(--und-accent-bg, #0082fb33);
        --_line: var(--und-accent-border, #0064e0);
      }

      :host([tone='info']) .badge {
        --_solid: var(--und-status-info-solid, #0064e0);
        --_on: var(--und-status-info-on-solid, #fff);
        --_text: var(--und-status-info-fg, #042f97);
        --_subtle: var(--und-status-info-bg, #0082fb33);
        --_line: var(--und-status-info-border, #0064e0);
      }

      :host([tone='success']) .badge {
        --_solid: var(--und-status-success-solid, #0d8626);
        --_on: var(--und-status-success-on-solid, #fff);
        --_text: var(--und-status-success-fg, #09441f);
        --_subtle: var(--und-status-success-bg, #0b991f33);
        --_line: var(--und-status-success-border, #0d8626);
      }

      :host([tone='warning']) .badge {
        --_solid: var(--und-status-warning-solid, #e9af08);
        --_on: var(--und-status-warning-on-solid, #0a1317);
        --_text: var(--und-status-warning-fg, #753f07);
        --_subtle: var(--und-status-warning-bg, #e2a40033);
        --_line: var(--und-status-warning-border, #c58600);
      }

      :host([tone='danger']) .badge {
        --_solid: var(--und-status-danger-solid, #e3193b);
        --_on: var(--und-status-danger-on-solid, #fff);
        --_text: var(--und-status-danger-fg, #7b0210);
        --_subtle: var(--und-status-danger-bg, #e3193b33);
        --_line: var(--und-status-danger-border, #e3193b);
      }

      :host([color='blue']) .badge {
        --_solid: var(--und-color-blue-12, #042f97);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-color-blue-12, #042f97);
        --_subtle: var(--und-color-blue-a5, #0171e333);
        --_line: var(--und-color-blue-9, #0064e0);
      }

      :host([color='cyan']) .badge {
        --_solid: #014975;
        --_on: var(--und-fg-on-accent, #fff);
        --_text: #014975;
        --_subtle: #03a7d733;
        --_line: #089dd0;
      }

      :host([color='gray']) .badge {
        --_solid: var(--und-color-gray-12, #0a1317);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-color-gray-12, #0a1317);
        --_subtle: var(--und-color-gray-a5, #0a131733);
        --_line: var(--und-color-gray-9, #647685);
      }

      :host([color='green']) .badge {
        --_solid: var(--und-color-green-12, #09441f);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-color-green-12, #09441f);
        --_subtle: var(--und-color-green-a5, #24bb5e33);
        --_line: var(--und-color-green-9, #0d8626);
      }

      :host([color='orange']) .badge {
        --_solid: var(--und-color-saffron-12, #6b2203);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-color-saffron-12, #6b2203);
        --_subtle: var(--und-color-saffron-a5, #f2790233);
        --_line: var(--und-color-saffron-9, #eb6e00);
      }

      :host([color='pink']) .badge {
        --_solid: var(--und-color-pink-12, #650053);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-color-pink-12, #650053);
        --_subtle: var(--und-color-pink-a5, #e638b333);
        --_line: var(--und-color-pink-9, #f351c0);
      }

      :host([color='purple']) .badge {
        --_solid: var(--und-color-indigo-12, #3e0697);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-color-indigo-12, #3e0697);
        --_subtle: var(--und-color-indigo-a5, #7952ff33);
        --_line: var(--und-color-indigo-9, #9081ff);
      }

      :host([color='red']) .badge {
        --_solid: var(--und-color-red-12, #7b0210);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-color-red-12, #7b0210);
        --_subtle: var(--und-color-red-a5, #e3193b33);
        --_line: var(--und-color-red-9, #e3193b);
      }

      :host([color='teal']) .badge {
        --_solid: var(--und-color-teal-12, #083943);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-color-teal-12, #083943);
        --_subtle: var(--und-color-teal-a5, #0db7af33);
        --_line: var(--und-color-teal-9, #08a3a3);
      }

      :host([color='yellow']) .badge {
        --_solid: var(--und-color-amber-12, #753f07);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-color-amber-12, #753f07);
        --_subtle: var(--und-color-amber-a5, #e2a40033);
        --_line: var(--und-color-amber-9, #c58600);
      }

      :host([variant='solid']) .badge {
        --_bg: var(--_solid);
        --_fg: var(--_on);
      }

      :host([variant='outline']) .badge {
        --_bg: transparent;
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
   * Visual style.
   * @attr variant
   */
  declare variant: BadgeVariant;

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
    this.variant = 'soft';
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
