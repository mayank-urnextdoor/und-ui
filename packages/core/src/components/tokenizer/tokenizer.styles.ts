/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';
import { controlBox, listboxStyles } from '../listbox/listbox.styles.js';

/**
 * Shadow styles for `und-tokenizer`: the field box shares its look with
 * `und-combobox` and `und-select`; the popup and options come from the
 * shared listbox styles.
 */
export const tokenizerStyles = [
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

        display: flex;
        flex-wrap: wrap;
        gap: 0.25rem;
        align-items: center;
        padding-block: 0.25rem;
        padding-inline: var(--_pad);
        cursor: text;
      }

      :host([size='sm']) .field {
        --_height: var(--und-input-height-sm, var(--und-control-height-sm, 2rem));
        --_pad: var(--und-input-padding-inline-sm, 0.5rem);

        font-size: var(--und-input-font-size-sm, 0.875rem);
      }

      :host([size='lg']) .field {
        --_height: var(--und-input-height-lg, var(--und-control-height-lg, 3rem));
        --_pad: var(--und-input-padding-inline-lg, 1rem);

        font-size: var(--und-input-font-size-lg, 1.125rem);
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

      .tokens {
        display: contents;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      .tokens > li {
        display: flex;
        max-inline-size: 100%;
      }

      .input {
        flex: 1 1 6rem;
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

      @media (prefers-reduced-motion: reduce) {
        .field {
          transition: none;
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
