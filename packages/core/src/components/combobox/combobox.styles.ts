/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';
import { fieldExtraStyles } from '../listbox/field-extras.js';
import { chevronGlyph, controlBox, listboxStyles } from '../listbox/listbox.styles.js';

/**
 * Shadow styles for `und-combobox`. The field box reads the same `--und-*`
 * properties as `.und-combobox` in `@und-ui/css` (a parity test keeps them in
 * step); the popup and options are shared with `und-select`.
 */
export const comboboxStyles = [
  listboxStyles,
  fieldExtraStyles,
  css`
    @layer und.components {
      :host {
        display: inline-flex;
        flex-direction: column;
        gap: var(--und-field-gap, var(--und-space-1, 0.25rem));
        max-inline-size: 100%;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      /* Notes around the list: muted supporting text on the list's inset,
         at the popup's edges (the list's own 4px inset parts them from the
         options). */
      ::slotted([slot='popup-header']),
      ::slotted([slot='popup-footer']) {
        display: block;
        padding-block: 0;
        padding-inline: var(--und-space-3, 0.75rem);
        color: var(--und-fg-muted, #60646c);
        font-size: var(--und-text-caption-size, 0.75rem);
        line-height: var(--und-text-caption-lh, 1.6667);
      }

      .field {
        ${controlBox}

        position: relative;
        display: flex;
        align-items: center;
        cursor: text;
      }

      :host([size='sm']) .field {
        --_height: var(--und-input-height-sm, var(--und-size-element-sm, 1.75rem));
        --_pad: var(--und-input-padding-inline-sm, 0.5rem);

        font-size: var(--und-input-font-size-sm, 0.8125rem);
      }

      :host([size='lg']) .field {
        --_height: var(--und-input-height-lg, var(--und-size-element-lg, 2.25rem));
        --_pad: var(--und-input-padding-inline-lg, 1rem);

        font-size: var(--und-input-font-size-lg, 1rem);
      }

      .field {
        z-index: 1;
        gap: var(--und-space-2, 0.5rem);
      }

      .field[data-status='error'] {
        border-color: var(--und-status-danger-fg, #b81e27);
      }

      .field[data-status='warning'] {
        border-color: var(--und-status-warning-fg, #a35200);
      }

      .field[data-status='success'] {
        border-color: var(--und-status-success-fg, #18794e);
      }

      .field[data-status] .toggle {
        display: none;
      }

      .status-icon svg {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      ::slotted([slot='start']) {
        flex: none;
        color: var(--und-icon-muted, var(--und-fg-muted, #60646c));
      }

      .field:hover {
        box-shadow: inset 0 0 0 2px
          color-mix(in srgb, var(--und-border-default, #d4d4d4) 30%, transparent);
      }

      .field:focus-within {
        border-color: var(--und-accent-solid, #4b4dd5);
        box-shadow: inset 0 0 0 2px var(--und-field-focus-ring, var(--und-accent-bg, #d4d4d4));
        outline: 2px solid transparent;
      }

      .field[data-disabled] {
        opacity: var(--und-disabled-opacity, 0.55);
        cursor: not-allowed;
      }

      .input {
        flex: 1 1 auto;
        min-inline-size: 0;
        margin: 0;
        padding: 0;
        border: 0;
        outline: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        line-height: inherit;
      }

      .input::placeholder {
        color: var(--und-fg-muted, #60646c);
        opacity: 1;
      }

      .input:disabled {
        cursor: not-allowed;
      }

      .toggle {
        position: absolute;
        inset-block: 0;
        inset-inline-end: calc(var(--_pad) - 0.25rem);
        display: flex;
        align-items: center;
        justify-content: center;
        inline-size: 1.5rem;
        color: var(--und-icon-muted, var(--und-fg-muted, #60646c));
        cursor: pointer;
      }

      .toggle::before {
        content: '';
        ${chevronGlyph}
      }

      .spinner {
        position: absolute;
        inset-block-start: calc(50% - 0.5em);
        inset-inline-end: calc(var(--_pad) + 1.5rem);
        box-sizing: border-box;
        inline-size: 1em;
        block-size: 1em;
        border: 2px solid currentcolor;
        border-inline-end-color: transparent;
        border-radius: 50%;
        animation: und-combobox-spin var(--und-duration-spin, 800ms) linear infinite;
      }

      @keyframes und-combobox-spin {
        to {
          transform: rotate(1turn);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .field {
          transition: none;
        }

        .spinner {
          animation-duration: 2400ms;
        }
      }

      @media (pointer: coarse) {
        .field {
          min-block-size: max(var(--_height), var(--und-target-min-coarse, 44px));
        }

        .input {
          font-size: 1rem;
        }
      }

      @media (forced-colors: active) {
        .field {
          border-color: ButtonText;
        }

        .field:focus-within {
          outline-color: Highlight;
        }

        .toggle {
          forced-color-adjust: none;
          color: ButtonText;
        }

        .field[data-disabled] {
          border-color: GrayText;
          color: GrayText;
          opacity: 1;
        }
      }
    }
  `,
  // Unlayered, like the shared popup rule it overrides: the listbox carries
  // the inset, so it is the popup's full surface.
  css`
    .popup {
      padding: 0;
    }

    #listbox {
      padding-block: var(--und-space-1, 0.25rem);
      padding-inline: calc(var(--und-space-1, 0.25rem) + var(--und-border-width, 1px));
    }
  `,
];
