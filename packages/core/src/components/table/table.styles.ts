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
      font-size: var(--und-table-font-size, 0.9375rem);
      line-height: 1.5;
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
      padding-block: var(--und-table-cell-padding-block, 0.625rem);
      padding-inline: var(--und-table-cell-padding-inline, 0.75rem);
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dce1);
      text-align: start;
      vertical-align: top;
    }

    :where(und-table) > table > thead > tr > th {
      border-block-end-color: var(--und-border-default, #b9bec6);
      background: var(--und-table-header-bg, var(--und-bg-subtle, #f4f5f7));
      font-weight: 600;
      vertical-align: bottom;
    }

    :where(und-table[density='compact']) > table > :is(thead, tbody, tfoot) > tr > :is(th, td) {
      padding-block: var(--und-table-cell-padding-block-compact, 0.3125rem);
      padding-inline: var(--und-table-cell-padding-inline-compact, 0.5rem);
    }

    :where(und-table[striped]) > table > tbody > tr:nth-child(even) > :is(th, td) {
      background: var(--und-table-stripe-bg, var(--und-bg-subtle, #f4f5f7));
    }

    :where(und-table[sticky-header]) > table > thead > tr > th {
      position: sticky;
      inset-block-start: 0;
      z-index: 1;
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
      background: var(--und-bg-muted-hover, #e3e5e9);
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

    @media (prefers-reduced-motion: reduce) {
      :where(und-table) > table > thead > tr > th[aria-sort] > button {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      :where(und-table) > table > :is(thead, tbody, tfoot) > tr > :is(th, td) {
        border-color: CanvasText;
      }

      :where(und-table) > table > thead > tr > th[aria-sort] > button:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
