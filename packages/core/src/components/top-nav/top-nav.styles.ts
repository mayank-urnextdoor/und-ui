/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-top-nav`, `und-top-nav-item` and `und-top-nav-menu`.
 * `@und-ui/css` (`.und-top-nav`) reads the same custom properties; a parity
 * test keeps the two lists in sync.
 */
export const topNavStyles = css`
  @layer und.components {
    :host {
      display: block;
      position: relative;
    }

    :host([hidden]) {
      display: none;
    }

    /* The bar surface: translucent surface color over a blur, like a sticky
       app header. On a pseudo-element so the bar does not become a stacking
       context or a containing block for its menus. */
    :host::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: var(
        --und-top-nav-bg,
        color-mix(in srgb, var(--und-bg-surface, #fff) 80%, transparent)
      );
      backdrop-filter: blur(12px);
      pointer-events: none;
    }

    /* With a start or end region the bar lays out like Astryx TopNav:
       heading, links, then the end content pushed to the far edge. */
    .has-regions {
      position: relative;
      box-sizing: border-box;
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-4, 1rem);
      align-items: center;
      padding: var(--und-top-nav-padding, var(--und-space-2, 0.5rem));
    }

    .region {
      position: relative;
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-space-1, 0.25rem);
      align-items: center;
    }

    .region[hidden] {
      display: none;
    }

    .end {
      justify-content: flex-end;
      margin-inline-start: auto;
    }

    .has-center .start,
    .has-center .end {
      flex: 1 0 auto;
    }

    .has-center .list {
      display: none;
    }

    .center {
      flex: none;
      justify-content: center;
    }

    .list {
      position: relative;
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-top-nav-gap, 0.25rem);
      align-items: center;
      margin: 0;
      padding: 0;
      list-style: none;
    }
  }
`;

/** Shared look of a top-level link or disclosure button. */
const control = css`
  box-sizing: border-box;
  display: inline-flex;
  gap: var(--und-space-2, 0.5rem);
  align-items: center;
  min-block-size: var(--und-top-nav-item-height, var(--und-size-element-md, 2rem));
  min-inline-size: var(--und-target-min, 24px);
  padding-block: 0;
  padding-inline: var(--und-top-nav-item-padding-inline, var(--und-space-3, 0.75rem));
  border: 0;
  border-block-end: 0;
  border-radius: var(--und-top-nav-item-radius, var(--und-radius-element, 0.5rem));
  background: transparent;
  color: var(--und-fg-muted, #4a5059);
  font: inherit;
  font-size: var(--und-text-label-md-size, 0.875rem);
  font-weight: var(--und-top-nav-font-weight, 500);
  line-height: var(--und-text-body-md-lh, 1.4286);
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition:
    background-color var(--und-duration-fast, 120ms) ease,
    color var(--und-duration-fast, 120ms) ease;
`;

const controlStates = css`
  .control:hover {
    background: var(--und-top-nav-hover-bg, var(--und-bg-hover, rgb(0 0 0 / 6%)));
    color: var(--und-fg-default, #1a1d21);
  }

  .control:focus-visible {
    outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
    outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
  }

  @media (pointer: coarse) {
    .control {
      min-block-size: var(--und-target-min-coarse, 44px);
      min-inline-size: var(--und-target-min-coarse, 44px);
    }
  }

  @media (forced-colors: active) {
    .control {
      color: LinkText;
    }

    .control[aria-current] {
      background: Highlight;
      color: HighlightText;
    }

    .control:focus-visible {
      outline-color: Highlight;
    }
  }
`;

export const topNavItemStyles = css`
  @layer und.components {
    :host {
      display: inline-flex;
    }

    :host([hidden]) {
      display: none;
    }

    .control {
      ${control}
    }

    .control[aria-current] {
      background: var(--und-top-nav-selected-bg, var(--und-bg-muted, rgb(0 0 0 / 6%)));
      color: var(--und-fg-default, #1a1d21);
      font-weight: var(--und-top-nav-selected-font-weight, 600);
    }

    ${controlStates}
  }
`;

export const topNavMenuStyles = css`
  @layer und.components {
    :host {
      position: relative;
      display: inline-flex;
    }

    :host([hidden]) {
      display: none;
    }

    .control {
      ${control}
    }

    :host([open]) .control {
      background: var(--und-top-nav-hover-bg, var(--und-bg-hover, rgb(0 0 0 / 6%)));
      color: var(--und-fg-default, #1a1d21);
    }

    .chevron {
      inline-size: 1em;
      block-size: 1em;
      transition: transform var(--und-duration-fast, 120ms) ease;
    }

    :host([open]) .chevron {
      transform: rotate(180deg);
    }

    ${controlStates}

    .panel {
      box-sizing: border-box;
      position: absolute;
      inset-block-start: 100%;
      inset-inline-start: 0;
      z-index: var(--und-z-dropdown, 10);
      min-inline-size: var(--und-top-nav-panel-min-width, 14rem);
      inline-size: max-content;
      max-inline-size: min(24rem, 100vw);
      padding: var(--und-top-nav-panel-padding, var(--und-space-2, 0.5rem));
      border: var(--und-top-nav-panel-border-width, 0) solid var(--und-border-subtle, #d9dbe3);
      border-radius: var(--und-top-nav-panel-radius, var(--und-radius-container, 0.75rem));
      background: var(--und-bg-raised, #fff);
      color: var(--und-fg-default, #1a1d21);
      box-shadow: var(
        --und-top-nav-panel-shadow,
        var(--und-shadow-1, 0 1px 1px #0000001a, 0 2px 8px #0000001a)
      );
    }

    .panel[hidden] {
      display: none;
    }

    .body {
      display: flex;
      flex-direction: column;
      gap: var(--und-space-4, 1rem);
    }

    /* A mega panel (Astryx TopNavMegaMenu) opens under its button, at most
       960px wide and kept inside the viewport (offset and cap set in JS). */
    :host([variant='mega']) .panel {
      inset-inline-start: var(--_mega-offset, 0);
      inline-size: max-content;
      max-inline-size: var(--_mega-max, min(960px, calc(100vw - 1rem)));
      padding: var(--und-top-nav-mega-padding, var(--und-space-3, 0.75rem));
    }

    /* Items and the featured card share one wrapping row: the items take
       twice the featured card's share (basis 300px vs 200px). */
    :host([variant='mega']) .layout {
      display: flex;
      flex-wrap: wrap;
      gap: var(--und-top-nav-mega-gap, 1.5rem);
    }

    :host([variant='mega']) .body {
      display: flex;
      flex: 2 1 300px;
      flex-flow: row wrap;
      gap: var(--und-space-4, 1rem);
      min-inline-size: 0;
    }

    /* und-top-nav-menu-item children form a two-column grid. */
    :host([variant='mega']) .body.items {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--und-space-2, 0.5rem);
    }

    /* Other children are columns of links. */
    :host([variant='mega']) .body:not(.items) ::slotted(*) {
      flex: 1 1 auto;
      min-inline-size: var(--und-top-nav-mega-column-min, 12rem);
    }

    .featured {
      display: none;
    }

    :host([variant='mega']) .featured.has-content {
      display: flex;
      flex: 1 1 var(--und-top-nav-featured-width, 200px);
      flex-direction: column;
      padding: 0;
      border-radius: var(--und-radius-container, 0.75rem);
      overflow: hidden;
    }

    ::slotted(a) {
      display: flex;
      align-items: center;
      min-block-size: var(--und-target-min, 24px);
      padding-block: var(--und-space-2, 0.5rem);
      padding-inline: var(--und-space-3, 0.75rem);
      border-radius: var(--und-top-nav-item-radius, var(--und-radius-element, 0.5rem));
      color: var(--und-fg-default, #1a1d21);
      text-decoration: none;
    }

    ::slotted(a:hover) {
      background: var(--und-top-nav-hover-bg, var(--und-bg-hover, rgb(0 0 0 / 6%)));
    }

    ::slotted(a:focus-visible) {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    ::slotted(a[aria-current]) {
      background: var(--und-top-nav-selected-bg, var(--und-bg-muted, rgb(0 0 0 / 6%)));
      font-weight: var(--und-top-nav-selected-font-weight, 600);
    }

    @media (pointer: coarse) {
      ::slotted(a) {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .chevron {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .panel {
        border-color: CanvasText;
      }

      ::slotted(a) {
        color: LinkText;
      }

      ::slotted(a:focus-visible) {
        outline-color: Highlight;
      }
    }
  }
`;

export const topNavHeadingStyles = css`
  @layer und.components {
    :host {
      display: inline-flex;
    }

    :host([hidden]) {
      display: none;
    }

    .heading {
      display: inline-flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      border-radius: var(--und-radius-element, 0.625rem);
      color: var(--und-fg-default, #000);
      text-decoration: none;
    }

    a.heading:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .title {
      white-space: nowrap;
      font-size: var(--und-type-large-size, 1.0625rem);
      font-weight: var(--und-type-large-weight, 600);
      line-height: var(--und-type-large-leading, 1.4118);
    }

    @media (forced-colors: active) {
      .heading {
        color: CanvasText;
      }
    }
  }
`;

export const topNavMenuItemStyles = css`
  @layer und.components {
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .item {
      box-sizing: border-box;
      display: flex;
      gap: var(--und-space-3, 0.75rem);
      align-items: center;
      padding: var(--und-space-2, 0.5rem);
      border-radius: var(--und-radius-element, 0.625rem);
      color: var(--und-fg-default, #000);
      text-decoration: none;
    }

    .item:hover {
      background: var(--und-top-nav-hover-bg, var(--und-bg-hover, rgb(0 0 0 / 6%)));
    }

    .item:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
    }

    .item[aria-current] {
      background: var(--und-top-nav-selected-bg, var(--und-bg-muted, rgb(0 0 0 / 6%)));
    }

    .tile {
      display: inline-grid;
      flex: none;
      place-items: center;
      inline-size: 2.5rem;
      block-size: 2.5rem;
      border-radius: var(--und-radius-element, 0.625rem);
      background: var(--und-bg-canvas, #f1f1f1);
      color: var(--und-fg-muted, #474747);
    }

    .tile:not(:has(::slotted(*))) {
      display: none;
    }

    .text {
      gap: var(--und-space-1, 0.25rem);
      display: flex;
      flex-direction: column;
      min-inline-size: 0;
    }

    .title {
      font-size: var(--und-text-label-md-size, 0.875rem);
      font-weight: 600;
      line-height: 1.4286;
    }

    .description {
      color: var(--und-fg-muted, #474747);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: 1.6667;
    }

    @media (pointer: coarse) {
      .item {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      .item {
        color: LinkText;
      }
    }
  }
`;

export const topNavFeaturedStyles = css`
  @layer und.components {
    :host {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      /* As Astryx: the image runs to the card's edges and the text sits in a
         16px inset below it. */
      overflow: hidden;
      border-radius: var(--und-radius-container, 0.75rem);
      background: var(--und-bg-muted, #f1f1f1);
    }

    :host([hidden]) {
      display: none;
    }

    .image {
      display: block;
      inline-size: 100%;
      block-size: 140px;
      object-fit: cover;
    }

    .body {
      display: flex;
      flex-direction: column;
      gap: var(--und-space-2, 0.5rem);
      padding: var(--und-space-4, 1rem);
    }

    .title {
      font-size: var(--und-text-label-md-size, 0.875rem);
      font-weight: 600;
    }

    .description {
      color: var(--und-fg-muted, #474747);
      font-size: 0.8125rem;
    }

    .link::after {
      content: ' →';
    }

    .link {
      color: var(--und-fg-default, #000);
      font-size: 0.8125rem;
      font-weight: 600;
      text-decoration: none;
    }

    .link:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: 2px;
    }
  }
`;
