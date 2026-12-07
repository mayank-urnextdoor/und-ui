/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { headingTag, toHeadingLevel, type HeadingLevel } from '../shared/heading-tag.js';
import { headingStyles } from './heading.styles.js';

export type HeadingSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type HeadingType = 'display-1' | 'display-2' | 'display-3';
export type HeadingTone = 'default' | 'muted' | 'accent' | 'disabled' | 'inherit';
export type HeadingWeight = 'regular' | 'medium' | 'semibold' | 'bold';
export type HeadingAlign = 'start' | 'center' | 'end';
export type HeadingWrap = 'wrap' | 'nowrap' | 'balance' | 'pretty';

/** Visual size a level gets when `size` is not set. */
const DEFAULT_SIZE: Record<HeadingLevel, HeadingSize> = {
  1: 'xl',
  2: 'lg',
  3: 'md',
  4: 'sm',
  5: 'xs',
  6: '2xs',
};

const TYPES: readonly string[] = ['display-1', 'display-2', 'display-3'];

/**
 * A real `h1` to `h6` whose visual size is independent of its level: pick the
 * level for the document outline and the size for the design. Without `size`
 * the size follows the level. `type` switches to a display size (larger,
 * regular weight) for hero titles and data callouts. Lines grow taller for
 * Indic scripts (Hindi, Tamil, Bengali and so on) so vowel signs are never
 * clipped.
 *
 * @summary A heading with level semantics and an independent visual size.
 * @tag und-heading
 *
 * @slot - The heading text.
 *
 * @csspart base - The `h1` to `h6` element.
 *
 * @cssprop [--und-heading-color] - Text color.
 * @cssprop [--und-heading-font-size] - Font size (overrides `size` and `type`).
 * @cssprop [--und-heading-font-weight] - Font weight (overrides `weight`).
 */
export class UndHeading extends UndElement {
  static override tagName = 'und-heading';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;
  static override styles = headingStyles;

  static override properties = {
    level: { type: Number, reflect: true },
    size: { reflect: true },
    type: { reflect: true },
    tone: { reflect: true },
    weight: { reflect: true },
    align: { reflect: true },
    textWrap: { reflect: true, attribute: 'text-wrap' },
    lines: { type: Number, reflect: true },
    strikethrough: { type: Boolean, reflect: true },
  };

  /**
   * Outline level, 1 to 6. It becomes the element (`h1` to `h6`); anything
   * else falls back to 2.
   * @attr level
   */
  declare level: number;

  /**
   * Visual size. Defaults by level (1 `xl`, 2 `lg`, 3 `md`, 4 `sm`, 5 `xs`,
   * 6 `2xs`).
   * @attr size
   */
  declare size: HeadingSize | undefined;

  /**
   * Display type (`display-1` largest to `display-3`); wins over `size`.
   * @attr type
   */
  declare type: HeadingType | undefined;

  /**
   * Color intent.
   * @attr tone
   */
  declare tone: HeadingTone;

  /**
   * Font weight. Unset keeps the weight of the size (semibold, or regular for
   * display types).
   * @attr weight
   */
  declare weight: HeadingWeight | undefined;

  /**
   * Text alignment (logical: `start`, `center`, `end`).
   * @attr align
   */
  declare align: HeadingAlign | undefined;

  /**
   * Line wrapping (default `balance`).
   * @attr text-wrap
   */
  declare textWrap: HeadingWrap | undefined;

  /**
   * Clamps the heading to this many lines with an ellipsis (visual only).
   * @attr lines
   */
  declare lines: number | undefined;

  /**
   * Draws a line through the text.
   * @attr strikethrough
   */
  declare strikethrough: boolean;

  constructor() {
    super();
    this.level = 2;
    this.tone = 'default';
    this.strikethrough = false;
  }

  /** The valid clamp, or 0. */
  #clamp(): number {
    const n = Math.trunc(Number(this.lines));
    return n >= 1 ? n : 0;
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (!changed.has('lines') && !changed.has('level')) return;
    const base = this.renderRoot.querySelector<HTMLElement>('.heading');
    // CSSOM write: a style attribute binding would fail under a strict CSP.
    if (this.#clamp()) base?.style.setProperty('--_lines', String(this.#clamp()));
    else base?.style.removeProperty('--_lines');
  }

  protected override render(): TemplateResult {
    const level = toHeadingLevel(this.level);
    const size = this.size ?? DEFAULT_SIZE[level];
    const type = this.type && TYPES.includes(this.type) ? ` type-${this.type}` : '';
    const clamp = this.#clamp() ? ' clamp' : '';
    return headingTag(level, `heading size-${size}${type}${clamp}`, 'base', html`<slot></slot>`);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-heading': UndHeading;
  }
}
