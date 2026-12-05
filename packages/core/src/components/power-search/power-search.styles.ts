/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';
import { controlBox, listboxStyles } from '../listbox/listbox.styles.js';

/**
 * Shadow styles for `und-power-search`: the field box shares its look with
 * `und-tokenizer` and `und-combobox`; the popup and options come from the
 * shared listbox styles. Tokens follow the Astryx PowerSearch pill: field
 * and operator in the secondary text colour, the value in bold.
 */
export const powerSearchStyles = [
  listboxStyles,
  css`
    @layer und.components {
      :host {
        display: inline-flex;
        flex-direction: column;
        inline-size: 100%;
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
        gap: var(--und-space-1, 0.25rem);
        align-items: center;
        padding-block: var(--und-space-1, 0.25rem);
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
        border-color: var(--und-input-border-color-hover, var(--und-border-control-hover, #60646c));
      }

      .field:focus-within {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: var(--und-focus-ring-offset, 2px);
      }

      .field[data-invalid] {
        border-color: var(--und-border-danger, var(--und-fg-danger, #c62a2f));
      }

      .field[data-disabled] {
        opacity: var(--und-disabled-opacity, 0.55);
        cursor: not-allowed;
      }

      .icon,
      .clear {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        color: var(--und-fg-muted, #60646c);
      }

      .icon svg,
      .clear svg {
        inline-size: 1em;
        block-size: 1em;
      }

      .tokens {
        display: contents;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      .token {
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        max-inline-size: 100%;
        min-block-size: 1.75rem;
        border: var(--und-border-width-thin, 1px) solid
          var(--und-power-search-token-border, var(--und-border-subtle, #cdced6));
        border-radius: var(--und-power-search-token-radius, var(--und-radius-control, 0.375rem));
        background-color: var(--und-power-search-token-bg, var(--und-bg-muted, #f1f2f6));
        color: var(--und-fg-default, #1c2024);
        font-size: 0.875em;
        line-height: 1.4;
      }

      .token[data-editing] {
        border-style: dashed;
        opacity: 0.6;
      }

      .token-edit {
        display: inline-flex;
        gap: 0.3em;
        align-items: baseline;
        min-inline-size: 0;
        max-inline-size: var(--und-power-search-token-max, 24rem);
        margin: 0;
        padding-block: 0;
        padding-inline: var(--und-space-2, 0.5rem) var(--und-space-1, 0.25rem);
        overflow: hidden;
        border: 0;
        border-radius: inherit;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: start;
        white-space: nowrap;
        text-overflow: ellipsis;
        unicode-bidi: plaintext;
      }

      span.token-edit {
        padding-inline-end: var(--und-space-2, 0.5rem);
      }

      button.token-edit {
        cursor: pointer;
      }

      .name,
      .op {
        color: var(--und-fg-muted, #60646c);
      }

      .value {
        overflow: hidden;
        font-weight: var(--und-font-weight-bold, 600);
        text-overflow: ellipsis;
      }

      .token-remove,
      .clear {
        box-sizing: border-box;
        inline-size: var(--und-target-min, 24px);
        block-size: var(--und-target-min, 24px);
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: var(--und-radius-sm, 0.25rem);
        background: transparent;
        color: var(--und-fg-muted, #60646c);
        font: inherit;
        cursor: pointer;
      }

      .token-remove {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
      }

      .token-remove svg {
        inline-size: 0.875em;
        block-size: 0.875em;
      }

      .token-remove:hover,
      .clear:hover,
      button.token-edit:hover {
        background: var(--und-bg-muted-hover, #e3e5e9);
        color: var(--und-fg-default, #1c2024);
      }

      .token-remove:focus-visible,
      .token-edit:focus-visible,
      .clear:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: 0;
      }

      .clear {
        margin-inline-start: auto;
      }

      .pending {
        flex: none;
        padding-inline: var(--und-space-1, 0.25rem);
        color: var(--und-fg-muted, #60646c);
        font-weight: var(--und-font-weight-medium, 500);
        white-space: nowrap;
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

      .option .check {
        display: none;
      }

      @media (prefers-reduced-motion: reduce) {
        .field {
          transition: none;
        }
      }

      @media (forced-colors: active) {
        .field,
        .token {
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

        .name,
        .op,
        .icon,
        .clear,
        .token-remove {
          color: CanvasText;
        }
      }
    }
  `,
];
