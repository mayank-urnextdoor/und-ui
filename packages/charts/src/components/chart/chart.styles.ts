/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, unsafeCSS } from 'lit';

/** Fallbacks for the categorical `--und-dataviz-*` tokens (the light theme values). */
const PALETTE = [
  '#504bf2',
  '#f68001',
  '#027c7c',
  '#ca358b',
  '#018241',
  '#0172cd',
  '#bb4d2a',
  '#f9b306',
];

const slots = unsafeCSS(
  PALETTE.map((hex, i) => `.c${i + 1} { --_slot: var(--und-dataviz-${i + 1}, ${hex}); }`).join(
    '\n',
  ),
);

/**
 * Shadow styles for `und-chart`. Marks follow the chart anatomy: 2px lines,
 * 8px markers, 4px rounded data ends, a 2px surface gap between fills and
 * recessive grid lines and axes; text uses text colours, never the series
 * colour.
 */
export const chartStyles = css`
  @layer und.components {
    :host {
      --_surface: var(--und-bg-surface, #fff);
      --_text: var(--und-fg-default, #1c2024);
      --_muted: var(--und-fg-muted, #60646c);

      display: block;
      color: var(--_text);
      font-family: var(--und-font-sans, inherit);
    }

    :host([hidden]) {
      display: none;
    }

    :host([type='sparkline']) {
      display: inline-block;
      inline-size: var(--und-sparkline-width, 8rem);
      vertical-align: middle;
    }

    .figure {
      display: flex;
      flex-direction: column;
      gap: var(--und-space-2, 0.5rem);
      margin: 0;
    }

    .plot {
      position: relative;
      block-size: var(--und-chart-height, 15rem);
      min-inline-size: 0;
    }

    :host([type='sparkline']) .plot {
      block-size: var(--und-sparkline-height, 2rem);
    }

    .svg {
      display: block;
      inline-size: 100%;
      block-size: 100%;
      overflow: visible;
      direction: ltr;
    }

    ${slots}

    .c-other {
      --_slot: var(--und-dataviz-other, var(--und-fg-muted, #60646c));
    }

    .series,
    .slice,
    .swatch {
      --_color: var(--_c, var(--_slot));
    }

    .grid line {
      stroke: var(--und-dataviz-gridline, rgb(0 0 51 / 6%));
      stroke-width: 1;
      shape-rendering: crispedges;
    }

    .axis text {
      fill: var(--_muted);
      font-size: 12px;
      font-variant-numeric: tabular-nums;
    }

    .baseline {
      stroke: var(--und-dataviz-axis, rgb(0 0 51 / 30%));
      stroke-width: 1;
      shape-rendering: crispedges;
    }

    .line {
      fill: none;
      stroke: var(--_color);
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .area {
      fill: var(--_color);
      fill-opacity: 0.16;
      stroke: none;
    }

    .dot {
      fill: var(--_color);
      stroke: var(--_surface);
      stroke-width: 2;
    }

    .dot.quiet:not(:focus) {
      opacity: 0;
    }

    .dot.end {
      stroke-width: 1;
    }

    .bar,
    .slice {
      fill: var(--_color);
      stroke: var(--_surface);
      stroke-width: 2;
    }

    .crosshair {
      stroke: var(--_text);
      stroke-width: 1;
      stroke-dasharray: 2 3;
      pointer-events: none;
    }

    .pt {
      outline: none;
    }

    .pt:focus-visible {
      stroke: var(--und-focus-ring-color, #1f4fd1);
      stroke-width: 3;
    }

    .marks {
      animation: und-chart-in var(--und-duration-slow, 300ms) var(--und-ease-out, ease-out);
    }

    @keyframes und-chart-in {
      from {
        opacity: 0;
      }
    }

    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-1, 0.25rem) var(--und-space-3, 0.75rem);
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .legend-item {
      display: inline-flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      min-block-size: var(--und-target-min, 24px);
      margin: 0;
      padding-block: 0;
      padding-inline: var(--und-space-1, 0.25rem);
      border: 0;
      border-radius: var(--und-radius-sm, 0.25rem);
      background: transparent;
      color: var(--_text);
      font: inherit;
      font-size: var(--und-font-size-sm, 0.875rem);
      cursor: pointer;
    }

    .legend-item[aria-pressed='false'] {
      color: var(--_muted);
      text-decoration: line-through;
    }

    .legend-item[aria-pressed='false'] .swatch {
      opacity: 0.3;
    }

    .legend-item:hover {
      background: var(--und-bg-muted, #f1f2f6);
    }

    .legend-item:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: 0;
    }

    .swatch {
      flex: none;
      inline-size: 0.75rem;
      block-size: 0.75rem;
      border-radius: 3px;
      background: var(--_color);
    }

    .tooltip {
      position: absolute;
      inset-block-start: 0;
      z-index: 1;
      display: grid;
      gap: var(--und-space-1, 0.25rem);
      min-inline-size: 8rem;
      padding-block: var(--und-space-2, 0.5rem);
      padding-inline: var(--und-space-3, 0.75rem);
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #cdced6);
      border-radius: var(--und-radius-container, var(--und-radius-md, 0.5rem));
      background: var(--und-bg-overlay, #fff);
      box-shadow: var(--und-shadow-2, 0 4px 16px rgb(0 0 0 / 12%));
      color: var(--_text);
      font-size: var(--und-font-size-sm, 0.875rem);
      white-space: nowrap;
      pointer-events: none;
    }

    .tip-title {
      font-weight: var(--und-font-weight-bold, 600);
    }

    .tip-row {
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      color: var(--_muted);
    }

    .tip-row[data-current] {
      color: var(--_text);
    }

    .tip-value {
      margin-inline-start: auto;
      padding-inline-start: var(--und-space-3, 0.75rem);
      color: var(--_text);
      font-weight: var(--und-font-weight-medium, 500);
      font-variant-numeric: tabular-nums;
    }

    .empty {
      display: grid;
      place-items: center;
      block-size: 100%;
      margin: 0;
      color: var(--_muted);
    }

    .sr,
    .data:not([data-visible]) {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .table {
      border-collapse: collapse;
      font-size: var(--und-font-size-sm, 0.875rem);
      font-variant-numeric: tabular-nums;
    }

    .table caption {
      padding-block-end: var(--und-space-1, 0.25rem);
      font-weight: var(--und-font-weight-bold, 600);
      text-align: start;
    }

    .table th,
    .table td {
      padding-block: var(--und-space-1, 0.25rem);
      padding-inline: var(--und-space-2, 0.5rem);
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #cdced6);
      text-align: end;
    }

    .table th[scope='row'],
    .table thead th:first-child {
      text-align: start;
    }

    @media (prefers-reduced-motion: reduce) {
      .marks {
        animation: none;
      }
    }

    @media (forced-colors: active) {
      .line,
      .crosshair,
      .baseline {
        stroke: CanvasText;
      }

      .series:nth-child(2n) .line {
        stroke-dasharray: 6 3;
      }

      .series:nth-child(3n) .line {
        stroke-dasharray: 2 3;
      }

      .bar,
      .slice,
      .dot,
      .area {
        fill: CanvasText;
        stroke: Canvas;
      }

      .series:nth-child(2n) .bar,
      .slice:nth-child(2n) {
        fill: GrayText;
      }

      .axis text {
        fill: CanvasText;
      }

      .swatch {
        background: CanvasText;
        forced-color-adjust: none;
      }

      .pt:focus-visible {
        stroke: Highlight;
      }
    }
  }
`;
