import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

/**
 * One label and value pair of an `und-metadata-list`. The `label` attribute
 * is the term; the content is the value (text, a link, a badge...). The
 * parent list draws both in a `dl`; on its own the item shows only its value.
 *
 * @summary A label and value pair of an und-metadata-list.
 * @tag und-metadata-item
 *
 * @slot - The value.
 */
export class UndMetadataItem extends UndElement {
  static override tagName = 'und-metadata-item';

  static override properties = {
    label: { reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: contents;
      }
    }
  `;

  /**
   * The term (plain text).
   * @attr label
   */
  declare label: string;

  constructor() {
    super();
    this.label = '';
  }

  protected override updated(changed: PropertyValues<this>): void {
    // Tell the list so the label in its `dt` follows (internal event, it does
    // not leave the list).
    if (changed.has('label')) this.emit('und-metadata-item-change');
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-metadata-item': UndMetadataItem;
  }
}
