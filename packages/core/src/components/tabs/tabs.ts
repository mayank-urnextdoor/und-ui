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

export type TabsOrientation = 'horizontal' | 'vertical';
export type TabsActivation = 'automatic' | 'manual';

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
 */
export class UndTab extends UndElement {
  static override tagName = 'und-tab';
  static override styles = tabStyles;

  static override properties = {
    value: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    selected: { type: Boolean, reflect: true },
  };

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
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.slot) this.slot = 'tab';
    // Roles and states are set as attributes (not only through
    // ElementInternals) so every engine, axe and test tooling read them.
    this.setAttribute('role', 'tab');
  }

  protected override updated(): void {
    this.setAttribute('aria-selected', String(this.selected));
    if (this.disabled) this.setAttribute('aria-disabled', 'true');
    else this.removeAttribute('aria-disabled');
    this.setCustomState('selected', this.selected);
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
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
 * Tabs following the APG tabs pattern. `und-tab` and `und-tab-panel` are
 * light-DOM children, so the tab to panel relationships stay in one tree.
 * Arrow keys move between tabs (mirrored in right-to-left text), Home and End
 * jump to the ends, and disabled tabs are skipped. With
 * `activation="automatic"` a tab is selected when it receives focus; with
 * `manual`, Enter or Space selects it.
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
  };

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
   * `automatic` selects a tab when it receives focus; `manual` waits for
   * Enter or Space.
   * @attr activation
   */
  declare activation: TabsActivation;

  /**
   * Accessible name of the tab list.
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
      if (this.activation !== 'manual') this.#select(item as UndTab);
    },
  };

  constructor() {
    super();
    this.value = '';
    this.orientation = 'horizontal';
    this.activation = 'automatic';
    this.divider = false;
    // Registered before the roving controller's listener, so it runs first.
    this.addEventListener('keydown', this.#onKeydown);
    this.addEventListener('click', this.#onClick);
    this.addEventListener('focusout', this.#onFocusOut);
    new RovingTabindexController(this, this.#rovingOptions);
  }

  #tabs(): UndTab[] {
    return [...this.children].filter((el): el is UndTab => el.localName === 'und-tab');
  }

  #panels(): UndTabPanel[] {
    return [...this.children].filter((el): el is UndTabPanel => el.localName === 'und-tab-panel');
  }

  #ownTab(target: EventTarget | null): UndTab | undefined {
    return this.#tabs().find((tab) => tab === target);
  }

  #select(tab: UndTab): void {
    if (tab.disabled) return;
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
    if (tab) this.#select(tab);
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
    if (tabs.length === 0 || tabs.some((tab, i) => tabKey(tab, i) === this.value)) return;
    const first = tabs.find((tab) => !tab.disabled);
    if (first) this.value = tabKey(first, tabs.indexOf(first));
  }

  protected override updated(): void {
    const tabs = this.#tabs();
    const panels = this.#panels();
    const used = new Set<UndTabPanel>();
    tabs.forEach((tab, index) => {
      const key = tabKey(tab, index);
      const selected = key === this.value;
      tab.selected = selected;
      tab.id ||= createId('und-tab');
      const panel =
        panels.find((p) => p.value !== '' && p.value === key) ??
        panels.find((p, i) => p.value === '' && i === index);
      if (panel) {
        used.add(panel);
        panel.id ||= createId('und-tab-panel');
        tab.setAttribute('aria-controls', panel.id);
        panel.setAttribute('aria-labelledby', tab.id);
        panel.hidden = !selected;
      } else {
        tab.removeAttribute('aria-controls');
      }
    });
    for (const panel of panels) if (!used.has(panel)) panel.hidden = true;
    this.#rovingOptions.orientation = this.orientation === 'vertical' ? 'vertical' : 'horizontal';
    this.#applyTabStops();
  }

  #applyTabStops(): void {
    const tabs = this.#tabs();
    const stop = tabs.find((tab) => tab.selected && !tab.disabled) ?? tabs[0];
    for (const tab of tabs) tab.tabIndex = tab === stop ? 0 : -1;
  }

  protected override render(): TemplateResult {
    return html`<div
        part="tablist"
        class="tablist"
        role="tablist"
        aria-orientation=${this.orientation === 'vertical' ? 'vertical' : 'horizontal'}
        aria-label=${this.label || nothing}
      >
        <slot name="tab" @slotchange=${this.#onSlotChange}></slot>
      </div>
      <div part="panels" class="panels"><slot @slotchange=${this.#onSlotChange}></slot></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-tabs': UndTabs;
    'und-tab': UndTab;
    'und-tab-panel': UndTabPanel;
  }
}
