/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { defaultRole } from '../../internal/overlay.js';
import { isServer } from '../../utils/ssr-safe.js';
import type { ListMarker, ListType, UndListItem } from './list-item.js';

export type ListDensity = 'compact' | 'balanced' | 'spacious';
export type ListEdge = 'padded' | 'flush' | 'outset';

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
 * Rows have padding and rounded fills: `density` sets their height,
 * `dividers` draws a rule between rows, and `edge` decides where the row
 * text sits (`padded` inside the row padding, `flush` on the list's edge,
 * `outset` on the edge with the fills reaching past it).
 *
 * @summary An ordered, unordered or plain list.
 * @tag und-list
 *
 * @slot - The `und-list-item` elements.
 *
 * @cssprop [--und-list-gap] - Space between items (without `dividers`).
 * @cssprop [--und-list-marker-color] - Color of the bullets and numbers.
 * @cssprop [--und-list-marker-width] - Width reserved for the marker.
 * @cssprop [--und-list-divider-color] - Color of the rules (with `dividers`).
 */
export class UndList extends UndElement {
  static override tagName = 'und-list';

  static override properties = {
    type: { reflect: true },
    start: { type: Number },
    marker: { reflect: true },
    density: { reflect: true },
    edge: { reflect: true },
    dividers: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_list-pad-block: var(--und-space-2, 0.5rem);
        --_list-inset: var(--und-space-2, 0.5rem);

        display: flex;
        flex-direction: column;
        gap: var(--und-list-gap, calc(var(--und-space-1, 0.25rem) / 2));
      }

      :host([hidden]) {
        display: none;
      }

      :host([density='compact']) {
        --_list-pad-block: var(--und-space-1, 0.25rem);
      }

      :host([density='spacious']) {
        --_list-pad-block: var(--und-space-3, 0.75rem);
        --_list-inset: var(--und-space-3, 0.75rem);
      }

      :host([edge='flush']) {
        --_list-inset: 0;
      }

      :host([edge='outset']) {
        margin-inline: calc(-1 * var(--_list-inset));
      }

      :host([dividers]) {
        --_list-radius: 0;

        gap: 0;
      }

      :host([dividers]) ::slotted(und-list-item:not(:last-child)) {
        border-block-end: var(--und-border-width-thin, 1px) solid
          var(--und-list-divider-color, var(--und-border-subtle, #d6d8dd));
        border-end-start-radius: 0;
        border-end-end-radius: 0;
      }

      @media (forced-colors: active) {
        :host([dividers]) ::slotted(und-list-item:not(:last-child)) {
          border-block-end-color: CanvasText;
        }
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

  /**
   * Marker shape: `disc`, `circle` or `square` bullets for an unordered
   * list; `decimal`, `lower-alpha` or `lower-roman` counters for an ordered
   * one. Unset: `disc` and `decimal`.
   * @attr marker
   */
  declare marker: ListMarker | undefined;

  /**
   * Row height: `compact`, `balanced` (default) or `spacious`.
   * @attr density
   */
  declare density: ListDensity;

  /**
   * Where the row text sits: `padded` (default) inside the row padding,
   * `flush` on the list's edge, `outset` on the edge with row fills reaching
   * past it.
   * @attr edge
   */
  declare edge: ListEdge;

  /**
   * Draws a rule between rows.
   * @attr dividers
   */
  declare dividers: boolean;

  #observer: MutationObserver | undefined;

  constructor() {
    super();
    this.type = 'unordered';
    this.start = 1;
    this.density = 'balanced';
    this.edge = 'padded';
    this.dividers = false;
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
    if (changed.has('type') || changed.has('start') || changed.has('marker')) this.#sync();
  }

  #sync(): void {
    const first = Math.trunc(Number(this.start)) || 1;
    const marker = this.marker;
    itemsOf(this).forEach((item, index) => {
      item.context = { type: this.type, index: first + index, marker };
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
