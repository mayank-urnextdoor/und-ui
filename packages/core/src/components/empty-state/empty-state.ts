import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { headingTag, toHeadingLevel } from '../shared/heading-tag.js';
import { indicLineHeight } from '../shared/indic.js';

type Region = 'icon' | 'heading' | 'description' | 'actions';

const hasContent = (slot: HTMLSlotElement): boolean =>
  slot
    .assignedNodes({ flatten: true })
    .some((node) => node.nodeType === Node.ELEMENT_NODE || Boolean(node.textContent?.trim()));

/**
 * What to show when a list, table or page has nothing to show yet: an icon,
 * a heading, a short explanation and the actions that fix it ("Create your
 * first project"). The heading is a real `h1` to `h6` (`heading-level`, 2 by
 * default), so choose the level that fits the page outline. Empty parts are
 * not rendered.
 *
 * @summary An empty or zero-data placeholder with an icon, text and actions.
 * @tag und-empty-state
 *
 * @slot icon - A decorative illustration or icon (give it `aria-hidden="true"`).
 * @slot heading - Rich heading content; replaces the `heading` attribute.
 * @slot - The explanation.
 * @slot actions - Buttons or links.
 *
 * @csspart base - The container.
 * @csspart icon - Wrapper of the icon slot.
 * @csspart heading - The heading element.
 * @csspart description - Wrapper of the explanation.
 * @csspart actions - Wrapper of the actions.
 *
 * @cssprop [--und-empty-state-padding] - Padding around the content.
 * @cssprop [--und-empty-state-max-width] - Widest the text grows.
 * @cssprop [--und-empty-state-icon-color] - Color of the icon slot.
 */
export class UndEmptyState extends UndElement {
  static override tagName = 'und-empty-state';

  static override properties = {
    heading: {},
    headingLevel: { type: Number, attribute: 'heading-level' },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
      }

      :host([hidden]) {
        display: none;
      }

      .base {
        --_lh-indic: var(--und-text-body-md-lh-indic, 1.75);

        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: var(--und-space-3, 0.75rem);
        align-items: center;
        padding: var(--und-empty-state-padding, var(--und-space-8, 2rem));
        color: var(--und-fg-muted, #62646e);
        font-size: var(--und-text-body-md-size, 1rem);
        line-height: var(--und-text-body-md-lh, 1.5);
        text-align: center;
      }

      ${indicLineHeight('.base')}

      .icon {
        color: var(--und-empty-state-icon-color, var(--und-fg-subtle, #62646e));
        font-size: 2.5rem;
      }

      .heading {
        --_lh-indic: var(--und-text-heading-md-lh-indic, 1.5);

        margin: 0;
        color: var(--und-fg-default, #23252c);
        font-size: var(--und-text-heading-md-size, 1.375rem);
        font-weight: var(--und-font-weight-semibold, 600);
        line-height: var(--und-text-heading-md-lh, 1.3);
        text-wrap: balance;
      }

      :host(
          :is(
            :lang(hi),
            :lang(mr),
            :lang(ne),
            :lang(bn),
            :lang(gu),
            :lang(pa),
            :lang(ta),
            :lang(te),
            :lang(kn),
            :lang(ml),
            :lang(or),
            :lang(as),
            :lang(sa),
            :lang(kok)
          )
        )
        .heading {
        line-height: var(--_lh-indic);
      }

      .description {
        max-inline-size: var(--und-empty-state-max-width, 36ch);
        text-wrap: pretty;
      }

      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: var(--und-space-2, 0.5rem);
        justify-content: center;
      }

      .empty {
        display: none;
      }

      @media (forced-colors: active) {
        .icon {
          color: CanvasText;
        }
      }
    }
  `;

  /**
   * Heading text (use the `heading` slot for rich content).
   * @attr heading
   */
  declare heading: string | undefined;

  /**
   * Outline level of the heading, 1 to 6.
   * @attr heading-level
   */
  declare headingLevel: number;

  #filled = Object.freeze({}) as Partial<Record<Region, boolean>>;

  constructor() {
    super();
    this.headingLevel = 2;
  }

  #onSlot(region: Region): (event: Event) => void {
    return (event) => {
      const filled = hasContent(event.target as HTMLSlotElement);
      if (this.#filled[region] === filled) return;
      this.#filled = { ...this.#filled, [region]: filled };
      this.requestUpdate();
    };
  }

  #onIcon = this.#onSlot('icon');
  #onHeading = this.#onSlot('heading');
  #onDescription = this.#onSlot('description');
  #onActions = this.#onSlot('actions');

  protected override render(): TemplateResult {
    const hidden = (region: Region, always = false): string =>
      always || this.#filled[region] ? '' : ' empty';
    const hasHeadingText = Boolean(this.heading);
    return html`<div part="base" class="base">
      <div part="icon" class="icon${hidden('icon')}">
        <slot name="icon" @slotchange=${this.#onIcon}></slot>
      </div>
      ${headingTag(
        toHeadingLevel(this.headingLevel),
        `heading${hidden('heading', hasHeadingText)}`,
        'heading',
        html`<slot name="heading" @slotchange=${this.#onHeading}>${this.heading}</slot>`,
      )}
      <div part="description" class="description${hidden('description')}">
        <slot @slotchange=${this.#onDescription}></slot>
      </div>
      <div part="actions" class="actions${hidden('actions')}">
        <slot name="actions" @slotchange=${this.#onActions}></slot>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-empty-state': UndEmptyState;
  }
}
