import { css } from 'lit';

/**
 * Shadow styles for `und-outline`. `@und-ui/css` (`.und-outline`) reads the
 * same custom properties; a parity test keeps the two lists in sync and
 * compares computed styles.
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
      margin: 0 0 0.5rem;
      color: var(--und-fg-default, #1a1d21);
      font-size: var(--und-outline-font-size, 0.875rem);
      font-weight: 600;
      line-height: 1.5;
    }

    .list {
      margin: 0;
      padding: 0;
      list-style: none;
      font-size: var(--und-outline-font-size, 0.875rem);
      line-height: 1.5;
    }

    .list .list {
      padding-inline-start: var(--und-outline-indent, 0.75rem);
    }

    .link {
      box-sizing: border-box;
      display: flex;
      align-items: center;
      min-block-size: var(--und-target-min, 24px);
      padding-block: 0.125rem;
      padding-inline: 0.75rem;
      border-inline-start: var(--und-outline-indicator-width, 2px) solid
        var(--und-border-subtle, #d4d6dd);
      color: var(--und-fg-muted, #4a5059);
      text-decoration: none;
    }

    .link:hover {
      color: var(--und-fg-default, #1a1d21);
      text-decoration: underline;
    }

    .link[aria-current='location'] {
      border-inline-start-color: var(
        --und-outline-indicator-color,
        var(--und-accent-solid, #504bf2)
      );
      color: var(--und-fg-default, #1a1d21);
      font-weight: 600;
    }

    .link:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    @media (pointer: coarse) {
      .link {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .link {
        color: LinkText;
        border-inline-start-color: CanvasText;
      }

      .link[aria-current='location'] {
        border-inline-start-color: Highlight;
        color: CanvasText;
      }

      .link:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
