import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { spaceRules } from '../shared/layout.js';

export type SectionTone = 'default' | 'subtle';

/**
 * A page section. A `<section>` is only a landmark (role `region`) when it
 * has an accessible name, so this element names itself from `label`, or from
 * the text of its `heading` slot. Without either it is a plain grouping
 * element and adds nothing to the landmark list.
 *
 * Name only the sections that matter for navigation: too many regions make
 * the landmark list noisy.
 *
 * @summary A page section that becomes a named region landmark when labelled.
 * @tag und-section
 *
 * @slot - Section content.
 * @slot heading - The visible heading (use an `h2` to `h6`); its text names the region.
 *
 * @csspart base - The `<section>` element.
 * @csspart heading - The heading wrapper.
 * @csspart content - The content wrapper.
 *
 * @cssprop [--und-section-padding] - Inner padding (overrides `padding`).
 * @cssprop [--und-section-gap] - Space between heading and content.
 */
export class UndSection extends UndElement {
  static override tagName = 'und-section';

  static override properties = {
    label: {},
    padding: { reflect: true },
    tone: { reflect: true },
    _headingText: { state: true, attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
        min-inline-size: 0;
      }

      :host([hidden]) {
        display: none;
      }

      .section {
        display: flex;
        flex-direction: column;
        gap: var(--und-section-gap, var(--und-gap-stack-md, 1rem));
        box-sizing: border-box;
        padding: var(--und-section-padding, 0);
      }

      :host([tone='subtle']) .section {
        background-color: var(--und-bg-subtle, #f9f9fb);
        color: var(--und-fg-default, #23252c);
      }

      .heading:not(.has-heading) {
        display: none;
      }

      ${spaceRules((step) => `:host([padding='${step}']) .section`, 'padding', '--und-section-padding')}
    }
  `;

  /**
   * Accessible name of the region. Takes precedence over the heading text.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Inner padding, a space token step (`0` to `32`).
   * @attr padding
   */
  declare padding: string | undefined;

  /**
   * Background: `default` (none) or `subtle`.
   * @attr tone
   */
  declare tone: SectionTone | undefined;

  declare _headingText: string;

  constructor() {
    super();
    this._headingText = '';
  }

  #onHeadingSlot = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    this._headingText = slot
      .assignedNodes({ flatten: true })
      .map((node) => node.textContent ?? '')
      .join('')
      .replace(/\s+/g, ' ')
      .trim();
  };

  protected override render(): TemplateResult {
    const name = this.label?.trim() || this._headingText;
    return html`<section part="base" class="section" aria-label=${name || nothing}>
      <div part="heading" class="heading ${this._headingText ? 'has-heading' : ''}">
        <slot name="heading" @slotchange=${this.#onHeadingSlot}></slot>
      </div>
      <div part="content" class="content"><slot></slot></div>
    </section>`;
  }
}
