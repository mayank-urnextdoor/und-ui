/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/** Shadow styles for `und-calendar`. */
export const calendarStyles = css`
  @layer und.components {
    :host {
      --_day: var(--und-calendar-day-size, 2rem);
      --_accent: var(--und-accent-solid, #4b4dd5);
      --_on-accent: var(--und-fg-on-accent, #fff);

      display: inline-block;
      box-sizing: border-box;
      min-inline-size: 220px;
      max-inline-size: 100%;
      padding: var(--und-calendar-padding, var(--und-space-3, 0.75rem));
      color: var(--und-fg-default, #23252c);
      font: inherit;
    }

    :host([hidden]) {
      display: none;
    }

    .months {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-4, 1rem);
    }

    .month {
      min-inline-size: 0;
    }

    .head {
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      justify-content: space-between;
      margin-block-end: var(--und-space-2, 0.5rem);
    }

    .heading {
      flex: 1 1 auto;
      margin: 0;
      font-size: var(--und-text-label-size, 0.875rem);
      font-weight: var(--und-font-weight-semibold, 600);
      line-height: var(--und-text-label-leading, 1.25rem);
      text-align: center;
    }

    .nav,
    .spacer {
      flex: none;
      box-sizing: border-box;
      inline-size: var(--_day);
      block-size: var(--_day);
    }

    .nav {
      display: grid;
      place-items: center;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background: transparent;
      color: inherit;
      cursor: pointer;
    }

    .nav:hover {
      background: var(--und-bg-muted, #f1f2f6);
    }

    .nav[aria-disabled='true'] {
      cursor: not-allowed;
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .nav[aria-disabled='true']:hover {
      background: transparent;
    }

    .nav svg {
      inline-size: 1.25rem;
      block-size: 1.25rem;
      fill: none;
      stroke: currentcolor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .rtl .nav svg {
      transform: scaleX(-1);
    }

    table {
      border-collapse: collapse;
      table-layout: fixed;
    }

    th {
      inline-size: var(--_day);
      padding: 0;
      color: var(--und-fg-muted, #62646e);
      font-size: var(--und-text-supporting-size, 0.75rem);
      font-weight: var(--und-font-weight-normal, 400);
      line-height: var(--und-text-supporting-leading, 1rem);
      text-align: center;
    }

    td {
      padding: 0;
      text-align: center;
    }

    .day {
      box-sizing: border-box;
      display: grid;
      place-items: center;
      inline-size: var(--_day);
      block-size: var(--_day);
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background: transparent;
      color: inherit;
      font: inherit;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
    }

    .day:hover {
      background: var(--und-bg-muted, #f1f2f6);
    }

    .day:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: calc(var(--und-focus-width, 2px) * -1);
    }

    .outside {
      color: var(--und-fg-muted, #62646e);
    }

    .today {
      box-shadow: inset 0 0 0 1px var(--und-border-strong, #62646e);
    }

    .today.in-range {
      box-shadow: inset 0 0 0 1px var(--und-fg-default, #23252c);
    }

    .in-range {
      border-radius: 0;
      background: var(--und-accent-bg, #eceefc);
    }

    .selected,
    .selected:hover {
      background: var(--_accent);
      color: var(--_on-accent);
      box-shadow: none;
    }

    .disabled,
    .disabled:hover {
      background: transparent;
      color: var(--und-fg-default, #23252c);
      cursor: not-allowed;
      opacity: 0.3;
    }

    @media (pointer: coarse) {
      :host {
        --_day: max(
          var(--und-calendar-day-size, var(--und-control-height-md, 2.5rem)),
          var(--und-target-min-coarse, 44px)
        );
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .day,
      .nav {
        transition: background-color var(--und-motion-hover, 130ms) ease;
      }
    }

    @media (forced-colors: active) {
      .day,
      .nav {
        forced-color-adjust: none;
        color: ButtonText;
      }

      .selected,
      .selected:hover {
        background: Highlight;
        color: HighlightText;
      }

      .in-range {
        border-block-color: Highlight;
        background: Canvas;
      }

      .today {
        box-shadow: inset 0 0 0 1px CanvasText;
        text-decoration: underline;
      }

      .disabled,
      .disabled:hover,
      .nav[aria-disabled='true'] {
        color: GrayText;
        opacity: 1;
      }

      .day:focus-visible,
      .nav:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
