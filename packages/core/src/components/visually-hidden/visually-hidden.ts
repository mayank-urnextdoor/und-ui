/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

/**
 * Hides content visually while keeping it available to assistive technology
 * (the standard clip pattern). Content stays in the light DOM, so it is read
 * and translated even before the element upgrades.
 *
 * @summary Screen-reader-only content.
 * @tag und-visually-hidden
 * @slot - Content for assistive technology.
 */
export class UndVisuallyHidden extends UndElement {
  static override tagName = 'und-visually-hidden';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    focusable: { type: Boolean, reflect: true },
  };

  static override styles = css`
    :host(:not([focusable])),
    :host([focusable]:not(:focus-within)) {
      position: absolute !important;
      inline-size: 1px !important;
      block-size: 1px !important;
      margin: -1px !important;
      padding: 0 !important;
      border: 0 !important;
      overflow: hidden !important;
      inset-block-start: 0 !important;
      inset-inline-start: 0 !important;
      clip-path: inset(50%) !important;
      white-space: nowrap !important;
      pointer-events: none !important;
      user-select: none !important;
    }

    :host([hidden]) {
      display: none !important;
    }
  `;

  /**
   * Show the content while something inside it has focus (skip links).
   * @attr focusable
   */
  declare focusable: boolean;

  constructor() {
    super();
    this.focusable = false;
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-visually-hidden': UndVisuallyHidden;
  }
}
