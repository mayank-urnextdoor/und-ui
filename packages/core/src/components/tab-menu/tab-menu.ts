import { html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { tabMenuStyles } from './tab-menu.styles.js';

export type TabMenuOrientation = 'horizontal' | 'vertical';

/**
 * Tab-styled navigation between pages: a `<nav>` landmark named by `label`
 * around plain links. The link for the page being shown carries
 * `aria-current="page"`. It is deliberately not ARIA tabs: every link is in
 * the tab order, Enter follows it and the browser loads a new page (or the
 * router swaps the view).
 *
 * Use `und-tab-menu` when each entry is its own URL (account Profile,
 * Billing, Team pages). Use `und-tabs` when the entries switch panels on the
 * same page without navigating.
 *
 * Slot plain `<a href>` elements. Set `aria-current="page"` on the active one
 * (a router usually does this). Because the links are yours, validate their
 * URLs as you would for any link.
 *
 * @summary Tab-styled links between pages.
 * @tag und-tab-menu
 *
 * @slot - `<a>` elements.
 *
 * @csspart nav - The `<nav>` landmark.
 * @csspart list - The wrapper around the links (scrolls on narrow screens).
 *
 * @cssprop [--und-tab-menu-gap] - Gap between links.
 * @cssprop [--und-tab-menu-height] - Minimum block size of a link.
 * @cssprop [--und-tab-menu-padding-inline] - Inline padding of a link.
 * @cssprop [--und-tab-menu-font-weight] - Font weight of links.
 * @cssprop [--und-tab-menu-indicator-width] - Thickness of the current-page indicator.
 * @cssprop [--und-tab-menu-indicator-color] - Color of the current-page indicator.
 * @cssprop [--und-tab-menu-radius] - Corner radius of a link.
 * @cssprop [--und-tab-menu-hover-bg] - Link background on hover.
 * @cssprop [--und-tab-menu-pressed-bg] - Link background while pressed.
 * @cssprop [--und-tab-menu-selected-font-weight] - Font weight of the current link.
 */
export class UndTabMenu extends UndElement {
  static override tagName = 'und-tab-menu';
  static override styles = tabMenuStyles;

  static override properties = {
    label: {},
    orientation: { reflect: true },
    divider: { type: Boolean, reflect: true },
  };

  /**
   * Accessible name of the navigation landmark (localise it).
   * @attr label
   */
  declare label: string;

  /**
   * Layout of the links.
   * @attr orientation
   */
  declare orientation: TabMenuOrientation;

  /**
   * Draws a rail under horizontal links (vertical links always have one).
   * @attr divider
   */
  declare divider: boolean;

  constructor() {
    super();
    this.label = 'Page sections';
    this.orientation = 'horizontal';
    this.divider = false;
  }

  protected override render(): TemplateResult {
    return html`<nav part="nav" aria-label=${this.label}>
      <div part="list" class="list" tabindex="-1"><slot></slot></div>
    </nav>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-tab-menu': UndTabMenu;
  }
}
