/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-transfer-list`: two unframed lists beside one
 * divider (stacked in narrow containers), compact rows with a ghost add or
 * remove button, text actions in the panel headers.
 */
export const transferListStyles = css`
  @layer und.components {
    :host {
      --_min: var(--und-transfer-list-panel-min-block-size, 12rem);
      --_max: var(--und-transfer-list-panel-max-block-size, 20rem);

      display: block;
      min-inline-size: 0;
      container-type: inline-size;
      color: var(--und-fg-default, #1c2024);
      font-size: var(--und-text-body-md-size, 0.875rem);
      line-height: var(--und-text-body-md-lh, 1.25rem);
    }

    :host([hidden]) {
      display: none;
    }

    .root {
      display: flex;
      flex-direction: column;
      min-inline-size: 0;
    }

    .heading {
      display: flex;
      flex-direction: column;
      gap: var(--und-space-1, 0.25rem);
      padding-inline: var(--und-space-3, 0.75rem);
    }

    .heading[data-hidden] {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .label {
      font-weight: var(--und-text-label-md-weight, 500);
    }

    .description,
    .empty {
      color: var(--und-fg-muted, #60646c);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: var(--und-text-caption-lh, 1rem);
    }

    .controls {
      display: flex;
      padding: var(--und-space-3, 0.75rem);
    }

    .search-field {
      box-sizing: border-box;
      display: flex;
      flex: 1;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      min-inline-size: 0;
      min-block-size: var(--und-size-element-md, 2rem);
      padding-inline: var(--und-space-3, 0.75rem);
      border: var(--und-border-width, 1px) solid var(--und-border-control, #808080);
      border-radius: var(--und-radius-control, 0.5rem);
      background: var(--und-bg-surface, #fff);
    }

    .search-field:focus-within {
      border-color: var(--und-accent-solid, #1b1b1b);
      box-shadow: inset 0 0 0 1px var(--und-accent-solid, #1b1b1b);
    }

    .search-icon {
      flex: none;
      inline-size: 1rem;
      block-size: 1rem;
      color: var(--und-icon-muted, var(--und-fg-muted, #60646c));
    }

    .search {
      flex: 1;
      min-inline-size: 0;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      outline: none;
    }

    .panels {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      min-inline-size: 0;
    }

    .panel {
      display: flex;
      flex-direction: column;
      min-inline-size: 0;
      overflow: hidden;
      outline: none;
    }

    .panel:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    .divider {
      border-inline-start: var(--und-border-width, 1px) solid var(--und-border-subtle, #00000014);
    }

    .panel-header {
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      justify-content: space-between;
      min-block-size: var(--und-size-element-sm, 1.75rem);
      padding-block: var(--und-space-2, 0.5rem);
      padding-inline: var(--und-space-3, 0.75rem);
      border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #00000014);
    }

    .panel-heading {
      color: var(--und-fg-muted, #60646c);
      font-weight: var(--und-text-label-md-weight, 500);
    }

    .action {
      margin: 0;
      padding: 0;
      border: 0;
      background: none;
      color: var(--und-fg-link, var(--und-accent-text, #1f4fd1));
      font: inherit;
      cursor: pointer;
    }

    .action:hover {
      text-decoration: underline;
    }

    .action[aria-disabled='true'] {
      color: var(--und-fg-disabled, #8b8d98);
      text-decoration: none;
      cursor: default;
    }

    .action:focus-visible,
    .row-button:focus-visible,
    .handle:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: 1px;
    }

    .panel-body {
      position: relative;
      min-block-size: var(--_min);
      max-block-size: var(--_max);
      overflow-y: auto;
      overscroll-behavior: contain;
      scrollbar-gutter: stable;
    }

    .list {
      margin: 0;
      padding: var(--und-space-1, 0.25rem) 0;
      list-style: none;
    }

    .row {
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      min-inline-size: 0;
      min-block-size: 2.25rem;
      padding-inline: var(--und-space-3, 0.75rem) var(--und-space-2, 0.5rem);
    }

    .row:hover {
      background: var(--und-bg-hover, #0000000d);
    }

    .row-label {
      flex: 1;
      min-inline-size: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .row-button,
    .handle {
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      inline-size: var(--und-size-element-sm, 1.75rem);
      block-size: var(--und-size-element-sm, 1.75rem);
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-element, 0.375rem);
      background: transparent;
      color: var(--und-icon-default, var(--und-fg-default, #1c2024));
      cursor: pointer;
    }

    .handle {
      inline-size: 1.25rem;
      margin-inline-start: calc(-1 * var(--und-space-1, 0.25rem));
      color: var(--und-icon-muted, var(--und-fg-muted, #60646c));
      cursor: grab;
    }

    .handle {
      touch-action: none;
    }

    .row[data-dragging] {
      opacity: 0.4;
    }

    .row[data-drop='before'] {
      box-shadow: inset 0 2px 0 var(--und-accent-solid, #1b1b1b);
    }

    .row[data-drop='after'] {
      box-shadow: inset 0 -2px 0 var(--und-accent-solid, #1b1b1b);
    }

    .drag-ghost {
      position: absolute;
      z-index: 1;
      box-sizing: border-box;
      margin: 0;
      border-radius: var(--und-radius-element, 0.375rem);
      background: var(--und-bg-raised, #fff);
      box-shadow: var(--und-shadow-2, 0 4px 12px #0000002e);
      pointer-events: none;
    }

    @media (prefers-reduced-motion: no-preference) {
      .row {
        transition: box-shadow var(--und-duration-fast, 150ms) ease;
      }
    }

    .handle-space {
      flex: none;
      inline-size: 1rem;
    }

    .row-button:hover {
      background: var(--und-bg-hover, #0000000d);
    }

    .row-button[aria-disabled='true'],
    .handle:disabled {
      color: var(--und-fg-disabled, #8b8d98);
      background: transparent;
      cursor: default;
    }

    .row-button svg,
    .handle svg {
      inline-size: 1rem;
      block-size: 1rem;
    }

    .group-label {
      margin-block-start: var(--und-space-1, 0.25rem);
      padding-block: var(--und-space-1, 0.25rem);
      padding-inline: var(--und-space-3, 0.75rem);
      font-weight: var(--und-font-weight-bold, 600);
    }

    .group-label:first-child {
      margin-block-start: 0;
    }

    .empty {
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      min-block-size: var(--_min);
      margin: 0;
      padding: var(--und-space-4, 1rem);
      text-align: center;
    }

    @container (max-width: 30rem) {
      .panels {
        grid-template-columns: minmax(0, 1fr);
      }

      .panel {
        overflow: visible;
      }

      .divider {
        border-inline-start: 0;
        border-block-start: var(--und-border-width, 1px) solid var(--und-border-subtle, #00000014);
      }

      .panel-header {
        background: var(--und-bg-canvas, var(--und-bg-surface, #fff));
      }

      .panel-body,
      .empty {
        min-block-size: 0;
        max-block-size: none;
        overflow: visible;
      }
    }

    @media (pointer: coarse) {
      .row-button,
      .handle {
        inline-size: var(--und-target-min-coarse, 44px);
        block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .row-button,
      .handle,
      .action {
        forced-color-adjust: none;
        color: ButtonText;
      }

      .row-button[aria-disabled='true'],
      .action[aria-disabled='true'] {
        color: GrayText;
      }
    }
  }
`;
