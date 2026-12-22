/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Lucide `chevron-down` and `check` as clip paths: a 16px box filled with
 * `currentcolor` and cut to the glyph (2/24 stroke, so 1.33px at 16px). Nothing
 * is fetched and no image URL is needed, so a strict CSP does not matter.
 */
export const chevronGlyph = css`
  inline-size: 1rem;
  block-size: 1rem;
  background: currentcolor;
  clip-path: polygon(
    22.06% 40.44%,
    50% 68.39%,
    77.94% 40.44%,
    72.06% 34.56%,
    50% 56.6%,
    27.94% 34.56%
  );
`;

export const checkGlyph = css`
  inline-size: 1rem;
  block-size: 1rem;
  background: currentcolor;
  clip-path: polygon(80.4% 22.1%, 86.3% 27.9%, 37.5% 76.7%, 13.75% 52.9%, 19.6% 47.1%, 37.5% 64.9%);
`;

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
  padding-inline: var(--_pad) calc(var(--_pad) + 1.5rem);
  border: var(--und-border-width, 1px) solid
    var(--und-input-border-color, var(--und-border-control, #80838d));
  border-radius: var(
    --und-input-radius,
    var(--und-shape-control, var(--und-radius-control, 0.375rem))
  );
  background-color: var(--und-input-bg, var(--und-bg-surface, #fff));
  color: var(--und-fg-default, #1c2024);
  font: inherit;
  font-size: var(--und-input-font-size, var(--und-text-body-md-size, 0.875rem));
  line-height: var(--und-text-body-md-lh, 1.4286);
  text-align: start;
  transition:
    border-color var(--und-duration-fast, 175ms)
      var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1)),
    box-shadow var(--und-duration-fast, 175ms)
      var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
`;

/** Listbox popup and options, rendered in the component's shadow root. */
export const listboxStyles = css`
  .popup {
    position: fixed;
    inset: auto;
    box-sizing: border-box;
    margin: 0;
    padding-block: var(--und-space-1, 0.25rem);
    padding-inline: calc(var(--und-space-1, 0.25rem) + var(--und-border-width, 1px));
    max-block-size: var(--und-listbox-max-height, 18rem);
    overflow: auto;
    overscroll-behavior: contain;
    border: 0;
    border-radius: var(
      --und-listbox-radius,
      var(--und-radius-container, var(--und-shape-popover, 0.75rem))
    );
    background: var(--und-bg-raised, #fff);
    color: var(--und-fg-default, #1c2024);
    box-shadow: var(--und-shadow-1, 0 2px 4px #0000000d, 0 4px 8px #0000001a);
    font: inherit;
  }

  .popup:not(:popover-open) {
    display: none;
  }

  .option {
    display: flex;
    gap: var(--und-space-2, 0.5rem);
    align-items: center;
    box-sizing: border-box;
    padding-block: 0.375rem;
    padding-inline: var(--und-space-2, 0.5rem);
    border-radius: var(--und-radius-element, var(--und-shape-control, 0.625rem));
    cursor: pointer;
    user-select: none;
  }

  .option[data-active] {
    background: var(--und-bg-hover, #0000000d);
  }

  .option[aria-selected='true'] {
    font-weight: var(--und-text-label-md-weight, 500);
  }

  .option[aria-disabled='true'] {
    cursor: default;
    opacity: 0.5;
  }

  .label {
    min-inline-size: 0;
  }

  .icon {
    flex: none;
    inline-size: 1rem;
    block-size: 1rem;
    color: var(--und-icon-muted, var(--und-fg-muted, #60646c));
  }

  .option:has(.description) {
    align-items: flex-start;
  }

  .option:has(.description) .icon {
    margin-block-start: calc((1.25rem - 1rem) / 2);
  }

  .option:has(.description) .check {
    align-self: center;
  }

  .text {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-inline-size: 0;
  }

  .description {
    color: var(--und-fg-muted, #60646c);
    font-size: var(--und-text-caption-size, 0.75rem);
    font-weight: 400;
    line-height: var(--und-text-caption-lh, 1rem);
  }

  .check {
    flex: none;
    order: 1;
    margin-inline-start: auto;
    color: var(--und-icon-default, currentcolor);
    ${checkGlyph}
    visibility: hidden;
  }

  .option[aria-selected='true'] .check {
    visibility: visible;
  }

  .group-label {
    padding-block: var(--und-space-1, 0.25rem);
    padding-inline: var(--und-space-2, 0.5rem);
    color: var(--und-fg-muted, #60646c);
    font-size: var(--und-text-caption-size, 0.75rem);
    line-height: var(--und-text-caption-lh, 1.6667);
    user-select: none;
  }

  .message {
    padding: var(--und-space-3, 0.75rem);
    color: var(--und-fg-muted, #60646c);
    text-align: center;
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
      border: var(--und-border-width, 1px) solid CanvasText;
    }

    .check {
      forced-color-adjust: none;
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
