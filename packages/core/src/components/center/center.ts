/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { paddingRules } from '../shared/layout.js';

export type CenterMax = 'prose' | 'content' | 'wide' | 'none';
/** Flex centering mode, as in the Astryx Center. */
export type CenterAxis = 'both' | 'horizontal' | 'vertical';

/**
 * Centers a column of content horizontally with a readable maximum width
 * and side gutters. Pure layout: no role, no semantics.
 *
 * Set `axis` for the Astryx Center behaviour instead: a full-width flex box
 * that centers its children on `both` axes, or only `horizontal`ly or
 * `vertical`ly (give it a block size to center vertically). `inline` makes
 * it an inline flex box that centers both ways, for icons and short text.
 *
 * @summary Centers content with a maximum width and gutters.
 * @tag und-center
 *
 * @slot - The content to center.
 *
 * @cssprop [--und-center-max] - Maximum inline size (overrides `max`).
 * @cssprop [--und-center-gutter] - Inline padding on each side.
 */
export class UndCenter extends UndElement {
  static override tagName = 'und-center';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    max: { reflect: true },
    intrinsic: { type: Boolean, reflect: true },
    text: { type: Boolean, reflect: true },
    axis: { reflect: true },
    inline: { type: Boolean, reflect: true },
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
        display: block;
        box-sizing: border-box;
        inline-size: 100%;
        max-inline-size: var(--und-center-max, var(--und-container-content, 75rem));
        margin-inline: auto;
        padding-inline: var(--und-center-gutter, var(--und-space-4, 1rem));
      }

      :host([hidden]) {
        display: none;
      }

      :host([max='prose']) {
        max-inline-size: var(--und-center-max, var(--und-container-prose, 68ch));
      }

      :host([max='wide']) {
        max-inline-size: var(--und-center-max, var(--und-container-wide, 90rem));
      }

      :host([max='none']) {
        max-inline-size: var(--und-center-max, none);
      }

      :host([intrinsic]) {
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      :host([text]) {
        text-align: center;
      }

      :host([axis]),
      :host([inline]) {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        padding-inline: var(--und-center-gutter, 0);
      }

      :host([axis]:not([max])) {
        max-inline-size: var(--und-center-max, none);
      }

      :host([inline]) {
        display: inline-flex;
        inline-size: auto;
        max-inline-size: var(--und-center-max, none);
        margin-inline: 0;
        vertical-align: middle;
      }

      :host([axis='horizontal']) {
        align-items: normal;
      }

      :host([axis='vertical']) {
        justify-content: normal;
      }

      ${paddingRules((attribute, step) => `:host([${attribute}='${step}'])`)}
    }
  `;

  /**
   * Maximum width: `content` (default), `prose`, `wide`, or `none`.
   * @attr max
   */
  declare max: CenterMax | undefined;

  /**
   * Centers each child by its own width instead of stretching it.
   * @attr intrinsic
   */
  declare intrinsic: boolean;

  /**
   * Centers the text too.
   * @attr text
   */
  declare text: boolean;

  /**
   * Astryx flex centering: `both`, `horizontal` or `vertical`. Unset keeps the
   * max-width column.
   * @attr axis
   */
  declare axis: CenterAxis | undefined;

  /**
   * An inline flex box that centers its content (both axes unless `axis` says otherwise).
   * @attr inline
   */
  declare inline: boolean;

  /**
   * Padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`).
   * Replaces the gutter.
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
    this.intrinsic = false;
    this.text = false;
    this.inline = false;
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}
