/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { safeHref } from '../../utils/safe-url.js';
import { isServer } from '../../utils/ssr-safe.js';
import { breadcrumbItemStyles, breadcrumbStyles } from './breadcrumb.styles.js';

/** `und-menu` loads on first use: only `menu` items need it. */
let menuLoad: Promise<unknown> | undefined;

/**
 * A breadcrumb trail: a navigation landmark named by `label` around an
 * ordered list of `und-breadcrumb-item` children. The last item (or
 * the one with `current`) is the current page.
 *
 * @summary Shows where the current page sits in the site hierarchy.
 * @tag und-breadcrumb
 *
 * @slot - `und-breadcrumb-item` elements, from the root to the current page.
 *
 * @csspart nav - The `<nav>` landmark.
 * @csspart list - The `<ol>` list.
 *
 * @cssprop [--und-breadcrumb-gap] - Gap between items and separators.
 * @cssprop [--und-breadcrumb-font-size] - Font size.
 */
export class UndBreadcrumb extends UndElement {
  static override tagName = 'und-breadcrumb';
  static override styles = breadcrumbStyles;

  static override properties = {
    label: {},
    separator: { reflect: true },
    variant: { reflect: true },
  };

  /**
   * Text size and tone: `default` or `supporting` (smaller, secondary).
   * @attr variant
   */
  declare variant: 'default' | 'supporting';

  /**
   * Glyph between the steps: `slash` (default), `chevron`, or any short
   * text such as `→` or `·`.
   * @attr separator
   */
  declare separator: string;

  /**
   * Accessible name of the navigation landmark (localise it).
   * @attr label
   */
  declare label: string;

  constructor() {
    super();
    this.label = 'Breadcrumb';
    this.separator = 'slash';
    this.variant = 'default';
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('separator') || changed.has('variant')) this.#onSlotChange();
  }

  #onSlotChange = (): void => {
    for (const item of this.querySelectorAll(':scope > und-breadcrumb-item')) {
      (item as UndBreadcrumbItem).requestUpdate();
    }
  };

  protected override render(): TemplateResult {
    return html`<nav part="nav" aria-label=${this.label}>
      <ol part="list" class="list">
        <slot @slotchange=${this.#onSlotChange}></slot>
      </ol>
    </nav>`;
  }
}

/**
 * One step in an `und-breadcrumb` trail: a link, or plain text for the
 * current page (exposed with `aria-current="page"`).
 *
 * @summary A breadcrumb step.
 * @tag und-breadcrumb-item
 *
 * @slot - The step label.
 *
 * @csspart link - The `<a>` element.
 * @csspart current - The current-page text.
 * @csspart separator - The decorative separator after the item.
 *
 * @cssprop [--und-breadcrumb-gap] - Gap between the label and the separator.
 * @cssprop [--und-breadcrumb-current-font-weight] - Font weight of the current page.
 * @cssprop [--und-breadcrumb-link-radius] - Corner radius of a link (focus ring shape).
 */
export class UndBreadcrumbItem extends UndElement {
  static override tagName = 'und-breadcrumb-item';
  static override styles = breadcrumbItemStyles;

  static override properties = {
    href: { reflect: true },
    current: { type: Boolean, reflect: true },
    menu: { type: Boolean, reflect: true },
  };

  /**
   * Turns the item into a menu button. Put `und-menu-item` children with
   * `slot="menu"` inside the item; the label is the trigger.
   * @attr menu
   */
  declare menu: boolean;

  /**
   * Link target. Without it the item renders as plain text. Only http(s),
   * mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`).
   * @attr href
   */
  declare href: string | undefined;

  /**
   * Marks this item as the current page. By default the last item is current.
   * @attr current
   */
  declare current: boolean;

  constructor() {
    super();
    this.current = false;
    this.menu = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    // The item sits between the shadow <ol> and its content in the flat tree,
    // so it carries the listitem role itself.
    if (!this.hasAttribute('role')) this.setAttribute('role', 'listitem');
  }

  protected override firstUpdated(): void {
    this.#adoptMenuItems();
  }

  /** The menu lives in the shadow tree, so its items move into it. */
  #adoptMenuItems(): void {
    const menu = this.renderRoot.querySelector('und-menu');
    if (!menu) return;
    for (const el of this.querySelectorAll(':scope > [slot="menu"]')) {
      el.removeAttribute('slot');
      menu.append(el);
    }
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('menu') && this.menu) {
      this.#adoptMenuItems();
      menuLoad ??= import('../../menu.js');
    }
    // Another item's current page may now be implied (or no longer).
    if (changed.has('current') && changed.get('current') !== undefined) {
      for (const el of this.#siblings()) if (el !== this) (el as UndBreadcrumbItem).requestUpdate();
    }
  }

  #siblings(): Element[] {
    const parent = this.parentElement;
    return parent ? [...parent.children].filter((el) => el.localName === this.localName) : [this];
  }

  /** True when this item represents the current page. */
  get isCurrentPage(): boolean {
    if (this.current) return true;
    if (isServer) return false;
    const siblings = this.#siblings();
    return !siblings.some((el) => el.hasAttribute('current')) && siblings.at(-1) === this;
  }

  protected override render(): TemplateResult {
    const isLast = !isServer && this.#siblings().at(-1) === this;
    const sep = this.parentElement?.getAttribute('separator') ?? 'slash';
    const glyph = sep === 'slash' ? '/' : sep === 'chevron' ? '›' : sep;
    const href = safeHref(this.href);
    const icon = html`<slot name="start"></slot>`;
    const chevron = html`<svg
      class="caret"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="m4 6 4 4 4-4" />
    </svg>`;
    const current = this.isCurrentPage;
    const label = this.menu
      ? html`<und-menu part="menu"
            ><button
              slot="trigger"
              type="button"
              class=${current ? 'link trigger current' : 'link trigger'}
              aria-current=${current ? 'page' : nothing}
            >
              ${icon}<slot></slot>${chevron}
            </button></und-menu
          ><slot name="menu" hidden></slot>`
      : current
        ? html`<span part="current" class="current" aria-current="page">${icon}<slot></slot></span>`
        : href
          ? html`<a part="link" class="link" href=${href}>${icon}<slot></slot></a>`
          : html`<span class="plain">${icon}<slot></slot></span>`;
    return html`${label}${
      isLast
        ? null
        : html`<span part="separator" class="separator" aria-hidden="true">${glyph}</span>`
    }`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-breadcrumb': UndBreadcrumb;
    'und-breadcrumb-item': UndBreadcrumbItem;
  }
}
