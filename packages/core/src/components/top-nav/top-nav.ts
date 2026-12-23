import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { IdController } from '../../controllers/id.js';
import { safeHref } from '../../utils/safe-url.js';
import { containsComposed, deepActiveElement, isServer } from '../../utils/ssr-safe.js';
import {
  topNavFeaturedStyles,
  topNavHeadingStyles,
  topNavItemStyles,
  topNavMenuItemStyles,
  topNavMenuStyles,
  topNavStyles,
} from './top-nav.styles.js';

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
 * @slot start - Content before the links, such as the product name and logo (an `und-top-nav-heading`).
 * @slot center - Links or other content centred in the bar (the links stay in the default slot otherwise).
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
    nav.classList.toggle(
      'has-center',
      !(nav.querySelector<HTMLElement>('.center')?.hidden ?? true),
    );
  };

  protected override render(): TemplateResult {
    return html`<nav part="nav" aria-label=${this.label}>
      <div part="start" class="region start" hidden>
        <slot name="start" @slotchange=${this.#onRegionChange}></slot>
      </div>
      <ul part="list" class="list">
        <slot></slot>
      </ul>
      <div part="center" class="region center" hidden>
        <slot name="center" @slotchange=${this.#onRegionChange}></slot>
      </div>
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
 * @cssprop [--und-top-nav-featured-width] - Flex basis of the featured column (default 200px).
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
    if (this.open && this.variant === 'mega') this.#alignMega();
    if (this.open) this.#layer.activate();
    else this.#layer.deactivate();
  }

  /**
   * A mega panel opens under its button (as Astryx): at most 960px and the
   * viewport less a 16px gutter wide, shifted back toward the start when it
   * would cross the viewport's end edge.
   */
  #alignMega(): void {
    const panel = this.renderRoot.querySelector<HTMLElement>('.panel');
    if (!panel) return;
    const gutter = 8;
    const viewport = document.documentElement.clientWidth;
    this.style.setProperty('--_mega-offset', '0px');
    this.style.setProperty('--_mega-max', `${Math.min(960, viewport - 2 * gutter)}px`);
    const host = this.getBoundingClientRect();
    const width = panel.getBoundingClientRect().width;
    const rtl = getComputedStyle(this).direction === 'rtl';
    // Distance the panel's end edge would overflow the viewport less the gutter.
    const overflow = rtl ? gutter - (host.right - width) : host.left + width - (viewport - gutter);
    if (overflow > 0) this.style.setProperty('--_mega-offset', `${-overflow}px`);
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

  #hasMenuItems(): boolean {
    return !isServer && this.querySelector(':scope > und-top-nav-menu-item') !== null;
  }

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
          <div class="body ${this.#hasMenuItems() ? 'items' : ''}">
            <slot @slotchange=${() => this.requestUpdate()}></slot>
          </div>
          <div part="featured" class="featured ${featured ? 'has-content' : ''}">
            <slot name="featured" @slotchange=${this.#onFeaturedChange}></slot>
          </div>
        </div>
      </div>`;
  }
}

/**
 * The product name and logo at the start of an `und-top-nav` (put it in the
 * `start` slot). With `href` the whole heading is a link.
 *
 * @summary A navigation bar heading with an optional logo.
 * @tag und-top-nav-heading
 *
 * @slot - The heading text (or use the `heading` attribute).
 * @slot logo - A logo mark, for example an `und-nav-icon`.
 *
 * @csspart link - The wrapper (an `<a>` with `href`).
 */
export class UndTopNavHeading extends UndElement {
  static override tagName = 'und-top-nav-heading';
  static override styles = topNavHeadingStyles;

  static override properties = {
    href: { reflect: true },
    heading: {},
  };

  /**
   * Link target of the whole heading.
   * @attr href
   */
  declare href: string | undefined;

  /**
   * The heading text (or put text in the default slot).
   * @attr heading
   */
  declare heading: string | undefined;

  protected override render(): TemplateResult {
    const content = html`<slot name="logo"></slot
      ><span class="title"><slot>${this.heading ?? nothing}</slot></span>`;
    const href = safeHref(this.href);
    return href
      ? html`<a part="link" class="heading" href=${href}>${content}</a>`
      : html`<span part="link" class="heading">${content}</span>`;
  }
}

/**
 * A rich link for the panel of an `und-top-nav-menu`: an icon tile, a title
 * and a short description. Several of them fill the columns of a mega panel.
 *
 * @summary A titled link with icon and description for a navigation panel.
 * @tag und-top-nav-menu-item
 *
 * @slot - The title (or use the `label` attribute).
 * @slot icon - The icon, shown in a tile.
 *
 * @csspart link - The `<a>`.
 */
export class UndTopNavMenuItem extends UndElement {
  static override tagName = 'und-top-nav-menu-item';
  static override styles = topNavMenuItemStyles;

  static override properties = {
    href: { reflect: true },
    label: {},
    description: {},
    current: { type: Boolean, reflect: true },
  };

  /**
   * Link target.
   * @attr href
   */
  declare href: string | undefined;

  /**
   * The title (or put text in the default slot).
   * @attr label
   */
  declare label: string | undefined;

  /**
   * One line under the title.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Marks the item as the current page.
   * @attr current
   */
  declare current: boolean;

  constructor() {
    super();
    this.current = false;
  }

  protected override render(): TemplateResult {
    return html`<a
      part="link"
      class="item"
      href=${safeHref(this.href) ?? nothing}
      aria-current=${this.current ? 'page' : nothing}
      ><span class="tile"><slot name="icon"></slot></span
      ><span class="text"
        ><span class="title"><slot>${this.label ?? nothing}</slot></span
        >${
          this.description ? html`<span class="description">${this.description}</span>` : nothing
        }</span
      ></a
    >`;
  }
}

/**
 * A promotional card for the `featured` slot of a mega `und-top-nav-menu`:
 * an image, a title, a line of text and a link.
 *
 * @summary A featured card for a mega menu panel.
 * @tag und-top-nav-featured-card
 *
 * @csspart link - The link at the bottom.
 */
export class UndTopNavFeaturedCard extends UndElement {
  static override tagName = 'und-top-nav-featured-card';
  static override styles = topNavFeaturedStyles;

  static override properties = {
    heading: {},
    description: {},
    image: {},
    imageAlt: { attribute: 'image-alt' },
    linkLabel: { attribute: 'link-label' },
    linkHref: { attribute: 'link-href' },
  };

  /** @attr heading */
  declare heading: string | undefined;
  /** @attr description */
  declare description: string | undefined;
  /** Image URL. @attr image */
  declare image: string | undefined;
  /** Alternative text of the image (empty for a decorative one). @attr image-alt */
  declare imageAlt: string | undefined;
  /** Text of the link. @attr link-label */
  declare linkLabel: string | undefined;
  /** Target of the link. @attr link-href */
  declare linkHref: string | undefined;

  protected override render(): TemplateResult {
    const src = safeHref(this.image);
    const href = safeHref(this.linkHref);
    return html`${src ? html`<img class="image" src=${src} alt=${this.imageAlt ?? ''} />` : nothing}
      <div class="body">
        <span class="title">${this.heading}</span>
        ${this.description ? html`<span class="description">${this.description}</span>` : nothing}
        ${
          href && this.linkLabel
            ? html`<a part="link" class="link" href=${href}>${this.linkLabel}</a>`
            : nothing
        }
      </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-top-nav': UndTopNav;
    'und-top-nav-item': UndTopNavItem;
    'und-top-nav-menu': UndTopNavMenu;
    'und-top-nav-heading': UndTopNavHeading;
    'und-top-nav-menu-item': UndTopNavMenuItem;
    'und-top-nav-featured-card': UndTopNavFeaturedCard;
  }
}
