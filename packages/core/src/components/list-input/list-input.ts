/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { nothing, type PropertyValues } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { announce } from '../../controllers/live-announcer.js';
import { createId } from '../../controllers/id.js';
import { isServer } from '../../utils/ssr-safe.js';
import {
  createPart,
  idList,
  renderError,
  renderLabel,
  type FieldStatusType,
} from '../form-field/field-helpers.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { createStrings, formatString } from '../shared/strings.js';
import { listInputStyles } from './list-input.styles.js';

const strings = createStrings({
  /** Add button. */
  addItem: 'Add {itemName}',
  /** Remove button of one record. */
  removeItem: 'Remove {itemName} {index}',
  /** Reorder handle of one record. */
  reorderItem: 'Reorder {itemName} {index}',
  /** Accessible name of one field: column header, record. */
  fieldLabel: '{header}, {itemName} {index}',
  /** Empty list title. */
  emptyTitle: 'No {itemName} added yet',
  /** Empty list description. */
  emptyDescription: 'Each {itemName} you add appears here.',
  /** Announced after Add. */
  announceAdded: '{itemName} {index} added',
  /** Announced after Remove. */
  announceRemoved: '{itemName} {index} removed',
  /** Announced after a keyboard move. */
  announceMoved: '{itemName} moved to position {index} of {count}',
  /** Hint read with a reorder handle. */
  reorderHint: 'Press Arrow Up or Arrow Down to move.',
});

/** Replaces the built-in strings of `und-list-input` (for example with a Hindi bundle). */
export const setListInputStrings = strings.set;

/** One record: field name to value. */
export type ListInputRecord = Record<string, unknown>;

/** A status shown for a record or for the whole list. */
export interface ListInputStatus {
  type: FieldStatusType;
  message?: string;
}

/** A form control in a record: anything with `value` (und-text-field, und-select, und-date-input, input). */
type RecordControl = HTMLElement & { value?: unknown; label?: string; labelHidden?: boolean };

const SVG_NS = 'http://www.w3.org/2000/svg';

function glyph(paths: readonly string[], dots: readonly [number, number][] = []): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  for (const d of paths) {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    svg.append(path);
  }
  for (const [cx, cy] of dots) {
    const dot = document.createElementNS(SVG_NS, 'circle');
    dot.setAttribute('cx', String(cx));
    dot.setAttribute('cy', String(cy));
    dot.setAttribute('r', '1');
    svg.append(dot);
  }
  return svg;
}

/**
 * An editable list of records, each a row of form controls: guests, tag
 * options, budget lines. Put one record's controls in a `<template>` child;
 * each control's `label` becomes its column header (shown once, above the
 * first record) and its `name` the record field. Every record clones the
 * template, so its controls are real form controls in the light DOM (native
 * submission, validation, autofill). `data-width` on a template control sets
 * its column track (`2fr`, `176px`, `minmax(180px, 2fr)`; default `1fr`).
 *
 * Records are added with the Add button, removed with each record's Remove
 * button (revealed on hover and focus), and with `reorderable`, moved with a
 * handle (drag, or Arrow Up / Arrow Down on the focused handle). Changes are
 * announced. Read and write the records with `value` (an array of objects).
 *
 * @summary An editable, optionally reorderable list of records of form controls.
 * @tag und-list-input
 *
 * @slot - A `<template>` with the controls of one record.
 *
 * @fires {Event} change - After a record is added, removed or moved (field edits fire their own `input` and `change`).
 *
 * @cssprop [--und-list-input-gap] - Gap between records (default 0.5rem).
 * @cssprop [--und-field-gap] - Gap between label, description, records and status.
 */
export class UndListInput extends UndElement {
  static override tagName = 'und-list-input';

  static override properties = {
    label: {},
    description: {},
    itemName: { attribute: 'item-name' },
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    reorderable: { type: Boolean, reflect: true },
    maxItems: { type: Number, attribute: 'max-items' },
    status: { reflect: true },
    statusMessage: { attribute: 'status-message' },
    initialValue: { attribute: 'value' },
  };

  /**
   * Visible label; names the list.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Hint under the label.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Singular noun for one record, used in button names and announcements ("tag", "guest").
   * @attr item-name
   */
  declare itemName: string;

  /**
   * Shows the "Required" marker after the label.
   * @attr required
   */
  declare required: boolean;

  /**
   * Disables Add, Remove, reordering and every control.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Adds a reorder handle to each record.
   * @attr reorderable
   */
  declare reorderable: boolean;

  /**
   * Most records allowed; Add hides at the limit.
   * @attr max-items
   */
  declare maxItems: number | undefined;

  /**
   * List status: `error`, `warning` or `success`, shown with `status-message` under the list.
   * @attr status
   */
  declare status: FieldStatusType | undefined;

  /**
   * Message for the list `status`.
   * @attr status-message
   */
  declare statusMessage: string | undefined;

  /**
   * Initial records as JSON (`[{"email":"a@b.co"}]`). Read the live records with `value`.
   * @attr value
   */
  declare initialValue: string | undefined;

  readonly #id = createId('und-list-input');
  #root: HTMLElement | undefined;
  #label: HTMLElement | undefined;
  #description: HTMLElement | undefined;
  #list: HTMLOListElement | undefined;
  #empty: HTMLElement | undefined;
  #addRow: HTMLElement | undefined;
  #add: HTMLElement | undefined;
  #status: HTMLElement | undefined;
  #hint: HTMLElement | undefined;
  #template: HTMLTemplateElement | undefined;
  #columns: { name: string; header: string; width: string }[] = [];
  readonly #itemStatus = new WeakMap<HTMLElement, ListInputStatus>();
  #dragged: HTMLElement | undefined;

  constructor() {
    super();
    this.itemName = 'item';
    this.required = false;
    this.disabled = false;
    this.reorderable = false;
  }

  protected override createRenderRoot(): HTMLElement {
    return this;
  }

  /** The record rows (`li`), in order. */
  get items(): HTMLElement[] {
    return this.#list
      ? ([...this.#list.children].filter((el) => el.matches('li')) as HTMLElement[])
      : [];
  }

  /** The records: one object per row, field name to control value. */
  get value(): ListInputRecord[] {
    return this.items.map((item) => {
      const record: ListInputRecord = {};
      for (const control of this.#controls(item)) {
        const name = control.dataset['undField'];
        if (name) record[name] = control.value;
      }
      return record;
    });
  }

  set value(records: ListInputRecord[]) {
    if (!this.#list) {
      this.initialValue = JSON.stringify(records);
      return;
    }
    for (const item of this.items) item.remove();
    for (const record of records) this.#list.append(this.#createItem(record));
    this.requestUpdate();
  }

  /** Sets (or clears, with `undefined`) the status shown under record `index` (0-based). */
  setItemStatus(index: number, status: ListInputStatus | undefined): void {
    const item = this.items[index];
    if (!item) return;
    if (status) this.#itemStatus.set(item, status);
    else this.#itemStatus.delete(item);
    this.requestUpdate();
  }

  /** Adds a record (empty, or from `record`) at the end and focuses its first control. */
  addItem(record: ListInputRecord = {}): void {
    if (!this.#list || this.#atLimit()) return;
    const item = this.#createItem(record);
    this.#list.append(item);
    this.requestUpdate();
    void this.updateComplete.then(() => {
      this.#controls(item)[0]?.focus();
      this.#announce('announceAdded', this.items.indexOf(item) + 1);
    });
    this.#emitChange();
  }

  /** Removes record `index` (0-based). */
  removeItem(index: number): void {
    const item = this.items[index];
    if (!item) return;
    const next = this.items[index + 1] ?? this.items[index - 1];
    item.remove();
    this.requestUpdate();
    void this.updateComplete.then(() => {
      const focusTarget =
        next?.querySelector<HTMLElement>('.und-list-input__remove') ??
        (this.#add as HTMLElement | undefined);
      focusTarget?.focus();
      this.#announce('announceRemoved', index + 1);
    });
    this.#emitChange();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    adoptLightStyles(this, [fieldStyles, errorSummaryStyles, listInputStyles]);
    if (this.#root) return;
    this.#template = this.querySelector<HTMLTemplateElement>(':scope > template') ?? undefined;
    this.#readColumns();
    const root = createPart('div', 'und-list-input und-field', 'field');
    const label = createPart('div', 'und-field__label', 'label');
    label.id = `${this.#id}-label`;
    const description = createPart('p', 'und-field__description', 'description');
    description.id = `${this.#id}-description`;
    const group = createPart('div', 'und-list-input__group', 'group');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-labelledby', label.id);
    const list = createPart('ol', 'und-list-input__list', 'list');
    list.setAttribute('role', 'list');
    list.setAttribute('aria-labelledby', label.id);
    const empty = createPart('div', 'und-list-input__empty', 'empty');
    const emptyTitle = createPart('p', 'und-list-input__empty-title', 'empty-title');
    const emptyText = createPart('p', 'und-list-input__empty-text', 'empty-text');
    empty.append(emptyTitle, emptyText);
    const addRow = createPart('div', 'und-list-input__add-row', 'add-row');
    const add = document.createElement('und-button');
    add.className = 'und-list-input__add';
    add.setAttribute('variant', 'secondary');
    add.addEventListener('click', () => this.addItem());
    addRow.append(add);
    const status = createPart('p', 'und-field__error', 'status');
    status.id = `${this.#id}-status`;
    status.hidden = true;
    const hint = createPart('span', 'und-list-input__hint', 'hint');
    hint.id = `${this.#id}-hint`;
    hint.hidden = true;
    group.append(list, empty, addRow, status, hint);
    root.append(label, description, group);
    this.append(root);
    this.#root = root;
    this.#label = label;
    this.#description = description;
    this.#list = list;
    this.#empty = empty;
    this.#addRow = addRow;
    this.#add = add;
    this.#status = status;
    this.#hint = hint;
    list.addEventListener('keydown', this.#onHandleKeydown);
    list.addEventListener('pointerdown', this.#onPointerDown);
    let records: ListInputRecord[] = [];
    if (this.initialValue) {
      try {
        const parsed: unknown = JSON.parse(this.initialValue);
        if (Array.isArray(parsed))
          records = parsed.filter((r) => r && typeof r === 'object') as ListInputRecord[];
      } catch {
        warnOnce(
          'value:und-list-input',
          '<und-list-input> value is not valid JSON; starting empty.',
        );
      }
    }
    for (const record of records) list.append(this.#createItem(record));
  }

  protected override render(): typeof nothing {
    return nothing;
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    const root = this.#root;
    if (!root || !this.#label || !this.#description || !this.#list || !this.#status) return;
    renderLabel(this.#label, this.label ?? '', this.required ? 'required' : undefined);
    this.#label.hidden = !this.label;
    const description = this.description ?? '';
    this.#description.textContent = description;
    this.#description.hidden = !description;
    const itemName = this.itemName || 'item';
    const items = this.items;
    root.classList.toggle('und-list-input--reorderable', this.reorderable);
    root.classList.toggle('und-list-input--disabled', this.disabled);
    root.style.setProperty(
      '--_columns',
      this.#columns.map((c) => c.width).join(' ') || 'minmax(0, 1fr)',
    );
    // Empty state.
    const isEmpty = items.length === 0;
    if (this.#empty) {
      this.#empty.hidden = !isEmpty;
      const [title, text] = [...this.#empty.children] as HTMLElement[];
      if (title) title.textContent = formatString(strings.get().emptyTitle, { itemName });
      if (text) text.textContent = formatString(strings.get().emptyDescription, { itemName });
    }
    this.#list.hidden = isEmpty;
    // Add.
    if (this.#add && this.#addRow) {
      this.#add.textContent = formatString(strings.get().addItem, { itemName });
      this.#addRow.hidden = this.#atLimit();
      this.#add.toggleAttribute('disabled', this.disabled);
    }
    // Records.
    items.forEach((item, index) => this.#syncItem(item, index, items.length, itemName));
    // List status.
    const message = this.statusMessage ?? '';
    const type = this.status ?? 'error';
    renderError(this.#status, this.status ? message : '', type, 'detached');
    if (this.#hint) {
      this.#hint.textContent = strings.get().reorderHint;
    }
    this.#list.setAttribute(
      'aria-describedby',
      idList(
        description ? this.#description.id : '',
        this.status && message ? this.#status.id : '',
      ),
    );
    if (!this.label && !this.hasAttribute('aria-label')) {
      warnOnce('label:und-list-input', '<und-list-input> has no label. Set the label attribute.');
    }
  }

  #readColumns(): void {
    const fragment = this.#template?.content;
    if (!fragment) {
      warnOnce(
        'template:und-list-input',
        '<und-list-input> needs a <template> with one record’s controls.',
      );
      return;
    }
    this.#columns = [...fragment.children].map((control, index) => ({
      name: control.getAttribute('name') ?? `field${index + 1}`,
      header: control.getAttribute('label') ?? '',
      width: control.getAttribute('data-width') ?? 'minmax(0, 1fr)',
    }));
  }

  #controls(item: HTMLElement): RecordControl[] {
    return [...item.querySelectorAll<RecordControl>('[data-und-field]')];
  }

  #createItem(record: ListInputRecord): HTMLElement {
    const item = createPart('li', 'und-list-input__item', 'item');
    const row = createPart('div', 'und-list-input__row', 'row');
    const fields = createPart('div', 'und-list-input__fields', 'fields');
    // importNode (not cloneNode) so defined custom elements are created upgraded.
    const fragment = this.#template ? document.importNode(this.#template.content, true) : undefined;
    const controls = fragment ? ([...fragment.children] as RecordControl[]) : [];
    controls.forEach((control, index) => {
      const column = this.#columns[index];
      const cell = createPart('div', 'und-list-input__cell', 'cell');
      const header = createPart('span', 'und-list-input__header', 'header');
      header.setAttribute('aria-hidden', 'true');
      header.textContent = column?.header ?? '';
      control.dataset['undField'] = column?.name ?? `field${index + 1}`;
      control.removeAttribute('data-width');
      control.setAttribute('label-hidden', '');
      const initial = record[column?.name ?? ''];
      if (initial !== undefined && initial !== null) {
        const native = control.querySelector('select');
        const option = native
          ? [...native.options].find((candidate) => candidate.value === String(initial))
          : undefined;
        if (option) option.defaultSelected = true;
        if (control.localName.includes('-') && !customElements.get(control.localName)) {
          control.setAttribute('value', String(initial));
        } else {
          control.value = initial;
        }
      }
      cell.append(header, control);
      fields.append(cell);
    });
    const actions = createPart('div', 'und-list-input__actions', 'actions');
    const remove = document.createElement('und-icon-button');
    remove.className = 'und-list-input__remove';
    remove.setAttribute('variant', 'ghost');
    // Named before it connects; #syncItem keeps the number current.
    remove.setAttribute(
      'label',
      formatString(strings.get().removeItem, {
        itemName: this.itemName || 'item',
        index: this.items.length + 1,
      }),
    );
    remove.append(glyph(['M18 6 6 18', 'm6 6 12 12']));
    remove.addEventListener('click', () => this.removeItem(this.items.indexOf(item)));
    actions.append(remove);
    const handle = createPart('button', 'und-list-input__handle', 'handle');
    handle.setAttribute('type', 'button');
    handle.append(
      glyph(
        [],
        [
          [9, 5],
          [9, 12],
          [9, 19],
          [15, 5],
          [15, 12],
          [15, 19],
        ],
      ),
    );
    actions.append(handle);
    const status = createPart('p', 'und-field__error', 'item-status');
    status.id = `${this.#id}-${createId('item')}`;
    status.hidden = true;
    row.append(fields, actions);
    item.append(row, status);
    return item;
  }

  #syncItem(item: HTMLElement, index: number, count: number, itemName: string): void {
    const position = index + 1;
    item.setAttribute('aria-posinset', String(position));
    item.setAttribute('aria-setsize', String(count));
    item.classList.toggle('und-list-input__item--first', index === 0);
    for (const cell of item.querySelectorAll<HTMLElement>('.und-list-input__cell')) {
      const header = cell.querySelector<HTMLElement>('.und-list-input__header');
      const control = cell.querySelector<RecordControl>('[data-und-field]');
      if (!header || !control) continue;
      const name = formatString(strings.get().fieldLabel, {
        header: header.textContent ?? '',
        itemName,
        index: position,
      });
      if ('label' in control && control.localName.startsWith('und-'))
        control.setAttribute('label', name);
      else control.setAttribute('aria-label', name);
      control.toggleAttribute('disabled', this.disabled);
    }
    const remove = item.querySelector<HTMLElement>('.und-list-input__remove');
    remove?.setAttribute(
      'label',
      formatString(strings.get().removeItem, { itemName, index: position }),
    );
    remove?.toggleAttribute('disabled', this.disabled);
    const handle = item.querySelector<HTMLButtonElement>('.und-list-input__handle');
    if (handle) {
      handle.hidden = !this.reorderable;
      handle.setAttribute(
        'aria-label',
        formatString(strings.get().reorderItem, { itemName, index: position }),
      );
      handle.setAttribute('aria-describedby', this.#hint?.id ?? '');
      handle.disabled = this.disabled;
    }
    const status = item.querySelector<HTMLElement>(':scope > .und-field__error');
    const itemStatus = this.#itemStatus.get(item);
    if (status)
      renderError(status, itemStatus?.message ?? '', itemStatus?.type ?? 'error', 'detached');
    if (itemStatus?.message && status) item.setAttribute('aria-describedby', status.id);
    else item.removeAttribute('aria-describedby');
  }

  #atLimit(): boolean {
    return this.maxItems !== undefined && this.maxItems > 0 && this.items.length >= this.maxItems;
  }

  #announce(key: 'announceAdded' | 'announceRemoved', index: number): void {
    const itemName = this.itemName || 'item';
    const text = formatString(strings.get()[key], { itemName, index });
    void announce(text.charAt(0).toUpperCase() + text.slice(1));
  }

  #emitChange(): void {
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  #move(item: HTMLElement, to: number): void {
    const list = this.#list;
    if (!list) return;
    const items = this.items;
    const from = items.indexOf(item);
    if (from === -1 || to < 0 || to >= items.length || to === from) return;
    const reference = to > from ? items[to]?.nextSibling : items[to];
    list.insertBefore(item, reference ?? null);
    this.requestUpdate();
    this.#emitChange();
  }

  #onHandleKeydown = (event: KeyboardEvent): void => {
    const handle = (event.target as Element).closest?.('.und-list-input__handle');
    if (!handle || this.disabled) return;
    const step = event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0;
    if (!step) return;
    event.preventDefault();
    const item = handle.closest<HTMLElement>('li');
    if (!item) return;
    const to = this.items.indexOf(item) + step;
    if (to < 0 || to >= this.items.length) return;
    this.#move(item, to);
    void this.updateComplete.then(() => {
      item.querySelector<HTMLElement>('.und-list-input__handle')?.focus();
      const itemName = this.itemName || 'item';
      const text = formatString(strings.get().announceMoved, {
        itemName,
        index: to + 1,
        count: this.items.length,
      });
      void announce(text.charAt(0).toUpperCase() + text.slice(1));
    });
  };

  #onPointerDown = (event: PointerEvent): void => {
    const handle = (event.target as Element).closest?.('.und-list-input__handle');
    if (!handle || this.disabled || event.button !== 0) return;
    const item = handle.closest<HTMLElement>('li');
    if (!item) return;
    event.preventDefault();
    this.#dragged = item;
    item.classList.add('und-list-input__item--dragging');
    const onMove = (move: PointerEvent): void => {
      const dragged = this.#dragged;
      if (!dragged) return;
      const over = this.items.find((other) => {
        if (other === dragged) return false;
        const rect = other.getBoundingClientRect();
        return move.clientY >= rect.top && move.clientY <= rect.bottom;
      });
      if (over) this.#move(dragged, this.items.indexOf(over));
    };
    const onUp = (): void => {
      this.#dragged?.classList.remove('und-list-input__item--dragging');
      this.#dragged = undefined;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };
}

declare global {
  interface HTMLElementTagNameMap {
    'und-list-input': UndListInput;
  }
}
