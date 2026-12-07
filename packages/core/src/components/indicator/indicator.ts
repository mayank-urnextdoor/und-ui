/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, svg, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';

/** Which picture the indicator draws. */
export type IndicatorType = 'checkbox' | 'radio' | 'check';
/** The state to draw. `indeterminate` only applies to `checkbox`. */
export type IndicatorState = 'unchecked' | 'checked' | 'indeterminate';
export type IndicatorSize = 'sm' | 'md';

/**
 * A decorative control visual: the box a checkbox draws, the circle a radio
 * draws, or the check mark on a chosen option. It turns a state into a
 * picture and nothing else: it is always `aria-hidden`, takes no focus and
 * has no role. The control that owns it keeps the input, role, name, state
 * and keyboard behaviour.
 *
 * Use it to build custom rows (a selectable `und-item`, a listbox option, a
 * card) that need the same mark as the built-in controls. Children replace
 * the mark (for example a small spinner while a change is pending).
 *
 * Hover tint comes from the owner: set `--und-indicator-hover: 1` on the
 * hovered row (the CSS layer ships `.und-indicator-scope` for that), so a
 * row hover tints the box without any JavaScript.
 *
 * @summary A decorative checkbox, radio or check mark for custom controls.
 * @tag und-indicator
 *
 * @slot - Optional content drawn inside the chrome instead of the mark.
 *
 * @csspart base - The box, circle or glyph wrapper.
 * @csspart mark - The check mark, indeterminate bar or radio dot.
 *
 * @cssprop [--und-indicator-size] - Box size (20px for sm, 24px for md).
 * @cssprop [--und-indicator-color] - Fill and border of a checked indicator.
 * @cssprop [--und-indicator-on-color] - Color of the mark on the fill.
 * @cssprop [--und-indicator-border-color] - Border of an unchecked indicator.
 * @cssprop [--und-indicator-radius] - Corner radius of the checkbox box.
 * @cssprop [--und-indicator-hover] - 1 while the owning row is hovered (tints the box), else 0.
 */
export class UndIndicator extends UndElement {
  static override tagName = 'und-indicator';

  static override properties = {
    type: { reflect: true },
    state: { reflect: true },
    size: { reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_size: var(--und-indicator-size, 24px);
        --_accent: var(--und-indicator-color, var(--und-accent-solid, #504bf2));
        --_on: var(--und-indicator-on-color, var(--und-fg-on-accent, #fff));
        --_border: var(--und-indicator-border-color, var(--und-border-control, #8b8d98));
        --_bw: var(--und-border-width-thin, 1px);
        --_hover: var(--und-indicator-hover, 0);

        display: inline-flex;
        flex: none;
        vertical-align: middle;
      }

      :host([hidden]),
      .base.empty {
        display: none;
      }

      :host([size='sm']) {
        --_size: var(--und-indicator-size, 20px);
      }

      .base {
        box-sizing: border-box;
        display: flex;
        flex: none;
        align-items: center;
        justify-content: center;
        inline-size: var(--_size);
        block-size: var(--_size);
        border: var(--_bw) solid
          color-mix(in srgb, var(--_border), currentcolor calc(var(--_hover) * 20%));
        border-radius: var(--und-indicator-radius, var(--und-radius-inner, 6px));
        background-color: color-mix(
          in srgb,
          var(--und-bg-surface, #fff),
          currentcolor calc(var(--_hover) * 5%)
        );
        color: var(--und-fg-default, #1c2024);
        transition-property: background-color, border-color;
        transition-duration: var(--und-duration-fast, 175ms);
        transition-timing-function: var(--und-ease-move, ease);
      }

      :host([type='radio']) .base {
        border-radius: 50%;
      }

      :host(:not([state='unchecked'])) .base {
        border-color: color-mix(
          in srgb,
          var(--_accent),
          var(--und-fg-default, #1c2024) calc(var(--_hover) * 15%)
        );
        background-color: color-mix(
          in srgb,
          var(--_accent),
          var(--und-fg-default, #1c2024) calc(var(--_hover) * 15%)
        );
        color: var(--_on);
      }

      :host([disabled]) .base {
        --_hover: 0;

        border-color: var(--und-border-subtle, #d9d9e0);
        opacity: var(--und-disabled-opacity, 0.5);
      }

      :host([disabled][state='unchecked']) .base {
        background-color: var(--und-bg-muted, #f0f0f3);
      }

      /* The check type is a bare glyph: no chrome, accent colored. */
      :host([type='check']) .base {
        inline-size: var(--und-size-icon-sm, 1rem);
        block-size: var(--und-size-icon-sm, 1rem);
        border: 0;
        background: none;
        color: var(--und-indicator-color, var(--und-accent-fg, #4b4dd5));
      }

      :host([type='check'][disabled]) .base {
        color: var(--und-fg-disabled, #b9bbc6);
        opacity: 1;
      }

      .check {
        display: block;
        inline-size: calc((100% + 2 * var(--_bw)) * 14 / 24);
        block-size: calc((100% + 2 * var(--_bw)) * 14 / 24);
      }

      :host([size='sm']) .check {
        inline-size: calc((100% + 2 * var(--_bw)) * 12 / 20);
        block-size: calc((100% + 2 * var(--_bw)) * 12 / 20);
      }

      :host([type='check']) .check {
        inline-size: 100%;
        block-size: 100%;
      }

      .dash {
        display: block;
        inline-size: calc((100% + 2 * var(--_bw)) / 2);
        block-size: 2px;
        border-radius: var(--und-radius-full, 9999px);
        background-color: currentcolor;
      }

      .dot {
        --_dot: calc((100% + 2 * var(--_bw)) * 10 / 24);

        display: block;
        inline-size: var(--_dot);
        block-size: var(--_dot);
        border-radius: 50%;
        background-color: currentcolor;
      }

      :host([size='sm']) .dot {
        --_dot: calc((100% + 2 * var(--_bw)) * 8 / 20);
      }

      /* Whole pixels: a fractional dot renders as a rounded square. */
      @supports (width: round(1px, 1px)) {
        .dot {
          inline-size: round(var(--_dot), 1px);
          block-size: round(var(--_dot), 1px);
        }
      }

      ::slotted(*) {
        max-inline-size: 100%;
        max-block-size: 100%;
      }

      @media (prefers-reduced-motion: reduce) {
        .base {
          transition-duration: 0s;
        }
      }

      @media (forced-colors: active) {
        .base {
          border-color: CanvasText;
        }

        .dash,
        .dot {
          background-color: CanvasText;
        }

        .check {
          color: CanvasText;
        }
      }
    }
  `;

  /**
   * The picture: `checkbox` (a box with a check or a bar), `radio` (a circle
   * with a dot) or `check` (a bare check mark, drawn only when checked).
   * @attr type
   */
  declare type: IndicatorType;

  /**
   * The state to draw. `indeterminate` is a checkbox-only state; the other
   * types treat it as checked.
   * @attr state
   */
  declare state: IndicatorState;

  /**
   * Size: `sm` (20px) or `md` (24px).
   * @attr size
   */
  declare size: IndicatorSize;

  /**
   * Draws the disabled look. Purely visual: the owning control keeps the real
   * disabled semantics.
   * @attr disabled
   */
  declare disabled: boolean;

  #hasContent = false;

  constructor() {
    super();
    this.type = 'checkbox';
    this.state = 'unchecked';
    this.size = 'md';
    this.disabled = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    // Decorative by contract: set after any author attribute, so the
    // indicator is never announced next to the control that owns the name.
    if (!isServer) this.setAttribute('aria-hidden', 'true');
  }

  #mark(): TemplateResult | typeof nothing {
    const { type, state } = this;
    if (state === 'unchecked') return nothing;
    if (type === 'radio') return html`<span part="mark" class="dot"></span>`;
    if (type === 'checkbox' && state === 'indeterminate') {
      return html`<span part="mark" class="dash"></span>`;
    }
    return html`<svg part="mark" class="check" viewBox="0 0 10 10" focusable="false">
      ${svg`<path d="M8.5 2.5 4 7.5 1.5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`}
    </svg>`;
  }

  #onSlotChange = (event: Event): void => {
    const has = (event.target as HTMLSlotElement).assignedNodes().length > 0;
    if (has !== this.#hasContent) {
      this.#hasContent = has;
      this.requestUpdate();
    }
  };

  protected override render(): TemplateResult {
    // An unchosen check draws nothing and reserves no box, so an unmarked
    // row keeps the layout it would have without the indicator.
    const empty = this.type === 'check' && this.state === 'unchecked' && !this.#hasContent;
    return html`<span part="base" class="base ${empty ? 'empty' : ''}" aria-hidden="true"
      ><slot @slotchange=${this.#onSlotChange}>${this.#mark()}</slot></span
    >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-indicator': UndIndicator;
  }
}
