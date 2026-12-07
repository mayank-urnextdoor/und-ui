/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-stepper` and `und-step`. `@und-ui/css` (`.und-stepper`)
 * reads the same custom properties.
 */
export const stepperStyles = css`
  @layer und.components {
    :host {
      display: flex;
      flex-flow: row wrap;
      gap: var(--und-stepper-gap, var(--und-space-2, 0.5rem));
      margin: 0;
      padding: 0;
    }

    :host([orientation='vertical']) {
      flex-direction: column;
    }

    :host([hidden]) {
      display: none;
    }
  }
`;

export const stepStyles = css`
  @layer und.components {
    :host {
      --_rail: var(--und-border-default, #c8c9d1);
      --_marker-bg: var(--und-stepper-marker-bg, var(--und-bg-muted, #eceef2));
      --_marker-fg: var(--und-fg-muted, #62646e);

      box-sizing: border-box;
      display: block;
      flex: 1 1 var(--und-step-min-inline-size, 6rem);
      min-inline-size: 0;
      position: relative;
      padding-block-start: calc(
        var(--und-stepper-rail-width, 0.25rem) + var(--und-space-2, 0.5rem)
      );
      color: var(--und-fg-muted, #62646e);
      font-size: var(--und-text-body-md-size, 1rem);
      line-height: var(--und-text-body-md-lh, 1.5);
    }

    :host([orientation='vertical']) {
      flex: none;
      padding-block: 0;
      padding-inline-start: calc(
        var(--und-stepper-rail-width, 0.25rem) + var(--und-space-2, 0.5rem)
      );
    }

    :host::before {
      content: '';
      position: absolute;
      inset-block-start: 0;
      inset-inline: 0;
      block-size: var(--und-stepper-rail-width, 0.25rem);
      border-radius: var(--und-radius-full, 9999px);
      background: var(--_rail);
    }

    :host([orientation='vertical'])::before {
      inset-block: 0;
      inset-inline: 0 auto;
      inline-size: var(--und-stepper-rail-width, 0.25rem);
      block-size: auto;
    }

    :host([hidden]) {
      display: none;
    }

    :host([state='complete']),
    :host([state='current']) {
      --_rail: var(--und-bg-inverse, #23252c);
    }

    :host([state='complete']) {
      --_marker-bg: var(--und-bg-inverse, #23252c);
      --_marker-fg: var(--und-fg-inverse, #fcfdfe);
    }

    :host([state='current']) {
      --_marker-bg: var(--und-bg-inverse, #23252c);
      --_marker-fg: var(--und-fg-inverse, #fcfdfe);

      color: var(--und-fg-default, #23252c);
    }

    :host([state='error']) {
      --_rail: var(--und-status-danger-fg, #b81e27);
      --_marker-bg: var(--und-status-danger-fg, #b81e27);
      --_marker-fg: var(--und-fg-inverse, #fcfdfe);

      color: var(--und-fg-default, #23252c);
    }

    .control {
      box-sizing: border-box;
      display: flex;
      gap: var(--und-gap-inline-sm, 0.5rem);
      align-items: flex-start;
      inline-size: 100%;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      text-align: start;
    }

    button.control {
      cursor: pointer;
    }

    button.control:hover .label {
      text-decoration: underline;
    }

    button.control:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
      outline-offset: var(--und-focus-offset, 2px);
    }

    .marker {
      box-sizing: border-box;
      display: inline-grid;
      flex: none;
      place-items: center;
      inline-size: var(--und-step-marker-size, 1rem);
      block-size: var(--und-step-marker-size, 1rem);
      border: 0;
      border-radius: 50%;
      background: var(--_marker-bg);
      color: var(--_marker-fg);
      font-size: var(--und-step-marker-font-size, 0.625rem);
      font-variant-numeric: tabular-nums;
      font-weight: var(--und-font-weight-semibold, 600);
      line-height: 1.4286;
    }

    .icon {
      inline-size: 1rem;
      block-size: 1rem;
      fill: none;
      stroke: currentcolor;
      stroke-linecap: round;
      stroke-linejoin: round;
      stroke-width: 2;
    }

    .text {
      display: flex;
      flex-direction: column;
      min-inline-size: 0;
      padding-block-start: 0;
    }

    .label {
      font-weight: var(--und-font-weight-normal, 400);
      overflow-wrap: anywhere;
    }

    :host([state='current']) .label {
      font-weight: var(--und-font-weight-semibold, 600);
    }

    .description {
      color: var(--und-fg-muted, #62646e);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: var(--und-text-body-sm-lh, 1.45);
      overflow-wrap: anywhere;
    }

    .description:empty {
      display: none;
    }

    .status {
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

    :host([orientation='vertical']) .control {
      padding-block: var(--und-space-2, 0.5rem);
    }

    @media (pointer: coarse) {
      button.control {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      :host::before {
        background: CanvasText;
      }

      :host([state='complete'])::before,
      :host([state='current'])::before {
        background: Highlight;
      }

      .marker {
        outline: 1px solid CanvasText;
        outline-offset: -1px;
        background: Canvas;
        color: CanvasText;
        forced-color-adjust: none;
      }

      :host([state='complete']) .marker {
        background: Highlight;
        color: HighlightText;
      }

      :host([state='current']) .marker {
        outline: var(--und-border-width-thick, 2px) solid Highlight;
        outline-offset: calc(-1 * var(--und-border-width-thick, 2px) * 2);
      }

      button.control:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
