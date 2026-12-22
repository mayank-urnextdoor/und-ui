/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { defaultRole } from '../../internal/overlay.js';
import { linkRel, safeHref } from '../../utils/safe-url.js';
import { isServer } from '../../utils/ssr-safe.js';
import { indicLineHeight } from '../shared/indic.js';

export type ListType = 'unordered' | 'ordered' | 'plain';

/** Marker shape: bullets for `unordered` lists, counters for `ordered` ones. */
export type ListMarker = 'disc' | 'circle' | 'square' | 'decimal' | 'lower-alpha' | 'lower-roman';

/**
 * What a list tells its items: the marker kind and the item's 1-based number.
 * Items read it through `UndListItem.context`.
 */
export interface ListItemContext {
  type: ListType;
  index: number;
  /** Marker shape (defaults: `disc` when unordered, `decimal` when ordered). */
  marker?: ListMarker;
}

const ROMAN: [number, string][] = [
  [1000, 'm'],
  [900, 'cm'],
  [500, 'd'],
  [400, 'cd'],
  [100, 'c'],
  [90, 'xc'],
  [50, 'l'],
  [40, 'xl'],
  [10, 'x'],
  [9, 'ix'],
  [5, 'v'],
  [4, 'iv'],
  [1, 'i'],
];

/** `n` as a lower-case roman numeral, or `''` outside 1..3999 (decimal is used then). */
const toRoman = (n: number): string => {
  if (n < 1 || n > 3999) return '';
  let out = '';
  for (const [value, digits] of ROMAN) {
    while (n >= value) {
      out += digits;
      n -= value;
    }
  }
  return out;
};

/** `n` as a, b, ... z, aa, ab ... (like CSS `lower-alpha`), or `''` below 1. */
const toAlpha = (n: number): string => {
  let out = '';
  while (n > 0) {
    n -= 1;
    out = String.fromCharCode(97 + (n % 26)) + out;
    n = Math.floor(n / 26);
  }
  return out;
};

/**
 * One entry of an `und-list`. The default slot is the label; `description`
 * adds a muted second line, and `leading` and `trailing` add an icon,
 * avatar, badge or action before or after it. A `leading` slot replaces the
 * bullet or number.
 *
 * Give the item an `href` to make the row a link, or `interactive` to make it
 * a button (listen for `click`): the whole row is then the hit area, with
 * hover and pressed fills. Controls in `leading` and `trailing` stay
 * separately clickable; keep other interactive content out of an interactive
 * row. `selected` highlights the row (and sets `aria-current` on its link or
 * button), `disabled` dims it.
 *
 * @summary An entry of an und-list.
 * @tag und-list-item
 *
 * @slot - The item content (text, or text and a nested und-list).
 * @slot description - A secondary line below the label.
 * @slot leading - Content before the text; replaces the marker.
 * @slot trailing - Content after the text.
 *
 * @csspart base - The item row.
 * @csspart marker - The bullet or number (decorative).
 * @csspart leading - Wrapper of the leading slot.
 * @csspart content - Wrapper of the label and description.
 * @csspart description - Wrapper of the description slot.
 * @csspart action - The link or button of an `href` or `interactive` item.
 * @csspart trailing - Wrapper of the trailing slot.
 *
 * @cssprop [--und-list-item-radius] - Corner radius of the row fill (square in a list with `dividers`).
 * @cssprop [--und-list-item-hover-bg] - Row fill on hover (link and button rows).
 * @cssprop [--und-list-item-active-bg] - Row fill while pressed.
 * @cssprop [--und-list-item-selected-bg] - Row fill when `selected`.
 */
export class UndListItem extends UndElement {
  static override tagName = 'und-list-item';

  static override properties = {
    context: { attribute: false },
    href: { reflect: true },
    target: { reflect: true },
    rel: { reflect: true },
    interactive: { type: Boolean, reflect: true },
    selected: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
        transition: background-color var(--und-motion-hover, 95ms)
          var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
        border-radius: var(
          --und-list-item-radius,
          var(--_list-radius, var(--und-radius-element, 10px))
        );
      }

      :host([hidden]) {
        display: none;
      }

      .item {
        --_lh-indic: var(--und-text-body-sm-lh-indic, 1.7);

        position: relative;
        box-sizing: border-box;
        display: flex;
        gap: var(--und-space-2, 0.5rem);
        align-items: center;
        padding-block: var(--_list-pad-block, var(--und-space-2, 0.5rem));
        padding-inline: var(--_list-inset, var(--und-space-2, 0.5rem));
        border-radius: var(
          --und-list-item-radius,
          var(--_list-radius, var(--und-radius-element, 10px))
        );
        color: var(--und-fg-default, #23252c);
        font-size: var(--und-text-body-sm-size, 0.875rem);
        line-height: var(--und-text-body-sm-lh, 1.45);
        transition: background-color var(--und-motion-hover, 130ms)
          var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
      }

      ${indicLineHeight('.item')}

      .leading,
      .trailing {
        position: relative;
        z-index: 1;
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

      /* A marker sits on the first line of a wrapped label, not the middle. */
      .leading.has-marker {
        align-self: flex-start;
      }

      .marker {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: flex-end;
        box-sizing: border-box;
        min-inline-size: var(--und-list-marker-width, var(--und-space-4, 1rem));
        block-size: 1lh;
        color: var(--und-list-marker-color, var(--und-fg-default, #23252c));
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        user-select: none;
      }

      .marker.bullet {
        justify-content: center;
      }

      .dot {
        box-sizing: border-box;
        inline-size: 6px;
        block-size: 6px;
        border-radius: 50%;
        background: currentcolor;
      }

      .dot.circle {
        border: 1px solid currentcolor;
        background: transparent;
      }

      .dot.square {
        border-radius: 0;
      }

      .content {
        display: flex;
        flex: 1 1 auto;
        flex-direction: column;
        min-inline-size: 0;
        overflow-wrap: anywhere;
      }

      .description {
        color: var(--und-fg-muted, #474747);
        font-size: var(--und-text-caption-size, 0.75rem);
        line-height: var(--und-text-caption-lh, 1.6667);
        /* One line, as in Astryx: a long description ends in an ellipsis. */
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .description.empty {
        display: none;
      }

      .action {
        all: unset;
        display: flex;
        flex: 1 1 auto;
        min-inline-size: 0;
        color: inherit;
        cursor: pointer;
        text-align: start;
      }

      /* The whole row is the hit area of the link or button. */
      .action::after {
        position: absolute;
        inset: 0;
        border-radius: var(
          --und-list-item-radius,
          var(--_list-radius, var(--und-radius-element, 10px))
        );
        content: '';
      }

      .action:focus-visible::after {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
      }

      .is-action:hover {
        background: var(--und-list-item-hover-bg, var(--und-bg-muted, #f1f2f6));
      }

      .is-action:active {
        background: var(--und-list-item-active-bg, var(--und-bg-hover, #e9eaef));
      }

      :host([selected]) .item {
        background: var(--und-list-item-selected-bg, var(--und-bg-hover, #0000000d));
      }

      :host([disabled]) .item {
        opacity: var(--und-disabled-opacity, 0.55);
        background: transparent;
      }

      :host([disabled]) .action {
        cursor: default;
      }

      @media (prefers-reduced-motion: reduce) {
        .item {
          transition: none;
        }
      }

      @media (forced-colors: active) {
        :host([selected]) .item {
          outline: 2px solid Highlight;
          outline-offset: -2px;
        }

        .action:focus-visible::after {
          outline-color: CanvasText;
        }

        .dot {
          forced-color-adjust: none;
        }
      }
    }
  `;

  /**
   * Set by the parent `und-list` (marker kind and number).
   * @internal
   */
  declare context: ListItemContext | undefined;

  /**
   * Makes the row a link to this URL (checked against the safe URL schemes).
   * @attr href
   */
  declare href: string | undefined;

  /**
   * Where to open the link (`_blank` adds `rel="noopener noreferrer"`).
   * @attr target
   */
  declare target: string | undefined;

  /**
   * Link relationship.
   * @attr rel
   */
  declare rel: string | undefined;

  /**
   * Makes the row a button (when it has no `href`); listen for `click`.
   * @attr interactive
   */
  declare interactive: boolean;

  /**
   * Highlights the row as the current or chosen one.
   * @attr selected
   */
  declare selected: boolean;

  /**
   * Dims the row and turns its link or button off.
   * @attr disabled
   */
  declare disabled: boolean;

  #locale = new LocaleDirController(this);

  #hasLeading = false;
  #hasTrailing = false;
  #hasDescription = false;

  constructor() {
    super();
    this.interactive = false;
    this.selected = false;
    this.disabled = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!isServer) defaultRole(this, 'listitem');
  }

  #number(index: number, marker: ListMarker | undefined): string {
    const alt =
      marker === 'lower-alpha' ? toAlpha(index) : marker === 'lower-roman' ? toRoman(index) : '';
    if (alt) return `${alt}.`;
    let digits = String(index);
    try {
      digits = new Intl.NumberFormat(this.#locale.lang || undefined).format(index);
    } catch {
      // An invalid lang tag: keep the plain number.
    }
    return `${digits}.`;
  }

  #marker(): TemplateResult {
    const { type, index, marker } = this.context ?? { type: 'unordered' as const, index: 1 };
    if (type === 'ordered') {
      return html`<span part="marker" class="marker" aria-hidden="true"
        >${this.#number(index, marker)}</span
      >`;
    }
    const shape = marker === 'circle' || marker === 'square' ? marker : 'disc';
    return html`<span part="marker" class="marker bullet" aria-hidden="true"
      ><span class="dot ${shape}"></span
    ></span>`;
  }

  #slotHas = (event: Event): boolean =>
    (event.target as HTMLSlotElement).assignedNodes().length > 0;

  #onLeading = (event: Event): void => {
    this.#hasLeading = this.#slotHas(event);
    this.requestUpdate();
  };

  #onTrailing = (event: Event): void => {
    this.#hasTrailing = this.#slotHas(event);
    this.requestUpdate();
  };

  #onDescription = (event: Event): void => {
    this.#hasDescription = this.#slotHas(event);
    this.requestUpdate();
  };

  #content(): TemplateResult {
    return html`<div part="content" class="content">
      <span class="label"><slot></slot></span
      ><span part="description" class="description ${this.#hasDescription ? '' : 'empty'}"
        ><slot name="description" @slotchange=${this.#onDescription}></slot
      ></span>
    </div>`;
  }

  /** The row's link or button around the content, and whether the row reacts to hover. */
  #body(): { body: TemplateResult; active: boolean } {
    const current = this.selected ? 'true' : nothing;
    if (this.href != null) {
      const href = this.disabled ? undefined : safeHref(this.href);
      if (href !== undefined) {
        return {
          active: true,
          body: html`<a
            part="action"
            class="action"
            href=${href}
            target=${this.target || nothing}
            rel=${linkRel(this.target, this.rel) ?? nothing}
            aria-current=${current}
            >${this.#content()}</a
          >`,
        };
      }
      if (this.disabled) {
        return {
          active: false,
          body: html`<a part="action" class="action" role="link" aria-disabled="true"
            >${this.#content()}</a
          >`,
        };
      }
    } else if (this.interactive) {
      return {
        active: !this.disabled,
        body: html`<button
          part="action"
          class="action"
          type="button"
          ?disabled=${this.disabled}
          aria-current=${current}
        >
          ${this.#content()}
        </button>`,
      };
    }
    return { active: false, body: this.#content() };
  }

  protected override render(): TemplateResult {
    const plain = this.context?.type === 'plain';
    const showMarker = !plain && !this.#hasLeading;
    const { body, active } = this.#body();
    const leading = `leading${this.#hasLeading || showMarker ? '' : ' empty'}${showMarker ? ' has-marker' : ''}`;
    return html`<div part="base" class="item ${active ? 'is-action' : ''}">
      <span part="leading" class=${leading}
        >${showMarker ? this.#marker() : ''}<slot
          name="leading"
          @slotchange=${this.#onLeading}
        ></slot></span
      >${body}<span part="trailing" class="trailing ${this.#hasTrailing ? '' : 'empty'}"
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
