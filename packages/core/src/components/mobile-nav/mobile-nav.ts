import { html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { IdController } from '../../controllers/id.js';
import { isServer } from '../../utils/ssr-safe.js';
import type { UndDrawer } from '../drawer/drawer.js';
import { mobileNavStyles } from './mobile-nav.styles.js';

export type MobileNavPlacement = 'start' | 'end';

export interface MobileNavOpenChangeDetail {
  open: boolean;
  reason: string;
}

/**
 * A hamburger button that opens the site navigation in an off-canvas panel.
 * The panel is an `und-drawer` (a modal `<dialog>`), so focus moves into it,
 * Tab stays inside, Escape or the close button closes it and focus returns to
 * the toggle. Choosing a link inside the panel (or the URL changing) closes
 * it. Put a `<nav aria-label>` (or `und-side-nav`) in the default slot.
 *
 * Show the toggle only on narrow screens by hiding the element above your
 * breakpoint in your own CSS.
 *
 * @summary A menu button with an off-canvas navigation panel.
 * @tag und-mobile-nav
 *
 * @slot - The navigation shown in the panel.
 * @slot toggle - Replaces the hamburger icon inside the toggle button.
 *
 * @csspart toggle - The toggle button.
 * @csspart drawer - The `und-drawer` panel.
 *
 * @cssprop [--und-mobile-nav-toggle-padding] - Padding of the toggle button.
 * @cssprop [--und-mobile-nav-toggle-radius] - Corner radius of the toggle button.
 * @cssprop [--und-mobile-nav-toggle-hover-bg] - Toggle background on hover.
 * @cssprop [--und-mobile-nav-toggle-pressed-bg] - Toggle background while pressed.
 * @cssprop [--und-drawer-size] - Inline size of the panel (default 320px, at most 85% of the viewport).
 *
 * @cssstate open - The panel is open.
 *
 * @fires {CustomEvent<MobileNavOpenChangeDetail>} und-open-change - The panel opened or closed. The toggle and navigation fire it from this element (cancelable); Escape and the close button fire it from the inner drawer.
 */
export class UndMobileNav extends UndElement {
  static override tagName = 'und-mobile-nav';
  static override styles = mobileNavStyles;

  static override properties = {
    open: { type: Boolean, reflect: true },
    label: {},
    toggleLabel: { attribute: 'toggle-label' },
    closeLabel: { attribute: 'close-label' },
    placement: { reflect: true },
  };

  /**
   * Whether the panel is open.
   * @attr open
   */
  declare open: boolean;

  /**
   * The panel title.
   * @attr label
   */
  declare label: string;

  /**
   * Accessible name of the toggle button (localise it).
   * @attr toggle-label
   */
  declare toggleLabel: string;

  /**
   * Accessible name of the panel's close button.
   * @attr close-label
   */
  declare closeLabel: string;

  /**
   * The edge the panel slides from; follows the text direction. Defaults to
   * `end` (the side of the toggle in a top bar, as Astryx).
   * @attr placement
   */
  declare placement: MobileNavPlacement;

  readonly #ids = new IdController(this, 'und-mobile-nav');

  constructor() {
    super();
    this.open = false;
    this.label = 'Menu';
    this.toggleLabel = 'Open menu';
    this.closeLabel = 'Close menu';
    this.placement = 'end';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.addEventListener('click', this.#onClick);
    window.addEventListener('popstate', this.#onLocation);
    window.addEventListener('hashchange', this.#onLocation);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('click', this.#onClick);
    window.removeEventListener('popstate', this.#onLocation);
    window.removeEventListener('hashchange', this.#onLocation);
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('open')) this.setCustomState('open', this.open);
  }

  #request(open: boolean, reason: string): void {
    if (open === this.open) return;
    const allowed = this.emit<MobileNavOpenChangeDetail>(
      'und-open-change',
      { open, reason },
      { cancelable: true },
    );
    if (allowed) this.open = open;
  }

  #onLocation = (): void => {
    if (this.open) this.open = false;
  };

  /** A link chosen inside the panel navigates, so the panel closes. */
  #onClick = (event: MouseEvent): void => {
    if (!this.open) return;
    const link = event.composedPath().find((n) => n instanceof HTMLAnchorElement) as
      HTMLAnchorElement | undefined;
    if (!link || !link.hasAttribute('href') || !this.contains(link)) return;
    if (link.target && link.target !== '_self') return;
    this.#request(false, 'navigation');
  };

  /** The inner drawer closed by itself (Escape, close button, backdrop): mirror its state. */
  #onDrawerChange = (event: Event): void => {
    const drawer = event.currentTarget as UndDrawer;
    queueMicrotask(() => {
      this.open = drawer.open;
    });
  };

  protected override render(): TemplateResult {
    const drawerId = this.#ids.part('panel');
    return html`<button
        part="toggle"
        class="toggle"
        type="button"
        aria-label=${this.toggleLabel}
        aria-expanded=${String(this.open)}
        aria-controls=${drawerId}
        aria-haspopup="dialog"
        @click=${() => this.#request(!this.open, 'toggle')}
      >
        <slot name="toggle">
          <svg
            class="icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </slot>
      </button>
      <und-drawer
        part="drawer"
        id=${drawerId}
        size="sm"
        label=${this.label}
        close-label=${this.closeLabel}
        placement=${this.placement}
        .open=${this.open}
        @und-open-change=${this.#onDrawerChange}
        ><slot></slot
      ></und-drawer>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-mobile-nav': UndMobileNav;
  }
}
