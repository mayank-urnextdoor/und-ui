/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, unsafeCSS, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { paddingRules, spaceRules } from '../shared/layout.js';

/** `row`/`column`, or the Astryx names `horizontal`/`vertical`. */
export type StackDirection = 'column' | 'row' | 'vertical' | 'horizontal';
export type StackAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
export type StackJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
/** Main-axis or cross-axis value for `h-align` / `v-align`. */
export type StackAxisAlign =
  'start' | 'center' | 'end' | 'between' | 'around' | 'evenly' | 'stretch';
export type StackWrap = 'nowrap' | 'wrap' | 'wrap-reverse';

const MAIN: Record<string, string> = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  between: 'space-between',
  around: 'space-around',
  evenly: 'space-evenly',
};
const CROSS: Record<string, string> = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  stretch: 'stretch',
};

/**
 * `h-align` and `v-align` follow the direction, as in Astryx: in a row,
 * `h-align` is the main axis (justify-content) and `v-align` the cross axis
 * (align-items); in a column it is the other way round.
 */
function axisRules(): string {
  const row = ":is([direction='row'],[direction='horizontal'])";
  const column = ":not([direction='row'],[direction='horizontal'])";
  const rules: string[] = [];
  const add = (dir: string, attr: string, map: Record<string, string>, prop: string): void => {
    for (const [value, declaration] of Object.entries(map)) {
      rules.push(`:host(${dir}[${attr}='${value}']){${prop}:${declaration}}`);
    }
  };
  add(row, 'h-align', MAIN, 'justify-content');
  add(row, 'v-align', CROSS, 'align-items');
  add(column, 'h-align', CROSS, 'align-items');
  add(column, 'v-align', MAIN, 'justify-content');
  return rules.join('');
}

/** `wrap` is a boolean attribute that also takes `wrap`, `wrap-reverse` or `nowrap`. */
const wrapConverter = {
  fromAttribute: (value: string | null): boolean | StackWrap =>
    value === null ? false : value === '' ? true : (value as StackWrap),
  toAttribute: (value: boolean | StackWrap | undefined): string | null =>
    value === true ? '' : value === false || value == null ? null : value,
};

/**
 * Lays children out in one direction with a token-based gap. A column by
 * default (a vertical stack); `direction="row"` (or `horizontal`) makes a
 * horizontal stack. Pure layout: it adds no role and no semantics.
 *
 * The API follows the Astryx Stack, HStack and VStack: `h-align` and
 * `v-align` align on the physical axes whatever the direction, the padding
 * attributes take the spacing scale per axis or side, and `scrollable` lets
 * it scroll.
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
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    direction: { reflect: true },
    gap: { reflect: true },
    alignItems: { reflect: true, attribute: 'align-items' },
    justifyContent: { reflect: true, attribute: 'justify-content' },
    hAlign: { reflect: true, attribute: 'h-align' },
    vAlign: { reflect: true, attribute: 'v-align' },
    wrap: { reflect: true, converter: wrapConverter },
    inline: { type: Boolean, reflect: true },
    scrollable: { type: Boolean, reflect: true },
    padding: { reflect: true },
    paddingInline: { reflect: true, attribute: 'padding-inline' },
    paddingBlock: { reflect: true, attribute: 'padding-block' },
    paddingInlineStart: { reflect: true, attribute: 'padding-inline-start' },
    paddingInlineEnd: { reflect: true, attribute: 'padding-inline-end' },
    paddingBlockStart: { reflect: true, attribute: 'padding-block-start' },
    paddingBlockEnd: { reflect: true, attribute: 'padding-block-end' },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--und-stack-gap, var(--und-space-4, 1rem));
        box-sizing: border-box;
        min-inline-size: 0;
      }

      :host([hidden]) {
        display: none;
      }

      :host([inline]) {
        display: inline-flex;
      }

      :host([direction='row']),
      :host([direction='horizontal']) {
        flex-direction: row;
      }

      :host([wrap]) {
        flex-wrap: wrap;
      }

      :host([wrap='nowrap']) {
        flex-wrap: nowrap;
      }

      :host([wrap='wrap-reverse']) {
        flex-wrap: wrap-reverse;
      }

      :host([scrollable]) {
        overflow: auto;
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

      ${unsafeCSS(axisRules())}
      ${spaceRules((step) => `:host([gap='${step}'])`, 'gap', '--und-stack-gap')}
      ${paddingRules((attribute, step) => `:host([${attribute}='${step}'])`)}
    }
  `;

  /**
   * Main axis: `column` (default) or `vertical`, `row` or `horizontal`.
   * @attr direction
   */
  declare direction: StackDirection;

  /**
   * Gap between items, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `4`.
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
   * Horizontal alignment whatever the direction: the main axis of a row
   * (`start`, `center`, `end`, `between`, `around`, `evenly`), the cross
   * axis of a column (`start`, `center`, `end`, `stretch`). Wins over
   * `align-items` and `justify-content`.
   * @attr h-align
   */
  declare hAlign: StackAxisAlign | undefined;

  /**
   * Vertical alignment whatever the direction: the cross axis of a row
   * (`start`, `center`, `end`, `stretch`), the main axis of a column
   * (`start`, `center`, `end`, `between`, `around`, `evenly`).
   * @attr v-align
   */
  declare vAlign: StackAxisAlign | undefined;

  /**
   * Lets items wrap onto further lines. A bare attribute wraps; the values
   * `wrap`, `wrap-reverse` and `nowrap` are accepted too.
   * @attr wrap
   */
  declare wrap: boolean | StackWrap;

  /**
   * Shrinks to its content instead of filling the line.
   * @attr inline
   */
  declare inline: boolean;

  /**
   * Scrolls its own overflow (`overflow: auto`). Give it a size, and an
   * `aria-label` plus `tabindex="0"` when the content has nothing focusable.
   * @attr scrollable
   */
  declare scrollable: boolean;

  /**
   * Padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`).
   * @attr padding
   */
  declare padding: string | undefined;

  /**
   * Inline (start and end) padding, a space step. Wins over `padding`.
   * @attr padding-inline
   */
  declare paddingInline: string | undefined;

  /**
   * Block (top and bottom) padding, a space step. Wins over `padding`.
   * @attr padding-block
   */
  declare paddingBlock: string | undefined;

  /**
   * Inline-start padding, a space step. Wins over `padding-inline`.
   * @attr padding-inline-start
   */
  declare paddingInlineStart: string | undefined;

  /**
   * Inline-end padding, a space step. Wins over `padding-inline`.
   * @attr padding-inline-end
   */
  declare paddingInlineEnd: string | undefined;

  /**
   * Block-start padding, a space step. Wins over `padding-block`.
   * @attr padding-block-start
   */
  declare paddingBlockStart: string | undefined;

  /**
   * Block-end padding, a space step. Wins over `padding-block`.
   * @attr padding-block-end
   */
  declare paddingBlockEnd: string | undefined;

  constructor() {
    super();
    this.direction = 'column';
    this.wrap = false;
    this.inline = false;
    this.scrollable = false;
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}
