/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/** Shadow styles for `und-timer`. */
export const timerStyles = css`
  @layer und.components {
    :host {
      display: inline;
      color: var(--und-timer-color, inherit);
      font: inherit;
      font-size: var(--und-timer-font-size, inherit);
      font-variant-numeric: tabular-nums;
      font-weight: var(--und-timer-font-weight, inherit);
      line-height: inherit;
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
