/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-outline`. `@und-ui/css` (`.und-outline`) reads the
 * same custom properties; a parity test keeps the two lists in sync and
 * compares computed styles.
 *
 * Astryx look: a thin track runs beside the whole list, the current entry
 * gets a dark bar on that track, entries are 8 px rounded rows with a muted
 * hover fill, and deeper levels indent inside the row.
 */
export const outlineStyles = css`
  @layer und.components {
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .title {
      margin: 0 0 var(--und-space-2, 0.5rem);
      color: var(--und-fg-default, #0a1317);
      font-size: var(--und-outline-font-size, 0.875rem);
      font-weight: var(--und-font-weight-semibold, 600);
      line-height: 1.4286;
    }

    .list {
      display: flex;
      flex-direction: column;
      gap: 0.125rem;
      margin: 0;
      padding: 0;
      list-style: none;
      font-size: var(--und-outline-font-size, 0.875rem);
      line-height: 1.4286;
    }

    /* The track: one line beside every entry, 2 px from the rows. */
    nav > .list {
      padding-inline-start: 0.125rem;
      border-inline-start: var(--und-outline-indicator-width, 2px) solid
        var(--und-border-subtle, #05365919);
    }

    .list .list {
      margin-block-start: 0.125rem;
    }

    .link {
      position: relative;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      min-block-size: var(--und-target-min, 24px);
      padding-block: var(--und-space-2, 0.5rem);
      padding-inline: var(--und-space-3, 0.75rem) var(--und-space-2, 0.5rem);
      border-radius: var(--und-radius-lg, 8px);
      color: var(--und-fg-muted, #445564);
      font-weight: var(--und-font-weight-regular, 400);
      text-decoration: none;
      transition:
        background-color var(--und-duration-fast, 175ms)
          var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1)),
        color var(--und-duration-fast, 175ms)
          var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
    }

    :host([density='compact']) .link {
      padding-block: var(--und-space-1, 0.25rem);
    }

    @media (hover: hover) {
      .link:hover {
        background-color: var(--und-bg-muted, #0536590c);
        color: var(--und-fg-default, #0a1317);
      }
    }

    .link[aria-current='location'] {
      color: var(--und-fg-default, #0a1317);
      font-weight: var(--und-font-weight-semibold, 600);
    }

    /* The current entry's bar sits on the track. */
    .link[aria-current='location']::before {
      position: absolute;
      inset-block: 0;
      inset-inline-start: calc(-0.125rem - var(--und-outline-indicator-width, 2px));
      inline-size: var(--und-outline-indicator-width, 2px);
      border-radius: var(--und-radius-full, 9999px);
      background-color: var(--und-outline-indicator-color, var(--und-fg-default, #0a1317));
      content: '';
    }

    .link:focus-visible {
      outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #0064e0);
      outline-offset: calc(-1 * var(--und-focus-width, 2px));
    }

    @media (prefers-reduced-motion: reduce) {
      .link {
        transition: none;
      }
    }

    @media (pointer: coarse) {
      .link {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      nav > .list {
        border-inline-start-color: CanvasText;
      }

      .link {
        color: LinkText;
      }

      .link[aria-current='location'] {
        color: CanvasText;
      }

      .link[aria-current='location']::before {
        forced-color-adjust: none;
        background-color: Highlight;
      }

      .link:focus-visible {
        outline-color: Highlight;
      }
    }

    /* Deeper levels indent inside the row (Astryx: 12, 28, 44, 48 px). */
    .list .list .link {
      padding-inline-start: calc(var(--und-space-3, 0.75rem) + var(--und-outline-indent, 1rem));
    }

    .list .list .list .link {
      padding-inline-start: calc(var(--und-space-3, 0.75rem) + 2 * var(--und-outline-indent, 1rem));
    }

    .list .list .list .list .link {
      padding-inline-start: calc(var(--und-space-4, 1rem) + 2 * var(--und-outline-indent, 1rem));
    }
  }
`;
