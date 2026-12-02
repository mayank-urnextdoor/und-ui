import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { defaultRole } from '../../internal/overlay.js';
import { isServer } from '../../utils/ssr-safe.js';
import { indicLineHeight } from '../shared/indic.js';

export type ListType = 'unordered' | 'ordered' | 'plain';

/**
 * What a list tells its items: the marker kind and the item's 1-based number.
 * Items read it through `UndListItem.context`.
 */
export interface ListItemContext {
  type: ListType;
  index: number;
}

/**
 * One entry of an `und-list`. The default slot is the content; `leading` and
 * `trailing` add an icon, avatar, badge or action before or after it. A
 * `leading` slot replaces the bullet or number.
 *
 * @summary An entry of an und-list.
 * @tag und-list-item
 *
 * @slot - The item content (text, or text and a nested und-list).
 * @slot leading - Content before the text; replaces the marker.
 * @slot trailing - Content after the text.
 *
 * @csspart base - The item row.
 * @csspart marker - The bullet or number (decorative).
 * @csspart leading - Wrapper of the leading slot.
 * @csspart content - Wrapper of the content.
 * @csspart trailing - Wrapper of the trailing slot.
 */
export class UndListItem extends UndElement {
  static override tagName = 'und-list-item';

  static override properties = {
    context: { attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
      }

      :host([hidden]) {
        display: none;
      }

      .item {
        --_lh-indic: var(--und-text-body-md-lh-indic, 1.75);

        display: flex;
        gap: var(--und-space-2, 0.5rem);
        align-items: baseline;
        color: var(--und-fg-default, #23252c);
        font-size: var(--und-text-body-md-size, 1rem);
        line-height: var(--und-text-body-md-lh, 1.5);
      }

      ${indicLineHeight('.item')}

      .leading,
      .trailing {
        display: inline-flex;
        flex: none;
        align-items: center;
      }

      .trailing {
        margin-inline-start: auto;
      }

      .leading.empty,
      .trailing.empty {
        display: none;
      }

      .marker {
        flex: none;
        min-inline-size: var(--und-list-marker-width, 1.25em);
        color: var(--und-list-marker-color, var(--und-fg-muted, #62646e));
        font-variant-numeric: tabular-nums;
        text-align: end;
        user-select: none;
      }

      .content {
        flex: 1 1 auto;
        min-inline-size: 0;
        overflow-wrap: anywhere;
      }
    }
  `;

  /**
   * Set by the parent `und-list` (marker kind and number).
   * @internal
   */
  declare context: ListItemContext | undefined;

  #locale = new LocaleDirController(this);

  #hasLeading = false;
  #hasTrailing = false;

  override connectedCallback(): void {
    super.connectedCallback();
    if (!isServer) defaultRole(this, 'listitem');
  }

  #marker(): string {
    const { type, index } = this.context ?? { type: 'unordered' as const, index: 1 };
    if (type === 'ordered') {
      let digits = String(index);
      try {
        digits = new Intl.NumberFormat(this.#locale.lang || undefined).format(index);
      } catch {
        // An invalid lang tag: keep the plain number.
      }
      return `${digits}.`;
    }
    return '•';
  }

  #onLeading = (event: Event): void => {
    this.#hasLeading = (event.target as HTMLSlotElement).assignedNodes().length > 0;
    this.requestUpdate();
  };

  #onTrailing = (event: Event): void => {
    this.#hasTrailing = (event.target as HTMLSlotElement).assignedNodes().length > 0;
    this.requestUpdate();
  };

  protected override render(): TemplateResult {
    const plain = this.context?.type === 'plain';
    const showMarker = !plain && !this.#hasLeading;
    return html`<div part="base" class="item">
      <span part="leading" class="leading ${this.#hasLeading || showMarker ? '' : 'empty'}"
        >${
          showMarker
            ? html`<span part="marker" class="marker" aria-hidden="true">${this.#marker()}</span>`
            : ''
        }<slot name="leading" @slotchange=${this.#onLeading}></slot
      ></span>
      <div part="content" class="content"><slot></slot></div>
      <span part="trailing" class="trailing ${this.#hasTrailing ? '' : 'empty'}"
        ><slot name="trailing" @slotchange=${this.#onTrailing}></slot
      ></span>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-list-item': UndListItem;
  }
}
