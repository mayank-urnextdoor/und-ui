/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';
import { selectStyles } from '../select/select.styles.js';

/**
 * Shadow styles for `und-multi-select`: the trigger, popup and options are
 * those of `und-select`; this adds the token list shown below the trigger.
 */
export const multiSelectStyles = [
  ...selectStyles,
  css`
    @layer und.components {
      .tokens {
        display: flex;
        flex-wrap: wrap;
        gap: 0.25rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      .tokens > li {
        display: flex;
        max-inline-size: 100%;
      }
    }
  `,
];
