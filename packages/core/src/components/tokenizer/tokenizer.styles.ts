/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';
import { fieldExtraStyles } from '../listbox/field-extras.js';
import { controlBox, listboxStyles } from '../listbox/listbox.styles.js';

/**
 * Shadow styles for `und-tokenizer`: the field box shares its look with
 * `und-combobox` and `und-select`; the popup and options come from the
 * shared listbox styles.
 */
export const tokenizerStyles = [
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

      .field {
        ${controlBox}

        display: flex;
        flex-wrap: wrap;
        gap: 3px var(--und-space-1, 0.25rem);
        align-items: center;
        padding: 3px;
        padding-inline-end: 25px;
        cursor: text;

        /* 24px tokens with the nested radius, as in the Astryx field. */
        --und-token-height: 1.5rem;
        --und-token-radius: var(--und-radius-inner, 0.375rem);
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

      .field {
        position: relative;
        z-index: 1;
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

      .field:has(.end > :not(slot)) {
        padding-inline-end: 3px;
      }

      :host(:has(> [slot='end'])) .field {
        padding-inline-end: 3px;
      }

      .end > .status-icon svg {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      .end {
        position: static;
        display: flex;
        flex: none;
        gap: var(--und-space-2, 0.5rem);
        align-items: center;
        margin-inline-start: auto;
        translate: none;
      }

      .end > .clear,
      .end > .status-icon {
        margin-inline-end: calc(var(--_pad) - 3px);
      }

      /* End content (a small button) sits inside the 32px field. */
      ::slotted([slot='end']) {
        margin-block: -0.125rem;
      }

      ::slotted([slot='start']) {
        flex: none;
        margin-inline: calc(var(--_pad) - 3px - 0.25rem) 0;
        color: var(--und-icon-muted, var(--und-fg-muted, #60646c));
      }

      .more {
        flex: none;
        padding-inline: var(--und-space-1, 0.25rem);
        color: var(--und-fg-muted, #60646c);
        font-size: var(--und-text-caption-size, 0.75rem);
        white-space: nowrap;
      }

      .more[hidden],
      .tokens > li[hidden] {
        display: none;
      }

      .field[data-collapsed] {
        padding-inline-end: 3px;
      }

      .field[data-collapsed] .input {
        flex: 0 0 0;
        min-inline-size: 0;
        padding: 0;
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
