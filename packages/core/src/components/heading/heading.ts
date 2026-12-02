import { html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { headingTag, toHeadingLevel, type HeadingLevel } from '../shared/heading-tag.js';
import { headingStyles } from './heading.styles.js';

export type HeadingSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type HeadingTone = 'default' | 'muted';

/** Visual size a level gets when `size` is not set. */
const DEFAULT_SIZE: Record<HeadingLevel, HeadingSize> = {
  1: 'xl',
  2: 'lg',
  3: 'md',
  4: 'sm',
  5: 'sm',
  6: 'sm',
};

/**
 * A real `h1` to `h6` whose visual size is independent of its level: pick the
 * level for the document outline and the size for the design. Without `size`
 * the size follows the level. Lines grow taller for Indic scripts (Hindi,
 * Tamil, Bengali and so on) so vowel signs are never clipped.
 *
 * @summary A heading with level semantics and an independent visual size.
 * @tag und-heading
 *
 * @slot - The heading text.
 *
 * @csspart base - The `h1` to `h6` element.
 *
 * @cssprop [--und-heading-color] - Text color.
 * @cssprop [--und-heading-font-size] - Font size (overrides `size`).
 * @cssprop [--und-heading-font-weight] - Font weight.
 */
export class UndHeading extends UndElement {
  static override tagName = 'und-heading';
  static override styles = headingStyles;

  static override properties = {
    level: { type: Number, reflect: true },
    size: { reflect: true },
    tone: { reflect: true },
  };

  /**
   * Outline level, 1 to 6. It becomes the element (`h1` to `h6`); anything
   * else falls back to 2.
   * @attr level
   */
  declare level: number;

  /**
   * Visual size. Defaults by level (1 `xl`, 2 `lg`, 3 `md`, 4 to 6 `sm`).
   * @attr size
   */
  declare size: HeadingSize | undefined;

  /**
   * Color intent.
   * @attr tone
   */
  declare tone: HeadingTone;

  constructor() {
    super();
    this.level = 2;
    this.tone = 'default';
  }

  protected override render(): TemplateResult {
    const level = toHeadingLevel(this.level);
    const size = this.size ?? DEFAULT_SIZE[level];
    return headingTag(level, `heading size-${size}`, 'base', html`<slot></slot>`);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-heading': UndHeading;
  }
}
