/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-breadcrumb` and `und-breadcrumb-item`. `@und-ui/css`
 * (`.und-breadcrumb`) reads the same custom properties; a parity test keeps
 * the two lists in sync.
 */
export const breadcrumbStyles = css`
  @layer und.components {
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .list {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-breadcrumb-gap, 0.25rem);
      align-items: center;
      margin: 0;
      padding: 0;
      list-style: none;
      color: var(--und-fg-muted, #4a5059);
      font-size: var(--und-breadcrumb-font-size, var(--und-text-body-md-size, 0.875rem));
      line-height: var(--und-text-body-md-lh, 1.4286);
    }

    :host([variant='supporting']) .list {
      font-size: var(--und-breadcrumb-font-size, var(--und-text-body-sm-size, 0.75rem));
      line-height: var(--und-text-body-sm-lh, 1.3333);
      --_bc-current: var(--und-fg-muted, #4a5059);
    }
  }
`;

export const breadcrumbItemStyles = css`
  @layer und.components {
    :host {
      display: inline-flex;
      gap: var(--und-breadcrumb-gap, 0.25rem);
      align-items: center;
    }

    :host([hidden]) {
      display: none;
    }

    .link {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      min-block-size: var(--und-target-min, 24px);
      padding-block: var(--und-space-1, 0.25rem);
      border-radius: var(--und-breadcrumb-link-radius, var(--und-radius-sm, 0.25rem));
      color: var(--und-fg-muted, #4a5059);
      text-decoration: none;
      text-underline-offset: 0.2em;
    }

    .link:hover {
      text-decoration: underline;
    }

    .link:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .current {
      display: inline-flex;
      align-items: center;
      color: var(--_bc-current, var(--und-fg-default, #1a1d21));
      font-weight: var(--und-breadcrumb-current-font-weight, 600);
      padding-block: var(--und-space-1, 0.25rem);
    }

    .separator {
      display: inline-flex;
      align-items: center;
      padding-block: var(--und-space-1, 0.25rem);
      color: var(--und-fg-muted, #4a5059);
      user-select: none;
    }

    :host(:dir(rtl)) .separator {
      transform: scaleX(-1);
    }

    .plain,
    .current,
    .link {
      gap: var(--und-space-1, 0.25rem);
    }

    .plain {
      display: inline-flex;
      align-items: center;
      padding-block: var(--und-space-1, 0.25rem);
    }

    button.link {
      border: 0;
      background: none;
      margin: 0;
      padding-inline: 0;
      font: inherit;
      cursor: pointer;
    }

    .caret {
      inline-size: 1em;
      block-size: 1em;
      flex: none;
    }

    /* Until und-menu loads (on first use): its box, with the items hidden. */
    und-menu:not(:defined) {
      display: inline-block;
    }

    und-menu:not(:defined) > :not([slot='trigger']) {
      display: none;
    }

    ::slotted([slot='start']) {
      display: inline-flex;
      flex: none;
    }

    @media (pointer: coarse) {
      .link {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .link {
        color: LinkText;
      }

      .link:focus-visible {
        outline-color: Highlight;
      }

      .current,
      .separator {
        color: CanvasText;
      }
    }
  }
`;
