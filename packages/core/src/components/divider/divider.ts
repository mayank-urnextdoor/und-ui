import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

export type DividerOrientation = 'horizontal' | 'vertical';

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
 * @cssprop [--und-divider-color] - Line color.
 * @cssprop [--und-divider-thickness] - Line thickness.
 * @cssprop [--und-divider-spacing] - Space before and after the divider.
 */
export class UndDivider extends UndElement {
  static override tagName = 'und-divider';

  static override properties = {
    orientation: { reflect: true },
    decorative: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
        margin-block: var(--und-divider-spacing, var(--und-space-4, 1rem));
      }

      :host([orientation='vertical']) {
        display: inline-flex;
        align-self: stretch;
        min-block-size: 1em;
        margin-block: 0;
        margin-inline: var(--und-divider-spacing, var(--und-space-4, 1rem));
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      .divider {
        display: flex;
        gap: var(--und-gap-inline-md, 0.75rem);
        align-items: center;
        block-size: 100%;
        color: var(--und-fg-muted, #62646e);
        font-size: var(--und-text-body-sm-size, 0.875rem);
        line-height: 1.5;
      }

      :host([orientation='vertical']) .divider {
        flex-direction: column;
      }

      .line {
        flex: 1 1 0;
        border-block-start: var(--und-divider-thickness, var(--und-border-width-thin, 1px)) solid
          var(--und-divider-color, var(--und-border-subtle, #d6d8dd));
      }

      :host([orientation='vertical']) .line {
        border-block-start: 0;
        border-inline-start: var(--und-divider-thickness, var(--und-border-width-thin, 1px)) solid
          var(--und-divider-color, var(--und-border-subtle, #d6d8dd));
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
   * Purely visual: hides the divider from assistive technology.
   * @attr decorative
   */
  declare decorative: boolean;

  #label = '';

  constructor() {
    super();
    this.orientation = 'horizontal';
    this.decorative = false;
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
