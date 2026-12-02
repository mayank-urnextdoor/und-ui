import { css, html, nothing, svg, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';

export type StatusDotTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

/**
 * Each tone has its own shape, so the status does not rely on color alone
 * (WCAG 1.4.1): a ring, a dot, a dot with a check, a triangle, a diamond.
 */
const SHAPES: Record<StatusDotTone, ReturnType<typeof svg>> = {
  neutral: svg`<circle cx="8" cy="8" r="5" fill="none" stroke="currentColor" stroke-width="2"/>`,
  info: svg`<circle cx="8" cy="8" r="6" fill="currentColor"/>`,
  success: svg`<circle cx="8" cy="8" r="7" fill="currentColor"/><path d="m5 8.2 2 2L11 6" fill="none" stroke="Canvas" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  warning: svg`<path d="M8 1.5 15 14H1z" fill="currentColor"/>`,
  danger: svg`<path d="M8 1 15 8 8 15 1 8z" fill="currentColor"/>`,
};

/**
 * A small status marker (online, failed, pending). The shape changes with the
 * tone, so it is readable without color. Put the status in words: either as
 * the element's text (`<und-status-dot tone="success">Online</und-status-dot>`,
 * the dot is then decorative) or, for a dot on its own, in `label`, which
 * becomes its accessible name.
 *
 * @summary A status marker whose meaning is also in its shape and name.
 * @tag und-status-dot
 *
 * @slot - Optional visible status text.
 *
 * @csspart base - The wrapper.
 * @csspart dot - The shape.
 * @csspart text - The wrapper of the visible text.
 *
 * @cssprop [--und-status-dot-size] - Size of the shape.
 * @cssprop [--und-status-dot-color] - Color of the shape.
 */
export class UndStatusDot extends UndElement {
  static override tagName = 'und-status-dot';

  static override properties = {
    tone: { reflect: true },
    label: {},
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

      .base {
        --_color: var(--und-fg-muted, #62646e);

        display: inline-flex;
        gap: var(--und-space-2, 0.5rem);
        align-items: center;
        color: var(--und-fg-default, #23252c);
      }

      :host([tone='info']) .base {
        --_color: var(--und-status-info-fg, #0065b7);
      }

      :host([tone='success']) .base {
        --_color: var(--und-status-success-fg, #03793c);
      }

      :host([tone='warning']) .base {
        --_color: var(--und-status-warning-fg, #835d02);
      }

      :host([tone='danger']) .base {
        --_color: var(--und-status-danger-fg, #b81e27);
      }

      .dot {
        flex: none;
        inline-size: var(--und-status-dot-size, 0.75em);
        block-size: var(--und-status-dot-size, 0.75em);
        color: var(--und-status-dot-color, var(--_color));
      }

      .text.empty {
        display: none;
      }

      @media (forced-colors: active) {
        .dot {
          color: CanvasText;
        }
      }
    }
  `;

  /**
   * Color intent and shape.
   * @attr tone
   */
  declare tone: StatusDotTone;

  /**
   * Accessible name of a dot that has no visible text ("Online"). Ignored
   * when the element has text.
   * @attr label
   */
  declare label: string | undefined;

  #hasText = false;

  constructor() {
    super();
    this.tone = 'neutral';
  }

  #onText = (event: Event): void => {
    this.#hasText = (event.target as HTMLSlotElement)
      .assignedNodes()
      .some((node) => node.nodeType === Node.ELEMENT_NODE || Boolean(node.textContent?.trim()));
    this.requestUpdate();
  };

  protected override firstUpdated(): void {
    if (!this.label && !this.#hasText && !this.textContent?.trim()) {
      warnOnce(
        'status-dot-name',
        '<und-status-dot> needs visible text or a `label`; the shape alone is not a name.',
      );
    }
  }

  protected override render(): TemplateResult {
    const named = !this.#hasText && Boolean(this.label);
    return html`<span
      part="base"
      class="base"
      role=${named ? 'img' : nothing}
      aria-label=${named ? (this.label as string) : nothing}
    >
      <svg part="dot" class="dot" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        ${SHAPES[this.tone] ?? SHAPES.neutral}
      </svg>
      <span part="text" class="text ${this.#hasText ? '' : 'empty'}"
        ><slot @slotchange=${this.#onText}></slot
      ></span>
    </span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-status-dot': UndStatusDot;
  }
}
