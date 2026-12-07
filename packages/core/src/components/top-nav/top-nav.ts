import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { IdController } from '../../controllers/id.js';
import { safeHref } from '../../utils/safe-url.js';
import { containsComposed, deepActiveElement, isServer } from '../../utils/ssr-safe.js';
import { topNavItemStyles, topNavMenuStyles, topNavStyles } from './top-nav.styles.js';

export type TopNavMenuVariant = 'dropdown' | 'mega';

const chevron = (): TemplateResult =>
  html`<svg
    class="chevron"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    focusable="false"
    aria-hidden="true"
  >
    <path d="m3.5 6 4.5 4.5L12.5 6" />
  </svg>`;

/**
 * A site header navigation bar: a navigation landmark named by `label`
 * around a list of `und-top-nav-item` links and `und-top-nav-menu`
 * disclosures. Menus follow the WAI-ARIA APG disclosure navigation pattern
 * (a button with `aria-expanded` that shows a panel of links), not the menu
 * pattern: Tab moves through the links and no arrow-key handling is needed.
 * Only one menu is open at a time.
 *
 * @summary A horizontal site navigation bar with dropdown and mega menus.
 * @tag und-top-nav
 *
 * @slot - `und-top-nav-item` and `und-top-nav-menu` elements.
 * @slot start - Content before the links, such as the product name and logo.
 * @slot end - Content after the links, pushed to the end of the bar (search, account).
 *
 * @csspart nav - The `<nav>` landmark.
 * @csspart list - The `<ul>` list.
 * @csspart start - The wrapper around the `start` slot.
 * @csspart end - The wrapper around the `end` slot.
 *
 * @cssprop [--und-top-nav-gap] - Gap between items.
 * @cssprop [--und-top-nav-padding] - Bar padding when a `start` or `end` region is filled.
 * @cssprop [--und-top-nav-bg] - Bar background (default the surface color at 80% over a 12px backdrop blur).
 */
export class UndTopNav extends UndElement {
  static override tagName = 'und-top-nav';
  static override styles = topNavStyles;

  static override properties = {
    label: {},
  };

  /**
   * Accessible name of the navigation landmark (localise it).
   * @attr label
   */
  declare label: string;

  constructor() {
    super();
    this.label = 'Main';
    this.addEventListener('und-open-change', this.#onOpenChange);
  }

  /** Closes every other menu when one opens. */
  #onOpenChange = (event: Event): void => {
    const target = event.target;
    if (!(target instanceof UndTopNavMenu) || !target.open) return;
    for (const menu of this.querySelectorAll<UndTopNavMenu>(':scope > und-top-nav-menu')) {
      if (menu !== target) menu.open = false;
    }
  };

  /** Shows a region wrapper only while its slot has content. */
  #onRegionChange = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    const filled = slot.assignedNodes({ flatten: true }).length > 0;
    (slot.parentElement as HTMLElement).hidden = !filled;
    const nav = slot.closest('nav');
    if (!nav) return;
    const regions = [...nav.querySelectorAll<HTMLElement>('.region')].some((r) => !r.hidden);
    nav.classList.toggle('has-regions', regions);
  };

  protected override render(): TemplateResult {
    return html`<nav part="nav" aria-label=${this.label}>
      <div part="start" class="region start" hidden>
        <slot name="start" @slotchange=${this.#onRegionChange}></slot>
      </div>
      <ul part="list" class="list">
        <slot></slot>
      </ul>
      <div part="end" class="region end" hidden>
        <slot name="end" @slotchange=${this.#onRegionChange}></slot>
      </div>
    </nav>`;
  }
}

/**
 * A plain link in an `und-top-nav`. The current page is exposed with
 * `aria-current="page"`.
 *
 * @summary A top-level navigation link.
 * @tag und-top-nav-item
 *
 * @slot - The link label.
 *
 * @csspart link - The `<a>` element.
 *
 * @cssprop [--und-top-nav-item-height] - Minimum block size.
 * @cssprop [--und-top-nav-item-padding-inline] - Inline padding.
 * @cssprop [--und-top-nav-font-weight] - Font weight.
 * @cssprop [--und-top-nav-item-radius] - Corner radius of an item.
 * @cssprop [--und-top-nav-hover-bg] - Item background on hover.
 * @cssprop [--und-top-nav-selected-bg] - Background of the current item.
 * @cssprop [--und-top-nav-selected-font-weight] - Font weight of the current item.
 * @cssprop [--und-top-nav-panel-border-width] - Panel border width (default `0`: the shadow is the edge).
 * @cssprop [--und-top-nav-panel-shadow] - Panel shadow.
 */
export class UndTopNavItem extends UndElement {
  static override tagName = 'und-top-nav-item';
  static override styles = topNavItemStyles;

  static override properties = {
    href: { reflect: true },
    current: { type: Boolean, reflect: true },
  };

  /**
   * Link target. Only http(s), mailto, tel and relative URLs are linked (see
   * `setAllowedUrlSchemes()`); anything else renders without `href`.
   * @attr href
   */
  declare href: string | undefined;

  /**
   * Marks this item as the current page.
   * @attr current
   */
  declare current: boolean;

  constructor() {
    super();
    this.current = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'listitem');
  }

  protected override render(): TemplateResult {
    return html`<a
      part="link"
      class="control"
      href=${safeHref(this.href) ?? nothing}
      aria-current=${this.current ? 'page' : nothing}
      ><slot></slot
    ></a>`;
  }
}

/**
 * A disclosure in an `und-top-nav`: a button that shows or hides a panel of
 * links (APG disclosure navigation). The panel is not a `role="menu"`: put
 * plain `<a>` elements in the default slot. With `variant="mega"` the panel
 * spans the navigation bar; group links in `<div>` or `<section>` columns and
 * put a promotional card in the `featured` slot. Escape closes the panel and
 * returns focus to the button; moving focus or clicking outside closes it.
 *
 * @summary A navigation item that reveals a panel of links.
 * @tag und-top-nav-menu
 *
 * @slot - Links (dropdown) or columns of links (mega).
 * @slot label - The button label (overrides the `label` attribute).
 * @slot featured - An optional featured card, shown beside the columns in a mega panel.
 *
 * @csspart button - The disclosure button.
 * @csspart panel - The panel.
 * @csspart featured - The wrapper around the featured slot.
 *
 * @cssprop [--und-top-nav-panel-min-width] - Minimum inline size of a dropdown panel.
 * @cssprop [--und-top-nav-panel-padding] - Padding of a dropdown panel.
 * @cssprop [--und-top-nav-panel-radius] - Corner radius of the panel.
 * @cssprop [--und-top-nav-mega-padding] - Padding of a mega panel.
 * @cssprop [--und-top-nav-mega-gap] - Gap between mega columns.
 * @cssprop [--und-top-nav-mega-column-min] - Minimum inline size of a mega column.
 * @cssprop [--und-top-nav-featured-width] - Inline size of the featured column.
 *
 * @cssstate open - The panel is open.
 *
 * @fires {CustomEvent<{ open: boolean }>} und-open-change - The panel opened or closed (user action).
 */
export class UndTopNavMenu extends UndElement {
  static override tagName = 'und-top-nav-menu';
  static override styles = topNavMenuStyles;

  static override properties = {
    open: { type: Boolean, reflect: true },
    label: {},
    variant: { reflect: true },
  };

  /**
   * Whether the panel is open.
   * @attr open
   */
  declare open: boolean;

  /**
   * The button label. Use the `label` slot for rich content.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * `dropdown` is a small panel under the button; `mega` spans the bar with
   * columns and an optional featured card.
   * @attr variant
   */
  declare variant: TopNavMenuVariant;

  readonly #ids = new IdController(this, 'und-top-nav-menu');
  #hasFeatured = false;

  readonly #layer = new DismissableLayerController(this, {
    onDismiss: (reason) => this.#close(reason === 'escape'),
  });

  constructor() {
    super();
    this.open = false;
    this.variant = 'dropdown';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'listitem');
    if (isServer) return;
    this.addEventListener('focusout', this.#onFocusOut);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('focusout', this.#onFocusOut);
    this.#layer.deactivate();
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (!changed.has('open')) return;
    this.setCustomState('open', this.open);
    if (this.open) this.#layer.activate();
    else this.#layer.deactivate();
  }

  #request(open: boolean): void {
    if (open === this.open) return;
    this.open = open;
    this.emit('und-open-change', { open });
  }

  #close(returnFocus: boolean): void {
    if (!this.open) return;
    if (returnFocus && containsComposed(this, deepActiveElement())) {
      this.renderRoot.querySelector<HTMLElement>('.control')?.focus();
    }
    this.#request(false);
  }

  #onFocusOut = (event: FocusEvent): void => {
    if (!this.open) return;
    const next = event.relatedTarget;
    // No target: a click on something unfocusable; outside-pointer handles it.
    if (!(next instanceof Node) || containsComposed(this, next)) return;
    this.#request(false);
  };

  #onFeaturedChange = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    const has = slot.assignedNodes({ flatten: true }).some((n) => n.nodeType === 1);
    if (has !== this.#hasFeatured) {
      this.#hasFeatured = has;
      this.requestUpdate();
    }
  };

  protected override render(): TemplateResult {
    const panelId = this.#ids.part('panel');
    const featured = this.variant === 'mega' && this.#hasFeatured;
    return html`<button
        part="button"
        class="control"
        type="button"
        aria-expanded=${String(this.open)}
        aria-controls=${panelId}
        @click=${() => this.#request(!this.open)}
      >
        <slot name="label">${this.label}</slot>${chevron()}
      </button>
      <div part="panel" class="panel" id=${panelId} ?hidden=${!this.open}>
        <div class="layout ${featured ? 'has-featured' : ''}">
          <div class="body"><slot></slot></div>
          <div part="featured" class="featured ${featured ? 'has-content' : ''}">
            <slot name="featured" @slotchange=${this.#onFeaturedChange}></slot>
          </div>
        </div>
      </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-top-nav': UndTopNav;
    'und-top-nav-item': UndTopNavItem;
    'und-top-nav-menu': UndTopNavMenu;
  }
}
