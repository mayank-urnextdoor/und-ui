import { html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { textStyles } from './text.styles.js';

export type TextSize = 'inherit' | 'xs' | 'sm' | 'md' | 'lg';
export type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold';
export type TextTone = 'default' | 'muted' | 'subtle' | 'accent' | 'success' | 'warning' | 'danger';

/**
 * Body text with a size, weight and tone from the type scale, and optional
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
 * @cssprop [--und-text-color] - Text color.
 * @cssprop [--und-text-font-size] - Font size (overrides `size`).
 * @cssprop [--und-text-font-weight] - Font weight (overrides `weight`).
 */
export class UndText extends UndElement {
  static override tagName = 'und-text';
  static override styles = textStyles;

  static override properties = {
    size: { reflect: true },
    weight: { reflect: true },
    tone: { reflect: true },
    lines: { type: Number, reflect: true },
    block: { type: Boolean, reflect: true },
  };

  /**
   * Type scale step. `inherit` keeps the surrounding font size and line height.
   * @attr size
   */
  declare size: TextSize;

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
    return html`<span part="base" class="text size-${this.size} tone-${this.tone}${weight}${clamp}"
      ><slot></slot
    ></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-text': UndText;
  }
}
