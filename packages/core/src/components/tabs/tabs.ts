import { html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import {
  RovingTabindexController,
  type RovingTabindexOptions,
} from '../../controllers/roving-tabindex.js';
import { isServer } from '../../utils/ssr-safe.js';
import { tabPanelStyles, tabStyles, tabsStyles } from './tabs.styles.js';

type MenuItemLike = HTMLElement & { value?: string; labelText?: string };

/** Label of a menu item, read before `und-menu-item` is defined too (it loads on first use). */
const itemLabel = (item: MenuItemLike): string =>
  item.labelText ??
  [...item.childNodes]
    .filter((node) => !(node instanceof Element && node.hasAttribute('slot')))
    .map((node) => node.textContent ?? '')
    .join('')
    .replace(/\s+/g, ' ')
    .trim();

const itemValue = (item: MenuItemLike): string =>
  item.value ?? item.getAttribute('value') ?? itemLabel(item);

/** `und-menu` loads on first use: only `menu` tabs need it. */
let menuLoad: Promise<unknown> | undefined;

export type TabsOrientation = 'horizontal' | 'vertical';
export type TabsActivation = 'automatic' | 'manual';
/** `nav`: a navigation landmark of buttons; `tabs`: the WAI-ARIA tabs pattern. */
export type TabsPattern = 'nav' | 'tabs';

export interface TabsChangeDetail {
  value: string;
}

/**
 * One tab of an `und-tabs` set. Place it as a direct child of `und-tabs`; it
 * moves itself into the tab list (`slot="tab"`). The parent manages
 * selection, the roving tab stop and the link to the matching panel.
 *
 * @summary A tab in a tab list.
 * @tag und-tab
 * @slot - The tab label.
 * @slot icon - An icon before the label.
 * @slot selected-icon - Replaces `icon` while the tab is selected.
 * @slot end - A badge or status dot after the label.
 * @slot menu - With `menu`: `und-menu-item` elements the tab opens.
 */
export class UndTab extends UndElement {
  static override tagName = 'und-tab';
  static override styles = tabStyles;

  static override properties = {
    value: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    selected: { type: Boolean, reflect: true },
    menu: { type: Boolean, reflect: true },
    label: {},
    selectedLabel: { state: true },
    pattern: { state: true },
    boldText: { state: true },
  };

  /** @internal Set by `und-tabs`. */
  declare pattern: TabsPattern;

  /** @internal Label text, rendered hidden in bold to reserve the selected width. */
  declare boldText: string;

  /**
   * Makes the tab a menu button: `und-menu-item` children with `slot="menu"`
   * become its options. The tab is selected while the tabs' `value` is one
   * of the item values, and then shows that item's label.
   * @attr menu
   */
  declare menu: boolean;

  /**
   * Label of a `menu` tab while none of its items is selected.
   * @attr label
   */
  declare label: string;

  /** @internal */
  declare selectedLabel: string;

  /** Values of the items of a `menu` tab. */
  get menuValues(): string[] {
    return this.#menuItems().map(itemValue);
  }

  #menuItems(): MenuItemLike[] {
    const root = this.renderRoot as ParentNode | null;
    const menu = root?.querySelector?.('und-menu');
    return [...(menu?.children ?? [])] as MenuItemLike[];
  }

  /**
   * Identifies the tab and its panel (the `und-tab-panel` with the same
   * value). Defaults to the tab's position.
   * @attr value
   */
  declare value: string;

  /**
   * Disables the tab. Arrow keys skip it and it cannot be selected.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Whether the tab is selected. Managed by `und-tabs`; set `value` on the
   * parent instead.
   * @attr selected
   */
  declare selected: boolean;

  constructor() {
    super();
    this.value = '';
    this.disabled = false;
    this.selected = false;
    this.menu = false;
    this.label = '';
    this.selectedLabel = '';
    this.pattern = 'nav';
    this.boldText = '';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.slot) this.slot = 'tab';
    // Roles and states are set as attributes (not only through
    // ElementInternals) so every engine, axe and test tooling read them.
    this.#applyRole();
  }

  #applyRole(): void {
    this.setAttribute('role', this.pattern === 'tabs' ? 'tab' : 'button');
  }

  protected override firstUpdated(): void {
    this.#adoptMenuItems();
    this.addEventListener('keydown', this.#onMenuKey);
  }

  #adoptMenuItems(): void {
    const menu = this.renderRoot.querySelector('und-menu');
    if (!menu) return;
    for (const el of this.querySelectorAll(':scope > [slot="menu"]')) {
      el.removeAttribute('slot');
      menu.append(el);
    }
  }

  #onMenuKey = (event: KeyboardEvent): void => {
    if (!this.menu || event.target !== this) return;
    if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
      event.preventDefault();
      event.stopPropagation();
      (
        this.renderRoot.querySelector('und-menu') as
          (HTMLElement & { show(f?: string): void }) | null
      )?.show?.('first');
    }
  };

  #onIconSlot = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    if (slot.name === 'selected-icon') {
      this.toggleAttribute('has-selected-icon', slot.assignedNodes().length > 0);
    }
  };

  /**
   * Shows the chosen item's label on a `menu` tab.
   * @internal
   */
  syncMenuLabel(value: string): void {
    const item = this.#menuItems().find((el) => itemValue(el) === value);
    this.selectedLabel = item ? itemLabel(item) : '';
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('menu') && this.menu) {
      this.#adoptMenuItems();
      // The parent re-reads the items' values and labels once they are defined.
      menuLoad ??= import('../../menu.js');
      void menuLoad.then(() => (this.parentElement as UndElement | null)?.requestUpdate?.());
    }
    this.#applyRole();
    if (this.pattern === 'tabs') {
      this.setAttribute('aria-selected', String(this.selected));
      this.removeAttribute('aria-current');
    } else {
      // Astryx's navigation pattern: buttons, the selected one marked current.
      this.removeAttribute('aria-selected');
      if (this.selected) this.setAttribute('aria-current', 'true');
      else this.removeAttribute('aria-current');
    }
    if (this.menu) this.setAttribute('aria-haspopup', 'menu');
    else this.removeAttribute('aria-haspopup');
    if (this.disabled) this.setAttribute('aria-disabled', 'true');
    else this.removeAttribute('aria-disabled');
    this.setCustomState('selected', this.selected);
  }

  protected override render(): TemplateResult {
    const slots = html`<slot name="icon"></slot
      ><slot name="selected-icon" @slotchange=${this.#onIconSlot}></slot>`;
    if (this.menu) {
      return html`${slots}<span class="label"
          >${this.selected && this.selectedLabel ? this.selectedLabel : this.label}</span
        ><svg
          class="caret"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m4 6 4 4 4-4" /></svg
        ><und-menu part="menu" class="menu" @und-select=${this.#onMenuSelect}
          ><button
            slot="trigger"
            type="button"
            class="trigger"
            tabindex="-1"
            aria-label=${this.label}
          ></button></und-menu
        ><span class="indicator" aria-hidden="true"></span>`;
    }
    // The hidden bold twin keeps the tab as wide as its selected (semibold)
    // label, so selecting a tab does not shift its neighbours.
    return html`${slots}<span class="label"
        ><slot @slotchange=${this.#onLabelSlot}></slot
        ><span class="sizer" aria-hidden="true">${this.boldText}</span></span
      ><slot name="end"></slot><span class="indicator" aria-hidden="true"></span>`;
  }

  #onLabelSlot = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    this.boldText = slot
      .assignedNodes({ flatten: true })
      .map((node) => node.textContent ?? '')
      .join('')
      .replace(/\s+/g, ' ')
      .trim();
  };

  #onMenuSelect = (event: Event): void => {
    const value = (event as CustomEvent<{ value: string }>).detail.value;
    this.dispatchEvent(
      new CustomEvent('und-tab-menu-select', { bubbles: true, detail: { value } }),
    );
  };
}

/**
 * A panel of an `und-tabs` set, shown while its tab is selected. Panels are
 * in the tab order (`tabindex="0"`) so keyboard users can reach content that
 * has no focusable element.
 *
 * @summary The content of a tab.
 * @tag und-tab-panel
 * @slot - Panel content.
 */
export class UndTabPanel extends UndElement {
  static override tagName = 'und-tab-panel';
  static override styles = tabPanelStyles;

  static override properties = {
    value: { reflect: true },
  };

  /**
   * Matches the `value` of the tab that controls this panel. Defaults to the
   * panel's position.
   * @attr value
   */
  declare value: string;

  constructor() {
    super();
    this.value = '';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'tabpanel');
    if (!this.hasAttribute('tabindex')) this.tabIndex = 0;
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}

const tabKey = (tab: UndTab, index: number): string => tab.value || String(index);

/**
 * A tab strip. `und-tab` and `und-tab-panel` are light-DOM children, so the
 * tab to panel relationships stay in one tree.
 *
 * Semantics follow `pattern`. A strip without panels is a `<nav>` landmark
 * of buttons, the selected one marked `aria-current` (as Astryx's TabList).
 * A strip with `und-tab-panel` children, or `pattern="tabs"`, speaks the
 * WAI-ARIA tabs pattern (`tablist`, `tab`, `aria-selected`, `tabpanel`).
 *
 * The strip is one tab stop (roving tabindex). Arrow keys move focus between
 * tabs (mirrored in right-to-left text), Home and End jump to the ends, and
 * disabled tabs are skipped. Activation is manual by default: arrows only
 * move focus; Enter, Space or a click selects. `activation="automatic"`
 * keeps the earlier behaviour of selecting a tab when it receives focus.
 *
 * @summary Switches between panels of related content.
 * @tag und-tabs
 *
 * @slot - `und-tab-panel` elements.
 * @slot tab - `und-tab` elements (assigned automatically).
 *
 * @csspart tablist - The element with `role="tablist"`.
 * @csspart panels - The wrapper around the panels.
 *
 * @fires {CustomEvent<TabsChangeDetail>} und-change - The user selected another tab.
 *
 * @cssprop [--und-tabs-gap] - Gap between tabs.
 * @cssprop [--und-tabs-tab-height] - Minimum block size of a tab.
 * @cssprop [--und-tabs-tab-padding-inline] - Inline padding of a tab.
 * @cssprop [--und-tabs-font-weight] - Font weight of tab labels.
 * @cssprop [--und-tabs-indicator-width] - Thickness of the selected-tab indicator.
 * @cssprop [--und-tabs-indicator-color] - Color of the selected-tab indicator.
 * @cssprop [--und-tabs-panel-padding] - Space between the tab list and the panel.
 */
export class UndTabs extends UndElement {
  static override tagName = 'und-tabs';
  static override styles = tabsStyles;

  static override properties = {
    value: { reflect: true },
    orientation: { reflect: true },
    activation: { reflect: true },
    label: {},
    divider: { type: Boolean, reflect: true },
    layout: { reflect: true },
    size: { reflect: true },
    pattern: { reflect: true },
  };

  /**
   * `nav`: a navigation landmark of buttons marked with `aria-current`
   * (Astryx's default). `tabs`: the WAI-ARIA tabs pattern. Unset: `tabs`
   * when the element has `und-tab-panel` children, otherwise `nav`.
   * @attr pattern
   */
  declare pattern: TabsPattern | undefined;

  /**
   * `hug` (default) sizes tabs to their content; `fill` shares the width
   * equally.
   * @attr layout
   */
  declare layout: 'hug' | 'fill';

  /**
   * Tab size: `md` (default) or `lg`.
   * @attr size
   */
  declare size: 'md' | 'lg';

  /**
   * Value of the selected tab (its `value`, or its position). Defaults to the
   * first enabled tab.
   * @attr value
   */
  declare value: string;

  /**
   * Layout and arrow-key axis of the tab list.
   * @attr orientation
   */
  declare orientation: TabsOrientation;

  /**
   * `manual` (default) waits for Enter, Space or a click; `automatic` selects
   * a tab as soon as it receives focus (the behaviour before 0.5).
   * @attr activation
   */
  declare activation: TabsActivation;

  /**
   * Accessible name of the tab list. The `nav` pattern defaults to "Tabs".
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Draws a rail under a horizontal tab list (a vertical list always has one).
   * @attr divider
   */
  declare divider: boolean;

  readonly #dir = new LocaleDirController(this);
  /** True while the current keydown did not come from one of this element's tabs. */
  #foreignKey = false;
  readonly #rovingOptions: RovingTabindexOptions = {
    getItems: () => (this.#foreignKey ? [] : this.#tabs()),
    getDirection: () => this.#dir.dir,
    onActiveChange: (item) => {
      if (this.activation === 'automatic') this.#select(item as UndTab);
    },
  };

  constructor() {
    super();
    this.value = '';
    this.orientation = 'horizontal';
    this.activation = 'manual';
    this.divider = false;
    this.layout = 'hug';
    this.size = 'md';
    this.addEventListener('und-tab-menu-select', this.#onMenuSelect);
    // Registered before the roving controller's listener, so it runs first.
    this.addEventListener('keydown', this.#onKeydown);
    this.addEventListener('click', this.#onClick);
    this.addEventListener('focusout', this.#onFocusOut);
    new RovingTabindexController(this, this.#rovingOptions);
  }

  #tabs(): UndTab[] {
    return [...this.children].filter((el): el is UndTab => el.localName === 'und-tab');
  }

  /** The pattern in effect: the attribute, else `tabs` when there are panels. */
  get #effectivePattern(): TabsPattern {
    if (this.pattern === 'nav' || this.pattern === 'tabs') return this.pattern;
    return !isServer && this.#panels().length > 0 ? 'tabs' : 'nav';
  }

  #panels(): UndTabPanel[] {
    return [...this.children].filter((el): el is UndTabPanel => el.localName === 'und-tab-panel');
  }

  #ownTab(target: EventTarget | null): UndTab | undefined {
    return this.#tabs().find((tab) => tab === target);
  }

  #select(tab: UndTab): void {
    if (tab.disabled || tab.menu) return;
    const value = tabKey(tab, this.#tabs().indexOf(tab));
    if (value === this.value) return;
    this.value = value;
    this.emit<TabsChangeDetail>('und-change', { value });
  }

  #onKeydown = (event: KeyboardEvent): void => {
    const tab = this.#ownTab(event.target);
    // The roving controller listens on the host, so keys pressed inside a
    // panel (an input, a nested widget) must not move between tabs.
    this.#foreignKey = !tab;
    if (!tab || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.#select(tab);
    }
  };

  #onClick = (event: MouseEvent): void => {
    const tab = this.#ownTab((event.target as Element).closest?.('und-tab') ?? null);
    if (tab && !tab.menu) this.#select(tab);
  };

  #onMenuSelect = (event: Event): void => {
    const value = (event as CustomEvent<{ value: string }>).detail.value;
    if (value === this.value) return;
    this.value = value;
    this.emit<TabsChangeDetail>('und-change', { value });
  };

  #onFocusOut = (event: FocusEvent): void => {
    // Manual activation can leave the tab stop on a focused but unselected
    // tab; put it back on the selected tab once focus leaves the list.
    if (!this.#ownTab(event.relatedTarget)) this.#applyTabStops();
  };

  #onSlotChange = (): void => {
    this.requestUpdate();
  };

  protected override willUpdate(): void {
    if (isServer) return;
    const tabs = this.#tabs();
    if (
      tabs.length === 0 ||
      tabs.some((tab, i) =>
        tab.menu ? tab.menuValues.includes(this.value) : tabKey(tab, i) === this.value,
      )
    ) {
      return;
    }
    const first = tabs.find((tab) => !tab.disabled && !tab.menu);
    if (first) this.value = tabKey(first, tabs.indexOf(first));
  }

  protected override updated(): void {
    const tabs = this.#tabs();
    const panels = this.#panels();
    const pattern = this.#effectivePattern;
    const used = new Set<UndTabPanel>();
    tabs.forEach((tab, index) => {
      const key = tabKey(tab, index);
      const selected = tab.menu ? tab.menuValues.includes(this.value) : key === this.value;
      tab.selected = selected;
      tab.pattern = pattern;
      if (tab.menu) tab.syncMenuLabel(this.value);
      tab.id ||= createId('und-tab');
      const panel =
        panels.find((p) => p.value !== '' && p.value === key) ??
        panels.find((p, i) => p.value === '' && i === index);
      if (panel) {
        used.add(panel);
        panel.id ||= createId('und-tab-panel');
        // Outside the tabs pattern a panel is a region labelled by its tab.
        panel.setAttribute('role', pattern === 'tabs' ? 'tabpanel' : 'region');
        if (pattern === 'tabs') tab.setAttribute('aria-controls', panel.id);
        else tab.removeAttribute('aria-controls');
        panel.setAttribute('aria-labelledby', tab.id);
        panel.hidden = !selected;
      } else {
        tab.removeAttribute('aria-controls');
      }
    });
    for (const panel of panels) if (!used.has(panel)) panel.hidden = true;
    // The navigation pattern takes both arrow axes (as Astryx); the tabs
    // pattern keeps to its declared orientation.
    this.#rovingOptions.orientation =
      pattern === 'nav' ? 'both' : this.orientation === 'vertical' ? 'vertical' : 'horizontal';
    this.#applyTabStops();
  }

  #applyTabStops(): void {
    const tabs = this.#tabs();
    const stop = tabs.find((tab) => tab.selected && !tab.disabled) ?? tabs[0];
    for (const tab of tabs) tab.tabIndex = tab === stop ? 0 : -1;
  }

  protected override render(): TemplateResult {
    const actions = html`<div class="actions"><slot name="actions"></slot></div>`;
    const panels = html`<div part="panels" class="panels">
      <slot @slotchange=${this.#onSlotChange}></slot>
    </div>`;
    if (this.#effectivePattern === 'nav') {
      // aria-orientation is not allowed on the navigation role.
      return html`<nav part="tablist" class="tablist" aria-label=${this.label || 'Tabs'}>
          <div class="strip"><slot name="tab" @slotchange=${this.#onSlotChange}></slot></div>
          ${actions}
        </nav>
        ${panels}`;
    }
    // A tablist owns only tabs, so the actions sit beside it.
    return html`<div part="tablist" class="tablist">
        <div
          class="strip"
          role="tablist"
          aria-orientation=${this.orientation === 'vertical' ? 'vertical' : 'horizontal'}
          aria-label=${this.label || nothing}
        >
          <slot name="tab" @slotchange=${this.#onSlotChange}></slot>
        </div>
        ${actions}
      </div>
      ${panels}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-tabs': UndTabs;
    'und-tab': UndTab;
    'und-tab-panel': UndTabPanel;
  }
}
