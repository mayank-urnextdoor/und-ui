/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { linkRel, safeHref } from '../../utils/safe-url.js';

export type NavItemSize = 'sm' | 'md' | 'lg';

/** The shared navigation row look; reused by `und-nav-menu-item`. */
export const navItemStyles = css`
  @layer und.components {
    .item {
      --_height: var(--und-control-height-md, 2.5rem);

      box-sizing: border-box;
      display: flex;
      align-items: center;
      gap: var(--und-space-2, 0.5rem);
      inline-size: 100%;
      /* A minimum, so the row grows with a larger text size. */
      min-block-size: var(--_height);
      padding-block: 0;
      padding-inline: var(--und-space-2, 0.5rem);
      border: 0;
      border-radius: var(--und-nav-item-radius, var(--und-radius-control, 6px));
      background-color: transparent;
      color: var(--und-fg-default, #1c2024);
      cursor: pointer;
      font: inherit;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      font-weight: var(--und-font-weight-normal, 400);
      line-height: var(--und-text-body-sm-lh, 1.45);
      text-align: start;
      text-decoration: none;
      -webkit-tap-highlight-color: transparent;
      transition: background-color var(--und-duration-fast, 175ms) var(--und-ease-move, ease);
    }

    :host([size='sm']) .item {
      --_height: var(--und-control-height-sm, 2rem);

      padding-inline: var(--und-space-1, 0.25rem);
    }

    :host([size='lg']) .item {
      --_height: var(--und-control-height-lg, 3rem);
    }

    @media (hover: hover) {
      .item:hover:not(.disabled) {
        background-color: var(--und-bg-subtle, #f1f2f5);
      }
    }

    .item:active:not(.disabled) {
      background-color: var(--und-bg-muted, #e8e8ec);
    }

    .item:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    .item.disabled {
      color: var(--und-fg-disabled, #b9bbc6);
      cursor: default;
    }

    @media (prefers-reduced-motion: reduce) {
      .item {
        transition-duration: 0s;
      }
    }
  }
`;

/**
 * A navigation row for a side bar, a drawer or a custom menu. It is a native
 * link with `href` and a native button without. `current` marks the page you
 * are on (`aria-current="page"`) with a deemphasized fill and a medium weight
 * (Highlight in forced colors). A disabled link drops its address, so no path
 * can navigate.
 *
 * @summary A navigation link or button row with a current-page state.
 * @tag und-nav-item
 *
 * @slot - The label.
 * @slot start - An icon before the label.
 * @slot end - A badge or hint after the label.
 *
 * @csspart base - The link or button.
 * @csspart label - Wraps the label.
 *
 * @cssprop [--und-nav-item-radius] - Corner radius.
 *
 * @cssstate current - The item marks the current page.
 */
export class UndNavItem extends UndElement {
  static override tagName = 'und-nav-item';

  static override shadowRootOptions: ShadowRootInit = {
    ...UndElement.shadowRootOptions,
    delegatesFocus: true,
  };

  static override properties = {
    size: { reflect: true },
    current: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    href: {},
    target: {},
    rel: {},
    label: {},
  };

  static override styles = [
    navItemStyles,
    css`
      @layer und.components {
        :host {
          display: block;
          min-inline-size: 0;
        }

        :host([hidden]) {
          display: none;
        }

        .item[aria-current='page'] {
          background-color: var(--und-bg-muted, #e8e8ec);
          font-weight: var(--und-font-weight-medium, 500);
        }

        @media (hover: hover) {
          .item[aria-current='page']:hover:not(.disabled) {
            background-color: var(--und-bg-muted, #e8e8ec);
          }
        }

        .start,
        .end {
          display: inline-flex;
          flex: none;
          align-items: center;
        }

        .end {
          margin-inline-start: auto;
        }

        .label {
          flex: 1;
          min-inline-size: 0;
          overflow-wrap: anywhere;
        }

        @media (forced-colors: active) {
          .item[aria-current='page'],
          .item[aria-current='page']:hover:not(.disabled) {
            background-color: Highlight;
            color: HighlightText;
            forced-color-adjust: none;
          }

          .item.disabled {
            color: GrayText;
          }
        }
      }
    `,
  ];

  /**
   * Size: `sm`, `md` or `lg` (minimum height 32, 40 or 48px).
   * @attr size
   */
  declare size: NavItemSize;

  /**
   * Marks the current page (`aria-current="page"`).
   * @attr current
   */
  declare current: boolean;

  /**
   * Disables the item. A disabled link has no destination.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Renders a native link. Only http(s), mailto, tel and relative URLs are
   * linked.
   * @attr href
   */
  declare href: string | undefined;

  /**
   * Link target. Any target other than `_self`, `_parent` or `_top` adds
   * `rel="noopener noreferrer"`.
   * @attr target
   */
  declare target: string | undefined;

  /**
   * Link relationship.
   * @attr rel
   */
  declare rel: string | undefined;

  /**
   * Accessible name for an icon-only item.
   * @attr label
   */
  declare label: string | undefined;

  constructor() {
    super();
    this.size = 'md';
    this.current = false;
    this.disabled = false;
  }

  protected override updated(): void {
    this.setCustomState('current', this.current);
  }

  #body(): TemplateResult {
    return html`<span class="start"><slot name="start"></slot></span
      ><span part="label" class="label"><slot></slot></span
      ><span class="end"><slot name="end"></slot></span>`;
  }

  protected override render(): TemplateResult {
    const current = this.current ? 'page' : nothing;
    const label = this.label || nothing;
    if (this.href !== undefined) {
      const safe = this.disabled ? undefined : safeHref(this.href);
      const linked = safe !== undefined;
      return html`<a
        part="base"
        class="item ${linked ? '' : 'disabled'}"
        href=${linked ? safe : nothing}
        role=${linked ? nothing : 'link'}
        target=${linked && this.target ? this.target : nothing}
        rel=${(linked && linkRel(this.target, this.rel)) || nothing}
        aria-disabled=${linked ? nothing : 'true'}
        aria-current=${current}
        aria-label=${label}
        tabindex=${linked ? nothing : '-1'}
        >${this.#body()}</a
      >`;
    }
    return html`<button
      part="base"
      class="item ${this.disabled ? 'disabled' : ''}"
      type="button"
      ?disabled=${this.disabled}
      aria-current=${current}
      aria-label=${label}
    >
      ${this.#body()}
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-nav-item': UndNavItem;
  }
}
