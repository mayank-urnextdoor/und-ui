/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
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
 * @cssprop [--und-empty-state-heading-size] - Font size of the heading (17px by default; `compact` uses the label size).
 */
export class UndEmptyState extends UndElement {
  static override tagName = 'und-empty-state';

  static override properties = {
    heading: {},
    headingLevel: { type: Number, attribute: 'heading-level' },
    compact: { type: Boolean, reflect: true },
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
        --_gap: var(--und-space-4, 1rem);

        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: var(--_gap);
        align-items: center;
        justify-content: center;
        padding: var(
          --und-empty-state-padding,
          var(--und-space-8, 2rem) var(--und-space-6, 1.5rem)
        );
        color: var(--und-fg-muted, #445564);
        font-size: var(--und-text-body-sm-size, 0.875rem);
        line-height: 1.4286;
        text-align: center;
      }

      :host([compact]) .base {
        --_gap: var(--und-space-2, 0.5rem);

        padding: var(--und-empty-state-padding, var(--und-space-4, 1rem));
      }

      ${indicLineHeight('.base')}

      .icon {
        display: flex;
        color: var(--und-empty-state-icon-color, var(--und-fg-subtle, #4e606f));
        font-size: 1.5rem;
      }

      .heading {
        --_lh-indic: var(--und-text-heading-md-lh-indic, 1.5);

        max-inline-size: var(--und-empty-state-max-width, 360px);
        margin: 0;
        color: var(--und-fg-default, #0a1317);
        font-size: var(--und-empty-state-heading-size, 1.0625rem);
        font-weight: var(--und-font-weight-semibold, 600);
        line-height: 1.4118;
        text-wrap: balance;
      }

      :host([compact]) .heading {
        font-size: var(--und-text-label-md-size, 0.875rem);
        line-height: 1.4286;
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
        max-inline-size: var(--und-empty-state-max-width, 360px);
        text-wrap: pretty;
      }

      /* The heading and the description read as one text group (no gap). */
      .heading:not(.empty) + .description {
        margin-block-start: calc(-1 * var(--_gap));
      }

      :host([compact]) .description {
        font-size: var(--und-text-caption-size, 0.75rem);
        line-height: 1.6667;
      }

      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: var(--und-space-2, 0.5rem);
        align-items: center;
        justify-content: center;
        margin-block-start: var(--und-space-1, 0.25rem);
      }

      :host([compact]) .actions {
        flex-direction: column;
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

  /**
   * Tighter spacing and smaller text for a panel, a table cell or a popover;
   * the actions stack.
   * @attr compact
   */
  declare compact: boolean;

  #filled = Object.freeze({}) as Partial<Record<Region, boolean>>;

  constructor() {
    super();
    this.headingLevel = 2;
    this.compact = false;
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
