/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { TypeaheadController } from '../../controllers/typeahead.js';
import { containsComposed, deepActiveElement, isServer } from '../../utils/ssr-safe.js';
import { treeItemStyles, treeListStyles } from './tree-list.styles.js';

export type TreeSelection = 'none' | 'single' | 'multiple';

export interface TreeSelectDetail {
  /** Values of every selected item, in document order. */
  value: string[];
  /** The item that was just selected or deselected. */
  item: UndTreeItem;
}

export interface TreeExpandDetail {
  expanded: boolean;
  value: string;
}

const CHEVRON = html`<svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  focusable="false"
>
  <path d="m9 18 6-6-6-6" />
</svg>`;

export type TreeDensity = 'compact' | 'balanced' | 'spacious';

/**
 * One node of an `und-tree-list`. Nest further `und-tree-item` elements
 * directly inside it to make a branch; they move themselves into the
 * `children` slot. The element is the `treeitem`: `aria-level`,
 * `aria-setsize`, `aria-posinset`, `aria-expanded` and `aria-selected` are
 * kept in sync for you.
 *
 * @summary A node in a tree list.
 * @tag und-tree-item
 *
 * @slot - The label.
 * @slot icon - An icon before the label.
 * @slot end - Content after the label (a badge, a chevron).
 * @slot children - Nested `und-tree-item` elements (assigned automatically).
 *
 * @csspart row - The row (indent, background, focus ring).
 * @csspart toggle - The expand and collapse chevron.
 * @csspart label - Wraps the label.
 * @csspart group - Wraps the child items.
 *
 * @cssprop [--und-tree-list-row-gap] - Vertical gap between rows (default 2px).
 * @cssprop [--und-tree-list-row-padding-block] - Block padding of a row (set by `density`).
 * @cssprop [--und-tree-list-row-height] - Minimum block size of a row.
 * @cssprop [--und-tree-list-indent] - Indent added per level.
 * @cssprop [--und-tree-list-radius] - Corner radius of a row.
 * @cssprop [--und-tree-list-hover-bg] - Row background on hover.
 * @cssprop [--und-tree-list-selected-bg] - Background of a selected row.
 *
 * @cssstate expanded - The branch is open.
 * @cssstate selected - The item is selected.
 * @cssstate loading - Children are being loaded.
 *
 * @fires {CustomEvent<TreeExpandDetail>} und-expand-change - The user opened or closed the branch.
 * @fires {CustomEvent<{ value: string }>} und-load-children - A lazy branch was opened and needs its children. Add the child items, or set `loading` to `false` (and `lazy` to `false` when there are none).
 * @fires {CustomEvent<{ value: string }>} und-activate - The user pressed Enter on the item.
 */
export class UndTreeItem extends UndElement {
  static override tagName = 'und-tree-item';
  static override styles = treeItemStyles;

  static override properties = {
    value: { reflect: true },
    expanded: { type: Boolean, reflect: true },
    selected: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    lazy: { type: Boolean, reflect: true },
    loading: { type: Boolean, reflect: true },
  };

  /**
   * Identifies the item in `und-select` events. Defaults to its label text.
   * @attr value
   */
  declare value: string;

  /**
   * Whether the branch is open.
   * @attr expanded
   */
  declare expanded: boolean;

  /**
   * Whether the item is selected (see `selection` on the tree).
   * @attr selected
   */
  declare selected: boolean;

  /**
   * Disables the item: it is skipped by the arrow keys and cannot be selected.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * The item has children that are not in the DOM yet. Opening it fires
   * `und-load-children`.
   * @attr lazy
   */
  declare lazy: boolean;

  /**
   * Children are loading: shows a spinner and sets `aria-busy`. Set by the
   * element when it asks for children; clear it when they arrive or fail.
   * @attr loading
   */
  declare loading: boolean;

  #loadRequested = false;
  #announceLoad = false;
  #tree: UndTreeList | null = null;

  constructor() {
    super();
    this.value = '';
    this.expanded = false;
    this.selected = false;
    this.disabled = false;
    this.lazy = false;
    this.loading = false;
  }

  /** The tree this item belongs to. */
  get tree(): UndTreeList | null {
    const tree = this.closest('und-tree-list');
    // An item can upgrade before its tree does; until then the element has no methods.
    return tree && typeof (tree as UndTreeList).requestSync === 'function' ? tree : null;
  }

  /** Direct child items. */
  get childItems(): UndTreeItem[] {
    return [...this.children].filter((el): el is UndTreeItem => el instanceof UndTreeItem);
  }

  /** True when the item can be opened: it has child items or loads them lazily. */
  get expandable(): boolean {
    return this.lazy || this.childItems.length > 0;
  }

  /** The label text (the default slot, without nested items). */
  get labelText(): string {
    let text = '';
    for (const node of this.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) text += node.textContent ?? '';
      else if (node instanceof Element && !node.hasAttribute('slot'))
        text += node.textContent ?? '';
    }
    return text.replace(/\s+/g, ' ').trim();
  }

  /** The value reported in events: `value`, or the label text. */
  get itemValue(): string {
    return this.value || this.labelText;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'treeitem');
    if (this.parentElement instanceof UndTreeItem && !this.slot) this.slot = 'children';
    this.#tree = this.tree;
    this.#tree?.requestSync?.();
    if (!this.#tree && this.closest('und-tree-list')) {
      void customElements.whenDefined('und-tree-list').then(() => {
        if (!this.isConnected) return;
        this.#tree = this.tree;
        this.#tree?.requestSync?.();
      });
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#tree?.requestSync?.();
    this.#tree = null;
  }

  /** Opens or closes the branch as the user's action (fires events). */
  setExpanded(expanded: boolean): void {
    if (this.disabled || !this.expandable || this.expanded === expanded) return;
    this.expanded = expanded;
    this.emit<TreeExpandDetail>('und-expand-change', { expanded, value: this.itemValue });
  }

  /** Fires `und-activate` (Enter pressed). Called by the tree. */
  announceActivate(): void {
    this.emit('und-activate', { value: this.itemValue });
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (isServer) return;
    if (changed.has('expanded')) {
      if (!this.expanded) this.#loadRequested = false;
      else if (this.lazy && !this.#loadRequested && this.childItems.length === 0) {
        this.#loadRequested = true;
        this.loading = true;
        this.#announceLoad = true;
      }
    }
    if (this.loading && this.childItems.length > 0) this.loading = false;
  }

  protected override updated(changed: PropertyValues<this>): void {
    const expandable = this.expandable;
    if (expandable) this.setAttribute('aria-expanded', String(this.expanded));
    else this.removeAttribute('aria-expanded');
    if (this.loading) this.setAttribute('aria-busy', 'true');
    else this.removeAttribute('aria-busy');
    if (this.disabled) this.setAttribute('aria-disabled', 'true');
    else this.removeAttribute('aria-disabled');
    this.setCustomState('expanded', this.expanded);
    this.setCustomState('selected', this.selected);
    this.setCustomState('loading', this.loading);

    if (changed.has('expanded') && !this.expanded) {
      // Focus inside a branch that just closed would be lost.
      const active = deepActiveElement();
      if (active && active !== this && containsComposed(this, active)) this.focus();
    }
    if (this.#announceLoad) {
      this.#announceLoad = false;
      this.emit('und-load-children', { value: this.itemValue });
    }
    if (
      changed.has('expanded') ||
      changed.has('selected') ||
      changed.has('disabled') ||
      changed.has('lazy')
    ) {
      this.tree?.requestSync();
    }
  }

  #onRowClick = (): void => {
    if (this.disabled) return;
    this.tree?.pointerActivate(this);
  };

  #onToggleClick = (event: MouseEvent): void => {
    event.stopPropagation();
    if (this.disabled) return;
    this.tree?.focusItem(this);
    this.setExpanded(!this.expanded);
  };

  #onChildrenChange = (): void => {
    this.requestUpdate();
    this.tree?.requestSync();
  };

  #onLabelChange = (): void => {
    this.requestUpdate();
  };

  protected override render(): TemplateResult {
    const hasChildren = isServer || this.childItems.length > 0;
    return html`<div part="row" class="row" @click=${this.#onRowClick}>
        <span
          part="toggle"
          class="toggle"
          aria-hidden="true"
          ?hidden=${!(this.lazy || hasChildren)}
          @click=${this.#onToggleClick}
          >${this.loading ? html`<span class="spinner"></span>` : CHEVRON}</span
        >
        <slot name="icon"></slot>
        <span part="label" class="label"><slot @slotchange=${this.#onLabelChange}></slot></span>
        <slot name="end"></slot>
      </div>
      <div
        part="group"
        class="group"
        role=${hasChildren ? 'group' : nothing}
        ?hidden=${!(this.expanded && hasChildren)}
      >
        <slot name="children" @slotchange=${this.#onChildrenChange}></slot>
      </div>`;
  }
}

/**
 * A tree view following the WAI-ARIA APG tree pattern, for hierarchies such
 * as file browsers, settings groups and category pickers. Up and Down Arrow
 * move between visible items, Right Arrow opens a branch or moves to its first
 * child, Left Arrow closes it or moves to its parent (both mirrored in
 * right-to-left text), Home and End jump to the ends, `*` opens every branch
 * at the current level, and typing jumps to an item by label. One item is in
 * the tab order.
 *
 * With `selection="single"` (default) Enter, Space or a click selects an item;
 * with `multiple`, Space or a click toggles it and Enter fires `und-activate`.
 * Branches can be lazy: opening one fires `und-load-children`.
 *
 * Use `und-tree-list` for hierarchical data with selection. For a site's
 * navigation use `und-side-nav`, which is a list of links, not a tree widget.
 *
 * @summary A hierarchical list with expandable branches and selection.
 * @tag und-tree-list
 *
 * @slot - `und-tree-item` elements.
 *
 * @fires {CustomEvent<TreeSelectDetail>} und-select - The user selected or deselected an item.
 */
export class UndTreeList extends UndElement {
  static override tagName = 'und-tree-list';
  static override styles = treeListStyles;

  static override properties = {
    label: {},
    selection: { reflect: true },
    density: { reflect: true },
    variant: { reflect: true },
  };

  /**
   * `line-guides` (default) draws a hairline under each parent's chevron;
   * `no-guides` leaves the nested items without one.
   * @attr variant
   */
  declare variant: 'line-guides' | 'no-guides';

  /**
   * Accessible name of the tree (localise it).
   * @attr label
   */
  declare label: string | undefined;

  /**
   * `single` keeps one selected item, `multiple` allows many, `none` turns
   * selection off (items are only expanded and activated).
   * @attr selection
   */
  declare selection: TreeSelection;

  /**
   * Row height: `compact` (4 px row padding), `balanced` (8 px, default) or
   * `spacious` (12 px).
   * @attr density
   */
  declare density: TreeDensity;

  readonly #dir = new LocaleDirController(this);
  #active: UndTreeItem | null = null;
  #syncQueued = false;

  readonly #typeahead = new TypeaheadController(this, {
    listen: false,
    getItems: () => this.#navigable(),
    getActiveIndex: () => this.#navigable().findIndex((item) => item === this.#active),
    onMatch: (_index, item) => this.focusItem(item as UndTreeItem),
    getLabel: (item) => (item as UndTreeItem).labelText,
    getLocale: () => this.#dir.lang || undefined,
  });

  constructor() {
    super();
    this.selection = 'single';
    this.density = 'balanced';
    this.variant = 'line-guides';
  }

  /** The values of the selected items. Setting it selects the items with those values. */
  get value(): string[] {
    return this.#items()
      .filter((item) => item.selected)
      .map((item) => item.itemValue);
  }

  set value(values: string[]) {
    const wanted = new Set(values);
    let taken = false;
    for (const item of this.#items()) {
      const on = wanted.has(item.itemValue) && (this.selection !== 'single' || !taken);
      if (on) taken = true;
      item.selected = on;
    }
    this.requestSync();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.setAttribute('role', 'tree');
    this.addEventListener('keydown', this.#onKeydown);
    this.addEventListener('focusin', this.#onFocusIn);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('keydown', this.#onKeydown);
    this.removeEventListener('focusin', this.#onFocusIn);
  }

  /** Re-applies levels, sizes, selection state and the tab stop after the next update. */
  requestSync(): void {
    if (this.#syncQueued) return;
    this.#syncQueued = true;
    this.requestUpdate();
  }

  protected override updated(): void {
    this.#syncQueued = false;
    if (isServer) return;
    this.#sync();
  }

  #items(): UndTreeItem[] {
    return [...this.querySelectorAll('und-tree-item')].filter(
      (el): el is UndTreeItem => el instanceof UndTreeItem,
    );
  }

  #isVisible(item: UndTreeItem): boolean {
    if (item.hidden) return false;
    for (let p = item.parentElement; p && p !== this; p = p.parentElement) {
      if (p instanceof UndTreeItem && (!p.expanded || p.hidden)) return false;
    }
    return true;
  }

  /** Items the arrow keys can reach: visible and enabled, in order. */
  #navigable(): UndTreeItem[] {
    return this.#items().filter((item) => this.#isVisible(item) && !item.disabled);
  }

  #sync(): void {
    if (this.selection === 'multiple') this.setAttribute('aria-multiselectable', 'true');
    else this.removeAttribute('aria-multiselectable');
    if (this.label) this.setAttribute('aria-label', this.label);

    const items = this.#items();
    if (this.selection === 'single') {
      let seen = false;
      for (const item of items) {
        if (!item.selected) continue;
        if (seen) item.selected = false;
        seen = true;
      }
    }
    for (const item of items) {
      let level = 1;
      let parent: Element | null = item.parentElement;
      while (parent && parent !== this) {
        if (parent instanceof UndTreeItem) level += 1;
        parent = parent.parentElement;
      }
      const siblings = [...(item.parentElement?.children ?? [])].filter(
        (el) => el instanceof UndTreeItem,
      );
      item.setAttribute('aria-level', String(level));
      item.setAttribute('aria-setsize', String(siblings.length));
      item.setAttribute('aria-posinset', String(siblings.indexOf(item) + 1));
      item.style.setProperty('--_level', String(level));
      if (this.selection === 'none') item.removeAttribute('aria-selected');
      else item.setAttribute('aria-selected', String(item.selected));
    }
    this.#applyTabStop(items);
  }

  #applyTabStop(items: UndTreeItem[] = this.#items()): void {
    const navigable = this.#navigable();
    let stop = this.#active;
    if (stop && !navigable.includes(stop)) {
      // A collapsed or removed branch: fall back to its closest visible ancestor.
      let ancestor: Element | null = stop.isConnected ? stop.parentElement : null;
      stop = null;
      while (ancestor && ancestor !== this) {
        if (ancestor instanceof UndTreeItem && navigable.includes(ancestor)) {
          stop = ancestor;
          break;
        }
        ancestor = ancestor.parentElement;
      }
    }
    stop ??= navigable.find((item) => item.selected) ?? navigable[0] ?? null;
    this.#active = stop;
    for (const item of items) {
      if (item.disabled) item.removeAttribute('tabindex');
      else item.tabIndex = item === stop ? 0 : -1;
    }
  }

  /** Moves focus (and the tab stop) to `item`. */
  focusItem(item: UndTreeItem): void {
    if (item.disabled) return;
    this.#active = item;
    this.#applyTabStop();
    item.focus();
  }

  /** Pointer selection of a row (called by the item). */
  pointerActivate(item: UndTreeItem): void {
    this.focusItem(item);
    this.#choose(item);
  }

  #choose(item: UndTreeItem): void {
    if (this.selection === 'none' || item.disabled) return;
    if (this.selection === 'single') {
      if (item.selected) return;
      for (const other of this.#items()) other.selected = other === item;
    } else {
      item.selected = !item.selected;
    }
    for (const other of this.#items()) {
      other.setAttribute('aria-selected', String(other.selected));
    }
    this.emit<TreeSelectDetail>('und-select', { value: this.value, item });
  }

  #onFocusIn = (event: FocusEvent): void => {
    const item = event.composedPath().find((node) => node instanceof UndTreeItem);
    if (item instanceof UndTreeItem && item !== this.#active && !item.disabled) {
      this.#active = item;
      this.#applyTabStop();
    }
  };

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const item = event.target;
    if (!(item instanceof UndTreeItem) || item.disabled) return;
    const nav = this.#navigable();
    const index = nav.indexOf(item);
    if (index === -1) return;
    const rtl = this.#dir.isRtl;
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const back = rtl ? 'ArrowRight' : 'ArrowLeft';
    const focusAt = (target: UndTreeItem | undefined): void => {
      if (target) this.focusItem(target);
    };

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        focusAt(nav[index + 1]);
        return;
      case 'ArrowUp':
        event.preventDefault();
        focusAt(nav[index - 1]);
        return;
      case 'Home':
        event.preventDefault();
        focusAt(nav[0]);
        return;
      case 'End':
        event.preventDefault();
        focusAt(nav.at(-1));
        return;
      case forward:
        event.preventDefault();
        if (!item.expandable) return;
        if (!item.expanded) item.setExpanded(true);
        else focusAt(item.childItems.find((child) => nav.includes(child)));
        return;
      case back: {
        event.preventDefault();
        if (item.expandable && item.expanded) {
          item.setExpanded(false);
          return;
        }
        const parent = item.parentElement;
        if (parent instanceof UndTreeItem) focusAt(parent);
        return;
      }
      case 'Enter':
        event.preventDefault();
        this.#choose(item);
        item.announceActivate();
        return;
      case '*': {
        event.preventDefault();
        const siblings = [...(item.parentElement?.children ?? [])].filter(
          (el): el is UndTreeItem => el instanceof UndTreeItem,
        );
        for (const sibling of siblings) sibling.setExpanded(true);
        return;
      }
      default:
        break;
    }
    if (event.key === ' ' && this.#typeahead.buffer === '') {
      event.preventDefault();
      this.#choose(item);
      return;
    }
    this.#typeahead.handleKeydown(event);
  };

  protected override render(): TemplateResult {
    return html`<slot @slotchange=${() => this.requestSync()}></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-tree-list': UndTreeList;
    'und-tree-item': UndTreeItem;
  }
}
