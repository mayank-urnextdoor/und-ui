/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Box of a single-line form control (select trigger, native select, combobox
 * field). Shared by `und-select`, `und-combobox` and their `@und-ui/css`
 * twins; the parity tests compare computed styles. Size modifiers set
 * `--und-input-height`, `--und-input-font-size` and the padding.
 */
export const controlBox = css`
  --_height: var(--und-input-height, var(--und-size-element-md, 2rem));
  --_pad: var(--und-input-padding-inline, var(--und-control-padding-x, 0.75rem));

  box-sizing: border-box;
  min-block-size: var(--_height);
  min-inline-size: var(--und-input-min-inline-size, 10rem);
  max-inline-size: 100%;
  margin: 0;
  padding-block: 0;
  padding-inline: var(--_pad) calc(var(--_pad) + 1.25em);
  border: var(--und-border-width, 1px) solid
    var(--und-input-border-color, var(--und-border-control, #80838d));
  border-radius: var(
    --und-input-radius,
    var(--und-shape-control, var(--und-radius-control, 0.375rem))
  );
  background-color: var(--und-input-bg, var(--und-bg-surface, #fff));
  color: var(--und-fg-default, #1c2024);
  font: inherit;
  font-size: var(--und-input-font-size, 0.875rem);
  line-height: 1.5;
  text-align: start;
  transition:
    border-color var(--und-duration-fast, 175ms) ease,
    box-shadow var(--und-duration-fast, 175ms) ease;
`;

/** Listbox popup and options, rendered in the component's shadow root. */
export const listboxStyles = css`
  .popup {
    position: fixed;
    inset: auto;
    box-sizing: border-box;
    margin: 0;
    padding: 0.25rem;
    max-block-size: var(--und-listbox-max-height, 18rem);
    overflow: auto;
    overscroll-behavior: contain;
    border: var(--und-border-width, 1px) solid var(--und-border-subtle, #cdced6);
    border-radius: var(--und-listbox-radius, var(--und-shape-popover, 0.5rem));
    background: var(--und-bg-overlay, #fff);
    color: var(--und-fg-default, #1c2024);
    box-shadow: var(--und-shadow-2, 0 4px 16px rgb(0 0 0 / 16%));
    font: inherit;
  }

  .popup:not(:popover-open) {
    display: none;
  }

  .option {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    min-block-size: max(var(--und-target-min, 24px), 2rem);
    padding-block: 0.25rem;
    padding-inline: 0.5rem;
    border-radius: calc(var(--und-listbox-radius, var(--und-shape-popover, 0.5rem)) - 0.25rem);
    cursor: pointer;
    user-select: none;
  }

  .option[data-active] {
    background: var(--und-accent-bg, #edf2fe);
    color: var(--und-accent-fg-strong, #1f2d5c);
  }

  .option[aria-selected='true'] {
    font-weight: 600;
  }

  .option[aria-disabled='true'] {
    color: var(--und-fg-subtle, #60646c);
    cursor: not-allowed;
    text-decoration: line-through;
  }

  .check {
    flex: none;
    box-sizing: border-box;
    inline-size: 0.4em;
    block-size: 0.75em;
    margin-inline: 0.15em 0.1em;
    border-block-end: 2px solid currentcolor;
    border-inline-end: 2px solid currentcolor;
    transform: translateY(-15%) rotate(45deg);
    visibility: hidden;
  }

  .check:dir(rtl) {
    transform: translateY(-15%) scaleX(-1) rotate(45deg);
  }

  .option[aria-selected='true'] .check {
    visibility: visible;
  }

  .group-label {
    padding-block: 0.375rem 0.125rem;
    padding-inline: 0.5rem;
    color: var(--und-fg-muted, #60646c);
    font-size: 0.8125rem;
    font-weight: 600;
  }

  .message {
    padding-block: 0.375rem;
    padding-inline: 0.5rem;
    color: var(--und-fg-muted, #60646c);
  }

  .visually-hidden {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    margin: -1px;
    padding: 0;
    border: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  @media (pointer: coarse) {
    .option {
      min-block-size: var(--und-target-min-coarse, 44px);
    }
  }

  @media (forced-colors: active) {
    .popup {
      border-color: CanvasText;
    }

    .option[data-active] {
      forced-color-adjust: none;
      background: Highlight;
      color: HighlightText;
    }

    .option[aria-disabled='true'] {
      color: GrayText;
    }
  }
`;
