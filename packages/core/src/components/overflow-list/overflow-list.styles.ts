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
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      border-radius: var(--und-overflow-list-trigger-radius, 0.375rem);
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
      background: var(--und-bg-subtle, #f3f4f7);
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
      gap: 0.25rem;
      align-items: stretch;
      min-inline-size: var(--und-overflow-list-panel-min-width, 10rem);
      max-inline-size: calc(100vw - 1rem);
      margin-block-start: 0.25rem;
      padding: var(--und-overflow-list-panel-padding, 0.5rem);
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #d9dbe3);
      border-radius: var(--und-overflow-list-panel-radius, var(--und-shape-popover, 0.5rem));
      background: var(--und-bg-raised, #fff);
      color: var(--und-fg-default, #1a1d21);
      box-shadow: var(--und-shadow-2, 0 2px 4px #13151f0f, 0 4px 12px #13151f1a);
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
