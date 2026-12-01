import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

export type BadgeTone = 'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'danger';
export type BadgeVariant = 'solid' | 'soft' | 'outline';
export type BadgeSize = 'sm' | 'md' | 'lg';

/**
 * A short, static status or count label. Not interactive (use a button or a
 * future tag/chip for removable items). The text is the content, so a count
 * on an icon needs its meaning in the parent's accessible name
 * ("3 unread notifications"), not in the badge alone.
 *
 * @summary Static status, count or category label.
 * @tag und-badge
 *
 * @slot - Badge text.
 *
 * @csspart base - The badge box.
 * @csspart dot - The status dot (with `dot`).
 *
 * @cssprop [--und-badge-bg] - Background color.
 * @cssprop [--und-badge-fg] - Text color.
 * @cssprop [--und-badge-border] - Border color.
 * @cssprop [--und-badge-radius] - Corner radius.
 */
export class UndBadge extends UndElement {
  static override tagName = 'und-badge';

  static override properties = {
    tone: { reflect: true },
    variant: { reflect: true },
    size: { reflect: true },
    dot: { type: Boolean, reflect: true },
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
        --_solid: var(--und-bg-inverse, #23252c);
        --_on: var(--und-fg-inverse, #fcfdfe);
        --_text: var(--und-fg-default, #23252c);
        --_subtle: var(--und-bg-muted, #f1f2f6);
        --_line: var(--und-border-default, #c8c9d1);
        --_bg: var(--_subtle);
        --_fg: var(--_text);
        --_border: transparent;

        box-sizing: border-box;
        display: inline-flex;
        gap: 0.375em;
        align-items: center;
        min-block-size: 1.5rem;
        padding-block: 0;
        padding-inline: 0.5rem;
        border: var(--und-border-width-thin, 1px) solid var(--und-badge-border, var(--_border));
        border-radius: var(--und-badge-radius, var(--und-shape-chip, 9999px));
        background-color: var(--und-badge-bg, var(--_bg));
        color: var(--und-badge-fg, var(--_fg));
        font: inherit;
        font-size: 0.8125rem;
        font-weight: var(--und-font-weight-medium, 500);
        line-height: 1.5;
        white-space: nowrap;
        unicode-bidi: plaintext;
      }

      :host([tone='primary']) .badge {
        --_solid: var(--und-accent-solid, #504bf2);
        --_on: var(--und-fg-on-accent, #fff);
        --_text: var(--und-accent-fg, #4b4dd5);
        --_subtle: var(--und-accent-bg, #eff2fe);
        --_line: var(--und-accent-border, #bcc7f9);
      }

      :host([tone='info']) .badge {
        --_solid: var(--und-status-info-solid, #0172cd);
        --_on: var(--und-status-info-on-solid, #fff);
        --_text: var(--und-status-info-fg, #0065b7);
        --_subtle: var(--und-status-info-bg, #ecf3fb);
        --_line: var(--und-status-info-border, #b0cdef);
      }

      :host([tone='success']) .badge {
        --_solid: var(--und-status-success-solid, #018241);
        --_on: var(--und-status-success-on-solid, #fff);
        --_text: var(--und-status-success-fg, #03793c);
        --_subtle: var(--und-status-success-bg, #edf5ef);
        --_line: var(--und-status-success-border, #b4d3bb);
      }

      :host([tone='warning']) .badge {
        --_solid: var(--und-status-warning-solid, #f9b306);
        --_on: var(--und-status-warning-on-solid, #332201);
        --_text: var(--und-status-warning-fg, #835d02);
        --_subtle: var(--und-status-warning-bg, #f7f2ea);
        --_line: var(--und-status-warning-border, #dcc7a5);
      }

      :host([tone='danger']) .badge {
        --_solid: var(--und-status-danger-solid, #dd1d2c);
        --_on: var(--und-status-danger-on-solid, #fff);
        --_text: var(--und-status-danger-fg, #b81e27);
        --_subtle: var(--und-status-danger-bg, #fdefed);
        --_line: var(--und-status-danger-border, #f2bab4);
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
        min-block-size: 1.25rem;
        padding-inline: 0.375rem;
        font-size: 0.75rem;
      }

      :host([size='lg']) .badge {
        min-block-size: 1.75rem;
        padding-inline: 0.625rem;
        font-size: 0.875rem;
      }

      .dot {
        flex: none;
        inline-size: 0.5em;
        block-size: 0.5em;
        border-radius: 50%;
        background-color: currentcolor;
      }

      :host([variant='soft']) .dot,
      :host([variant='outline']) .dot {
        background-color: var(--_solid);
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
      ></slot
    ></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-badge': UndBadge;
  }
}
