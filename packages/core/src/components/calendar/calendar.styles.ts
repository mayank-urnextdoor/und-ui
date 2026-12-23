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
    }

    :host([hidden]) {
      display: none;
    }

    .calendar {
      display: flex;
      flex-direction: column;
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
      font-size: var(--und-text-label-md-size, 0.875rem);
      font-weight: var(--und-font-weight-semibold, 600);
      line-height: var(--und-text-label-md-lh, 1.4286);
      text-align: center;
    }

    .nav {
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
      border-radius: var(--und-radius-element, 0.625rem);
      background: transparent;
      color: inherit;
      cursor: pointer;
    }

    .nav:hover {
      background: var(--und-bg-hover, #0000000d);
    }

    .nav[aria-disabled='true'] {
      cursor: not-allowed;
      opacity: var(--und-disabled-opacity, 0.55);
    }

    .nav[aria-disabled='true']:hover {
      background: transparent;
    }

    .nav svg {
      inline-size: 1rem;
      block-size: 1rem;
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
      box-sizing: border-box;
      inline-size: var(--_day);
      block-size: calc(var(--_day) + var(--und-space-1, 0.25rem));
      padding: 0 0 var(--und-space-1, 0.25rem);
      color: var(--und-fg-muted, #62646e);
      font-size: var(--und-text-caption-size, 0.75rem);
      font-weight: var(--und-font-weight-normal, 400);
      line-height: var(--und-text-caption-lh, 1.6667);
      text-align: center;
    }

    td {
      box-sizing: border-box;
      inline-size: var(--_day);
      block-size: var(--_day);
      padding: 2px;
      text-align: center;
    }

    .day {
      box-sizing: border-box;
      display: grid;
      place-items: center;
      inline-size: calc(var(--_day) - 4px);
      block-size: calc(var(--_day) - 4px);
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-full, 9999px);
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: var(--und-text-body-md-size, 0.875rem);
      line-height: var(--und-text-body-md-lh, 1.4286);
      font-variant-numeric: tabular-nums;
      cursor: pointer;
    }

    .day:hover {
      background: var(--und-bg-hover, #0000000d);
    }

    .day:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: calc(var(--und-focus-width, 2px) * -1);
    }

    .today {
      box-shadow: inset 0 0 0 1px var(--und-border-default, #d4d4d4);
    }

    .today.in-range {
      box-shadow: inset 0 0 0 1px var(--und-fg-default, #23252c);
    }

    /* The band is a pseudo-element on the cell, as tall as the day circle, so it runs unbroken between the two edges. */
    td {
      position: relative;
    }

    td.band::before {
      position: absolute;
      inset: 2px 0;
      border-radius: 0;
      background: color-mix(in srgb, currentcolor 5%, transparent);
      content: '';
    }

    td.band-start::before {
      inset-inline-start: 50%;
    }

    td.band-end::before {
      inset-inline-end: 50%;
    }

    td.band-start.band-end::before {
      display: none;
    }

    td.band:first-child::before {
      inset-inline-start: 2px;
      border-start-start-radius: 999px;
      border-end-start-radius: 999px;
    }

    td.band:last-child::before {
      inset-inline-end: 2px;
      border-start-end-radius: 999px;
      border-end-end-radius: 999px;
    }

    td.band-start:first-child::before {
      inset-inline-start: 50%;
      border-radius: 0;
    }

    td.band-end:last-child::before {
      inset-inline-end: 50%;
      border-radius: 0;
    }

    .day {
      position: relative;
    }

    .in-range:not(.selected) {
      background: transparent;
    }

    .in-range:not(.selected):hover {
      background: color-mix(in srgb, currentcolor 8%, transparent);
    }

    .selected,
    .selected:hover {
      background: var(--_accent);
      color: var(--_on-accent);
      box-shadow: none;
    }

    /* Astryx: a disabled day keeps its ink at 30%; an adjacent-month copy is muted ink at 30%. */
    .disabled,
    .disabled:hover {
      background: transparent;
      color: inherit;
      cursor: not-allowed;
      opacity: 0.3;
    }

    .outside,
    .outside:hover {
      color: var(--und-fg-muted, #62646e);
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

      td.band::before {
        border-block: 1px solid Highlight;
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
