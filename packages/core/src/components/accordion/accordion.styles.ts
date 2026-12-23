/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/** Shadow styles for `und-accordion` (the host only; items are light DOM). */
export const accordionStyles = css`
  @layer und.components {
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    :host([variant='card']) {
      display: flex;
      flex-direction: column;
      gap: var(--und-space-2, 0.5rem);
    }
  }
`;

/**
 * Light-DOM styles for the native `<details>` and `<summary>` children,
 * adopted into the containing tree. `@und-ui/css` (`.und-accordion`) carries
 * the same declarations; a parity test keeps the custom property lists in
 * sync and compares computed styles.
 */
export const accordionLightStyles = css`
  @layer und.components {
    :where(und-accordion) > details {
      color: var(--und-fg-default, #000);
    }

    :where(und-accordion) > details + details {
      border-block-start: var(--und-border-width, 1px) solid var(--und-border-subtle, #00000014);
    }

    /* The header text sits on a line box taller than the chevron; negative
       margins trim it to the chevron's height, trimming the label the same way. */
    :where(und-accordion) > details > summary {
      --_size: var(--und-accordion-font-size, var(--und-type-large-size, 1.0625rem));
      /* The chevron keeps the large type size whatever the header size. */
      --_chev: var(--und-type-large-size, 1.0625rem);
      --_trim: calc(
        (
            var(--_chev) - var(--_size) *
              var(--und-accordion-line-height, var(--und-type-large-leading, 1.4118))
          ) /
          2
      );

      box-sizing: border-box;
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      justify-content: space-between;
      min-block-size: var(--und-accordion-trigger-height, 0);
      margin-block: var(--_trim);
      padding-block: 0;
      padding-inline: 0;
      font-size: var(--_size);
      font-weight: var(--und-accordion-font-weight, var(--und-type-large-weight, 600));
      line-height: var(--und-accordion-line-height, var(--und-type-large-leading, 1.4118));
      list-style: none;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    :where(und-accordion) > details[open] > summary {
      margin-block-end: calc(var(--und-space-1, 0.25rem) + var(--_trim));
    }

    :where(und-accordion) > details > summary + * {
      margin-block-start: 0;
    }

    :where(und-accordion) > details > :last-child:not(summary) {
      margin-block-end: 0;
    }

    :where(und-accordion) > details > summary::-webkit-details-marker {
      display: none;
    }

    /* A chevron drawn at the icon's size (1em box, 2/24 stroke). */
    :where(und-accordion) > details > summary::after {
      box-sizing: border-box;
      flex: none;
      inline-size: calc(var(--_chev) * 0.36);
      block-size: calc(var(--_chev) * 0.36);
      margin-inline: calc(var(--_chev) * 0.32);
      border-block-end: calc(var(--_chev) / 12) solid var(--und-icon-muted, #6a6a6a);
      border-inline-end: calc(var(--_chev) / 12) solid var(--und-icon-muted, #6a6a6a);
      content: '';
      transform: translateY(-25%) rotate(45deg);
      transition: transform var(--und-duration-fast, 125ms)
        var(--und-ease-standard, cubic-bezier(0.24, 1, 0.4, 1));
    }

    :where(und-accordion) > details > summary:dir(rtl)::after {
      transform: translateY(-25%) rotate(-45deg);
    }

    :where(und-accordion) > details[open] > summary::after {
      transform: translateY(25%) rotate(225deg);
    }

    :where(und-accordion) > details[open] > summary:dir(rtl)::after {
      transform: translateY(25%) rotate(-225deg);
    }

    :where(und-accordion) > details > summary:hover {
      color: var(--und-fg-default, #000);
    }

    :where(und-accordion) > details > summary:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1b1b1b);
      outline-offset: var(--und-focus-ring-offset, 3px);
    }

    /* Accordion only (und-collapsible leaves these out). */

    /* Divided rows (the default accordion): balanced padding around headers. */
    :where(und-accordion:not([variant='card'])) > details > summary {
      padding-block: var(--und-space-2, 0.5rem);
    }

    :where(und-accordion[density='compact']:not([variant='card'])) > details > summary {
      padding-block: var(--und-space-1, 0.25rem);
    }

    :where(und-accordion[density='spacious']:not([variant='card'])) > details > summary {
      padding-block: var(--und-space-3, 0.75rem);
    }

    :where(und-accordion:not([variant='card'])) > details[open] {
      padding-block-end: var(--und-accordion-panel-padding, var(--und-space-2, 0.5rem));
    }

    :where(und-accordion[density='compact']:not([variant='card'])) > details[open] {
      padding-block-end: var(--und-accordion-panel-padding, var(--und-space-1, 0.25rem));
    }

    :where(und-accordion[density='spacious']:not([variant='card'])) > details[open] {
      padding-block-end: var(--und-accordion-panel-padding, var(--und-space-3, 0.75rem));
    }

    /* Cards: every item is its own card, 8px apart. */
    :where(und-accordion[variant='card']) > details {
      padding: calc(var(--und-space-3, 0.75rem) - var(--und-border-width, 1px));
      border: var(--und-border-width, 1px) solid var(--und-border-subtle, #00000014);
      border-radius: var(--und-radius-container, 12px);
      background-color: var(--und-bg-surface, #fff);
    }

    /* End accordion only. */

    @media (prefers-reduced-motion: reduce) {
      :where(und-accordion) > details > summary::after {
        transition: none;
      }
    }

    @media (pointer: coarse) {
      :where(und-accordion) > details > summary {
        min-block-size: max(
          var(--und-accordion-trigger-height, 0px),
          var(--und-target-min-coarse, 44px)
        );
      }
    }

    @media (forced-colors: active) {
      :where(und-accordion) > details {
        border-color: CanvasText;
      }

      :where(und-accordion) > details > summary {
        color: ButtonText;
      }

      :where(und-accordion) > details > summary::after {
        border-color: ButtonText;
      }

      :where(und-accordion) > details > summary:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
