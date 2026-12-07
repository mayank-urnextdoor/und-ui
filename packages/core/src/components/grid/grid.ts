/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { countRules, spaceRules } from '../shared/layout.js';

export type GridMin = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type GridAlign = 'start' | 'center' | 'end' | 'stretch';
export type GridRepeat = 'fit' | 'fill';

/** A plain non-negative number of pixels: nothing else reaches the CSSOM. */
const PIXELS = /^\d+(?:\.\d+)?$/;

/**
 * A grid whose columns adapt to the space: each column is at least `min`
 * wide (`--und-grid-min`, 16rem by default) and the row fits as many as it
 * can, down to one column at 320 px. Set `columns` for a fixed count
 * instead. Pure layout: no role, no semantics.
 *
 * As in the Astryx Grid, `max-columns` caps the responsive column count
 * (the columns present still fill the row), `repeat="fill"` keeps empty
 * tracks, `row-gap` and `column-gap` set one axis, `justify-items` aligns
 * on the inline axis and `row-height` sizes implicit rows for masonry-like
 * layouts.
 *
 * @summary A responsive grid with a minimum column width or a fixed column count.
 * @tag und-grid
 *
 * @slot - Grid items. Use `und-grid-item` (or any element) and `span` to widen one.
 *
 * @cssprop [--und-grid-gap] - Gap between cells (overrides the `gap` attribute).
 * @cssprop [--und-grid-min] - Minimum column width for the responsive grid.
 * @cssprop [--und-grid-row-height] - Height of implicit rows, `grid-auto-rows` (overrides `row-height`; default `auto`).
 */
export class UndGrid extends UndElement {
  static override tagName = 'und-grid';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    columns: { reflect: true },
    min: { reflect: true },
    gap: { reflect: true },
    rowGap: { reflect: true, attribute: 'row-gap' },
    columnGap: { reflect: true, attribute: 'column-gap' },
    alignItems: { reflect: true, attribute: 'align-items' },
    justifyItems: { reflect: true, attribute: 'justify-items' },
    dense: { type: Boolean, reflect: true },
    maxColumns: { reflect: true, attribute: 'max-columns' },
    repeat: { reflect: true },
    rowHeight: { reflect: true, attribute: 'row-height' },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_min: 16rem;
        --_repeat: auto-fit;
        --_gap: var(--und-grid-gap, var(--und-space-4, 1rem));
        --_cgap: var(--_gap);
        --_row-height: auto;

        display: grid;
        grid-template-columns: repeat(
          var(--_repeat),
          minmax(min(100%, var(--und-grid-min, var(--_min))), 1fr)
        );
        grid-auto-rows: var(--und-grid-row-height, var(--_row-height));
        gap: var(--_gap);
        column-gap: var(--_cgap);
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

      :host([repeat='fill']) {
        --_repeat: auto-fill;
      }

      /* Astryx capped template: each track is at least one max-th of the row,
         so no more than max columns fit, and still grows to fill it. */
      :host([max-columns]) {
        grid-template-columns: repeat(
          var(--_repeat),
          minmax(
            min(
              100%,
              max(
                var(--und-grid-min, var(--_min)),
                calc((100% - (var(--_max, 1) - 1) * var(--_cgap)) / var(--_max, 1))
              )
            ),
            1fr
          )
        );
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

      :host([justify-items='start']) {
        justify-items: start;
      }

      :host([justify-items='center']) {
        justify-items: center;
      }

      :host([justify-items='end']) {
        justify-items: end;
      }

      :host([justify-items='stretch']) {
        justify-items: stretch;
      }

      ${countRules(
        (n) => `:host([max-columns='${n}'])`,
        (n) => `--_max:${n}`,
        12,
      )}
      ${countRules(
        (n) => `:host([columns='${n}'])`,
        (n) => `grid-template-columns:repeat(${n},minmax(0,1fr))`,
        12,
      )}
      ${spaceRules((step) => `:host([gap='${step}'])`, '--_gap', '--und-grid-gap')}
      ${spaceRules((step) => `:host([row-gap='${step}'])`, 'row-gap')}
      ${spaceRules((step) => `:host([column-gap='${step}'])`, '--_cgap')}
    }
  `;

  /**
   * A fixed number of equal columns (1 to 12). Unset: columns adapt to `min`.
   * @attr columns
   */
  declare columns: string | undefined;

  /**
   * Minimum column width of the responsive grid: `xs`, `sm`, `md` (default),
   * `lg`, `xl`, or a number of pixels such as `240` (the Astryx `minWidth`).
   * @attr min
   */
  declare min: GridMin | `${number}` | undefined;

  /**
   * Gap between cells, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `4`.
   * @attr gap
   */
  declare gap: string | undefined;

  /**
   * Gap between rows, a space step. Wins over `gap` for rows.
   * @attr row-gap
   */
  declare rowGap: string | undefined;

  /**
   * Gap between columns, a space step. Wins over `gap` for columns.
   * @attr column-gap
   */
  declare columnGap: string | undefined;

  /**
   * Cross-axis alignment of the items.
   * @attr align-items
   */
  declare alignItems: GridAlign | undefined;

  /**
   * Inline-axis alignment of the items in their cells (the Astryx `justify`).
   * @attr justify-items
   */
  declare justifyItems: GridAlign | undefined;

  /**
   * Back-fills holes left by wide items (visual order may differ from DOM order).
   * @attr dense
   */
  declare dense: boolean;

  /**
   * Caps the number of responsive columns (1 to 12). The columns that are
   * present still fill the row, so a single column on a phone is full width.
   * Ignored when `columns` is set.
   * @attr max-columns
   */
  declare maxColumns: string | undefined;

  /**
   * Responsive tracks: `fit` (default) stretches the items to fill the row,
   * `fill` keeps empty tracks so every column has the same width.
   * @attr repeat
   */
  declare repeat: GridRepeat | undefined;

  /**
   * Height of every implicit row in pixels (`grid-auto-rows`), for
   * masonry-like layouts with `und-grid-item row-span`.
   * @attr row-height
   */
  declare rowHeight: string | undefined;

  constructor() {
    super();
    this.dense = false;
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('min')) this.#pixels('--_min', this.min);
    if (changed.has('rowHeight')) this.#pixels('--_row-height', this.rowHeight);
  }

  /** Writes a validated pixel length to a private custom property, or clears it. */
  #pixels(property: string, value: string | undefined): void {
    const text = (value ?? '').trim();
    if (PIXELS.test(text)) this.style.setProperty(property, `${Number(text)}px`);
    else this.style.removeProperty(property);
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}
