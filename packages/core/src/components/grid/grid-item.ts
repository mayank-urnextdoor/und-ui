/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { countRules } from '../shared/layout.js';

/**
 * A grid cell that can span several columns or rows. Any element works as a
 * grid child; this one adds the `span` and `row-span` attributes.
 *
 * @summary A grid cell with column and row span control.
 * @tag und-grid-item
 *
 * @slot - Cell content.
 */
export class UndGridItem extends UndElement {
  static override tagName = 'und-grid-item';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    span: { reflect: true },
    rowSpan: { reflect: true, attribute: 'row-span' },
  };

  static override styles = css`
    @layer und.components {
      /* Astryx GridSpan: the cell fills its track and stretches its content. */
      :host {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        min-inline-size: 0;
      }

      :host([hidden]) {
        display: none;
      }

      :host([span='full']) {
        grid-column: 1 / -1;
      }

      ${countRules(
        (n) => `:host([span='${n}'])`,
        (n) => `grid-column:span ${n}`,
        12,
      )}
      ${countRules(
        (n) => `:host([row-span='${n}'])`,
        (n) => `grid-row:span ${n}`,
        6,
      )}
    }
  `;

  /**
   * Columns to span (1 to 12), or `full` for the whole row.
   * @attr span
   */
  declare span: string | undefined;

  /**
   * Rows to span (1 to 6).
   * @attr row-span
   */
  declare rowSpan: string | undefined;

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}
