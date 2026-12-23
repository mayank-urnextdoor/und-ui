import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { safeHref } from '../../utils/safe-url.js';
import { isServer } from '../../utils/ssr-safe.js';
import {
  sideNavHeadingStyles,
  sideNavItemStyles,
  sideNavSectionStyles,
  sideNavStyles,
} from './side-nav.styles.js';

/** `und-popover` loads on first use: only a title heading with a menu needs it. */
let popoverLoad: Promise<unknown> | undefined;

export interface SideNavCollapseDetail {
  collapsed: boolean;
}

export interface SideNavToggleDetail {
  expanded: boolean;
}

const chevron = (d: string): TemplateResult =>
  html`<svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d=${d} />
  </svg>`;

/** The icon slot, rendered only when an icon is provided (no empty gap). */
function iconSlot(host: HTMLElement, onChange: () => void): TemplateResult {
  // On the server the children are unknown: keep the slot (it is empty-safe).
  const has = isServer || host.querySelector(':scope > [slot="icon"]') !== null;
  const hasSelected = !isServer && host.querySelector(':scope > [slot="selected-icon"]') !== null;
  return html`<span class="icon ${hasSelected ? 'has-selected' : ''}" part="icon" ?hidden=${!has}
    ><slot name="icon" @slotchange=${onChange}></slot
    ><slot name="selected-icon" @slotchange=${onChange}></slot
  ></span>`;
}

const NAV_PARTS = 'und-side-nav-item, und-side-nav-section, und-side-nav-heading';

/**
 * The text of an element's own label: its non-slotted child content (the
 * default slot), without icons or badges placed in named slots.
 */
function ownText(host: HTMLElement): string {
  if (isServer) return '';
  let text = '';
  for (const node of host.childNodes) {
    if (node.nodeType === Node.COMMENT_NODE) continue;
    if (node instanceof Element && node.hasAttribute('slot')) continue;
    text += node.textContent ?? '';
  }
  return text.replace(/\s+/g, ' ').trim();
}

/**
 * A vertical site navigation: a `<nav>` landmark named by `label` around
 * items, headings and collapsible sections. It follows the APG disclosure
 * navigation pattern, not a tree: every link and section button is in the
 * normal tab order. Sections open and close with a button
 * (`aria-expanded`), and the active page is exposed with
 * `aria-current="page"`.
 *
 * With `collapsible`, a button collapses the nav to an icon rail. In the rail
 * labels are hidden visually but stay in the accessibility tree, and a hint
 * appears on hover and keyboard focus (dismiss it with Escape).
 *
 * @summary Vertical navigation with sections and a collapsible rail.
 * @tag und-side-nav
 *
 * @slot - `und-side-nav-item`, `und-side-nav-section` and `und-side-nav-heading` elements.
 *
 * @csspart nav - The `<nav>` landmark.
 * @csspart list - The list wrapping the children.
 * @csspart toggle - The collapse button.
 *
 * @cssprop [--und-side-nav-width] - Inline size when expanded.
 * @cssprop [--und-side-nav-rail-width] - Inline size when collapsed to the rail.
 * @cssprop [--und-side-nav-gap] - Gap between items.
 * @cssprop [--und-side-nav-padding] - Padding around the list.
 *
 * @cssstate collapsed - The nav is collapsed to the rail.
 *
 * @fires {CustomEvent<SideNavCollapseDetail>} und-collapse-change - The user collapsed or expanded the nav.
 */
export class UndSideNav extends UndElement {
  static override tagName = 'und-side-nav';
  static override styles = sideNavStyles;

  static override properties = {
    label: {},
    collapsed: { type: Boolean, reflect: true },
    collapsible: { type: Boolean, reflect: true },
    collapseLabel: { attribute: 'collapse-label' },
    expandLabel: { attribute: 'expand-label' },
    inDrawer: { type: Boolean, reflect: true, attribute: 'in-drawer' },
  };

  /**
   * Set by `und-app-shell` while the nav is shown in its narrow-layout
   * drawer: the nav fills the panel and its `title` heading moves to the
   * drawer header.
   * @attr in-drawer
   */
  declare inDrawer: boolean;

  /**
   * Accessible name of the navigation landmark (localise it).
   * @attr label
   */
  declare label: string;

  /**
   * Collapsed to an icon rail.
   * @attr collapsed
   */
  declare collapsed: boolean;

  /**
   * Shows the button that collapses and expands the nav.
   * @attr collapsible
   */
  declare collapsible: boolean;

  /**
   * Name of the collapse button while the nav is expanded.
   * @attr collapse-label
   */
  declare collapseLabel: string;

  /**
   * Name of the collapse button while the nav is collapsed.
   * @attr expand-label
   */
  declare expandLabel: string;

  constructor() {
    super();
    this.label = 'Main';
    this.collapsed = false;
    this.collapsible = false;
    this.collapseLabel = 'Collapse sidebar';
    this.expandLabel = 'Expand sidebar';
    this.inDrawer = false;
  }

  /** Collapses or expands the nav from the user interface (emits the event). */
  toggleCollapsed(): void {
    this.collapsed = !this.collapsed;
    this.emit<SideNavCollapseDetail>('und-collapse-change', { collapsed: this.collapsed });
  }

  #syncRail = (): void => {
    for (const part of this.querySelectorAll<HTMLElement & { rail: boolean }>(NAV_PARTS)) {
      part.rail = this.collapsed;
    }
    // A group heading right after the title sits flush: the title spaces it.
    for (const heading of this.querySelectorAll<HTMLElement>(':scope > und-side-nav-heading')) {
      const prev = heading.previousElementSibling;
      heading.toggleAttribute(
        'first-group',
        !prev ||
          (prev.localName === 'und-side-nav-heading' && prev.getAttribute('variant') === 'title'),
      );
    }
  };

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('collapsed')) {
      this.setCustomState('collapsed', this.collapsed);
      this.#syncRail();
    }
  }

  protected override render(): TemplateResult {
    const toggleLabel = this.collapsed ? this.expandLabel : this.collapseLabel;
    return html`<nav part="nav" class="nav" aria-label=${this.label}>
      <div part="list" class="list" role="list" tabindex="-1">
        <slot @slotchange=${this.#syncRail}></slot>
      </div>
      ${
        this.collapsible
          ? html`<button
              part="toggle"
              class="toggle"
              type="button"
              aria-expanded=${String(!this.collapsed)}
              aria-label=${toggleLabel}
              @click=${this.toggleCollapsed}
            >
              ${chevron('M10 3.5 5.5 8l4.5 4.5')}
            </button>`
          : nothing
      }
    </nav>`;
  }
}

/**
 * A link in an `und-side-nav`. With `href` it renders an `<a>` (only http(s),
 * mailto, tel and relative URLs are linked); without one it renders a
 * `<button>`. `current` marks the active page with `aria-current="page"`.
 *
 * @summary A navigation link.
 * @tag und-side-nav-item
 *
 * @slot - The item label. It stays the accessible name in the collapsed rail.
 * @slot icon - An icon before the label (shown alone in the rail).
 * @slot selected-icon - Replaces `icon` while the item is `current` (a filled variant, as Astryx).
 * @slot end - A badge or counter after the label.
 *
 * @csspart link - The `<a>` or `<button>`.
 * @csspart tip - The hint shown in the collapsed rail.
 *
 * @cssprop [--und-side-nav-item-height] - Minimum block size of an item.
 * @cssprop [--und-side-nav-item-padding-inline] - Inline padding of an item.
 * @cssprop [--und-side-nav-font-weight] - Font weight of labels.
 * @cssprop [--und-side-nav-item-radius] - Corner radius of an item.
 * @cssprop [--und-side-nav-hover-bg] - Item background on hover.
 * @cssprop [--und-side-nav-pressed-bg] - Item background while pressed.
 * @cssprop [--und-side-nav-selected-bg] - Background of the current item.
 * @cssprop [--und-side-nav-selected-font-weight] - Font weight of the current item.
 */
export class UndSideNavItem extends UndElement {
  static override tagName = 'und-side-nav-item';
  static override styles = sideNavItemStyles;
  /** `focus()` on the host reaches the link, so focus can be restored to an item. */
  static override shadowRootOptions: ShadowRootInit = {
    ...UndElement.shadowRootOptions,
    delegatesFocus: true,
  };

  static override properties = {
    href: { reflect: true },
    current: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    label: {},
    target: {},
    rail: { type: Boolean, reflect: true },
  };

  /**
   * Link target. Without it the item renders as a button.
   * @attr href
   */
  declare href: string | undefined;

  /**
   * Marks the item as the current page (`aria-current="page"`).
   * @attr current
   */
  declare current: boolean;

  /**
   * Disables the item.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Accessible name when it differs from the text content (icon-only items).
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Where to open the link (`_blank` adds `rel="noopener noreferrer"`).
   * @attr target
   */
  declare target: string | undefined;

  /**
   * Set by the parent `und-side-nav` while it is collapsed to the rail.
   * @attr rail
   */
  declare rail: boolean;

  constructor() {
    super();
    this.current = false;
    this.disabled = false;
    this.rail = false;
    this.addEventListener('keydown', this.#onKeydown);
    this.addEventListener('focusout', this.#showTip);
    this.addEventListener('pointerleave', this.#showTip);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'listitem');
  }

  #showTip = (): void => {
    this.removeAttribute('data-tip-dismissed');
  };

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.rail) this.setAttribute('data-tip-dismissed', '');
  };

  #relProps(): { rel: string | undefined } {
    const opens = this.target && !['_self', '_parent', '_top'].includes(this.target.toLowerCase());
    return { rel: opens ? 'noopener noreferrer' : undefined };
  }

  protected override render(): TemplateResult {
    const text = this.label || ownText(this);
    const content = html`${iconSlot(this, () => this.requestUpdate())}<span
        class="label"
        part="label"
        ><slot @slotchange=${() => this.requestUpdate()}></slot></span
      ><span class="end"><slot name="end"></slot></span>`;
    const tip = this.rail
      ? html`<span part="tip" class="tip" aria-hidden="true">${text}</span>`
      : nothing;
    const href = this.disabled ? undefined : safeHref(this.href);
    const label = this.label || nothing;
    const current = this.current ? 'page' : nothing;
    if (this.href !== undefined && !href && !this.disabled) {
      // An unsafe URL renders no link at all.
      return html`<span class="link" part="link" aria-disabled="true">${content}</span>${tip}`;
    }
    if (this.href !== undefined) {
      return html`<a
          class="link"
          part="link"
          href=${href ?? nothing}
          role=${href ? nothing : 'link'}
          aria-disabled=${this.disabled ? 'true' : nothing}
          aria-current=${current}
          aria-label=${label}
          target=${this.target || nothing}
          rel=${this.#relProps().rel ?? nothing}
          >${content}</a
        >${tip}`;
    }
    return html`<button
        class="link"
        part="link"
        type="button"
        ?disabled=${this.disabled}
        aria-current=${current}
        aria-label=${label}
      >
        ${content}</button
      >${tip}`;
  }
}

/**
 * A disclosure section: a button that shows or hides a group of nested items
 * (`aria-expanded`, `aria-controls`). It opens by itself when a nested item is
 * the current page.
 *
 * @summary A collapsible group of nav items.
 * @tag und-side-nav-section
 *
 * @slot - Nested `und-side-nav-item` elements.
 * @slot icon - An icon before the label.
 *
 * @csspart toggle - The disclosure button.
 * @csspart panel - The group of nested items.
 *
 * @cssprop [--und-side-nav-nested-indent] - Inline indent of nested items.
 *
 * @fires {CustomEvent<SideNavToggleDetail>} und-toggle - The user opened or closed the section.
 */
export class UndSideNavSection extends UndElement {
  static override tagName = 'und-side-nav-section';
  static override styles = sideNavSectionStyles;

  static override properties = {
    label: {},
    expanded: { type: Boolean, reflect: true },
    rail: { type: Boolean, reflect: true },
  };

  /**
   * The text of the section button.
   * @attr label
   */
  declare label: string;

  /**
   * Whether the nested items are shown.
   * @attr expanded
   */
  declare expanded: boolean;

  /**
   * Set by the parent `und-side-nav` while it is collapsed to the rail.
   * @attr rail
   */
  declare rail: boolean;

  readonly #panelId = createId('und-side-nav-panel');
  #userToggled = false;

  constructor() {
    super();
    this.label = '';
    this.expanded = false;
    this.rail = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'listitem');
  }

  #toggle = (): void => {
    this.#userToggled = true;
    if (this.rail) {
      // A rail has no room for nested items: widen it, then open the section.
      const nav = this.closest<UndSideNav>('und-side-nav');
      if (nav?.collapsed) nav.toggleCollapsed();
      this.expanded = true;
    } else {
      this.expanded = !this.expanded;
    }
    this.emit<SideNavToggleDetail>('und-toggle', { expanded: this.expanded });
  };

  #onSlotChange = (): void => {
    if (!this.#userToggled && this.querySelector('und-side-nav-item[current]')) {
      this.expanded = true;
    }
  };

  protected override render(): TemplateResult {
    const open = this.expanded && !this.rail;
    return html`<button
        class="toggle"
        part="toggle"
        type="button"
        aria-expanded=${String(open)}
        aria-controls=${this.#panelId}
        aria-label=${this.rail ? this.label || nothing : nothing}
        @click=${this.#toggle}
      >
        ${iconSlot(this, () => this.requestUpdate())}
        <span class="label">${this.label}</span>
        <span class="chevron" aria-hidden="true">${chevron('m6 3.5 4.5 4.5L6 12.5')}</span>
      </button>
      <div class="panel" part="panel" id=${this.#panelId} role="list" ?hidden=${!open}>
        <slot @slotchange=${this.#onSlotChange}></slot>
      </div>`;
  }
}

/**
 * A text heading that groups items in an `und-side-nav`. It is hidden in the
 * collapsed rail. `variant="title"` turns it into the app heading at the top
 * of the nav: larger primary text with an optional leading icon (an
 * `und-nav-icon`, for example).
 *
 * @summary A group heading.
 * @tag und-side-nav-heading
 * @slot - The heading text.
 * @slot icon - Leading icon or logo (shown with `variant="title"`).
 * @slot menu - With `variant="title"`: an `und-nav-menu` opened by a chevron button after the title (for example an account switcher).
 */
export class UndSideNavHeading extends UndElement {
  static override tagName = 'und-side-nav-heading';
  static override styles = sideNavHeadingStyles;

  static override properties = {
    rail: { type: Boolean, reflect: true },
    variant: { reflect: true },
    subheading: {},
    menuLabel: { attribute: 'menu-label' },
  };

  /**
   * Smaller text under a `title` heading (an account name, a plan).
   * @attr subheading
   */
  declare subheading: string | undefined;

  /**
   * Accessible name of the chevron button that opens the `menu` slot.
   * @attr menu-label
   */
  declare menuLabel: string;

  readonly #menuId = createId('und-heading-menu');

  /**
   * Set by the parent `und-side-nav` while it is collapsed to the rail.
   * @attr rail
   */
  declare rail: boolean;

  /**
   * `group` (default) is a small group label; `title` is the app heading.
   * @attr variant
   */
  declare variant: 'group' | 'title' | undefined;

  constructor() {
    super();
    this.rail = false;
    this.menuLabel = 'Switch';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'listitem');
  }

  protected override updated(): void {
    if (!isServer && this.renderRoot.querySelector('und-popover')) {
      void (popoverLoad ??= import('../../popover.js'));
    }
  }

  #toggleMenu = (): void => {
    const popover = this.renderRoot.querySelector('und-popover');
    if (popover) popover.open = !popover.open;
  };

  protected override render(): TemplateResult {
    if (this.variant !== 'title') return html`<slot name="icon"></slot><slot></slot>`;
    const menu = this.querySelector(':scope > [slot="menu"]') !== null;
    return html`<slot name="icon"></slot
      ><span class="body"
        ><span class="row"
          ><slot></slot>${
            menu
              ? html`<button
                  id=${this.#menuId}
                  class="menu-button"
                  type="button"
                  aria-label=${this.menuLabel}
                  aria-haspopup="menu"
                  @click=${this.#toggleMenu}
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m4 6 4 4 4-4" />
                  </svg>
                </button>`
              : nothing
          }</span
        >${this.subheading ? html`<span class="sub">${this.subheading}</span>` : nothing}</span
      >${
        menu
          ? html`<und-popover for=${this.#menuId} placement="bottom-start" padding="0"
              ><slot name="menu"></slot
            ></und-popover>`
          : nothing
      }`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-side-nav': UndSideNav;
    'und-side-nav-item': UndSideNavItem;
    'und-side-nav-section': UndSideNavSection;
    'und-side-nav-heading': UndSideNavHeading;
  }
}
