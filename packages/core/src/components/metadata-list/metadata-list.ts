import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import { indicLineHeight } from '../shared/indic.js';
import type { UndMetadataItem } from './metadata-item.js';

export type MetadataListLayout = 'stacked' | 'inline';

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
 * @cssprop [--und-metadata-list-gap] - Space between rows.
 * @cssprop [--und-metadata-list-label-width] - Widest the label column grows (inline layout).
 * @cssprop [--und-metadata-list-label-color] - Label color.
 * @cssprop [--und-metadata-list-divider] - Color of the rules (with `divided`).
 */
export class UndMetadataList extends UndElement {
  static override tagName = 'und-metadata-list';

  static override properties = {
    layout: { reflect: true },
    divided: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
      }

      :host([hidden]) {
        display: none;
      }

      .list {
        --_lh-indic: var(--und-text-body-md-lh-indic, 1.75);

        display: grid;
        gap: var(--und-metadata-list-gap, var(--und-space-3, 0.75rem));
        margin: 0;
        color: var(--und-fg-default, #23252c);
        font-size: var(--und-text-body-md-size, 1rem);
        line-height: var(--und-text-body-md-lh, 1.5);
      }

      ${indicLineHeight('.list')}

      .row {
        display: grid;
        gap: var(--und-space-1, 0.25rem);
        min-inline-size: 0;
      }

      .label {
        color: var(--und-metadata-list-label-color, var(--und-fg-muted, #62646e));
        font-size: var(--und-text-body-sm-size, 0.875rem);
        font-weight: var(--und-font-weight-medium, 500);
        overflow-wrap: anywhere;
      }

      .value {
        min-inline-size: 0;
        margin: 0;
        overflow-wrap: anywhere;
      }

      :host([layout='inline']) .list {
        grid-template-columns: fit-content(var(--und-metadata-list-label-width, 40%)) minmax(
            0,
            1fr
          );
        column-gap: var(--und-space-4, 1rem);
      }

      :host([layout='inline']) .row {
        grid-template-columns: subgrid;
        grid-column: 1 / -1;
        align-items: baseline;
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
   * Label column placement: `stacked` puts the label above the value,
   * `inline` puts it beside the value.
   * @attr layout
   */
  declare layout: MetadataListLayout;

  /**
   * Draws a rule between rows.
   * @attr divided
   */
  declare divided: boolean;

  #observer: MutationObserver | undefined;

  #items = [] as UndMetadataItem[];

  constructor() {
    super();
    this.layout = 'stacked';
    this.divided = false;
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
    return html`<dl part="list" class="list">
      ${this.#items.map(
        (item, index) =>
          html`<div part="row" class="row">
            <dt part="label" class="label">${item.label ?? item.getAttribute('label')}</dt>
            <dd part="value" class="value"><slot name="${ROW_SLOT}${index}"></slot></dd>
          </div>`,
      )}
    </dl>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-metadata-list': UndMetadataList;
  }
}
