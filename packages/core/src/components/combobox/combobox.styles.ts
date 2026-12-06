/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';
import { controlBox, listboxStyles } from '../listbox/listbox.styles.js';

/**
 * Shadow styles for `und-combobox`. The field box reads the same `--und-*`
 * properties as `.und-combobox` in `@und-ui/css` (a parity test keeps them in
 * step); the popup and options are shared with `und-select`.
 */
export const comboboxStyles = [
  listboxStyles,
  css`
    @layer und.components {
      :host {
        display: inline-flex;
        flex-direction: column;
        gap: var(--und-field-gap, 0.375rem);
        max-inline-size: 100%;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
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

      .field:hover {
        box-shadow: inset 0 0 0 2px
          color-mix(
            in srgb,
            var(--und-input-border-color, var(--und-border-control, #80838d)) 30%,
            transparent
          );
      }

      .field:focus-within {
        border-color: var(--und-accent-solid, #4b4dd5);
        box-shadow: inset 0 0 0 2px
          var(
            --und-field-focus-ring,
            color-mix(in srgb, var(--und-accent-solid, #4b4dd5) 20%, transparent)
          );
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
        inset-inline-end: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        inline-size: calc(var(--_pad) * 2 + 0.5em);
        cursor: pointer;
      }

      .toggle::before {
        content: '';
        box-sizing: border-box;
        inline-size: 0.5em;
        block-size: 0.5em;
        border-block-end: 2px solid currentcolor;
        border-inline-end: 2px solid currentcolor;
        transform: translateY(-25%) rotate(45deg);
      }

      .toggle:dir(rtl)::before {
        transform: translateY(-25%) rotate(-45deg);
      }

      .spinner {
        position: absolute;
        inset-block-start: calc(50% - 0.5em);
        inset-inline-end: calc(var(--_pad) * 2 + 0.5em);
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

        .field[data-disabled] {
          border-color: GrayText;
          color: GrayText;
          opacity: 1;
        }
      }
    }
  `,
];
