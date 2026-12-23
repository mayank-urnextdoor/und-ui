/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import { indicLineHeight } from '../shared/indic.js';
import type { UndMetadataItem } from './metadata-item.js';

export type MetadataListLayout = 'stacked' | 'inline' | 'horizontal';
export type MetadataListColumns = 'single' | 'multi';

const ITEM_TAG = 'UND-METADATA-ITEM';
const ROW_SLOT = 'row-';

/**
 * A list of label and value pairs, rendered as one `dl` with a `dt` and a
 * `dd` per `und-metadata-item` (so assistive technology reads "term,
 * definition" pairs). Use `layout="inline"` to put the label beside the
 * value, which wraps below 320 px; `divided` draws a rule between rows.
 *
 * The list reads the items' `label` and moves each item into its own row by
 * giving it a `slot` name (`row-0`, `row-1`, ...); do not set `slot` on the
 * items yourself.
 *
 * @summary Label and value pairs as a description list.
 * @tag und-metadata-list
 *
 * @slot - The `und-metadata-item` elements.
 *
 * @csspart list - The `dl` element.
 * @csspart row - One label and value row.
 * @csspart label - The `dt` element.
 * @csspart value - The `dd` element.
 *
 * @csspart toggle - The show more or show less button (with `max-items`).
 * @csspart heading - The title above the list (with `heading`).
 * @slot heading - Rich title content; replaces the `heading` text.
 * @cssprop [--und-metadata-list-gap] - Space between rows.
 * @cssprop [--und-metadata-list-column-min] - Narrowest a column gets with `columns="multi"`.
 * @cssprop [--und-metadata-list-label-width] - Widest the label column grows (inline layout; unset: its longest label).
 * @cssprop [--und-metadata-list-label-color] - Label color.
 * @cssprop [--und-metadata-list-label-weight] - Label font weight (default 500).
 * @cssprop [--und-metadata-list-divider] - Color of the rules (with `divided`).
 */
export class UndMetadataList extends UndElement {
  static override tagName = 'und-metadata-list';

  static override properties = {
    layout: { reflect: true },
    divided: { type: Boolean, reflect: true },
    columns: { reflect: true },
    maxItems: { type: Number, attribute: 'max-items' },
    showMoreLabel: { attribute: 'show-more-label' },
    showLessLabel: { attribute: 'show-less-label' },
    heading: {},
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
      }

      :host([hidden]) {
        display: none;
      }

      .heading {
        margin-block-end: var(--und-space-3, 0.75rem);
        color: var(--und-fg-default, #23252c);
        font-size: var(--und-text-body-sm-size, 0.875rem);
        line-height: var(--und-text-body-sm-lh, 1.45);
      }

      .list {
        --_lh-indic: var(--und-text-body-md-lh-indic, 1.75);

        display: grid;
        gap: var(--und-metadata-list-gap, var(--und-space-3, 0.75rem));
        margin: 0;
        color: var(--und-fg-default, #23252c);
        font-size: var(--und-text-body-sm-size, 0.875rem);
        line-height: var(--und-text-body-sm-lh, 1.45);
      }

      ${indicLineHeight('.list')}

      .row {
        display: grid;
        row-gap: calc(var(--und-space-1, 0.25rem) / 2);
        min-inline-size: 0;
      }

      .row[hidden] {
        display: none;
      }

      .label {
        color: var(--und-metadata-list-label-color, var(--und-fg-muted, #62646e));
        font-size: var(--und-text-body-sm-size, 0.875rem);
        font-weight: var(--und-metadata-list-label-weight, var(--und-font-weight-medium, 500));
        overflow-wrap: anywhere;
      }

      :host([layout='inline']) .label,
      :host([layout='inline']) .value {
        min-block-size: var(--und-space-6, 1.5rem);
      }

      /* The label centres its line in the 24px box, so on the
         shared baseline the value sits 2px lower and a row is 26px. */
      :host([layout='inline']) .label {
        display: flex;
        gap: var(--und-space-2, 0.5rem);
        align-items: center;
      }

      .value {
        min-inline-size: 0;
        margin: 0;
        overflow-wrap: anywhere;
      }

      :host([layout='inline']) .list {
        grid-template-columns:
          minmax(auto, var(--und-metadata-list-label-width, max-content))
          minmax(0, 1fr);
        gap: var(--und-metadata-list-gap, var(--und-space-2, 0.5rem)) var(--und-space-4, 1rem);
      }

      :host([layout='inline']) .row {
        grid-template-columns: subgrid;
        grid-column: 1 / -1;
        align-items: baseline;
      }

      :host([layout='horizontal']) .list {
        display: flex;
        flex-flow: row wrap;
        gap: var(--und-metadata-list-gap, var(--und-space-4, 1rem));
      }

      /* A shrink-wrapped host still gets one full column, not the width of its widest value. */
      :host([columns='multi']) {
        min-inline-size: min(var(--und-metadata-list-column-min, 17.5rem), 100vw);
      }

      :host([columns='multi']) .list,
      :host([columns='multi'][layout='inline']) .list {
        grid-template-columns: repeat(
          auto-fill,
          minmax(min(var(--und-metadata-list-column-min, 17.5rem), 100%), 1fr)
        );
        gap: var(--und-metadata-list-gap, var(--und-space-4, 1rem));
      }

      :host([columns='multi'][layout='inline']) .row {
        grid-template-columns: auto minmax(0, 1fr);
        grid-column: auto;
        column-gap: var(--und-space-4, 1rem);
      }

      .toggle {
        justify-self: start;
        margin-block-start: var(--und-space-2, 0.5rem);
        padding: 0;
        border: 0;
        border-radius: var(--und-radius-control, 0.375rem);
        background: none;
        color: var(--und-accent-fg, #1f4fd1);
        font: inherit;
        font-weight: var(--und-font-weight-medium, 500);
        cursor: pointer;
      }

      .toggle:hover {
        text-decoration: underline;
      }

      .toggle:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: var(--und-focus-ring-offset, 2px);
      }

      :host([divided]) .row:not(:first-child) {
        padding-block-start: var(--und-metadata-list-gap, var(--und-space-3, 0.75rem));
        border-block-start: var(--und-border-width-thin, 1px) solid
          var(--und-metadata-list-divider, var(--und-border-subtle, #d6d8dd));
      }

      @media (forced-colors: active) {
        :host([divided]) .row:not(:first-child) {
          border-block-start-color: CanvasText;
        }
      }
    }
  `;

  /**
   * Label placement: `stacked` puts the label above the value, `inline`
   * puts it beside the value and `horizontal` flows stacked pairs in a wrapping row.
   * @attr layout
   */
  declare layout: MetadataListLayout;

  /**
   * Draws a rule between rows.
   * @attr divided
   */
  declare divided: boolean;

  /**
   * `multi` fills the width with columns at least `--und-metadata-list-column-min` wide.
   * @attr columns
   */
  declare columns: MetadataListColumns;

  /**
   * Shows only this many rows, plus a button to reveal the rest. 0 shows all.
   * @attr max-items
   */
  declare maxItems: number;

  /**
   * Text of the button that reveals the hidden rows (localise it).
   * @attr show-more-label
   */
  declare showMoreLabel: string;

  /**
   * Text of the button that hides the extra rows again (localise it).
   * @attr show-less-label
   */
  declare showLessLabel: string;

  /**
   * A title above the list; it also names the list.
   * @attr heading
   */
  declare heading: string | undefined;

  #more = false;

  #observer: MutationObserver | undefined;

  #items = [] as UndMetadataItem[];

  constructor() {
    super();
    this.layout = 'stacked';
    this.divided = false;
    this.columns = 'single';
    this.maxItems = 0;
    this.showMoreLabel = 'Show more';
    this.showLessLabel = 'Show less';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.#observer = new MutationObserver(() => this.refresh());
    this.#observer.observe(this, { childList: true });
    this.addEventListener('und-metadata-item-change', this.#onItemChange);
    this.refresh();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
    this.#observer = undefined;
    this.removeEventListener('und-metadata-item-change', this.#onItemChange);
  }

  #onItemChange = (event: Event): void => {
    event.stopPropagation();
    this.refresh();
  };

  /** Re-reads the items (labels and order). Called when the children change. */
  refresh(): void {
    const items = [...this.children].filter((c): c is UndMetadataItem => c.tagName === ITEM_TAG);
    items.forEach((item, index) => {
      item.slot = `${ROW_SLOT}${index}`;
    });
    this.#items = items;
    this.requestUpdate();
  }

  protected override render(): TemplateResult {
    const limit = this.maxItems > 0 ? this.maxItems : this.#items.length;
    const overflow = this.#items.length > limit;
    const titled =
      Boolean(this.heading) ||
      (!isServer && Boolean(this.querySelector(':scope > [slot="heading"]')));
    return html`${
        titled
          ? html`<div part="heading" class="heading" id="heading">
              <slot name="heading">${this.heading}</slot>
            </div>`
          : nothing
      }
      <dl part="list" class="list" aria-labelledby=${titled ? 'heading' : nothing}>
        ${this.#items.map(
          (item, index) =>
            html`<div part="row" class="row" ?hidden=${overflow && !this.#more && index >= limit}>
              <dt part="label" class="label">${item.label ?? item.getAttribute('label')}</dt>
              <dd part="value" class="value"><slot name="${ROW_SLOT}${index}"></slot></dd>
            </div>`,
        )}
      </dl>
      ${
        overflow
          ? html`<button
              part="toggle"
              class="toggle"
              type="button"
              aria-expanded=${this.#more ? 'true' : 'false'}
              @click=${(): void => {
                this.#more = !this.#more;
                this.requestUpdate();
              }}
            >
              ${this.#more ? this.showLessLabel : this.showMoreLabel}
            </button>`
          : nothing
      }`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-metadata-list': UndMetadataList;
  }
}
