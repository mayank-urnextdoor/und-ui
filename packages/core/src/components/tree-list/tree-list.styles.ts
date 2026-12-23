/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/** Shadow styles for `und-tree-list` (the host only; items are light DOM children). */
export const treeListStyles = css`
  @layer und.components {
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    :host([variant='no-guides']) {
      --und-tree-list-guide-color: transparent;
    }

    :host([density='compact']) {
      --_row-pad: var(--und-space-1, 0.25rem);
    }

    :host([density='spacious']) {
      --_row-pad: var(--und-space-3, 0.75rem);
    }
  }
`;

/**
 * Shadow styles for `und-tree-item`. The row carries the indent, so a focus
 * ring and the selected background wrap the row, not the whole subtree.
 */
export const treeItemStyles = css`
  @layer und.components {
    :host {
      display: block;
      padding-block: calc(var(--und-tree-list-row-gap, 2px) / 2);
      outline: none;
      color: var(--und-fg-default, #1a1d21);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: var(--und-text-body-sm-lh, 1.45);
    }

    :host([hidden]) {
      display: none;
    }

    .row {
      box-sizing: border-box;
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      min-block-size: var(--und-tree-list-row-height, var(--und-target-min, 24px));
      padding-block: var(
        --und-tree-list-row-padding-block,
        var(--_row-pad, var(--und-space-2, 0.5rem))
      );
      padding-inline-end: var(--und-space-2, 0.5rem);
      padding-inline-start: calc(
        var(--und-space-2, 0.5rem) + (var(--_level, 1) - 1) * var(--und-tree-list-indent, 1rem)
      );
      border-radius: var(--und-tree-list-radius, var(--und-radius-control, 0.375rem));
      transition: background-color var(--und-duration-fast, 120ms) ease;
      cursor: pointer;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
    }

    .row:hover {
      background: var(--und-tree-list-hover-bg, var(--und-bg-subtle, #f0f1f4));
    }

    :host([selected]) > .row {
      background: var(--und-tree-list-selected-bg, var(--und-bg-hover, rgb(0 0 0 / 6%)));
    }

    :host(:focus-visible) > .row {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    :host([disabled]) > .row {
      cursor: not-allowed;
      opacity: var(--und-disabled-opacity, 0.55);
    }

    :host([disabled]) > .row:hover {
      background: transparent;
    }

    .toggle {
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      inline-size: var(--und-size-icon-sm, 1rem);
      block-size: 1.25rem;
      color: var(--und-fg-muted, #4a5059);
    }

    .toggle svg {
      inline-size: var(--und-size-icon-sm, 1rem);
      block-size: var(--und-size-icon-sm, 1rem);
      transition: transform var(--und-duration-fast, 120ms) ease;
    }

    :host([expanded]) .toggle svg {
      transform: rotate(90deg);
    }

    :host(:dir(rtl)) .toggle svg {
      transform: scaleX(-1);
    }

    :host(:dir(rtl)[expanded]) .toggle svg {
      transform: scaleX(-1) rotate(90deg);
    }

    .toggle[hidden] {
      visibility: hidden;
      display: inline-flex;
    }

    .spinner {
      box-sizing: border-box;
      inline-size: 0.875em;
      block-size: 0.875em;
      border: 2px solid currentcolor;
      border-inline-end-color: transparent;
      border-radius: 50%;
      animation: und-tree-spin 0.8s linear infinite;
    }

    .label {
      flex: 1 1 auto;
      min-inline-size: 0;
      line-height: inherit;
    }

    ::slotted([slot='icon']),
    ::slotted([slot='end']) {
      flex: none;
      color: var(--und-fg-muted, #4a5059);
    }

    /* A hairline guide under the parent's chevron, as the nested items' rail. */
    .group {
      position: relative;
    }

    .group:not([hidden])::before {
      content: '';
      position: absolute;
      inset-block: 0;
      inset-inline-start: calc(
        var(--und-space-2, 0.5rem) + (var(--_level, 1) - 1) * var(--und-tree-list-indent, 1rem) +
          0.5rem
      );
      border-inline-start: var(--und-border-width, 1px) solid
        var(--und-tree-list-guide-color, var(--und-border-subtle, #d9dce1));
      pointer-events: none;
    }

    .group[hidden] {
      display: none;
    }

    @keyframes und-tree-spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (pointer: coarse) {
      .row {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .row {
        transition: none;
      }

      .toggle svg {
        transition: none;
      }

      .spinner {
        animation: none;
      }
    }

    @media (forced-colors: active) {
      :host([selected]) > .row {
        background: Highlight;
        color: HighlightText;
      }

      :host(:focus-visible) > .row {
        outline-color: CanvasText;
      }

      .toggle {
        color: inherit;
      }

      :host([disabled]) > .row {
        color: GrayText;
        opacity: 1;
      }
    }
  }
`;
