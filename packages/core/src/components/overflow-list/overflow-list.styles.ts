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
      flex: 0 1 auto;
      gap: var(--und-overflow-list-gap, 0.5rem);
      align-items: center;
      min-inline-size: 0;
      overflow: hidden;
    }

    /* max-rows > 1: items wrap and the button follows the last visible one. */
    .list.wrap {
      flex-wrap: wrap;
      overflow: visible;
    }

    ::slotted(*) {
      flex: none;
    }

    :host([collapse-from='start']) .more {
      order: -1;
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
      align-items: center;
      gap: var(--und-space-2, 0.5rem);
      min-block-size: var(--und-size-element-sm, 1.75rem);
      min-inline-size: var(--und-target-min, 24px);
      padding-block: 0;
      padding-inline: var(--und-overflow-list-trigger-padding-inline, 0.75rem);
      border: 0;
      border-radius: var(
        --und-overflow-list-trigger-radius,
        var(--und-radius-element, var(--und-shape-control, 0.5rem))
      );
      background: transparent;
      color: var(--und-fg-default, #1a1d21);
      font: inherit;
      font-size: var(--und-text-body-sm-size, 0.875rem);
      font-weight: var(--und-font-weight-medium, 500);
      line-height: 1.4286;
      white-space: nowrap;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .trigger:hover,
    .trigger[aria-expanded='true'] {
      background: var(--und-overflow-list-hover-bg, var(--und-bg-hover, rgb(0 0 0 / 6%)));
    }

    .chevron {
      flex: none;
      inline-size: 1rem;
      block-size: 1rem;
      fill: none;
      stroke: currentcolor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    /* indicator="count": a neutral "+N" chip, like a tag. */
    :host([indicator='count']) .trigger {
      min-block-size: var(--und-space-5, 1.25rem);
      padding-inline: var(--und-space-2, 0.5rem);
      border-radius: var(--und-radius-full, 9999px);
      background: var(--und-badge-neutral-bg, var(--und-tone-gray-bg, #e2e2e2));
      color: var(--und-tone-gray-fg, #1b1b1b);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: 1.6667;
    }

    :host([indicator='count']) .trigger:hover,
    :host([indicator='count']) .trigger[aria-expanded='true'] {
      background: color-mix(
        in srgb,
        var(--und-badge-neutral-bg, var(--und-tone-gray-bg, #e2e2e2)),
        currentcolor 8%
      );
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
