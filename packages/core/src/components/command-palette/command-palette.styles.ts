/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';
import { checkGlyph } from '../listbox/listbox.styles.js';

/**
 * Shadow styles for `und-command-palette`, on top of the dialog styles: a
 * search row, the command list, an empty state and footer hints.
 */
export const commandPaletteStyles = css`
  @layer und.components {
    :host {
      --und-dialog-width: var(--und-command-palette-width, 40rem);
    }

    .dialog {
      margin-block: min(15dvh, 6rem) auto;
      block-size: var(--und-command-palette-height, auto);
      max-block-size: min(32rem, calc(100dvh - 2rem));
    }

    .visually-hidden {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      margin: -1px;
      padding: 0;
      overflow: hidden;
      border: 0;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .search {
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      padding-block: var(--und-command-palette-search-padding-block, var(--und-space-3, 0.75rem));
      padding-inline: var(--und-command-palette-search-padding-inline, var(--und-space-4, 1rem));
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      color: var(--und-fg-muted, #4b5060);
    }

    /* End content is a flex box: an inline element (a shortcut) adds no
       line-box height to the search row. */
    ::slotted([slot='search-end']) {
      display: flex;
      align-items: center;
    }

    .search svg {
      flex: none;
      inline-size: 1.125rem;
      block-size: 1.125rem;
    }

    .input {
      flex: 1 1 auto;
      min-inline-size: 0;
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--und-fg-default, #1b1d26);
      font: inherit;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: var(--und-text-body-sm-lh, 1.45);
      outline: none;
    }

    .input::placeholder {
      color: var(--und-fg-muted, #4b5060);
    }

    /* The palette's only field always holds focus: the caret marks it, no ring. */

    .list {
      flex: 1 1 auto;
      min-block-size: 0;
      display: flex;
      flex-direction: column;
      gap: var(--und-space-0-5, 0.125rem);
      padding: var(--und-space-1, 0.25rem);
      overflow: auto;
      overscroll-behavior: contain;
    }

    .list > [role='group'] {
      display: flex;
      flex-direction: column;
      gap: var(--und-space-0-5, 0.125rem);
    }

    /* The last group keeps its block inset below its rows. */
    .list > [role='group']:last-child {
      padding-block-end: var(--und-space-1, 0.25rem);
    }

    .list > [role='group'] + [role='group'] {
      margin-block-start: var(--und-space-1, 0.25rem);
    }

    .group-label {
      padding-block: var(--und-space-2, 0.5rem) var(--und-space-1, 0.25rem);
      padding-inline: var(--und-space-3, 0.75rem);
      color: var(--und-fg-muted, #4b5060);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: var(--und-text-caption-lh, 1rem);
    }

    .option {
      box-sizing: border-box;
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      min-block-size: max(2.25rem, var(--und-target-min, 24px));
      padding-block: var(--und-space-2, 0.5rem);
      padding-inline: var(--und-space-3, 0.75rem);
      border-radius: var(--und-command-palette-item-radius, var(--und-radius-element, 0.5rem));
      font-size: var(--und-text-label-md-size, 0.875rem);
      line-height: 1.25rem;
      cursor: pointer;
      user-select: none;
    }

    .option[data-active] {
      background: var(--und-bg-hover, #e4e6ee);
    }

    .option[aria-disabled='true'] {
      color: var(--und-fg-disabled, #8b90a0);
      cursor: default;
    }

    .label {
      flex: 1 1 auto;
      min-inline-size: 0;
      overflow-wrap: anywhere;
    }

    :host([inline]) {
      display: block;
    }

    :host([inline]) .dialog {
      position: relative;
      max-inline-size: 100%;
      margin: 0;
    }

    .option > .icon {
      flex: none;
      inline-size: 1rem;
      block-size: 1rem;
      color: var(--und-icon-muted, var(--und-fg-muted, #4b5060));
    }

    .cmd-description {
      color: var(--und-fg-muted, #4b5060);
    }

    /* Typed syntax (a filter such as status:overdue): a code chip, the row in supporting size. */
    .option[data-code] .label {
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: var(--und-text-caption-lh, 1rem);
    }

    .cmd-code {
      padding-inline: var(--und-code-padding-inline, var(--und-space-1, 0.25rem));
      border-radius: var(--und-code-radius, var(--und-radius-element, 6px));
      background-color: var(--und-code-bg, var(--und-bg-subtle, #f1f1f1));
      color: var(--und-fg-default, #1b1d26);
      font-family: var(--und-typeface-code, 'SF Mono', Monaco, Consolas, monospace);
      font-size: inherit;
    }

    .cmd-meta {
      flex: none;
      color: var(--und-fg-muted, #4b5060);
      font-size: var(--und-text-caption-size, 0.75rem);
    }

    .shortcut {
      display: flex;
      flex: none;
      gap: var(--und-space-1, 0.25rem);
    }

    .current {
      flex: none;
      ${checkGlyph}
    }

    /* A 20px chevron in a 28px trailing slot, so drill-in rows are 44px. */
    .submenu {
      flex: none;
      inline-size: 1.25rem;
      block-size: 1.25rem;
      margin: var(--und-space-1, 0.25rem);
      background: var(--und-icon-muted, var(--und-fg-muted, #4b5060));
      clip-path: polygon(
        34.56% 27.94%,
        56.6% 50%,
        34.56% 72.06%,
        40.44% 77.94%,
        68.39% 50%,
        40.44% 22.06%
      );
    }

    /* The drill-in chevron marks the active row only. */
    .option:not([data-active]) > .submenu {
      visibility: hidden;
    }

    :dir(rtl) .submenu {
      scale: -1 1;
    }

    .shortcut kbd,
    .hints kbd {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-inline-size: 1.25rem;
      block-size: 1.25rem;
      padding-inline: var(--und-space-1, 0.25rem);
      border: 0;
      border-radius: var(--und-radius-sm, 0.25rem);
      background: var(--und-bg-muted, rgb(0 0 0 / 6%));
      box-shadow: inset 0 -1px 0 var(--und-border-default, #d4d4d4);
      color: var(--und-fg-default, #1b1d26);
      font-family: inherit;
      font-size: var(--und-text-caption-size, 0.75rem);
      font-weight: var(--und-text-label-md-weight, 500);
      line-height: 1;
    }

    .empty {
      margin: 0;
      padding-block: 2.25rem;
      padding-inline: var(--und-space-4, 1rem);
      color: var(--und-fg-muted, #4b5060);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: var(--und-text-caption-lh, 1rem);
      text-align: center;
    }

    .cmd-footer {
      padding-block: var(--und-space-2, 0.5rem);
      padding-inline: var(--und-space-4, 1rem);
      border-block-start: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      color: var(--und-fg-muted, #4b5060);
      font-size: var(--und-text-caption-size, 0.75rem);
    }

    .hints {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-2, 0.5rem) var(--und-space-4, 1rem);
    }

    .hints > span {
      display: inline-flex;
      gap: var(--und-space-1, 0.25rem);
      align-items: center;
    }

    [hidden] {
      display: none;
    }

    @media (pointer: coarse) {
      /* 16px text on touch: iOS zooms into smaller fields on focus (16/24). */
      .input,
      .option {
        font-size: max(1rem, var(--und-text-body-size, 1rem));
        line-height: 1.5rem;
      }

      .option {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .option[data-active] {
        background: Highlight;
        color: HighlightText;
        forced-color-adjust: none;
      }

      .option[aria-disabled='true'] {
        color: GrayText;
      }
    }
  }
`;
