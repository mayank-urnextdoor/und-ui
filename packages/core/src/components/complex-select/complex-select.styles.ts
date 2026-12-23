/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';
import { selectStyles } from '../select/select.styles.js';

/**
 * Shadow styles for `und-complex-select`: the trigger is the `und-select`
 * trigger; the popup is the listbox surface with room for custom content.
 */
export const complexSelectStyles = [
  ...selectStyles,
  // Unlayered, like the shared popup rules it overrides.
  css`
    .popup {
      box-sizing: border-box;
      padding: var(--und-complex-select-popup-padding, var(--und-space-3, 0.75rem));
      max-block-size: calc(100dvh - 1rem);
      overflow: auto;
    }

    .value[data-placeholder] {
      color: var(--und-fg-muted, #60646c);
    }
  `,
];
