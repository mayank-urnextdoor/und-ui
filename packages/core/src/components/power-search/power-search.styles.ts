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
      .editor {
        position: fixed;
        inset: auto;
        box-sizing: border-box;
        inline-size: min(25rem, calc(100vw - 1rem));
        margin: 0;
        padding: 0;
        overflow: visible;
        border: 0;
        border-radius: var(--und-radius-container, var(--und-shape-popover, 0.75rem));
        background: var(--und-bg-raised, #fff);
        color: var(--und-fg-default, #1c2024);
        box-shadow: var(--und-shadow-1, 0 2px 4px #0000000d, 0 4px 8px #0000001a);
        font: inherit;
      }

      .editor:not(:popover-open) {
        display: none;
      }

      .editor-row {
        display: flex;
        gap: var(--und-space-2, 0.5rem);
        padding: var(--und-space-4, 1rem);
        --und-input-min-inline-size: 0;
      }

      .editor-field {
        flex: 1 1 auto;
        min-inline-size: 0;
      }

      .editor-operator {
        flex: 1 0 auto;
        max-inline-size: 100%;
      }

      .editor-value {
        flex: 2 1 auto;
        min-inline-size: 0;
      }

      .editor-footer {
        display: flex;
        gap: var(--und-space-2, 0.5rem);
        align-items: center;
        justify-content: space-between;
        padding: 0 var(--und-space-3, 0.75rem) var(--und-space-3, 0.75rem);
      }

      .editor-actions {
        display: flex;
        gap: var(--und-space-2, 0.5rem);
      }

      @media (max-width: 30rem) {
        .editor-row {
          flex-wrap: wrap;
        }
      }

      .result-count {
        flex: none;
        margin-inline-end: var(--und-space-1, 0.25rem);
        color: var(--und-fg-muted, #60646c);
        font-size: var(--und-text-caption-size, 0.75rem);
        white-space: nowrap;
      }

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
        gap: 3px var(--und-space-1, 0.25rem);
        align-items: center;
        padding: 3px;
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
          color-mix(in srgb, var(--und-border-default, #d4d4d4) 30%, transparent);
      }

      .field:focus-within {
        border-color: var(--und-accent-solid, #1b1b1b);
        box-shadow: inset 0 0 0 2px var(--und-field-focus-ring, var(--und-accent-bg, #d4d4d4));
        outline: 2px solid transparent;
      }

      .field[data-invalid] {
        border-color: var(--und-border-danger, var(--und-fg-danger, #c62a2f));
      }

      .field[data-disabled] {
        opacity: var(--und-disabled-opacity, 0.55);
        cursor: not-allowed;
      }

      span.icon,
      .clear {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        color: var(--und-icon-muted, var(--und-fg-muted, #60646c));
      }

      /* The Astryx field has no search glyph; show it with ::part(icon).
         (Option icons are svg.icon, from the shared listbox styles.) */
      span.icon {
        display: none;
      }

      .clear svg {
        inline-size: 1rem;
        block-size: 1rem;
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
        min-block-size: 1.5rem;
        border: 0;
        border-radius: var(--und-power-search-token-radius, var(--und-radius-inner, 0.375rem));
        background-color: var(--und-power-search-token-bg, var(--und-bg-muted, #0000000f));
        color: var(--und-fg-default, #1c2024);
        font-size: var(--und-text-caption-size, 0.75rem);
        font-weight: var(--und-text-label-md-weight, 500);
        line-height: var(--und-text-caption-lh, 1.6667);
      }

      .token[data-editing] {
        border-style: dashed;
        opacity: 0.6;
      }

      .token-edit {
        display: inline-flex;
        align-items: baseline;
        min-inline-size: 0;
        max-inline-size: var(--und-power-search-token-max, 24rem);
        margin: 0;
        padding-block: 0;
        padding-inline: var(--und-space-2, 0.5rem) 0;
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
        color: inherit;
      }

      .name::after {
        content: ':';
      }

      .op {
        margin-inline-start: 0.25em;
      }

      .value {
        overflow: hidden;
        padding-inline: 5px;
        font-weight: var(--und-font-weight-bold, 700);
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
        border-radius: var(--und-radius-full, 9999px);
        background: transparent;
        color: var(--und-icon-muted, var(--und-fg-muted, #60646c));
        font: inherit;
        cursor: pointer;
      }

      .token-remove {
        margin-inline-start: -6px;
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
      }

      .token-remove svg {
        inline-size: 0.75rem;
        block-size: 0.75rem;
      }

      .token-remove:hover,
      .clear:hover,
      button.token-edit:hover {
        background: var(--und-bg-hover, #e3e5e9);
        color: var(--und-fg-default, #1c2024);
      }

      .token-remove:focus-visible,
      .token-edit:focus-visible,
      .clear:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: 0;
      }

      .clear {
        margin-inline: auto 3px;
        border-radius: var(--und-radius-element, 0.625rem);
      }

      .pending {
        flex: none;
        padding-inline: var(--und-space-1, 0.25rem);
        color: var(--und-fg-muted, #60646c);
        font-weight: var(--und-font-weight-medium, 500);
        white-space: nowrap;
      }

      .input {
        flex: 1 1 2.5rem;
        min-inline-size: 2.5rem;
        margin: 0;
        padding: 0;
        padding-inline-start: calc(var(--und-space-2, 0.5rem) - var(--und-space-1, 0.25rem) + 1px);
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
