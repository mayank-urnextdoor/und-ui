import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { defaultRole } from '../../internal/overlay.js';
import { isServer } from '../../utils/ssr-safe.js';
import type { ListType, UndListItem } from './list-item.js';

const ITEM_TAG = 'UND-LIST-ITEM';

/** The items of a list, in order. */
const itemsOf = (list: Element): UndListItem[] =>
  [...list.children].filter((c): c is UndListItem => c.tagName === ITEM_TAG);

/**
 * A list of `und-list-item`s: bulleted (`unordered`), numbered (`ordered`) or
 * without markers (`plain`). The host has role `list` and the items role
 * `listitem`, so assistive technology announces "list, 3 items". Markers are
 * decorative; numbers follow the page language (`Intl.NumberFormat`). Nested
 * lists go inside an item.
 *
 * @summary An ordered, unordered or plain list.
 * @tag und-list
 *
 * @slot - The `und-list-item` elements.
 *
 * @cssprop [--und-list-gap] - Space between items.
 * @cssprop [--und-list-marker-color] - Color of the bullets and numbers.
 * @cssprop [--und-list-marker-width] - Width reserved for the marker.
 */
export class UndList extends UndElement {
  static override tagName = 'und-list';

  static override properties = {
    type: { reflect: true },
    start: { type: Number },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--und-list-gap, var(--und-space-1, 0.25rem));
      }

      :host([hidden]) {
        display: none;
      }
    }
  `;

  /**
   * Marker kind: bullets, numbers or none.
   * @attr type
   */
  declare type: ListType;

  /**
   * Number of the first item when `type` is `ordered`.
   * @attr start
   */
  declare start: number;

  #observer: MutationObserver | undefined;

  constructor() {
    super();
    this.type = 'unordered';
    this.start = 1;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    defaultRole(this, 'list');
    this.#observer = new MutationObserver(() => this.#sync());
    this.#observer.observe(this, { childList: true });
    this.#sync();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
    this.#observer = undefined;
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('type') || changed.has('start')) this.#sync();
  }

  #sync(): void {
    const first = Math.trunc(Number(this.start)) || 1;
    itemsOf(this).forEach((item, index) => {
      item.context = { type: this.type, index: first + index };
    });
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-list': UndList;
  }
}
