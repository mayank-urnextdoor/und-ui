/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';
import { controlBox, listboxStyles } from '../listbox/listbox.styles.js';

/**
 * Shadow styles for `und-select`. In native mode the shadow root is a bare
 * slot and the light-DOM `<select>` is styled by `selectLightStyles`; in
 * custom mode the trigger reads the same `--und-*` properties as
 * `.und-select` in `@und-ui/css` (a parity test keeps them in step).
 */
export const selectStyles = [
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
          color-mix(
            in srgb,
            var(--und-input-border-color, var(--und-border-control, #80838d)) 30%,
            transparent
          );
      }

      .trigger:focus-visible {
        border-color: var(--und-accent-solid, #4b4dd5);
        box-shadow: inset 0 0 0 2px
          var(
            --und-field-focus-ring,
            color-mix(in srgb, var(--und-accent-solid, #4b4dd5) 20%, transparent)
          );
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

      .value[data-placeholder] {
        color: var(--und-fg-muted, #60646c);
      }

      .chevron {
        position: absolute;
        inset-block-start: 50%;
        inset-inline-end: calc(var(--_pad) + 0.1em);
        box-sizing: border-box;
        inline-size: 0.5em;
        block-size: 0.5em;
        border-block-end: 2px solid currentcolor;
        border-inline-end: 2px solid currentcolor;
        transform: translateY(-70%) rotate(45deg);
      }

      .chevron:dir(rtl) {
        transform: translateY(-70%) rotate(-45deg);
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
      max-block-size: min(var(--und-listbox-max-height, 18rem), calc(100dvh - 1rem));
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
        color-mix(
          in srgb,
          var(--und-input-border-color, var(--und-border-control, #80838d)) 30%,
          transparent
        );
    }

    :where(und-select) > select:focus-visible {
      border-color: var(--und-accent-solid, #4b4dd5);
      box-shadow: inset 0 0 0 2px
        var(
          --und-field-focus-ring,
          color-mix(in srgb, var(--und-accent-solid, #4b4dd5) 20%, transparent)
        );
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
        box-sizing: border-box;
        inline-size: 0.5em;
        block-size: 0.5em;
        margin-inline-start: auto;
        border-block-end: 2px solid currentcolor;
        border-inline-end: 2px solid currentcolor;
        transform: translateY(-20%) rotate(45deg);
      }

      :where(und-select) > select::picker-icon:dir(rtl) {
        transform: translateY(-20%) rotate(-45deg);
      }

      :where(und-select) > select::picker(select) {
        box-sizing: border-box;
        margin-block: 4px;
        padding: 0.25rem;
        border: var(--und-border-width, 1px) solid var(--und-border-subtle, #cdced6);
        border-radius: var(--und-listbox-radius, var(--und-shape-popover, 0.5rem));
        background: var(--und-bg-overlay, #fff);
        color: var(--und-fg-default, #1c2024);
        box-shadow: var(--und-shadow-2, 0 4px 16px rgb(0 0 0 / 16%));
      }

      :where(und-select) > select option {
        min-block-size: max(var(--und-target-min, 24px), 2rem);
        padding-block: 0.25rem;
        padding-inline: 0.5rem;
        border-radius: 0.25rem;
      }

      :where(und-select) > select option:hover,
      :where(und-select) > select option:focus-visible {
        background: var(--und-accent-bg, #edf2fe);
        color: var(--und-accent-fg-strong, #1f2d5c);
      }

      :where(und-select) > select option:checked {
        font-weight: 600;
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
