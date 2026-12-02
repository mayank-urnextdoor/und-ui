import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { countRules, spaceRules } from '../shared/layout.js';

export type GridMin = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type GridAlign = 'start' | 'center' | 'end' | 'stretch';

/**
 * A grid whose columns adapt to the space: each column is at least `min`
 * wide (`--und-grid-min`, 16rem by default) and the row fits as many as it
 * can, down to one column at 320 px. Set `columns` for a fixed count
 * instead. Pure layout: no role, no semantics.
 *
 * @summary A responsive grid with a minimum column width or a fixed column count.
 * @tag und-grid
 *
 * @slot - Grid items. Use `und-grid-item` (or any element) and `span` to widen one.
 *
 * @cssprop [--und-grid-gap] - Gap between cells (overrides the `gap` attribute).
 * @cssprop [--und-grid-min] - Minimum column width for the responsive grid.
 */
export class UndGrid extends UndElement {
  static override tagName = 'und-grid';

  static override properties = {
    columns: { reflect: true },
    min: { reflect: true },
    gap: { reflect: true },
    alignItems: { reflect: true, attribute: 'align-items' },
    dense: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_min: 16rem;

        display: grid;
        grid-template-columns: repeat(
          auto-fit,
          minmax(min(100%, var(--und-grid-min, var(--_min))), 1fr)
        );
        gap: var(--und-grid-gap, var(--und-space-4, 1rem));
        min-inline-size: 0;
      }

      :host([hidden]) {
        display: none;
      }

      :host([min='xs']) {
        --_min: 8rem;
      }

      :host([min='sm']) {
        --_min: 12rem;
      }

      :host([min='md']) {
        --_min: 16rem;
      }

      :host([min='lg']) {
        --_min: 24rem;
      }

      :host([min='xl']) {
        --_min: 32rem;
      }

      :host([dense]) {
        grid-auto-flow: dense;
      }

      :host([align-items='start']) {
        align-items: start;
      }

      :host([align-items='center']) {
        align-items: center;
      }

      :host([align-items='end']) {
        align-items: end;
      }

      :host([align-items='stretch']) {
        align-items: stretch;
      }

      ${countRules(
        (n) => `:host([columns='${n}'])`,
        (n) => `grid-template-columns:repeat(${n},minmax(0,1fr))`,
        12,
      )}
      ${spaceRules((step) => `:host([gap='${step}'])`, 'gap', '--und-grid-gap')}
    }
  `;

  /**
   * A fixed number of equal columns (1 to 12). Unset: columns adapt to `min`.
   * @attr columns
   */
  declare columns: string | undefined;

  /**
   * Minimum column width of the responsive grid: `xs`, `sm`, `md` (default), `lg`, `xl`.
   * @attr min
   */
  declare min: GridMin | undefined;

  /**
   * Gap between cells, a space token step (`0` to `32`).
   * @attr gap
   */
  declare gap: string | undefined;

  /**
   * Cross-axis alignment of the items.
   * @attr align-items
   */
  declare alignItems: GridAlign | undefined;

  /**
   * Back-fills holes left by wide items (visual order may differ from DOM order).
   * @attr dense
   */
  declare dense: boolean;

  constructor() {
    super();
    this.dense = false;
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}
