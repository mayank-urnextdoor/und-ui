/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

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

    .search:focus-within {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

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

    .group-label {
      padding-block: var(--und-space-1, 0.25rem);
      padding-inline: var(--und-space-3, 0.75rem);
      color: var(--und-fg-muted, #4b5060);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      line-height: var(--und-text-body-sm-lh, 1.25);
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

    .shortcut {
      flex: none;
      color: var(--und-fg-muted, #4b5060);
      font-family: inherit;
      font-size: 0.8125rem;
    }

    .empty {
      padding-block: var(--und-space-8, 2rem);
      padding-inline: var(--und-space-4, 1rem);
      color: var(--und-fg-muted, #4b5060);
      font-size: var(--und-text-body-sm-size, 0.875rem);
      text-align: center;
    }

    .hints {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-2, 0.5rem) var(--und-space-4, 1rem);
      padding-block: var(--und-space-2, 0.5rem);
      padding-inline: var(--und-space-4, 1rem);
      border-block-start: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      color: var(--und-fg-muted, #4b5060);
      font-size: var(--und-text-body-sm-size, 0.875rem);
    }

    .hints kbd {
      padding-inline: var(--und-space-1, 0.25rem);
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      border-radius: var(--und-radius-sm, 0.25rem);
      background: var(--und-bg-muted, rgb(0 0 0 / 6%));
      color: var(--und-fg-default, #1b1d26);
      font-family: inherit;
    }

    [hidden] {
      display: none;
    }

    @media (pointer: coarse) {
      .option {
        min-block-size: var(--und-target-min-coarse, 44px);
      }

      .hints {
        display: none;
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

      .search:focus-within {
        outline-color: Highlight;
      }
    }
  }
`;
