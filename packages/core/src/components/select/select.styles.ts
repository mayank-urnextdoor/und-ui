/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';
import { fieldExtraStyles } from '../listbox/field-extras.js';
import { chevronGlyph, controlBox, listboxStyles } from '../listbox/listbox.styles.js';

/**
 * Shadow styles for `und-select`. In native mode the shadow root is a bare
 * slot and the light-DOM `<select>` is styled by `selectLightStyles`; in
 * custom mode the trigger reads the same `--und-*` properties as
 * `.und-select` in `@und-ui/css` (a parity test keeps them in step).
 */
export const selectStyles = [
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

      .trigger {
        ${controlBox}

        position: relative;
        display: flex;
        align-items: center;
        cursor: pointer;
        user-select: none;
      }

      :host([size='sm']) .trigger {
        --_height: var(--und-input-height-sm, var(--und-size-element-sm, 1.75rem));
        --_pad: var(--und-input-padding-inline-sm, 0.5rem);

        font-size: var(--und-input-font-size-sm, 0.8125rem);
      }

      :host([size='lg']) .trigger {
        --_height: var(--und-input-height-lg, var(--und-size-element-lg, 2.25rem));
        --_pad: var(--und-input-padding-inline-lg, 1rem);

        font-size: var(--und-input-font-size-lg, 1rem);
      }

      .trigger:hover {
        box-shadow: inset 0 0 0 2px
          color-mix(in srgb, var(--und-border-default, #d4d4d4) 30%, transparent);
      }

      /* Pressed and open: the strong border at once, as focus lands (Astryx). */
      .trigger:active:not([aria-disabled='true']),
      .trigger[aria-expanded='true'] {
        border-color: var(--und-fg-default, #1b1b1b);
      }

      .trigger:focus-visible {
        border-color: var(--und-accent-solid, #4b4dd5);
        box-shadow: inset 0 0 0 2px var(--und-field-focus-ring, var(--und-accent-bg, #d4d4d4));
        outline: 2px solid transparent;
      }

      .trigger[aria-disabled='true'] {
        opacity: var(--und-disabled-opacity, 0.55);
        cursor: not-allowed;
      }

      .value {
        flex: 1 1 auto;
        min-inline-size: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .trigger[data-end='2'] {
        padding-inline-end: calc(var(--_pad) + 3rem);
      }

      .value:has(.value-text) {
        display: flex;
        gap: var(--und-space-2, 0.5rem);
        align-items: center;
      }

      .value .icon {
        flex: none;
        inline-size: 1rem;
        block-size: 1rem;
        color: var(--und-icon-muted, var(--und-fg-muted, #60646c));
      }

      .value-text {
        display: flex;
        gap: var(--und-space-1, 0.25rem);
        align-items: baseline;
        min-inline-size: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .value-text[data-stacked] {
        flex-direction: column;
        gap: 0;
        align-items: stretch;
      }

      /* A stacked value pads the trigger, not the text (Astryx 5px block, 52px tall). */
      .trigger:has([data-stacked]) {
        padding-block: calc(var(--und-space-1-5, 0.375rem) - var(--und-border-width, 1px));
      }

      .value-label,
      .value-description {
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .value-description {
        color: var(--und-fg-muted, #60646c);
        font-size: var(--und-text-caption-size, 0.75rem);
        line-height: var(--und-text-caption-lh, 1rem);
      }

      .value:has([data-stacked]) .icon {
        align-self: flex-start;
        margin-block-start: 0.125rem;
      }

      /* The sheet hugs its options, inset like the popup (8px plus the edge). */
      .sheet::part(body) {
        /* The list starts 12px under the 24px title line and ends 4px above
           the sheet edge (Astryx Selector sheet). */
        padding-block: calc(var(--und-space-2, 0.5rem) + 2px) var(--und-space-1, 0.25rem);
        padding-inline: 0;
      }

      .sheet::part(title) {
        font-size: var(--und-text-heading-sm-size, 1rem);
        line-height: 1.5rem;
      }

      .value[data-placeholder] {
        color: var(--und-fg-muted, #60646c);
      }

      .chevron {
        position: absolute;
        inset-block-start: 50%;
        inset-inline-end: var(--_pad);
        translate: 0 -50%;
        color: var(--und-icon-muted, var(--und-fg-muted, #60646c));
        ${chevronGlyph}
      }

      @media (prefers-reduced-motion: reduce) {
        .trigger {
          transition: none;
        }
      }

      @media (pointer: coarse) {
        .trigger {
          min-block-size: max(var(--_height), var(--und-target-min-coarse, 44px));
        }
      }

      @media (forced-colors: active) {
        .trigger {
          border-color: ButtonText;
        }

        .trigger:focus-visible {
          outline-color: Highlight;
        }

        .chevron {
          forced-color-adjust: none;
          color: ButtonText;
        }

        .trigger[aria-disabled='true'] {
          border-color: GrayText;
          color: GrayText;
          opacity: 1;
        }
      }
    }
  `,
  // Unlayered, so it wins over the shared popup rule: never taller than the
  // viewport (WCAG 1.4.10 at 400% zoom); the popup scrolls inside.
  css`
    .popup {
      max-block-size: min(var(--und-listbox-max-height, 300px), calc(100dvh - 1rem));
    }
  `,
];

/**
 * Light-DOM styles for the native `<select>` inside `und-select` (adopted
 * into the containing tree). Where customizable select is supported
 * (`appearance: base-select`), the picker and options are styled too;
 * elsewhere the classic native select keeps its native popup.
 */
export const selectLightStyles = css`
  @layer und.components {
    :where(und-select) > select {
      ${controlBox}

      inline-size: 100%;
      cursor: pointer;
      appearance: none;
      background-image:
        linear-gradient(45deg, transparent 50%, currentcolor 50%),
        linear-gradient(135deg, currentcolor 50%, transparent 50%);
      background-position:
        calc(100% - var(--_pad) - 0.3em) 55%,
        calc(100% - var(--_pad)) 55%;
      background-size: 0.3em 0.3em;
      background-repeat: no-repeat;
    }

    :where(und-select) > select:dir(rtl) {
      background-position:
        var(--_pad) 55%,
        calc(var(--_pad) + 0.3em) 55%;
    }

    :where(und-select[size='sm']) > select {
      --_height: var(--und-input-height-sm, var(--und-size-element-sm, 1.75rem));
      --_pad: var(--und-input-padding-inline-sm, 0.5rem);

      font-size: var(--und-input-font-size-sm, 0.8125rem);
    }

    :where(und-select[size='lg']) > select {
      --_height: var(--und-input-height-lg, var(--und-size-element-lg, 2.25rem));
      --_pad: var(--und-input-padding-inline-lg, 1rem);

      font-size: var(--und-input-font-size-lg, 1rem);
    }

    :where(und-select) > select:hover {
      box-shadow: inset 0 0 0 2px
        color-mix(in srgb, var(--und-border-default, #d4d4d4) 30%, transparent);
    }

    :where(und-select) > select:focus-visible {
      border-color: var(--und-accent-solid, #4b4dd5);
      box-shadow: inset 0 0 0 2px var(--und-field-focus-ring, var(--und-accent-bg, #d4d4d4));
      outline: 2px solid transparent;
    }

    :where(und-select) > select:disabled {
      opacity: var(--und-disabled-opacity, 0.55);
      cursor: not-allowed;
    }

    @supports (appearance: base-select) {
      :where(und-select) > select,
      :where(und-select) > select::picker(select) {
        appearance: base-select;
      }

      :where(und-select) > select {
        padding-inline-end: var(--_pad);
        align-items: center;
        background-image: none;
      }

      :where(und-select) > select::picker-icon {
        content: '';
        margin-inline-start: auto;
        color: var(--und-icon-muted, var(--und-fg-muted, #60646c));
        ${chevronGlyph}
      }

      :where(und-select) > select::picker(select) {
        box-sizing: border-box;
        margin-block: 4px;
        padding-block: var(--und-space-1, 0.25rem);
        padding-inline: calc(var(--und-space-1, 0.25rem) + var(--und-border-width, 1px));
        border: 0;
        border-radius: var(
          --und-listbox-radius,
          var(--und-radius-container, var(--und-shape-popover, 0.75rem))
        );
        background: var(--und-bg-raised, #fff);
        color: var(--und-fg-default, #1c2024);
        box-shadow: var(--und-shadow-1, 0 2px 4px #0000000d, 0 4px 8px #0000001a);
      }

      :where(und-select) > select option {
        padding-block: 0.375rem;
        padding-inline: var(--und-space-2, 0.5rem);
        border-radius: var(--und-radius-element, var(--und-shape-control, 0.625rem));
      }

      :where(und-select) > select option:hover,
      :where(und-select) > select option:focus-visible {
        background: var(--und-bg-hover, #0000000d);
      }

      :where(und-select) > select option:checked {
        font-weight: var(--und-text-label-md-weight, 500);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      :where(und-select) > select {
        transition: none;
      }
    }

    @media (pointer: coarse) {
      :where(und-select) > select {
        min-block-size: max(var(--_height), var(--und-target-min-coarse, 44px));
        font-size: 1rem;
      }
    }

    @media (forced-colors: active) {
      :where(und-select) > select {
        border-color: ButtonText;
        appearance: auto;
      }

      :where(und-select) > select:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
