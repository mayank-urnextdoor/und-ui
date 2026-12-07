/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';

export type ScrollOrientation = 'vertical' | 'horizontal' | 'both';

/** Sub-pixel rounding slack when deciding whether content overflows or an edge is reached. */
const SLACK = 1;

/**
 * A scrollable region. The viewport is keyboard focusable (and named as a
 * region when it has a `label`) only while its content overflows, so a
 * region that fits adds no tab stop. Soft fades mark an edge with more
 * content beyond it. Left and right edges follow the writing direction.
 *
 * Give the host a height (`block-size` or `max-block-size`) for vertical
 * scrolling, or let it fill a constrained parent.
 *
 * @summary A scroll container that is focusable when it overflows, with edge fades.
 * @tag und-scroll-area
 *
 * @slot - The scrolling content. It can use `@container scroll-state(...)` queries against the viewport.
 *
 * @csspart viewport - The scrolling element.
 *
 * @cssprop [--und-scroll-area-fade] - Size of the edge fades (`0` turns them off).
 * @cssprop [--und-scroll-area-thumb] - Scrollbar thumb color.
 */
export class UndScrollArea extends UndElement {
  static override tagName = 'und-scroll-area';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    orientation: { reflect: true },
    label: {},
    _overflowing: { state: true, attribute: false },
    _atStart: { state: true, attribute: false },
    _atEnd: { state: true, attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
        min-block-size: 0;
        min-inline-size: 0;
      }

      :host([hidden]) {
        display: none;
      }

      .viewport {
        --_fade: var(--und-scroll-area-fade, var(--und-space-6, 1.5rem));
        --_dir: to bottom;
        --_from: 0px;
        --_to: 0px;

        box-sizing: border-box;
        block-size: 100%;
        max-block-size: inherit;
        overflow: hidden auto;
        overscroll-behavior: contain;
        scrollbar-color: var(--und-scroll-area-thumb, var(--und-border-strong, rgb(0 0 0 / 35%)))
          transparent;
      }

      /* Slotted content can react to the scroll position, for example with
         @container scroll-state(stuck: top). Engines without it ignore this. */
      @supports (container-type: scroll-state) {
        .viewport {
          container-type: scroll-state;
        }
      }

      :host([orientation='horizontal']) .viewport {
        --_dir: to right;

        overflow: auto hidden;
      }

      :host([orientation='both']) .viewport {
        overflow: auto;
      }

      :host([orientation='horizontal']) .viewport:dir(rtl) {
        --_dir: to left;
      }

      .viewport.at-start {
        --_from: var(--_fade);
      }

      .viewport.at-end {
        --_to: var(--_fade);
      }

      .viewport.at-start,
      .viewport.at-end {
        mask-image: linear-gradient(
          var(--_dir),
          transparent,
          #000 var(--_from),
          #000 calc(100% - var(--_to)),
          transparent
        );
      }

      .viewport:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
      }

      @media (pointer: coarse), (forced-colors: active) {
        .viewport {
          scrollbar-color: auto;
        }
      }

      @media (forced-colors: active) {
        .viewport:focus-visible {
          outline-color: Highlight;
        }
      }
    }
  `;

  /**
   * Scroll direction: `vertical` (default), `horizontal`, or `both`. Edge fades follow the main axis (the block axis for `both`).
   * @attr orientation
   */
  declare orientation: ScrollOrientation;

  /**
   * Accessible name. With it, an overflowing area is exposed as a region landmark.
   * @attr label
   */
  declare label: string | undefined;

  declare _overflowing: boolean;
  declare _atStart: boolean;
  declare _atEnd: boolean;

  #resize: ResizeObserver | undefined;
  #observed = new Set<Element>();

  constructor() {
    super();
    this.orientation = 'vertical';
    this._overflowing = false;
    this._atStart = false;
    this._atEnd = false;
  }

  get #viewport(): HTMLElement | null {
    return this.renderRoot?.querySelector<HTMLElement>('.viewport') ?? null;
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#resize?.disconnect();
    this.#resize = undefined;
    this.#observed.clear();
  }

  protected override firstUpdated(): void {
    if (isServer) return;
    const viewport = this.#viewport;
    if (!viewport || typeof ResizeObserver === 'undefined') return;
    this.#resize = new ResizeObserver(() => this.#measure());
    this.#resize.observe(viewport);
    this.#observeContent();
    queueMicrotask(this.#measure);
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('orientation')) queueMicrotask(this.#measure);
    if (changed.has('_overflowing') && this._overflowing && !this.label) {
      warnOnce(
        'scroll-area-label',
        '<und-scroll-area> overflows without a `label`; screen reader users hear an unnamed scrollable area.',
      );
    }
  }

  #observeContent(): void {
    if (!this.#resize) return;
    const next = new Set<Element>(this.children);
    for (const el of this.#observed) {
      if (!next.has(el)) this.#resize.unobserve(el);
    }
    for (const el of next) {
      if (!this.#observed.has(el)) this.#resize.observe(el);
    }
    this.#observed = next;
  }

  #measure = (): void => {
    const viewport = this.#viewport;
    if (!viewport) return;
    const horizontal = this.orientation === 'horizontal';
    const size = horizontal ? viewport.clientWidth : viewport.clientHeight;
    const total = horizontal ? viewport.scrollWidth : viewport.scrollHeight;
    // scrollLeft is negative in right-to-left; its magnitude is the distance from the start.
    const offset = Math.abs(horizontal ? viewport.scrollLeft : viewport.scrollTop);
    const overflowing =
      total - size > SLACK ||
      (this.orientation === 'both' && viewport.scrollWidth - viewport.clientWidth > SLACK);
    this._overflowing = overflowing;
    this._atStart = total - size > SLACK && offset > SLACK;
    this._atEnd = total - size > SLACK && offset + size < total - SLACK;
  };

  #onSlotChange = (): void => {
    this.#observeContent();
    this.#measure();
  };

  protected override render(): TemplateResult {
    const named = this._overflowing ? this.label : undefined;
    return html`<div
      part="viewport"
      class="viewport ${this._atStart ? 'at-start' : ''} ${this._atEnd ? 'at-end' : ''}"
      tabindex=${this._overflowing ? '0' : nothing}
      role=${named ? 'region' : nothing}
      aria-label=${named || nothing}
      @scroll=${this.#measure}
    >
      <slot @slotchange=${this.#onSlotChange}></slot>
    </div>`;
  }
}
