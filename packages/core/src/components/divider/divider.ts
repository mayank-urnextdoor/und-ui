/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

export type DividerOrientation = 'horizontal' | 'vertical';
export type DividerVariant = 'subtle' | 'strong';

/**
 * A thematic break between content. Semantic by default (`role="separator"`
 * with an orientation); `decorative` hides it from assistive technology.
 * Slotted text ("or") becomes the separator's accessible name.
 *
 * @summary Separates content, optionally with a label.
 * @tag und-divider
 *
 * @slot - Optional label shown in the middle of the line.
 *
 * @csspart base - The separator element.
 * @csspart line - Each line segment.
 * @csspart label - The label wrapper.
 *
 * @cssprop [--und-divider-color] - Line color (overrides `variant`).
 * @cssprop [--und-divider-thickness] - Line thickness.
 * @cssprop [--und-divider-spacing] - Space before and after the divider (default 0, as in Astryx; the parent's gap spaces it).
 * @cssprop [--und-divider-bleed] - How far a `full-bleed` divider reaches past its box on each side (default 1rem, the container padding).
 */
export class UndDivider extends UndElement {
  static override tagName = 'und-divider';

  static override properties = {
    orientation: { reflect: true },
    variant: { reflect: true },
    decorative: { type: Boolean, reflect: true },
    fullBleed: { type: Boolean, reflect: true, attribute: 'full-bleed' },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
        margin-block: var(--und-divider-spacing, 0);
      }

      :host([orientation='vertical']) {
        display: inline-flex;
        align-self: stretch;
        min-block-size: 1em;
        margin-block: 0;
        margin-inline: var(--und-divider-spacing, 0);
        vertical-align: middle;
      }

      :host([full-bleed]) {
        margin-inline: calc(var(--und-divider-bleed, var(--und-space-4, 1rem)) * -1);
      }

      :host([full-bleed][orientation='vertical']) {
        margin-block: calc(var(--und-divider-bleed, var(--und-space-4, 1rem)) * -1);
      }

      :host([hidden]) {
        display: none;
      }

      .divider {
        --_color: var(--und-border-subtle, #05365919);

        display: flex;
        gap: var(--und-space-3, 0.75rem);
        align-items: center;
        block-size: 100%;
        color: var(--und-fg-muted, #445564);
        font-size: var(--und-text-caption-size, 0.75rem);
        line-height: 1.6667;
      }

      :host([variant='strong']) .divider {
        --_color: var(--und-border-default, #ccd3db);
      }

      :host([orientation='vertical']) .divider {
        flex-direction: column;
      }

      .line {
        flex: 1 1 0;
        border-block-start: var(--und-divider-thickness, var(--und-border-width-thin, 1px)) solid
          var(--und-divider-color, var(--_color));
      }

      :host([orientation='vertical']) .line {
        border-block-start: 0;
        border-inline-start: var(--und-divider-thickness, var(--und-border-width-thin, 1px)) solid
          var(--und-divider-color, var(--_color));
      }

      .label:not(.has-label) {
        display: none;
      }

      .label:not(.has-label) + .line {
        display: none;
      }

      @media (forced-colors: active) {
        .line {
          border-color: CanvasText;
        }
      }
    }
  `;

  /**
   * Direction of the line.
   * @attr orientation
   */
  declare orientation: DividerOrientation;

  /**
   * Weight of the line: `subtle` (default) or `strong`.
   * @attr variant
   */
  declare variant: DividerVariant;

  /**
   * Reaches past the container padding to its edges (`--und-divider-bleed`).
   * @attr full-bleed
   */
  declare fullBleed: boolean;

  /**
   * Purely visual: hides the divider from assistive technology.
   * @attr decorative
   */
  declare decorative: boolean;

  #label = '';

  constructor() {
    super();
    this.orientation = 'horizontal';
    this.variant = 'subtle';
    this.decorative = false;
    this.fullBleed = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.#label = (this.textContent ?? '').replace(/\s+/g, ' ').trim();
  }

  #onSlotChange = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    this.#label = slot
      .assignedNodes({ flatten: true })
      .map((node) => node.textContent ?? '')
      .join('')
      .replace(/\s+/g, ' ')
      .trim();
    this.requestUpdate();
  };

  protected override render(): TemplateResult {
    const vertical = this.orientation === 'vertical';
    return html`<div
      part="base"
      class="divider"
      role=${this.decorative ? nothing : 'separator'}
      aria-orientation=${!this.decorative && vertical ? 'vertical' : nothing}
      aria-label=${!this.decorative && this.#label ? this.#label : nothing}
      aria-hidden=${this.decorative ? 'true' : nothing}
    >
      <span part="line" class="line"></span>
      <span part="label" class="label ${this.#label ? 'has-label' : ''}"
        ><slot @slotchange=${this.#onSlotChange}></slot
      ></span>
      <span part="line" class="line"></span>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-divider': UndDivider;
  }
}
