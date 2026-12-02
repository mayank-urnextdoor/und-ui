import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { spaceRules } from '../shared/layout.js';

export type StackDirection = 'column' | 'row';
export type StackAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
export type StackJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

/**
 * Lays children out in one direction with a token-based gap. A column by
 * default (a vertical stack); `direction="row"` makes a horizontal stack.
 * Pure layout: it adds no role and no semantics.
 *
 * @summary Stacks children in a row or column with a consistent gap.
 * @tag und-stack
 *
 * @slot - The items to stack.
 *
 * @cssprop [--und-stack-gap] - Gap between items (overrides the `gap` attribute).
 */
export class UndStack extends UndElement {
  static override tagName = 'und-stack';

  static override properties = {
    direction: { reflect: true },
    gap: { reflect: true },
    alignItems: { reflect: true, attribute: 'align-items' },
    justifyContent: { reflect: true, attribute: 'justify-content' },
    wrap: { type: Boolean, reflect: true },
    inline: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--und-stack-gap, var(--und-space-4, 1rem));
        min-inline-size: 0;
      }

      :host([hidden]) {
        display: none;
      }

      :host([inline]) {
        display: inline-flex;
      }

      :host([direction='row']) {
        flex-direction: row;
      }

      :host([wrap]) {
        flex-wrap: wrap;
      }

      :host([align-items='start']) {
        align-items: flex-start;
      }

      :host([align-items='center']) {
        align-items: center;
      }

      :host([align-items='end']) {
        align-items: flex-end;
      }

      :host([align-items='stretch']) {
        align-items: stretch;
      }

      :host([align-items='baseline']) {
        align-items: baseline;
      }

      :host([justify-content='start']) {
        justify-content: flex-start;
      }

      :host([justify-content='center']) {
        justify-content: center;
      }

      :host([justify-content='end']) {
        justify-content: flex-end;
      }

      :host([justify-content='between']) {
        justify-content: space-between;
      }

      :host([justify-content='around']) {
        justify-content: space-around;
      }

      :host([justify-content='evenly']) {
        justify-content: space-evenly;
      }

      ${spaceRules((step) => `:host([gap='${step}'])`, 'gap', '--und-stack-gap')}
    }
  `;

  /**
   * Main axis: `column` (vertical) or `row` (horizontal).
   * @attr direction
   */
  declare direction: StackDirection;

  /**
   * Gap between items, a space token step (`0` to `32`, for example `4`).
   * @attr gap
   */
  declare gap: string | undefined;

  /**
   * Cross-axis alignment.
   * @attr align-items
   */
  declare alignItems: StackAlign | undefined;

  /**
   * Main-axis distribution.
   * @attr justify-content
   */
  declare justifyContent: StackJustify | undefined;

  /**
   * Lets items wrap onto further lines.
   * @attr wrap
   */
  declare wrap: boolean;

  /**
   * Shrinks to its content instead of filling the line.
   * @attr inline
   */
  declare inline: boolean;

  constructor() {
    super();
    this.direction = 'column';
    this.wrap = false;
    this.inline = false;
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}
