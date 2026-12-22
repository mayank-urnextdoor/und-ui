/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { IdController } from '../../controllers/id.js';
import { isServer } from '../../utils/ssr-safe.js';

export type PanelRole = 'navigation' | 'complementary';

/**
 * The page frame: a banner (`header` slot), a side panel (`panel` slot), the
 * main content (default slot) and a footer (`footer` slot), with a skip link
 * as the first tab stop. On narrow containers the panel collapses behind a
 * toggle button and the layout becomes one column (it reflows at 320 px).
 *
 * The shell renders the landmarks itself (`banner`, `navigation` or
 * `complementary`, `main`, `contentinfo`), so slot plain content and do not
 * add your own `<header>`, `<nav>`, `<main>` or `<footer>` around it: that
 * would duplicate the landmarks. An empty slot renders no landmark.
 *
 * @summary An app frame with header, side panel, main and footer landmarks.
 * @tag und-app-shell
 *
 * @fires {CustomEvent<{open: boolean}>} und-panel-toggle - The panel was opened or closed on a narrow layout.
 *
 * @slot - The main content.
 * @slot banner - A page-wide notice above the header (an `und-banner`).
 * @slot header - Content of the banner.
 * @slot panel - Content of the side panel (navigation links, filters).
 * @slot footer - Content of the footer.
 *
 * @csspart skip-link - The skip link.
 * @csspart header - The banner.
 * @csspart toggle - The button that opens and closes the panel on narrow layouts.
 * @csspart panel - The side panel.
 * @csspart main - The main landmark.
 * @csspart footer - The footer.
 *
 * @cssprop [--und-app-shell-panel-size] - Panel width on wide layouts.
 * @cssprop [--und-app-shell-min-size] - Minimum block size of the shell.
 * @cssprop [--und-app-shell-toggle-radius] - Corner radius of the navigation toggle.
 */
export class UndAppShell extends UndElement {
  static override tagName = 'und-app-shell';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    open: { type: Boolean, reflect: true },
    variant: { reflect: true },
    panelRole: { reflect: true, attribute: 'panel-role' },
    panelLabel: { attribute: 'panel-label' },
    skipLabel: { attribute: 'skip-label' },
    toggleLabel: { attribute: 'toggle-label' },
    _hasHeader: { state: true, attribute: false },
    _hasPanel: { state: true, attribute: false },
    _hasFooter: { state: true, attribute: false },
    _hasBanner: { state: true, attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
        container-type: inline-size;
        min-block-size: var(--und-app-shell-min-size, 100dvh);
        background-color: var(--und-bg-canvas, #fff);
        color: var(--und-fg-default, #23252c);
      }

      :host([hidden]) {
        display: none;
      }

      .shell {
        display: grid;
        grid-template:
          'banner' auto
          'header' auto
          'panel' auto
          'main' minmax(0, 1fr)
          'footer' auto / minmax(0, 1fr);
        min-block-size: inherit;
      }

      .skip {
        position: absolute;
        z-index: var(--und-z-banner, 1200);
        inset-block-start: var(--und-space-2, 0.5rem);
        inset-inline-start: var(--und-space-2, 0.5rem);
        padding: var(--und-space-2, 0.5rem) var(--und-space-4, 1rem);
        border-radius: var(--und-shape-control, 0.5rem);
        background-color: var(--und-bg-surface, #fff);
        color: var(--und-accent-fg, #3f3ac0);
        font-size: var(--und-text-body-md-size, 1rem);
        font-weight: 600;
        text-decoration: none;
        transform: translateY(-200%);
      }

      .skip:focus {
        transform: none;
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: var(--und-focus-ring-offset, 2px);
      }

      .banner {
        grid-area: banner;
        min-inline-size: 0;
      }

      .banner:not(.has-banner) {
        display: none;
      }

      .header {
        grid-area: header;
        display: flex;
        gap: var(--und-gap-inline-md, 0.75rem);
        align-items: center;
        padding: var(--und-space-2, 0.5rem) var(--und-space-4, 1rem);
        border-block-end: var(--und-border-width-thin, 1px) solid var(--und-border-subtle, #d6d8dd);
      }

      .header:not(.has-header, .has-panel) {
        display: none;
      }

      .header-content {
        flex: 1 1 auto;
        min-inline-size: 0;
      }

      .toggle {
        flex: none;
        min-block-size: var(--und-space-10, 2.5rem);
        padding-inline: var(--und-space-3, 0.75rem);
        border: 0;
        border-radius: var(--und-app-shell-toggle-radius, var(--und-radius-element, 0.5rem));
        background: transparent;
        color: inherit;
        font: inherit;
        cursor: pointer;
      }

      .toggle:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: var(--und-focus-ring-offset, 2px);
      }

      .panel {
        grid-area: panel;
        display: none;
        padding: var(--und-space-4, 1rem);
        border-block-end: var(--und-border-width-thin, 1px) solid var(--und-border-subtle, #d6d8dd);
        background-color: var(--und-bg-subtle, #f9f9fb);
        overflow: auto;
      }

      .panel.is-open {
        display: block;
      }

      .main {
        grid-area: main;
        min-inline-size: 0;
        padding: var(--und-space-4, 1rem);
      }

      .footer {
        grid-area: footer;
        padding: var(--und-space-4, 1rem);
        border-block-start: var(--und-border-width-thin, 1px) solid
          var(--und-border-subtle, #d6d8dd);
      }

      .footer:not(.has-footer) {
        display: none;
      }

      /* Wide: the panel becomes a permanent column. 48em is the md breakpoint (media and container queries cannot read tokens). */
      @container (min-inline-size: 48em) {
        .shell.with-panel {
          grid-template:
            'banner banner' auto
            'header header' auto
            'panel main' minmax(0, 1fr)
            'footer footer' auto / var(--und-app-shell-panel-size, 16rem) minmax(0, 1fr);
        }

        .toggle {
          display: none;
        }

        .header:not(.has-header) {
          display: none;
        }

        .shell.with-panel .panel {
          display: block;
          border-block-end: 0;
          border-inline-end: var(--und-border-width-thin, 1px) solid
            var(--und-border-subtle, #d6d8dd);
        }
      }

      /* Elevated: the panel sits on the page wash without a divider and the
         main area is a raised surface; with a header bar above a panel column
         the surface rounds its leading corner. */
      :host([variant='elevated']) .panel {
        padding: 0;
        border-color: transparent;
        background-color: transparent;
      }

      :host([variant='elevated']) .main {
        padding: var(--und-space-6, 1.5rem);
        background-color: var(--und-bg-surface, #fff);
      }

      :host([variant='elevated']) .header {
        padding: 0;
        border-block-end: 0;
      }

      :host([variant='elevated']) ::slotted(und-top-nav) {
        --und-top-nav-bg: transparent;
      }

      @container (min-inline-size: 48em) {
        /* The column takes a side nav's own width; the nav brings its padding. */
        :host([variant='elevated']) .shell.with-panel {
          grid-template-columns:
            var(--und-app-shell-panel-size, var(--und-side-nav-width, 16.25rem))
            minmax(0, 1fr);
        }

        :host([variant='elevated']) .with-panel > .header.has-header ~ .main {
          border-start-start-radius: var(--und-radius-page, 1.75rem);
        }
      }

      @media (forced-colors: active) {
        .toggle:focus-visible,
        .skip:focus {
          outline-color: Highlight;
        }
      }
    }
  `;

  /**
   * Whether the side panel is open on a narrow layout. Wide layouts always show it.
   * @attr open
   */
  declare open: boolean;

  /**
   * Surface treatment: unset keeps the divided panel; `elevated` puts the panel
   * on the page wash and raises the main area as a surface (rounded at its
   * leading corner under a header bar on wide layouts).
   * @attr variant
   */
  declare variant: 'elevated' | undefined;

  /**
   * Role of the side panel: `navigation` (default) or `complementary`.
   * @attr panel-role
   */
  declare panelRole: PanelRole;

  /**
   * Accessible name of the side panel landmark.
   * @attr panel-label
   */
  declare panelLabel: string;

  /**
   * Text of the skip link.
   * @attr skip-label
   */
  declare skipLabel: string;

  /**
   * Text of the button that opens the panel on narrow layouts.
   * @attr toggle-label
   */
  declare toggleLabel: string;

  declare _hasHeader: boolean;
  declare _hasPanel: boolean;
  declare _hasFooter: boolean;

  /** @internal */
  declare _hasBanner: boolean;

  readonly #ids = new IdController(this, 'und-app-shell');

  constructor() {
    super();
    this.open = false;
    this.panelRole = 'navigation';
    this.panelLabel = 'Side panel';
    this.skipLabel = 'Skip to main content';
    this.toggleLabel = 'Menu';
    this._hasHeader = false;
    this._hasPanel = false;
    this._hasFooter = false;
    this._hasBanner = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this._hasHeader = this.#has('header');
    this._hasPanel = this.#has('panel');
    this._hasFooter = this.#has('footer');
    this._hasBanner = this.#has('banner');
  }

  #has(slot: string): boolean {
    return this.querySelector(`:scope > [slot="${slot}"]`) !== null;
  }

  #onSlot = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    const filled = slot.assignedNodes({ flatten: true }).some((node) => {
      return node.nodeType === Node.ELEMENT_NODE || (node.textContent ?? '').trim() !== '';
    });
    if (slot.name === 'header') this._hasHeader = filled;
    else if (slot.name === 'panel') this._hasPanel = filled;
    else if (slot.name === 'footer') this._hasFooter = filled;
    else if (slot.name === 'banner') this._hasBanner = filled;
  };

  #skip = (event: Event): void => {
    // A fragment link cannot reach into a shadow root, so the href is a bare "#" and we move focus ourselves.
    event.preventDefault();
    this.renderRoot.querySelector<HTMLElement>('.main')?.focus();
  };

  #toggle = (): void => {
    this.#setOpen(!this.open);
  };

  #setOpen(open: boolean): void {
    if (this.open === open) return;
    this.open = open;
    this.emit('und-panel-toggle', { open });
  }

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || !this.open) return;
    const toggle = this.renderRoot.querySelector<HTMLElement>('.toggle');
    // On a wide layout the toggle is hidden and the panel is permanent: nothing to close.
    if (!toggle || getComputedStyle(toggle).display === 'none') return;
    this.#setOpen(false);
    toggle.focus();
  };

  protected override render(): TemplateResult {
    const panelId = this.#ids.part('panel');
    const hasPanel = this._hasPanel;
    return html`<div class="shell ${hasPanel ? 'with-panel' : ''}" @keydown=${this.#onKeydown}>
      <a part="skip-link" class="skip" href="#" @click=${this.#skip}>${this.skipLabel}</a>
      <div part="banner" class="banner ${this._hasBanner ? 'has-banner' : ''}">
        <slot name="banner" @slotchange=${this.#onSlot}></slot>
      </div>
      <header
        part="header"
        class="header ${this._hasHeader ? 'has-header' : ''} ${hasPanel ? 'has-panel' : ''}"
      >
        ${
          hasPanel
            ? html`<button
                part="toggle"
                class="toggle"
                type="button"
                aria-expanded=${this.open ? 'true' : 'false'}
                aria-controls=${panelId}
                @click=${this.#toggle}
              >
                ${this.toggleLabel}
              </button>`
            : nothing
        }
        <div class="header-content"><slot name="header" @slotchange=${this.#onSlot}></slot></div>
      </header>
      <div
        part="panel"
        class="panel ${this.open ? 'is-open' : ''}"
        id=${panelId}
        role=${this.panelRole === 'complementary' ? 'complementary' : 'navigation'}
        aria-label=${this.panelLabel}
      >
        <slot name="panel" @slotchange=${this.#onSlot}></slot>
      </div>
      <main part="main" class="main" id="main" tabindex="-1"><slot></slot></main>
      <footer part="footer" class="footer ${this._hasFooter ? 'has-footer' : ''}">
        <slot name="footer" @slotchange=${this.#onSlot}></slot>
      </footer>
    </div>`;
  }
}
