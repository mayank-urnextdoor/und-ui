import { css } from 'lit';

/** Shadow styles for `und-timer`. */
export const timerStyles = css`
  @layer und.components {
    :host {
      display: inline-block;
      color: var(--und-fg-default, #1b1d22);
      font-size: var(--und-timer-font-size, 1.5rem);
      font-variant-numeric: tabular-nums;
      font-weight: var(--und-timer-font-weight, 600);
      line-height: 1.2;
    }

    :host([hidden]) {
      display: none;
    }

    :host([data-complete]) {
      color: var(--und-status-danger-fg, #b3261e);
    }

    time {
      unicode-bidi: isolate;
      direction: ltr;
    }

    @media (forced-colors: active) {
      :host {
        color: CanvasText;
      }
    }
  }
`;
