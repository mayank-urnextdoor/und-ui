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
      /* Fills its container even in a centring flex parent, as Astryx's wrapper does. */
      min-inline-size: 100%;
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
    }

    /* framed: the rounded card around the table (the pre-0.5 default). */
    :host([framed]:not([bare])) .scroll {
      border: var(--und-border-width, 1px) solid
        var(--und-table-border-color, var(--und-border-subtle, #d9dce1));
      border-radius: var(--und-table-radius, var(--und-radius-container, 0.75rem));
      background: var(--und-bg-surface, #fff);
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
    /* In a card the table bleeds to the card edges; its outer columns keep the card's inset. */
    :where(und-card) > und-table {
      --und-table-edge-inline: var(--und-card-padding, var(--und-space-3, 0.75rem));
    }

    :where(und-table) > table {
      box-sizing: border-box;
      inline-size: 100%;
      border-collapse: separate;
      border-spacing: 0;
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
      vertical-align: middle;
      /* A long token (an email) breaks inside its cell instead of running
         into the next one (Astryx --_table-cell-word-break). */
      overflow-wrap: break-word;
    }

    :where(und-table) > table > thead > tr > th {
      background: var(--und-table-header-bg, transparent);
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-text-label-md-size, 0.875rem);
      font-weight: var(--und-font-weight-semibold, 600);
      vertical-align: middle;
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
      background: var(--und-table-stripe-bg, var(--und-bg-subtle, #f1f1f1));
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
        background: var(--und-table-row-hover-bg, var(--und-bg-hover, #0000000d));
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
      display: inline-flex;
      gap: var(--und-space-1, 0.25rem);
      align-items: center;
      max-inline-size: 100%;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-control, 0.375rem);
      background: transparent;
      color: inherit;
      font: inherit;
      text-align: start;
      vertical-align: top;
      cursor: pointer;
    }

    :where(und-table) > table > thead > tr > th[aria-sort] > button > [data-und-sort-icon] {
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      inline-size: 1.25rem;
      block-size: 1.25rem;
      border-radius: var(--und-radius-control, 0.625rem);
      color: var(--und-fg-subtle, #7a7a7a);
      transition: background-color var(--und-duration-fast, 120ms) ease;
    }

    :where(und-table)
      > table
      > thead
      > tr
      > th:is([aria-sort='ascending'], [aria-sort='descending'])
      > button
      > [data-und-sort-icon] {
      color: var(--und-fg-default, #1b1d21);
    }

    :where(und-table) > table > thead > tr > th[aria-sort] > button:hover > [data-und-sort-icon] {
      background: var(--und-bg-hover, #e3e5e9);
    }

    /* Inactive header controls (an unsorted column's arrows, a filter or
       menu button without data-active) recede to 35% until the header is
       hovered or the control has focus, as Astryx. */
    :where(und-table) > table > thead > tr > th[aria-sort='none'] > button > [data-und-sort-icon],
    :where(und-table) > table > thead > tr > th und-icon-button[size='sm']:not([data-active]) {
      opacity: 0.35;
      transition: opacity var(--und-duration-fast, 120ms) ease;
    }

    :where(und-table) > table > thead > tr > th:hover > button > [data-und-sort-icon],
    :where(und-table)
      > table
      > thead
      > tr
      > th[aria-sort]
      > button:focus-visible
      > [data-und-sort-icon],
    :where(und-table) > table > thead > tr > th:hover und-icon-button[size='sm'],
    :where(und-table) > table > thead > tr > th und-icon-button[size='sm']:focus-within {
      opacity: 1;
    }

    :where(und-table) > table > thead > tr > th[aria-sort] > button:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    /* Alignment per cell (numbers at the end), as the Astryx column align. */
    :where(und-table) > table > :is(thead, tbody, tfoot) > tr > [data-align='end'] {
      text-align: end;
    }

    :where(und-table)
      > table
      > :is(thead, tbody, tfoot)
      > tr:is([data-valign='top'], :not([data-valign]))
      > [data-valign='top'],
    :where(und-table) > table > :is(thead, tbody, tfoot) > tr[data-valign='top'] > * {
      vertical-align: top;
    }

    :where(und-table) > table > :is(thead, tbody, tfoot) > tr > [data-align='center'] {
      text-align: center;
    }

    /* The outer columns pad to the container's inset (8px on their own; a card sets its padding). */
    :where(und-table) > table > :is(thead, tbody, tfoot) > tr > :is(th, td):first-child {
      padding-inline-start: var(--und-table-edge-inline, var(--und-space-2, 0.5rem));
    }

    :where(und-table) > table > :is(thead, tbody, tfoot) > tr > :is(th, td):last-child {
      padding-inline-end: var(--und-table-edge-inline, var(--und-space-2, 0.5rem));
    }

    /* Rich cell content sits at the top of the line box, so a 20px badge does not grow the row. */
    :where(und-table)
      > table
      > :is(thead, tbody, tfoot)
      > tr
      > :is(th, td)
      > :is(und-badge, und-avatar, und-icon) {
      vertical-align: top;
    }

    /* Small icon buttons in a header (filter, column menu) are 20px, like the sort control. */
    :where(und-table) > table > thead > tr > th und-icon-button[size='sm'] {
      --und-icon-button-size-sm: 1.25rem;
    }

    /* A selection column is as narrow as its checkbox. */
    :where(und-table)
      > table
      > :is(thead, tbody, tfoot)
      > tr
      > :is(th, td):has(> :is([data-select-row], [data-select-all])) {
      inline-size: 1.25rem;
      padding-inline: var(--und-space-2, 0.5rem);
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
        var(--und-table-edge-inline, var(--und-space-2, 0.5rem)) + var(--und-table-indent, 1rem)
      );
    }

    :where(und-table)
      > table
      > tbody
      > tr:is([data-level='3'], [aria-level='3'])
      > [data-tree-cell] {
      padding-inline-start: calc(
        var(--und-table-edge-inline, var(--und-space-2, 0.5rem)) + 2 * var(--und-table-indent, 1rem)
      );
    }

    :where(und-table)
      > table
      > tbody
      > tr:is([data-level='4'], [aria-level='4'])
      > [data-tree-cell] {
      padding-inline-start: calc(
        var(--und-table-edge-inline, var(--und-space-2, 0.5rem)) + 3 * var(--und-table-indent, 1rem)
      );
    }

    :where(und-table)
      > table
      > tbody
      > tr:is([data-level='5'], [aria-level='5'])
      > [data-tree-cell] {
      padding-inline-start: calc(
        var(--und-table-edge-inline, var(--und-space-2, 0.5rem)) + 4 * var(--und-table-indent, 1rem)
      );
    }

    :where(und-table)
      > table
      > tbody
      > tr:is([data-level='6'], [aria-level='6'])
      > [data-tree-cell] {
      padding-inline-start: calc(
        var(--und-table-edge-inline, var(--und-space-2, 0.5rem)) + 5 * var(--und-table-indent, 1rem)
      );
    }

    :where(und-table) > table :is(button[data-expand], button[data-expand-all]) {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      inline-size: var(--und-target-min, 24px);
      block-size: var(--und-target-min, 24px);
      margin: 0;
      margin-inline-end: var(--und-space-1, 0.25rem);
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-control-sm, 0.375rem);
      background: transparent;
      color: var(--und-fg-subtle, #7a7a7a);
      font: inherit;
      vertical-align: middle;
      cursor: pointer;
    }

    :where(und-table) > table :is(button[data-expand], button[data-expand-all]):hover {
      background: var(--und-bg-hover, #e3e5e9);
    }

    :where(und-table) > table :is(button[data-expand], button[data-expand-all]):focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    :where(und-table) > table :is(button[data-expand], button[data-expand-all]) > svg {
      inline-size: 0.75rem;
      block-size: 0.75rem;
      transition: transform var(--und-duration-fast, 120ms) ease;
    }

    :where(und-table) > table :is(button[data-expand], button[data-expand-all]):dir(rtl) > svg {
      transform: scaleX(-1);
    }

    :where(und-table)
      > table
      :is(button[data-expand], button[data-expand-all])[aria-expanded='true']
      > svg {
      transform: rotate(90deg);
    }

    :where(und-table) > table > thead > tr > th[aria-sort] > button > [data-und-sort-icon] > svg {
      inline-size: 1rem;
      block-size: 1rem;
    }

    /* Holds a leaf row's text in line with its expandable siblings. */
    :where(und-table) > table [data-tree-spacer] {
      display: inline-block;
      inline-size: var(--und-target-min, 24px);
      margin-inline-end: var(--und-space-1, 0.25rem);
      vertical-align: middle;
    }

    :where(und-table) > table :is(input[data-select-row], input[data-select-all]) {
      inline-size: var(--und-target-min, 24px);
      block-size: var(--und-target-min, 24px);
      margin: 0;
      vertical-align: middle;
      accent-color: var(--und-accent-solid, #1f4fd1);
    }

    /* A selection column's und-checkbox is a 20px box; any selection checkbox's label is only spoken. */
    :where(und-table)
      > table
      > :is(thead, tbody, tfoot)
      > tr
      > :is(th, td)
      > :is(und-checkbox[data-select-row], und-checkbox[data-select-all]):not([hidden]) {
      --und-checkbox-size: 1.25rem;
      --und-target-min: 1.25rem;

      display: block;
    }

    :where(und-table)
      > table
      :is(und-checkbox[data-select-row], und-checkbox[data-select-all])
      .und-checkbox
      > :not(.und-checkbox__control) {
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
      background: transparent;
      content: '';
    }

    :where(und-table) > table > thead > tr > th:hover > [data-und-resizer]::after,
    :where(und-table) > table > thead > tr > th > [data-und-resizer]:focus-visible::after {
      background: var(--und-table-resizer-color, var(--und-border-default, #b9bec6));
    }

    :where(und-table)
      > table
      > thead
      > tr
      > th
      > [data-und-resizer]:is(:hover, [data-dragging])::after {
      background: var(--und-focus-ring-color, #1f4fd1);
    }

    :where(und-table) > table [data-und-resizer]:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    @media (prefers-reduced-motion: reduce) {
      :where(und-table) > table > thead > tr > th[aria-sort] > button > [data-und-sort-icon] {
        transition: none;
      }

      :where(und-table) > table :is(button[data-expand], button[data-expand-all]) > svg {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      :where(und-table)
        > table
        > thead
        > tr
        > th
        > [data-und-resizer]:is(*, :hover, [data-dragging])::after {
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
