/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { textStyles } from './text.styles.js';

export type TextSize = 'inherit' | 'xs' | 'sm' | 'md' | 'lg';
export type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold';
export type TextTone =
  | 'default'
  | 'muted'
  | 'subtle'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'disabled'
  | 'inherit';
export type TextType =
  'body' | 'large' | 'label' | 'supporting' | 'code' | 'display-1' | 'display-2' | 'display-3';
export type TextAlign = 'start' | 'center' | 'end';
export type TextWrap = 'wrap' | 'nowrap' | 'balance' | 'pretty';

const TYPES: readonly string[] = [
  'body',
  'large',
  'label',
  'supporting',
  'code',
  'display-1',
  'display-2',
  'display-3',
];

/**
 * Body text with a size (or a `type` role: body, large, label, supporting,
 * code, display), weight and tone from the type scale, and optional
 * line clamping (`lines`). Truncation is visual only: the whole text stays in
 * the DOM and in the accessibility tree, and there is no `title` tooltip
 * (tooltips do not work on touch or for keyboard users; show the full text
 * somewhere reachable instead). Line height grows for Indic scripts so vowel
 * signs are never clipped, also when clamped.
 *
 * @summary Text with size, weight, tone and optional line clamping.
 * @tag und-text
 *
 * @slot - The text.
 *
 * @csspart base - The text wrapper.
 *
 */
export class UndText extends UndElement {
  static override tagName = 'und-text';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;
  static override styles = textStyles;

  static override properties = {
    size: { reflect: true },
    type: { reflect: true },
    weight: { reflect: true },
    tone: { reflect: true },
    align: { reflect: true },
    textWrap: { reflect: true, attribute: 'text-wrap' },
    lines: { type: Number, reflect: true },
    block: { type: Boolean, reflect: true },
    strikethrough: { type: Boolean, reflect: true },
    tabular: { type: Boolean, reflect: true },
  };

  /**
   * Type scale step. `inherit` keeps the surrounding font size and line height.
   * @attr size
   */
  declare size: TextSize;

  /**
   * Type role from the Astryx scale; wins over `size`. `body` 14/20,
   * `large` 17/24 semibold, `label` 14/20 medium, `supporting` 12/20, `code`
   * 14/20 monospace, `display-1` to `display-3` 42, 35 and 29 px regular.
   * @attr type
   */
  declare type: TextType | undefined;

  /**
   * Font weight. Unset keeps the weight of the size.
   * @attr weight
   */
  declare weight: TextWeight | undefined;

  /**
   * Color intent.
   * @attr tone
   */
  declare tone: TextTone;

  /**
   * Text alignment (logical: `start`, `center`, `end`).
   * @attr align
   */
  declare align: TextAlign | undefined;

  /**
   * Line wrapping.
   * @attr text-wrap
   */
  declare textWrap: TextWrap | undefined;

  /**
   * Draws a line through the text.
   * @attr strikethrough
   */
  declare strikethrough: boolean;

  /**
   * Uses tabular (equal width) numbers, for figures that line up.
   * @attr tabular
   */
  declare tabular: boolean;

  /**
   * Clamps the text to this many lines and ends it with an ellipsis (visual
   * only; the full text stays available to assistive technology). Unset or 0
   * shows all of it. A clamped text is block level.
   * @attr lines
   */
  declare lines: number | undefined;

  /**
   * Lays the text out as a block instead of inline.
   * @attr block
   */
  declare block: boolean;

  constructor() {
    super();
    this.size = 'md';
    this.tone = 'default';
    this.block = false;
    this.strikethrough = false;
    this.tabular = false;
  }

  /** The valid clamp, or 0. */
  #clamp(): number {
    const n = Math.trunc(Number(this.lines));
    return n >= 1 ? n : 0;
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (!changed.has('lines')) return;
    const base = this.renderRoot.querySelector<HTMLElement>('.text');
    // CSSOM write: a style attribute binding would fail under a strict CSP.
    if (this.#clamp()) base?.style.setProperty('--_lines', String(this.#clamp()));
    else base?.style.removeProperty('--_lines');
  }

  protected override render(): TemplateResult {
    const weight = this.weight ? ` weight-${this.weight}` : '';
    const clamp = this.#clamp() ? ' clamp' : '';
    const type = this.type && TYPES.includes(this.type) ? ` type-${this.type}` : '';
    return html`<span
      part="base"
      class="text size-${this.size}${type} tone-${this.tone}${weight}${clamp}"
      ><slot></slot
    ></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-text': UndText;
  }
}
