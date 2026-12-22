/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { announce } from '../../controllers/live-announcer.js';
import { isServer } from '../../utils/ssr-safe.js';
import { CLOSE_GLYPH, strokeIcon } from '../shared/status-icons.js';
import { createStrings, formatString } from '../shared/strings.js';
import { transferListStyles } from './transfer-list.styles.js';

/** One option of a transfer list. */
export interface TransferListOption {
  value: string;
  label: string;
  /** Searchable text that is not shown. */
  description?: string;
  /** Heading the option is listed under on the available side. */
  group?: string;
  /** Pins the option to its side: it cannot be added or removed. */
  transferDisabled?: boolean;
  /** Why the option cannot move (the tooltip of its disabled button). */
  disabledMessage?: string;
  /** Keeps the option in its place among the selected options. */
  fixed?: boolean;
}

export interface TransferListChangeDetail {
  /** The selected values after the change, in order. */
  value: string[];
  /** What happened. */
  action: 'add' | 'remove' | 'add-all' | 'clear' | 'move';
}

const strings = createStrings({
  selected: 'Selected',
  available: 'Available',
  search: 'Search {label}',
  searchPlaceholder: 'Search…',
  add: 'Add {label}',
  remove: 'Remove {label}',
  addAll: 'Add all',
  clear: 'Clear',
  reorder: 'Reorder {label}',
  reorderHint: 'Drag it, or use the up and down arrow keys, to move it.',
  moved: '{label} moved to position {position} of {count}',
  added: '{label} added',
  removed: '{label} removed',
  selectedEmpty: 'No selected options',
  availableEmpty: 'No available options',
  noResults: 'No results',
  ungrouped: 'Other',
});

/** Replaces some built-in English strings of `und-transfer-list`. */
export const setTransferListStrings = strings.set;

const PLUS_GLYPH = svg`<path d="M5 12h14M12 5v14"/>`;
const GRIP_GLYPH = svg`<circle cx="9" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="18" r="1"/>`;

/**
 * Two lists side by side: the selected options, in order, and the available
 * ones. Each row has a button that moves it to the other side; `select-all`
 * adds an "Add all" action and `clearable` a "Clear" action; `search` adds a
 * field that filters both lists; `reorderable` lets the selected options be
 * reordered with a handle (Up and Down Arrow keys on the handle). Narrow
 * containers stack the two lists.
 *
 * Options come from `<option>` children (`selected` ones start selected,
 * `data-group` puts an option under a heading on the available side,
 * `data-description` adds search text, `disabled` pins an option to its
 * side, `data-fixed` keeps it in its place) or the `options` property. The
 * form receives one entry per selected value under `name`.
 *
 * @summary Chooses and orders a subset of options with two lists.
 * @tag und-transfer-list
 *
 * @slot - `<option>` elements.
 *
 * @csspart label - The label of the control.
 * @csspart description - The description.
 * @csspart search - The search field.
 * @csspart panel - Each of the two lists' panels.
 * @csspart panel-header - The heading row of a panel.
 * @csspart action - The "Add all" and "Clear" actions.
 * @csspart list - Each list.
 * @csspart row - Each option row.
 * @csspart row-button - The add or remove button of a row.
 * @csspart handle - The reorder handle of a selected row.
 * @csspart group-label - A group heading on the available side.
 * @csspart empty - The empty message of a list.
 *
 * @cssprop [--und-transfer-list-panel-min-block-size] - Minimum height of each list (12rem).
 * @cssprop [--und-transfer-list-panel-max-block-size] - Maximum height of each list before it scrolls (20rem).
 *
 * @fires input - The selection changed by user action.
 * @fires change - The selection changed by user action.
 * @fires {CustomEvent<TransferListChangeDetail>} und-change - The selection changed; says how.
 */
export class UndTransferList extends UndElement {
  static override tagName = 'und-transfer-list';
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...UndElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = transferListStyles;

  static override properties = {
    value: { attribute: false, noAccessor: true },
    options: { attribute: false },
    label: {},
    labelHidden: { type: Boolean, attribute: 'label-hidden', reflect: true },
    description: {},
    name: { reflect: true },
    selectedLabel: { attribute: 'selected-label' },
    availableLabel: { attribute: 'available-label' },
    search: { type: Boolean, reflect: true },
    searchLabel: { attribute: 'search-label' },
    searchPlaceholder: { attribute: 'search-placeholder' },
    selectAll: { type: Boolean, attribute: 'select-all', reflect: true },
    clearable: { type: Boolean, reflect: true },
    reorderable: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    selectedEmptyText: { attribute: 'selected-empty-text' },
    availableEmptyText: { attribute: 'available-empty-text' },
    noResultsText: { attribute: 'no-results-text' },
  };

  /** Options as data. When set, `<option>` children are ignored. */
  declare options: TransferListOption[] | undefined;

  /**
   * Accessible name of the whole control, shown above it.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Hides the label visually; it stays the accessible name.
   * @attr label-hidden
   */
  declare labelHidden: boolean;

  /**
   * Supporting text under the label.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Form field name; each selected value is submitted as its own entry.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Heading of the selected list. Default "Selected".
   * @attr selected-label
   */
  declare selectedLabel: string | undefined;

  /**
   * Heading of the available list. Default "Available".
   * @attr available-label
   */
  declare availableLabel: string | undefined;

  /**
   * Shows a search field that filters both lists by label, description and group.
   * @attr search
   */
  declare search: boolean;

  /**
   * Accessible name of the search field. Default "Search {label}".
   * @attr search-label
   */
  declare searchLabel: string | undefined;

  /**
   * Placeholder of the search field.
   * @attr search-placeholder
   */
  declare searchPlaceholder: string | undefined;

  /**
   * Shows "Add all" for the available options that can move.
   * @attr select-all
   */
  declare selectAll: boolean;

  /**
   * Shows "Clear" for the selected options that can move.
   * @attr clearable
   */
  declare clearable: boolean;

  /**
   * Lets the selected options be reordered with a handle on each row.
   * @attr reorderable
   */
  declare reorderable: boolean;

  /**
   * Disables every transfer, reorder and bulk action.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Shown while nothing is selected.
   * @attr selected-empty-text
   */
  declare selectedEmptyText: string | undefined;

  /**
   * Shown while every option is selected.
   * @attr available-empty-text
   */
  declare availableEmptyText: string | undefined;

  /**
   * Shown in a list while the search matches none of its options.
   * @attr no-results-text
   */
  declare noResultsText: string | undefined;

  #value: string[] = [];
  #valueSet = false;
  #lightOptions: TransferListOption[] = [];
  #lightSelected: string[] = [];
  #query = '';
  #observer: MutationObserver | undefined;
  #focusAfter: string | undefined;

  constructor() {
    super();
    this.labelHidden = false;
    this.search = false;
    this.selectAll = false;
    this.clearable = false;
    this.reorderable = false;
    this.disabled = false;
  }

  /** The selected values, in order. Until it is set, `<option selected>` children are selected. */
  get value(): string[] {
    return this.#value;
  }

  set value(next: string[]) {
    this.#valueSet = true;
    const old = this.#value;
    this.#value = [...next];
    this.requestUpdate('value', old);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.#observer ??= new MutationObserver(() => this.#readLight());
    this.#observer.observe(this, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: [
        'value',
        'label',
        'disabled',
        'selected',
        'data-group',
        'data-description',
        'data-fixed',
      ],
    });
    this.#readLight();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
  }

  /** @internal */
  formResetCallback(): void {
    this.#valueSet = false;
    this.#value = [...this.#lightSelected];
    this.requestUpdate();
  }

  #readLight(): void {
    if (isServer) return;
    const nodes = [...this.querySelectorAll<HTMLOptionElement>(':scope > option')];
    this.#lightOptions = nodes.map((option) => ({
      value: option.value,
      label: option.label || option.value,
      ...(option.dataset['description'] ? { description: option.dataset['description'] } : {}),
      ...(option.dataset['group'] ? { group: option.dataset['group'] } : {}),
      ...(option.disabled ? { transferDisabled: true } : {}),
      ...(option.title ? { disabledMessage: option.title } : {}),
      ...(option.hasAttribute('data-fixed') ? { fixed: true } : {}),
    }));
    this.#lightSelected = nodes.filter((o) => o.defaultSelected).map((o) => o.value);
    if (!this.#valueSet) this.#value = [...this.#lightSelected];
    this.requestUpdate();
  }

  get #all(): TransferListOption[] {
    return this.options ?? this.#lightOptions;
  }

  #byValue(value: string): TransferListOption | undefined {
    return this.#all.find((option) => option.value === value);
  }

  #matches(option: TransferListOption): boolean {
    const query = this.#query.trim().toLocaleLowerCase();
    if (!query) return true;
    return [option.label, option.description, option.group]
      .filter((text): text is string => typeof text === 'string')
      .some((text) => text.toLocaleLowerCase().includes(query));
  }

  protected override updated(_changed: PropertyValues<this>): void {
    if (!isServer) {
      if (this.name && this.#value.length > 0) {
        const data = new FormData();
        for (const value of this.#value) data.append(this.name, value);
        this.internals.setFormValue(data);
      } else {
        this.internals.setFormValue(null);
      }
    }
    if (this.#focusAfter) {
      const target = this.renderRoot.querySelector<HTMLElement>(this.#focusAfter);
      this.#focusAfter = undefined;
      target?.focus();
    }
  }

  #commit(next: string[], action: TransferListChangeDetail['action'], message: string): void {
    this.#valueSet = true;
    const old = this.#value;
    this.#value = next;
    this.requestUpdate('value', old);
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.dispatchEvent(new Event('change', { bubbles: true }));
    this.emit<TransferListChangeDetail>('und-change', { value: [...next], action });
    if (message) void announce(message);
  }

  /** After a row leaves a list, focus its neighbour's button (or the list). */
  #focusNeighbour(side: 'selected' | 'available', values: string[], index: number): void {
    const next = values[index + 1] ?? values[index - 1];
    this.#focusAfter = next
      ? `[data-side="${side}"] [data-value="${CSS.escape(next)}"] .row-button`
      : `[data-side="${side}"]`;
  }

  #add(option: TransferListOption): void {
    if (this.disabled || option.transferDisabled) return;
    const available = this.#available.map((o) => o.value);
    this.#focusNeighbour('available', available, available.indexOf(option.value));
    this.#commit(
      [...this.#value, option.value],
      'add',
      formatString(strings.get().added, { label: option.label }),
    );
  }

  #remove(option: TransferListOption): void {
    if (this.disabled || option.transferDisabled) return;
    const selected = this.#selected.map((o) => o.value);
    this.#focusNeighbour('selected', selected, selected.indexOf(option.value));
    this.#commit(
      this.#value.filter((v) => v !== option.value),
      'remove',
      formatString(strings.get().removed, { label: option.label }),
    );
  }

  #addAll = (): void => {
    const adding = this.#available.filter((o) => !o.transferDisabled).map((o) => o.value);
    if (this.disabled || adding.length === 0) return;
    this.#commit([...this.#value, ...adding], 'add-all', '');
  };

  #clear = (): void => {
    const kept = this.#value.filter((v) => this.#byValue(v)?.transferDisabled);
    if (this.disabled || kept.length === this.#value.length) return;
    this.#commit(kept, 'clear', '');
  };

  #onHandleKeydown(event: KeyboardEvent, option: TransferListOption): void {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    if (this.disabled || option.fixed || this.#query.trim()) return;
    const from = this.#value.indexOf(option.value);
    this.#move(option, from + (event.key === 'ArrowUp' ? -1 : 1));
  }

  /** True when `option` may move from its place to index `to` (no fixed row in between). */
  #canMove(option: TransferListOption, to: number): boolean {
    const from = this.#value.indexOf(option.value);
    if (from < 0 || to < 0 || to >= this.#value.length || to === from) return false;
    const [lo, hi] = from < to ? [from + 1, to] : [to, from - 1];
    for (let i = lo; i <= hi; i += 1) {
      if (this.#byValue(this.#value[i] ?? '')?.fixed) return false;
    }
    return true;
  }

  #move(option: TransferListOption, to: number): void {
    if (!this.#canMove(option, to)) return;
    const from = this.#value.indexOf(option.value);
    const next = [...this.#value];
    next.splice(from, 1);
    next.splice(to, 0, option.value);
    this.#focusAfter = `[data-side="selected"] [data-value="${CSS.escape(option.value)}"] .handle`;
    this.#commit(
      next,
      'move',
      formatString(strings.get().moved, {
        label: option.label,
        position: String(to + 1),
        count: String(next.length),
      }),
    );
  }

  // ------------------------------------------------------------ pointer drag

  /** A pointer drag of a selected row by its handle. */
  #drag:
    | {
        option: TransferListOption;
        pointerId: number;
        handle: HTMLElement;
        ghost: HTMLElement;
        grabY: number;
        to: number;
      }
    | undefined;

  #onHandlePointerDown(event: PointerEvent, option: TransferListOption): void {
    if (event.button !== 0 || this.disabled || option.fixed || this.#query.trim()) return;
    const handle = event.currentTarget as HTMLElement;
    const row = handle.closest<HTMLElement>('.row');
    if (!row) return;
    event.preventDefault();
    try {
      handle.setPointerCapture(event.pointerId);
    } catch {
      // A synthetic or already released pointer cannot be captured; the drag still works.
    }
    const box = row.getBoundingClientRect();
    // A copy of the row follows the pointer; the row itself dims in place.
    const ghost = row.cloneNode(true) as HTMLElement;
    ghost.classList.add('drag-ghost');
    ghost.removeAttribute('part');
    ghost.setAttribute('aria-hidden', 'true');
    ghost.style.inlineSize = `${box.width}px`;
    ghost.style.left = `${row.offsetLeft}px`;
    ghost.style.top = `${row.offsetTop}px`;
    row.after(ghost);
    row.toggleAttribute('data-dragging', true);
    this.#drag = {
      option,
      pointerId: event.pointerId,
      handle,
      ghost,
      grabY: event.clientY,
      to: this.#value.indexOf(option.value),
    };
  }

  #onHandlePointerMove = (event: PointerEvent): void => {
    const drag = this.#drag;
    if (!drag || event.pointerId !== drag.pointerId) return;
    drag.ghost.style.translate = `0 ${event.clientY - drag.grabY}px`;
    const rows = [
      ...this.renderRoot.querySelectorAll<HTMLElement>(
        '[data-side="selected"] .row:not(.drag-ghost)',
      ),
    ];
    // The insertion point is before the first row whose middle is below the pointer.
    let slot = rows.findIndex((row) => {
      const box = row.getBoundingClientRect();
      return event.clientY < box.top + box.height / 2;
    });
    if (slot === -1) slot = rows.length;
    const from = this.#value.indexOf(drag.option.value);
    const to = slot > from ? slot - 1 : slot;
    drag.to = this.#canMove(drag.option, to) ? to : from;
    for (const row of rows) {
      row.removeAttribute('data-drop');
    }
    if (drag.to !== from) {
      const target = rows[drag.to];
      target?.setAttribute('data-drop', drag.to > from ? 'after' : 'before');
    }
  };

  #onHandlePointerUp = (event: PointerEvent): void => {
    const drag = this.#drag;
    if (!drag || event.pointerId !== drag.pointerId) return;
    this.#drag = undefined;
    drag.ghost.remove();
    for (const row of this.renderRoot.querySelectorAll<HTMLElement>('.row')) {
      row.removeAttribute('data-dragging');
      row.removeAttribute('data-drop');
    }
    if (drag.handle.hasPointerCapture(event.pointerId))
      drag.handle.releasePointerCapture(event.pointerId);
    if (event.type === 'pointerup') this.#move(drag.option, drag.to);
  };

  #onSearch = (event: Event): void => {
    this.#query = (event.target as HTMLInputElement).value;
    this.requestUpdate();
  };

  get #selected(): TransferListOption[] {
    return this.#value
      .map((value) => this.#byValue(value))
      .filter((option): option is TransferListOption => !!option && this.#matches(option));
  }

  get #available(): TransferListOption[] {
    return this.#all.filter(
      (option) => !this.#value.includes(option.value) && this.#matches(option),
    );
  }

  #renderRow(option: TransferListOption, side: 'selected' | 'available'): TemplateResult {
    const s = strings.get();
    const add = side === 'available';
    const movable = side === 'selected' && this.reorderable && !this.#query.trim() && !option.fixed;
    const blocked = this.disabled || option.transferDisabled;
    return html`<li
      part="row"
      class="row"
      data-value=${option.value}
      ?data-pinned=${option.transferDisabled}
    >
      ${
        side === 'selected' && this.reorderable
          ? movable
            ? html`<button
                part="handle"
                class="handle"
                type="button"
                aria-label=${formatString(s.reorder, { label: option.label })}
                aria-describedby="reorder-hint"
                ?disabled=${this.disabled}
                @keydown=${(event: KeyboardEvent) => this.#onHandleKeydown(event, option)}
                @pointerdown=${(event: PointerEvent) => this.#onHandlePointerDown(event, option)}
                @pointermove=${this.#onHandlePointerMove}
                @pointerup=${this.#onHandlePointerUp}
                @pointercancel=${this.#onHandlePointerUp}
              >
                ${strokeIcon(GRIP_GLYPH)}
              </button>`
            : html`<span class="handle-space"></span>`
          : nothing
      }
      <span class="row-label">${option.label}</span>
      <button
        part="row-button"
        class="row-button"
        type="button"
        aria-label=${formatString(add ? s.add : s.remove, { label: option.label })}
        title=${(option.transferDisabled && option.disabledMessage) || nothing}
        aria-disabled=${blocked ? 'true' : nothing}
        @click=${() => (add ? this.#add(option) : this.#remove(option))}
      >
        ${strokeIcon(add ? PLUS_GLYPH : CLOSE_GLYPH)}
      </button>
    </li>`;
  }

  #renderAvailable(options: TransferListOption[]): TemplateResult[] {
    const s = strings.get();
    const groups = new Map<string | undefined, TransferListOption[]>();
    for (const option of options) {
      const list = groups.get(option.group) ?? [];
      list.push(option);
      groups.set(option.group, list);
    }
    const headed = groups.size > 1 || !groups.has(undefined);
    return [...groups].map(
      ([group, items]) =>
        html`${
          headed
            ? html`<li part="group-label" class="group-label" role="presentation">
                ${group ?? s.ungrouped}
              </li>`
            : nothing
        }${items.map((option) => this.#renderRow(option, 'available'))}`,
    );
  }

  protected override render(): TemplateResult {
    const s = strings.get();
    const selected = this.#selected;
    const available = this.#available;
    const searching = Boolean(this.#query.trim());
    const selectedLabel = this.selectedLabel ?? s.selected;
    const availableLabel = this.availableLabel ?? s.available;
    const canClear = this.#value.some((v) => {
      const option = this.#byValue(v);
      return option && !option.transferDisabled;
    });
    const canAddAll = available.some((o) => !o.transferDisabled);
    const empty = (text: string): TemplateResult => html`<p part="empty" class="empty">${text}</p>`;
    return html`<div
      class="root"
      role="group"
      aria-labelledby="label"
      aria-describedby=${this.description ? 'description' : nothing}
    >
      ${
        this.label || this.description
          ? html`<div class="heading" ?data-hidden=${this.labelHidden}>
              <span id="label" part="label" class="label">${this.label ?? ''}</span>
              ${this.description ? html`<span id="description" part="description" class="description">${this.description}</span>` : nothing}
            </div>`
          : nothing
      }
      ${
        this.search
          ? html`<div class="controls">
              <label class="search-field">
                <svg
                  class="search-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  part="search"
                  class="search"
                  type="search"
                  role="searchbox"
                  aria-label=${this.searchLabel ?? formatString(s.search, { label: this.label ?? '' })}
                  placeholder=${this.searchPlaceholder ?? s.searchPlaceholder}
                  autocomplete="off"
                  .value=${this.#query}
                  @input=${this.#onSearch}
                />
              </label>
            </div>`
          : nothing
      }
      <span id="reorder-hint" hidden>${s.reorderHint}</span>
      <div class="panels">
        <div
          part="panel"
          class="panel"
          data-side="selected"
          role="group"
          aria-labelledby="selected-heading"
          tabindex="-1"
        >
          <div part="panel-header" class="panel-header">
            <span id="selected-heading" class="panel-heading">${selectedLabel}</span>
            ${
              this.clearable
                ? html`<button
                    part="action"
                    class="action"
                    type="button"
                    aria-disabled=${!canClear || this.disabled ? 'true' : nothing}
                    @click=${this.#clear}
                  >
                    ${s.clear}
                  </button>`
                : nothing
            }
          </div>
          <div class="panel-body">
            ${
              selected.length > 0
                ? html`<ul part="list" class="list" aria-labelledby="selected-heading">
                    ${selected.map((option) => this.#renderRow(option, 'selected'))}
                  </ul>`
                : empty(
                    searching
                      ? (this.noResultsText ?? s.noResults)
                      : (this.selectedEmptyText ?? s.selectedEmpty),
                  )
            }
          </div>
        </div>
        <div
          part="panel"
          class="panel divider"
          data-side="available"
          role="group"
          aria-labelledby="available-heading"
          tabindex="-1"
        >
          <div part="panel-header" class="panel-header">
            <span id="available-heading" class="panel-heading">${availableLabel}</span>
            ${
              this.selectAll
                ? html`<button
                    part="action"
                    class="action"
                    type="button"
                    aria-disabled=${!canAddAll || this.disabled ? 'true' : nothing}
                    @click=${this.#addAll}
                  >
                    ${s.addAll}
                  </button>`
                : nothing
            }
          </div>
          <div class="panel-body">
            ${
              available.length > 0
                ? html`<ul part="list" class="list" aria-labelledby="available-heading">
                    ${this.#renderAvailable(available)}
                  </ul>`
                : empty(
                    searching
                      ? (this.noResultsText ?? s.noResults)
                      : (this.availableEmptyText ?? s.availableEmpty),
                  )
            }
          </div>
        </div>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-transfer-list': UndTransferList;
  }
}
