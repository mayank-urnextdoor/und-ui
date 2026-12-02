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
      gap: var(--und-stepper-gap, var(--und-space-3, 0.75rem));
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
      --_marker-bg: var(--und-bg-surface, #fff);
      --_marker-fg: var(--und-fg-muted, #62646e);
      --_marker-border: var(--und-border-control, #898c96);

      box-sizing: border-box;
      display: block;
      flex: 1 1 var(--und-step-min-inline-size, 9rem);
      min-inline-size: 0;
      padding-block-start: var(--und-space-3, 0.75rem);
      border-block-start: var(--und-stepper-rail-width, 0.25rem) solid var(--_rail);
      color: var(--und-fg-muted, #62646e);
      font-size: var(--und-text-body-md-size, 1rem);
      line-height: var(--und-text-body-md-lh, 1.5);
    }

    :host([orientation='vertical']) {
      flex: none;
      padding-block: 0;
      padding-inline-start: var(--und-space-3, 0.75rem);
      border-block-start: 0;
      border-inline-start: var(--und-stepper-rail-width, 0.25rem) solid var(--_rail);
    }

    :host([hidden]) {
      display: none;
    }

    :host([state='complete']),
    :host([state='current']) {
      --_rail: var(--und-accent-solid, #504bf2);
      --_marker-border: var(--und-accent-solid, #504bf2);
    }

    :host([state='complete']) {
      --_marker-bg: var(--und-accent-solid, #504bf2);
      --_marker-fg: var(--und-fg-on-accent, #fff);
    }

    :host([state='current']) {
      --_marker-fg: var(--und-accent-fg, #3f3ac0);

      color: var(--und-fg-default, #23252c);
    }

    :host([state='error']) {
      --_rail: var(--und-status-danger-fg, #b81e27);
      --_marker-border: var(--und-status-danger-fg, #b81e27);
      --_marker-fg: var(--und-status-danger-fg, #b81e27);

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
      inline-size: var(--und-step-marker-size, 1.75rem);
      block-size: var(--und-step-marker-size, 1.75rem);
      border: var(--und-border-width-thick, 2px) solid var(--_marker-border);
      border-radius: 50%;
      background: var(--_marker-bg);
      color: var(--_marker-fg);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      font-variant-numeric: tabular-nums;
      font-weight: var(--und-font-weight-semibold, 600);
      line-height: 1;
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
      padding-block-start: 0.125rem;
    }

    .label {
      font-weight: var(--und-font-weight-medium, 500);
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
      :host {
        border-color: CanvasText;
      }

      :host([state='complete']),
      :host([state='current']) {
        border-color: Highlight;
      }

      .marker {
        border-color: CanvasText;
        background: Canvas;
        color: CanvasText;
        forced-color-adjust: none;
      }

      :host([state='complete']) .marker {
        border-color: Highlight;
        background: Highlight;
        color: HighlightText;
      }

      :host([state='current']) .marker {
        border-color: Highlight;
        outline: var(--und-border-width-thick, 2px) solid Highlight;
        outline-offset: calc(-1 * var(--und-border-width-thick, 2px) * 2);
      }

      button.control:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
