/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-table`: the host and the scroll container around
 * the slotted native `<table>`. `@und-ui/css` (`.und-table-scroll`) reads the
 * same custom properties.
 */
export const tableStyles = css`
  @layer und.components {
    :host {
      display: block;
      max-inline-size: 100%;
    }

    :host([hidden]) {
      display: none;
    }

    .scroll {
      max-inline-size: 100%;
      max-block-size: var(--und-table-max-height, none);
      overflow: auto;
      overscroll-behavior-inline: contain;
      border: var(--und-border-width, 1px) solid
        var(--und-table-border-color, var(--und-border-subtle, #d9dce1));
      border-radius: var(--und-table-radius, var(--und-radius-container, 0.75rem));
      background: var(--und-bg-surface, #fff);
    }

    :host([bare]) .scroll {
      border-color: transparent;
      border-radius: 0;
      background: transparent;
    }

    .selection {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      align-items: center;
      padding-block: 0.5rem;
      padding-inline: var(--und-table-cell-padding-inline, 0.75rem);
      background: var(--und-table-toolbar-bg, var(--und-accent-bg, #edf2fe));
      color: var(--und-fg-default, #1b1d21);
      font-weight: 600;
    }

    .selection[hidden] {
      display: none;
    }

    .visually-hidden {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      margin: -1px;
      padding: 0;
      border: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .scroll:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    @media (forced-colors: active) {
      .scroll:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;

/**
 * Light-DOM styles for the native `<table>` inside `und-table`, adopted into
 * the containing tree (see `adoptLightStyles`). Same declarations as the
 * `.und-table` class of `@und-ui/css`; a parity test compares them.
 */
export const tableLightStyles = css`
  @layer und.components {
    :where(und-table) > table {
      box-sizing: border-box;
      inline-size: 100%;
      border-collapse: separate;
      border-spacing: 0;
      background: var(--und-bg-surface, #fff);
      color: var(--und-fg-default, #1b1d21);
      font-size: var(--und-table-font-size, var(--und-text-body-sm-size, 0.875rem));
      line-height: var(--und-text-body-sm-lh, 1.45);
      font-variant-numeric: tabular-nums;
    }

    :where(und-table) > table > caption {
      caption-side: top;
      padding-block: 0 0.5rem;
      color: var(--und-fg-default, #1b1d21);
      font-weight: 600;
      text-align: start;
    }

    :where(und-table) > table > :is(thead, tbody, tfoot) > tr > :is(th, td) {
      padding-block: var(--und-table-cell-padding-block, var(--und-space-2, 0.5rem));
      padding-inline: var(--und-table-cell-padding-inline, 0.75rem);
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dce1);
      text-align: start;
      vertical-align: top;
    }

    :where(und-table) > table > thead > tr > th {
      border-block-end-color: var(--und-border-default, #b9bec6);
      background: var(--und-table-header-bg, transparent);
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-text-label-md-size, 0.875rem);
      font-weight: var(--und-text-label-md-weight, 600);
      vertical-align: bottom;
    }

    :where(und-table[density='compact']) > table > :is(thead, tbody, tfoot) > tr > :is(th, td) {
      padding-block: var(--und-table-cell-padding-block-compact, var(--und-space-1, 0.25rem));
      padding-inline: var(--und-table-cell-padding-inline-compact, 0.5rem);
    }

    :where(und-table[sticky-first-column])
      > table
      > :is(tbody, tfoot)
      > tr
      > :is(th, td):first-child {
      background: var(--und-bg-surface, #fff);
    }

    :where(und-table[resizable]) > table > thead > tr > th {
      position: relative;
      box-sizing: border-box;
    }

    :where(und-table[striped]) > table > tbody > tr:nth-child(even) > :is(th, td) {
      background: var(--und-table-stripe-bg, var(--und-bg-muted, #f4f5f7));
    }

    :where(und-table) > table > tbody > tr[data-selected] > :is(th, td) {
      background: var(--und-table-selected-bg, var(--und-accent-bg, #edf2fe));
    }

    :where(und-table[density='spacious']) > table > :is(thead, tbody, tfoot) > tr > :is(th, td) {
      padding-block: var(--und-table-cell-padding-block-spacious, var(--und-space-3, 0.75rem));
      padding-inline: var(--und-table-cell-padding-inline-spacious, var(--und-space-4, 1rem));
    }

    :where(und-table) > table > :is(tbody, tfoot):last-child > tr:last-child > :is(th, td) {
      border-block-end-width: 0;
    }

    :where(und-table[column-dividers])
      > table
      > :is(thead, tbody, tfoot)
      > tr
      > :is(th, td):not(:last-child) {
      border-inline-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dce1);
    }

    @media (hover: hover) {
      :where(und-table[hoverable]) > table > tbody > tr:hover:not([data-selected]) > :is(th, td) {
        background: var(--und-table-row-hover-bg, var(--und-bg-muted, #f4f5f7));
      }
    }

    :where(und-table) > table > tbody > tr[data-group] > :is(th, td) {
      background: var(--und-table-group-bg, var(--und-bg-muted, #f4f5f7));
      color: var(--und-fg-default, #1b1d21);
      font-weight: var(--und-font-weight-semibold, 600);
    }

    :where(und-table[sticky-header]) > table > thead > tr > th {
      position: sticky;
      inset-block-start: 0;
      z-index: 1;
      background: var(--und-table-header-bg, var(--und-bg-surface, #fff));
    }

    :where(und-table) > table > thead > tr > th[aria-sort] > button {
      box-sizing: border-box;
      display: flex;
      gap: 0.5em;
      align-items: center;
      justify-content: space-between;
      inline-size: 100%;
      min-block-size: var(--und-target-min, 24px);
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-control, 0.375rem);
      background: transparent;
      color: inherit;
      font: inherit;
      text-align: start;
      cursor: pointer;
      transition: background-color var(--und-duration-fast, 120ms) ease;
    }

    :where(und-table) > table > thead > tr > th[aria-sort] > button:hover {
      background: var(--und-bg-hover, #e3e5e9);
    }

    :where(und-table) > table > thead > tr > th[aria-sort] > button:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    :where(und-table) > table > thead > tr > th[aria-sort] > button::after {
      flex: none;
      inline-size: 0.4em;
      block-size: 0.4em;
      margin-block-start: 0.35em;
      border-block-end: 2px solid currentcolor;
      border-inline-end: 2px solid currentcolor;
      opacity: 0.35;
      transform: rotate(45deg);
      content: '';
    }

    :where(und-table) > table > thead > tr > th[aria-sort='ascending'] > button::after {
      margin-block: 0.35em 0;
      opacity: 1;
      transform: rotate(225deg);
    }

    :where(und-table) > table > thead > tr > th[aria-sort='descending'] > button::after {
      margin-block: 0 0.35em;
      opacity: 1;
    }

    :where(und-table[sticky-first-column])
      > table
      > :is(thead, tbody, tfoot)
      > tr
      > :is(th, td):first-child {
      position: sticky;
      inset-inline-start: 0;
      z-index: 1;
    }

    :where(und-table[sticky-first-column]) > table > thead > tr > th:first-child {
      z-index: 2;
    }

    :where(und-table)
      > table
      > tbody
      > tr:is([data-level='2'], [aria-level='2'])
      > [data-tree-cell] {
      padding-inline-start: calc(
        var(--und-table-cell-padding-inline, 0.75rem) + var(--und-table-indent, 1.25rem)
      );
    }

    :where(und-table)
      > table
      > tbody
      > tr:is([data-level='3'], [aria-level='3'])
      > [data-tree-cell] {
      padding-inline-start: calc(
        var(--und-table-cell-padding-inline, 0.75rem) + 2 * var(--und-table-indent, 1.25rem)
      );
    }

    :where(und-table)
      > table
      > tbody
      > tr:is([data-level='4'], [aria-level='4'])
      > [data-tree-cell] {
      padding-inline-start: calc(
        var(--und-table-cell-padding-inline, 0.75rem) + 3 * var(--und-table-indent, 1.25rem)
      );
    }

    :where(und-table)
      > table
      > tbody
      > tr:is([data-level='5'], [aria-level='5'])
      > [data-tree-cell] {
      padding-inline-start: calc(
        var(--und-table-cell-padding-inline, 0.75rem) + 4 * var(--und-table-indent, 1.25rem)
      );
    }

    :where(und-table)
      > table
      > tbody
      > tr:is([data-level='6'], [aria-level='6'])
      > [data-tree-cell] {
      padding-inline-start: calc(
        var(--und-table-cell-padding-inline, 0.75rem) + 5 * var(--und-table-indent, 1.25rem)
      );
    }

    :where(und-table) > table button[data-expand] {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      inline-size: var(--und-target-min, 24px);
      block-size: var(--und-target-min, 24px);
      margin: 0;
      margin-inline-end: 0.25rem;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-control, 0.375rem);
      background: transparent;
      color: inherit;
      font: inherit;
      vertical-align: middle;
      cursor: pointer;
    }

    :where(und-table) > table button[data-expand]:hover {
      background: var(--und-bg-hover, #e3e5e9);
    }

    :where(und-table) > table button[data-expand]:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    :where(und-table) > table button[data-expand]::before {
      inline-size: 0.4em;
      block-size: 0.4em;
      border-block-start: 2px solid currentcolor;
      border-inline-end: 2px solid currentcolor;
      transform: rotate(45deg);
      content: '';
    }

    :where(und-table) > table button[data-expand]:dir(rtl)::before {
      transform: rotate(-135deg);
    }

    :where(und-table) > table button[data-expand][aria-expanded='true']::before {
      transform: rotate(135deg);
    }

    :where(und-table) > table :is(input[data-select-row], input[data-select-all]) {
      inline-size: var(--und-target-min, 24px);
      block-size: var(--und-target-min, 24px);
      margin: 0;
      vertical-align: middle;
      accent-color: var(--und-accent-solid, #1f4fd1);
    }

    :where(und-table) > table [data-und-resizer] {
      position: absolute;
      inset-block: 0;
      inset-inline-end: 0;
      inline-size: 0.5rem;
      cursor: col-resize;
      touch-action: none;
    }

    :where(und-table) > table [data-und-resizer]::after {
      position: absolute;
      inset-block: 0.25rem;
      inset-inline-start: calc(50% - 1px);
      inline-size: 2px;
      background: var(--und-table-resizer-color, var(--und-border-default, #b9bec6));
      content: '';
    }

    :where(und-table) > table [data-und-resizer]:is(:hover, [data-dragging])::after {
      background: var(--und-focus-ring-color, #1f4fd1);
    }

    :where(und-table) > table [data-und-resizer]:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    @media (prefers-reduced-motion: reduce) {
      :where(und-table) > table > thead > tr > th[aria-sort] > button {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      :where(und-table) > table [data-und-resizer]::after {
        background: CanvasText;
      }

      :where(und-table) > table [data-und-resizer]:focus-visible {
        outline-color: Highlight;
      }

      :where(und-table) > table > tbody > tr[data-selected] > :is(th, td) {
        forced-color-adjust: none;
        background: Highlight;
        color: HighlightText;
      }
      :where(und-table) > table > :is(thead, tbody, tfoot) > tr > :is(th, td) {
        border-color: CanvasText;
      }

      :where(und-table) > table > thead > tr > th[aria-sort] > button:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
