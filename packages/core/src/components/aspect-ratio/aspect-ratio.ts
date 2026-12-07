/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

export type AspectFit = 'cover' | 'contain' | 'fill' | 'center';
export type AspectShape = 'rectangle' | 'ellipse';

/** `16/9`, `16:9` or a single number such as `1.5`: nothing else reaches the CSSOM. */
const RATIO = /^(\d+(?:\.\d+)?)\s*(?:[/:]\s*(\d+(?:\.\d+)?))?$/;

/**
 * Keeps its box at a fixed width-to-height ratio and makes slotted media
 * (image, video, iframe, canvas or any element) fill it. Use it to reserve
 * space so a late-loading image does not shift the page.
 *
 * Presets (`1/1`, `4/3`, `3/2`, `16/9`, `21/9`, `9/16`, `3/4`, `2/3`) are
 * plain CSS and work before the element upgrades; any other ratio is
 * applied by script.
 *
 * As in the Astryx AspectRatio, `shape="ellipse"` clips the box to an
 * ellipse (a circle at `1/1`) and `fit="center"` keeps the child at its
 * natural size, centered.
 *
 * @summary A box with a fixed aspect ratio that fills slotted media.
 * @tag und-aspect-ratio
 *
 * @slot - The media or content to fit.
 *
 * @cssprop [--und-aspect-ratio] - The ratio as a CSS value, e.g. `16 / 9` (overrides `ratio`).
 * @cssprop [--und-aspect-ratio-fit] - How media fills the box (`cover` by default).
 */
export class UndAspectRatio extends UndElement {
  static override tagName = 'und-aspect-ratio';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    ratio: { reflect: true },
    fit: { reflect: true },
    shape: { reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
        position: relative;
        flex-shrink: 0;
        box-sizing: border-box;
        aspect-ratio: var(--und-aspect-ratio, var(--_ratio, 1 / 1));
        overflow: clip;
        min-inline-size: 0;
        min-block-size: 0;
      }

      :host([shape='ellipse']) {
        border-radius: 50%;
      }

      :host([hidden]) {
        display: none;
      }

      :host([ratio='1/1']) {
        --_ratio: 1 / 1;
      }

      :host([ratio='4/3']) {
        --_ratio: 4 / 3;
      }

      :host([ratio='3/2']) {
        --_ratio: 3 / 2;
      }

      :host([ratio='16/9']) {
        --_ratio: 16 / 9;
      }

      :host([ratio='21/9']) {
        --_ratio: 21 / 9;
      }

      :host([ratio='9/16']) {
        --_ratio: 9 / 16;
      }

      :host([ratio='3/4']) {
        --_ratio: 3 / 4;
      }

      :host([ratio='2/3']) {
        --_ratio: 2 / 3;
      }

      ::slotted(*) {
        display: block;
        box-sizing: border-box;
        inline-size: 100%;
        block-size: 100%;
        object-fit: var(--und-aspect-ratio-fit, cover);
      }

      :host([fit='contain']) {
        --und-aspect-ratio-fit: contain;
      }

      :host([fit='fill']) {
        --und-aspect-ratio-fit: fill;
      }

      :host([fit='center']) {
        display: grid;
        place-items: center;
      }

      :host([fit='center']) ::slotted(*) {
        inline-size: auto;
        block-size: auto;
        max-inline-size: 100%;
        max-block-size: 100%;
      }
    }
  `;

  /**
   * Width over height: `16/9`, `4:3` or a number such as `1.5`.
   * @attr ratio
   */
  declare ratio: string | undefined;

  /**
   * How the child fills the box: `cover` (default), `contain`, `fill`, or
   * `center` (natural size, centered).
   * @attr fit
   */
  declare fit: AspectFit | undefined;

  /**
   * Shape of the box: `rectangle` (default) or `ellipse` (a circle at `1/1`).
   * @attr shape
   */
  declare shape: AspectShape | undefined;

  protected override updated(changed: PropertyValues<this>): void {
    if (!changed.has('ratio')) return;
    const match = RATIO.exec((this.ratio ?? '').trim());
    const width = match ? Number(match[1]) : 0;
    const height = match ? Number(match[2] ?? 1) : 0;
    if (width > 0 && height > 0) this.style.setProperty('--_ratio', `${width} / ${height}`);
    else this.style.removeProperty('--_ratio');
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}
