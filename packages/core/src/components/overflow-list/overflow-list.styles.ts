/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/** Shadow styles for `und-overflow-list`. */
export const overflowListStyles = css`
  @layer und.components {
    :host {
      display: flex;
      gap: var(--und-overflow-list-gap, 0.5rem);
      align-items: center;
      min-inline-size: 0;
    }

    :host([hidden]) {
      display: none;
    }

    .list {
      display: flex;
      flex: 1 1 auto;
      gap: var(--und-overflow-list-gap, 0.5rem);
      align-items: center;
      min-inline-size: 0;
      overflow: hidden;
    }

    ::slotted(*) {
      flex: none;
    }

    .more {
      position: relative;
      flex: none;
    }

    .more[hidden] {
      display: none;
    }

    .trigger {
      box-sizing: border-box;
      display: inline-flex;
      gap: 0.25em;
      align-items: center;
      min-block-size: var(--und-target-min, 24px);
      min-inline-size: var(--und-target-min, 24px);
      padding-block: 0;
      padding-inline: var(--und-overflow-list-trigger-padding-inline, 0.75rem);
      border: 0;
      border-radius: var(--und-overflow-list-trigger-radius, var(--und-radius-element, 0.5rem));
      background: transparent;
      color: var(--und-fg-default, #1a1d21);
      font: inherit;
      line-height: 1.5;
      white-space: nowrap;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .trigger:hover,
    .trigger[aria-expanded='true'] {
      background: var(--und-overflow-list-hover-bg, var(--und-bg-hover, rgb(0 0 0 / 6%)));
    }

    .trigger:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .panel {
      box-sizing: border-box;
      position: absolute;
      inset-block-start: 100%;
      inset-inline-end: 0;
      z-index: var(--und-z-dropdown, 10);
      display: flex;
      flex-direction: column;
      gap: var(--und-space-0-5, 0.125rem);
      align-items: stretch;
      min-inline-size: var(--und-overflow-list-panel-min-width, 10rem);
      max-inline-size: calc(100vw - 1rem);
      margin-block-start: 0.25rem;
      padding: var(--und-overflow-list-panel-padding, var(--und-space-1, 0.25rem));
      border: var(--und-overflow-list-panel-border-width, 0) solid var(--und-border-subtle, #d9dbe3);
      border-radius: var(--und-overflow-list-panel-radius, var(--und-radius-container, 0.75rem));
      background: var(--und-bg-raised, #fff);
      color: var(--und-fg-default, #1a1d21);
      box-shadow: var(
        --und-overflow-list-panel-shadow,
        var(--und-shadow-1, 0 1px 1px #0000001a, 0 2px 8px #0000001a)
      );
    }

    .panel[hidden] {
      display: none;
    }

    @media (pointer: coarse) {
      .trigger {
        min-block-size: var(--und-target-min-coarse, 44px);
        min-inline-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .trigger,
      .panel {
        border-color: CanvasText;
      }

      .trigger:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
