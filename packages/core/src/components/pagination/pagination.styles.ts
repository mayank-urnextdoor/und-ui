/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-pagination`. `@und-ui/css` (`.und-pagination`)
 * reads the same custom properties; a parity test keeps the two lists in sync.
 */
export const paginationStyles = css`
  @layer und.components {
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .list {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-pagination-gap, 0.25rem);
      align-items: center;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .item {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-inline-size: var(--und-pagination-item-size, var(--und-size-element-md, 2rem));
      min-block-size: var(--und-pagination-item-size, var(--und-size-element-md, 2rem));
      margin: 0;
      padding-block: 0;
      padding-inline: var(--und-space-2, 0.5rem);
      border: var(--und-border-width, 1px) solid transparent;
      border-radius: var(--und-pagination-radius, var(--und-radius-element, 0.5rem));
      background: transparent;
      color: var(--und-fg-default, #1a1d21);
      font: inherit;
      font-size: var(--und-pagination-font-size, var(--und-text-label-md-size, 0.875rem));
      font-variant-numeric: tabular-nums;
      font-weight: var(--und-text-label-md-weight, 500);
      line-height: var(--und-text-body-md-lh, 1.4286);
      text-decoration: none;
      cursor: pointer;
      transition: background-color var(--und-duration-fast, 120ms) ease;
    }

    .item:hover {
      background: var(--und-pagination-hover-bg, var(--und-bg-hover, rgb(0 0 0 / 6%)));
    }

    .item:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .item[aria-current='page'] {
      background: var(--und-pagination-selected-bg, var(--und-bg-muted, rgb(0 0 0 / 6%)));
      color: var(--und-fg-default, #1a1d21);
      font-weight: var(--und-pagination-selected-font-weight, 500);
    }

    .item:disabled,
    .item[aria-disabled='true'] {
      opacity: var(--und-disabled-opacity, 0.55);
      cursor: not-allowed;
    }

    .item:disabled:hover,
    .item[aria-disabled='true']:hover {
      background: transparent;
    }

    .status {
      padding-inline: 0;
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: var(--und-text-body-md-lh, 1.4286);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    /* Dots: one small dot per page, the current one filled. */
    :host([variant='dots']) .list {
      gap: 0;
    }

    :host([variant='dots']) .item[part='dot'] {
      min-inline-size: var(--und-target-min, 24px);
      min-block-size: var(--und-target-min, 24px);
      padding: 0;
      border-radius: var(--und-radius-full, 9999px);
    }

    :host([variant='dots']) .item[part='dot']:hover,
    :host([variant='dots']) .item[part='dot'][aria-current='page'] {
      background: transparent;
    }

    .dot {
      inline-size: var(--und-pagination-dot-size, var(--und-space-2, 0.5rem));
      block-size: var(--und-pagination-dot-size, var(--und-space-2, 0.5rem));
      border-radius: var(--und-radius-full, 9999px);
      background: var(--und-border-strong, #8b8f98);
      transition: background-color var(--und-duration-fast, 120ms) ease;
    }

    .item:hover .dot {
      background: var(--und-fg-muted, #4a5059);
    }

    .item[aria-current='page'] .dot {
      background: var(--und-accent-solid, #1b1b1b);
    }

    .gap {
      min-inline-size: 1.5rem;
      color: var(--und-fg-muted, #4a5059);
      cursor: default;
      font-weight: var(--und-text-body-md-weight, 400);
    }

    /* Previous and next are square icon buttons. */
    .item:has(> svg) {
      padding-inline: 0;
    }

    .item svg {
      inline-size: var(--und-size-icon-md, 1.25rem);
      block-size: var(--und-size-icon-md, 1.25rem);
    }

    :host(:dir(rtl)) .item svg {
      transform: scaleX(-1);
    }

    @media (prefers-reduced-motion: reduce) {
      .item {
        transition: none;
      }
    }

    @media (pointer: coarse) {
      .item {
        min-inline-size: max(
          var(--und-pagination-item-size, var(--und-size-element-md, 2rem)),
          var(--und-target-min-coarse, 44px)
        );
        min-block-size: max(
          var(--und-pagination-item-size, var(--und-size-element-md, 2rem)),
          var(--und-target-min-coarse, 44px)
        );
      }
    }

    @media (forced-colors: active) {
      .item {
        color: LinkText;
      }

      button.item {
        color: ButtonText;
      }

      /* The ellipsis is plain text, not a control: no link color, no box. */
      .item.gap {
        border-color: Canvas;
        color: CanvasText;
      }

      .item[aria-current='page'] {
        border-color: Highlight;
        background: Highlight;
        color: HighlightText;
        forced-color-adjust: none;
      }

      .item:disabled,
      .item[aria-disabled='true'] {
        color: GrayText;
        opacity: 1;
      }

      .item:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
