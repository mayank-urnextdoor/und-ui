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
      font-size: var(--und-breadcrumb-font-size, 0.875rem);
      line-height: var(--und-text-body-md-lh, 1.4286);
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
      color: var(--und-fg-default, #1a1d21);
      font-weight: var(--und-breadcrumb-current-font-weight, 600);
      padding-block: var(--und-space-1, 0.25rem);
    }

    .separator {
      display: inline-flex;
      color: var(--und-fg-muted, #4a5059);
    }

    .separator svg {
      inline-size: 1em;
      block-size: 1em;
    }

    :host(:dir(rtl)) .separator svg {
      transform: scaleX(-1);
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
