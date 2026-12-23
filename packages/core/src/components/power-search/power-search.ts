/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { announce } from '../../controllers/live-announcer.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { PositionerController } from '../../controllers/positioner.js';
import { containsComposed, isServer } from '../../utils/ssr-safe.js';
import { indexFromEvent, optionId, renderOptions, type ListboxOption } from '../listbox/listbox.js';
import { CLOSE_GLYPH, strokeIcon } from '../shared/status-icons.js';
import { createStrings, formatString } from '../shared/strings.js';
import {
  fieldOperators,
  formatPowerSearchQuery,
  normalizeValue,
  parsePowerSearchQuery,
  parseTerm,
  type PowerSearchField,
  type PowerSearchFilter,
  type PowerSearchValueType,
} from './query.js';
import { powerSearchStyles } from './power-search.styles.js';

export * from './query.js';

export type PowerSearchSize = 'sm' | 'md' | 'lg';

export interface PowerSearchChangeDetail {
  /** All filters after the change. */
  filters: PowerSearchFilter[];
  /** What happened. */
  action: 'add' | 'edit' | 'remove' | 'clear';
  /** Position of the affected filter (-1 for `clear`). */
  index: number;
}

const strings = createStrings({
  label: 'Search',
  placeholder: 'Search or filter…',
  filters: 'Filters',
  text: 'Text',
  searchFor: 'Search for “{text}”',
  editorTitle: 'Edit filter',
  editorField: 'Field',
  editorOperator: 'Operator',
  editorValue: 'Value',
  editorDelete: 'Delete',
  editorCancel: 'Cancel',
  editorApply: 'Apply',
  results: '{count} results',
  result: '1 result',
  fieldsGroup: 'Filter by',
  valuesGroup: 'Values',
  valuePlaceholder: 'Value…',
  datePlaceholder: 'YYYY-MM-DD',
  edit: 'Edit filter: {filter}',
  remove: 'Remove filter: {filter}',
  clear: 'Clear all filters',
  added: 'Added filter: {filter}',
  removed: 'Removed filter: {filter}',
  cleared: 'Cleared all filters',
  invalid: '“{text}” is not a valid value for {field}',
  is: 'is',
  'is-not': 'is not',
  contains: 'contains',
  gt: 'greater than',
  gte: 'at least',
  lt: 'less than',
  lte: 'at most',
  dateIs: 'on',
  dateGt: 'after',
  dateLt: 'before',
});

/** Replaces some built-in English strings of `und-power-search` (for example with a Hindi bundle). */
export const setPowerSearchStrings = strings.set;

type Suggestion =
  | { kind: 'text'; text: string }
  | { kind: 'field'; field: string }
  | { kind: 'operator'; operator: string }
  | { kind: 'filter'; filter: PowerSearchFilter };

/** Field icon by value type in the suggestions (Astryx PowerSearch). */
const FIELD_ICONS: Readonly<Record<PowerSearchValueType, string>> = {
  text: 'search',
  number: 'search',
  enum: 'menu',
  date: 'calendar',
};

const SEARCH_GLYPH = svg`<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>`;

/**
 * A structured search bar: free text plus filter tokens such as
 * "Status is Open" or "Priority at least 2". Typing suggests fields, then
 * operators, then values; query text such as `status:open priority>=2` is
 * parsed on Enter or paste. Each token can be edited (activate it) or
 * removed (its remove button, or Backspace in the empty input), and a clear
 * button removes every editable filter.
 *
 * Fields, operators and values come from the `fields` property; the applied
 * filters are the `filters` property. The form value is the query text (see
 * `value`). Changes are announced in a polite live region.
 *
 * @summary Structured search with filter tokens, operators and suggestions.
 * @tag und-power-search
 *
 * @csspart base - The field box.
 * @csspart icon - The search icon.
 * @csspart tokens - The list of filter tokens.
 * @csspart token - Each filter token.
 * @csspart token-edit - The edit button of a token (its text).
 * @csspart token-remove - The remove button of a token.
 * @csspart pending - The field and operator chosen for the filter being built.
 * @csspart input - The text input.
 * @csspart clear - The clear-all button.
 * @csspart editor - The filter editor popover (field, operator and value, with Delete, Cancel and Apply).
 * @csspart result-count - The result count (with `result-count`).
 * @csspart popup - The suggestions popup.
 * @csspart listbox - The suggestions listbox.
 * @csspart option - Each suggestion.
 * @csspart group - A suggestion group.
 * @csspart group-label - The heading of a suggestion group.
 *
 * @cssprop [--und-input-height] - Minimum block size (md).
 * @cssprop [--und-input-border-color] - Border color.
 * @cssprop [--und-input-bg] - Background color.
 * @cssprop [--und-input-radius] - Corner radius.
 * @cssprop [--und-power-search-token-bg] - Token background.
 * @cssprop [--und-listbox-max-height] - Maximum block size of the popup.
 *
 * @fires input - The filters changed by user action.
 * @fires change - The filters changed by user action.
 * @fires {CustomEvent<PowerSearchChangeDetail>} und-change - The filters changed; says how.
 * @fires {CustomEvent<{ open: boolean }>} und-open-change - The suggestions opened or closed.
 *
 * @cssstate open - The suggestions are open.
 */
export class UndPowerSearch extends UndElement {
  static override tagName = 'und-power-search';
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...UndElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override referenceTarget = 'input';
  static override styles = powerSearchStyles;

  static override properties = {
    fields: { attribute: false },
    filters: { attribute: false },
    label: {},
    placeholder: {},
    name: { reflect: true },
    size: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    readOnly: { type: Boolean, reflect: true, attribute: 'readonly' },
    strict: { type: Boolean },
    noClear: { type: Boolean, attribute: 'no-clear' },
    contentField: { attribute: 'content-field' },
    maxResults: { type: Number, attribute: 'max-results' },
    resultCount: { type: Number, attribute: 'result-count' },
    editMode: { attribute: 'edit-mode', reflect: true },
    open: { type: Boolean, reflect: true },
    inputValue: { attribute: false },
  };

  /** The fields the user can filter by. */
  declare fields: PowerSearchField[];

  /** The applied filters. Set it to replace them. */
  declare filters: PowerSearchFilter[];

  /**
   * Accessible name of the search input. Default "Search".
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Placeholder shown while there are no filters.
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  /**
   * Form field name; the form receives the query text.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Size of the control.
   * @attr size
   */
  declare size: PowerSearchSize;

  /**
   * Disables the control.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Shows the filters without letting the user change them.
   * @attr readonly
   */
  declare readOnly: boolean;

  /**
   * Only structured filters: free text is not accepted.
   * @attr strict
   */
  declare strict: boolean;

  /**
   * Hides the clear-all button.
   * @attr no-clear
   */
  declare noClear: boolean;

  /**
   * Field key that free text is stored under (default `''`, a plain text search).
   * @attr content-field
   */
  declare contentField: string;

  /**
   * Maximum suggestions for typed text (the empty input lists every field).
   * @attr max-results
   */
  declare maxResults: number;

  /**
   * Number of results the current filters match, shown at the end of the
   * field ("5 results"). Unset: nothing is shown.
   * @attr result-count
   */
  declare resultCount: number | undefined;

  /**
   * How a token is edited when activated: `popover` (default) opens a filter
   * editor with field, operator and value selectors and Delete, Cancel and
   * Apply; `inline` puts the filter back into the input to retype it.
   * Free-text filters are always edited inline.
   * @attr edit-mode
   */
  declare editMode: 'popover' | 'inline';

  /**
   * Loads the elements the filter editor uses (`und-select`, `und-text-field`,
   * `und-button`). The `power-search.js` entry sets it to dynamic imports, so
   * they load the first time the editor opens.
   */
  static editorLoader: (() => Promise<unknown>) | undefined;

  /**
   * Whether the suggestions are open.
   * @attr open
   */
  declare open: boolean;

  /** The text currently in the input. */
  declare inputValue: string;

  #pendingField: string | undefined;
  #pendingOp: string | undefined;
  #editIndex = -1;
  /** The filter being edited in the popover, as a draft. */
  #editor: { index: number; field: string; operator: string; value: string } | undefined;
  #active = -1;
  #invalid = false;
  #formDisabled = false;
  #initial: PowerSearchFilter[] = [];
  #suggestions: Suggestion[] = [];

  readonly #locale = new LocaleDirController(this);

  readonly #layer = new DismissableLayerController(this, {
    onDismiss: () => {
      this.open = false;
    },
  });

  readonly #positioner = new PositionerController(this, {
    getAnchor: () => this.renderRoot.querySelector('.field'),
    getFloating: () => this.renderRoot.querySelector<HTMLElement>('#popup'),
    placement: 'bottom-start',
    offset: 4,
    getDirection: () => this.#locale.dir,
  });

  readonly #editorLayer = new DismissableLayerController(this, {
    onDismiss: () => this.#closeEditor(true),
  });

  readonly #editorPositioner = new PositionerController(this, {
    getAnchor: () =>
      this.renderRoot.querySelector<HTMLElement>(
        `.token[data-index="${this.#editor?.index ?? -1}"]`,
      ),
    getFloating: () => this.renderRoot.querySelector<HTMLElement>('#editor'),
    placement: 'bottom-start',
    offset: 4,
    getDirection: () => this.#locale.dir,
  });

  constructor() {
    super();
    this.fields = [];
    this.editMode = 'popover';
    this.filters = [];
    this.size = 'md';
    this.disabled = false;
    this.readOnly = false;
    this.strict = false;
    this.noClear = false;
    this.contentField = '';
    this.maxResults = 10;
    this.open = false;
    this.inputValue = '';
  }

  /**
   * The filters as query text (for example `status:open "road repair"`).
   * Setting it parses the text with the current `fields`; invalid terms are dropped.
   */
  get value(): string {
    return formatPowerSearchQuery(this.filters, this.fields);
  }

  set value(text: string) {
    this.filters = parsePowerSearchQuery(
      String(text ?? ''),
      this.fields,
      this.#parseOptions,
    ).flatMap((term) => (term.filter ? [term.filter] : []));
  }

  /** The owning form, if any. */
  get form(): HTMLFormElement | null {
    return isServer ? null : this.internals.form;
  }

  protected get active(): number {
    return this.#active;
  }

  protected set active(value: number) {
    const old = this.#active;
    if (old === value) return;
    this.#active = value;
    this.requestUpdate('active', old);
  }

  /** @internal */
  formDisabledCallback(disabled: boolean): void {
    this.#formDisabled = disabled;
    this.requestUpdate();
  }

  /** @internal */
  formResetCallback(): void {
    this.filters = [...this.#initial];
    this.#cancelPending();
  }

  /** @internal */
  formStateRestoreCallback(state: string | File | FormData | null): void {
    if (typeof state === 'string') this.value = state;
  }

  protected override firstUpdated(): void {
    this.#initial = [...this.filters];
  }

  get #isDisabled(): boolean {
    return this.disabled || this.#formDisabled;
  }

  get #locked(): boolean {
    return this.#isDisabled || this.readOnly;
  }

  get #parseOptions(): { contentField: string | null } {
    return { contentField: this.strict ? null : this.contentField };
  }

  #input(): HTMLInputElement | null {
    return this.renderRoot.querySelector<HTMLInputElement>('#input');
  }

  #field(key: string): PowerSearchField {
    return (
      this.fields.find((f) => f.key === key) ?? {
        key,
        label: strings.get().text,
        operators: ['contains'],
      }
    );
  }

  #opLabel(field: PowerSearchField, key: string): string {
    const op = fieldOperators(field).find((o) => o.key === key);
    if (op?.label) return op.label;
    const s = strings.get();
    if (field.type === 'date') {
      if (key === 'is') return s.dateIs;
      if (key === 'gt') return s.dateGt;
      if (key === 'lt') return s.dateLt;
    }
    return Object.hasOwn(s, key) ? s[key as keyof typeof s] : key;
  }

  #valueLabel(field: PowerSearchField, value: string): string {
    return field.values?.find((v) => v.value === value)?.label ?? value;
  }

  /** "Status is Open", or the text alone for free-text filters. */
  #describe(filter: PowerSearchFilter): string {
    if (this.#isFreeText(filter)) return filter.value;
    const field = this.#field(filter.field);
    return `${field.label} ${this.#opLabel(field, filter.operator)} ${this.#valueLabel(field, filter.value)}`;
  }

  #isFreeText(filter: PowerSearchFilter): boolean {
    return !this.fields.some((f) => f.key === filter.field) || filter.field === this.contentField;
  }

  // ------------------------------------------------------------ suggestions

  #matches(text: string, ...candidates: (string | undefined)[]): boolean {
    const locale = this.#locale.lang || undefined;
    const needle = text.toLocaleLowerCase(locale);
    return candidates.some((c) => c?.toLocaleLowerCase(locale).includes(needle));
  }

  /** Builds the suggestion list for the current stage and text. */
  #compute(): { options: ListboxOption[]; suggestions: Suggestion[] } {
    const s = strings.get();
    const text = this.inputValue.trim();
    const options: ListboxOption[] = [];
    const suggestions: Suggestion[] = [];
    const push = (label: string, suggestion: Suggestion, group?: string, icon?: string): void => {
      options.push({
        value: String(options.length),
        label,
        ...(group ? { group } : {}),
        ...(icon ? { icon } : {}),
      });
      suggestions.push(suggestion);
    };

    if (this.#pendingField !== undefined) {
      const field = this.#field(this.#pendingField);
      if (this.#pendingOp === undefined) {
        for (const op of fieldOperators(field)) {
          const label = this.#opLabel(field, op.key);
          if (!text || this.#matches(text, label, op.symbol)) {
            push(label, { kind: 'operator', operator: op.key });
          }
        }
      } else {
        for (const v of field.values ?? []) {
          if (!text || this.#matches(text, v.label, v.value)) {
            push(v.label, {
              kind: 'filter',
              filter: { field: field.key, operator: this.#pendingOp, value: v.value },
            });
          }
        }
      }
      return { options, suggestions };
    }

    // Typed query syntax such as `status:op`: suggest matching values.
    const term =
      text && !/\s/.test(text) ? parseTerm(text, this.fields, { contentField: null }) : undefined;
    if (term?.filter) {
      push(this.#describe(term.filter), { kind: 'filter', filter: term.filter });
    } else if (text && !this.strict) {
      push(formatString(s.searchFor, { text }), { kind: 'text', text });
    }

    const limit = text ? Math.max(1, this.maxResults) : Infinity;
    let count = 0;
    for (const field of this.fields) {
      if (count >= limit) break;
      if (!text || this.#matches(text, field.label, field.key, ...(field.aliases ?? []))) {
        // The plain field list needs no heading; typed text mixes in values.
        push(
          field.label,
          { kind: 'field', field: field.key },
          field.group ?? (text ? s.fieldsGroup : undefined),
          field.icon ?? FIELD_ICONS[field.type ?? 'text'],
        );
        count += 1;
      }
    }
    // Value matches across enum fields ("Open" suggests "Status is Open").
    if (text && !term?.filter) {
      for (const field of this.fields) {
        const firstOp = fieldOperators(field)[0];
        if (field.type !== 'enum' || !firstOp) continue;
        for (const v of field.values ?? []) {
          if (count >= limit) break;
          if (!this.#matches(text, v.label)) continue;
          const filter = { field: field.key, operator: firstOp.key, value: v.value };
          push(this.#describe(filter), { kind: 'filter', filter }, s.valuesGroup);
          count += 1;
        }
      }
    }
    return { options, suggestions };
  }

  // ---------------------------------------------------------------- actions

  #setFilters(
    filters: PowerSearchFilter[],
    action: PowerSearchChangeDetail['action'],
    index: number,
  ): void {
    this.filters = filters;
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.dispatchEvent(new Event('change', { bubbles: true }));
    this.emit<PowerSearchChangeDetail>('und-change', { filters: [...filters], action, index });
  }

  #commit(filter: PowerSearchFilter): void {
    const s = strings.get();
    const next = [...this.filters];
    let action: 'add' | 'edit' = 'add';
    let index = next.length;
    if (this.#editIndex >= 0 && this.#editIndex < next.length) {
      action = 'edit';
      index = this.#editIndex;
      next[index] = { ...filter };
    } else {
      next.push({ ...filter });
    }
    this.#cancelPending();
    this.#setFilters(next, action, index);
    void announce(formatString(s.added, { filter: this.#describe(filter) }));
  }

  #addMany(list: PowerSearchFilter[]): void {
    if (list.length === 0) return;
    const s = strings.get();
    const next = [...this.filters, ...list];
    this.#cancelPending();
    this.#setFilters(next, 'add', next.length - 1);
    void announce(list.map((f) => formatString(s.added, { filter: this.#describe(f) })).join(', '));
  }

  #removeAt(index: number): void {
    const filter = this.filters[index];
    if (!filter || filter.readOnly) return;
    if (this.#editIndex === index) this.#cancelPending();
    else if (this.#editIndex > index) this.#editIndex -= 1;
    this.#setFilters(
      this.filters.filter((_f, i) => i !== index),
      'remove',
      index,
    );
    void announce(formatString(strings.get().removed, { filter: this.#describe(filter) }));
  }

  /** Removes every editable filter. */
  clear(): void {
    const kept = this.filters.filter((f) => f.readOnly);
    this.#cancelPending();
    if (kept.length === this.filters.length) return;
    this.#setFilters(kept, 'clear', -1);
    void announce(strings.get().cleared);
  }

  #cancelPending(): void {
    this.#pendingField = undefined;
    this.#pendingOp = undefined;
    this.#editIndex = -1;
    this.#invalid = false;
    this.inputValue = '';
    this.active = -1;
    this.requestUpdate();
  }

  #choose(suggestion: Suggestion | undefined): void {
    if (!suggestion) return;
    switch (suggestion.kind) {
      case 'text':
        this.#commitText();
        return;
      case 'filter':
        this.#commit(suggestion.filter);
        return;
      case 'field': {
        const field = this.#field(suggestion.field);
        this.#pendingField = field.key;
        const ops = fieldOperators(field);
        this.#pendingOp = ops.length === 1 ? ops[0]?.key : undefined;
        break;
      }
      case 'operator':
        this.#pendingOp = suggestion.operator;
        break;
    }
    this.inputValue = '';
    this.active = -1;
    this.#invalid = false;
    this.requestUpdate();
    this.#openIfUseful();
  }

  /** Enter without a highlighted suggestion. */
  #commitText(): boolean {
    const text = this.inputValue.trim();
    if (this.#pendingField !== undefined && this.#pendingOp !== undefined) {
      const field = this.#field(this.#pendingField);
      const value = normalizeValue(field, text);
      if (value === null) {
        this.#flagInvalid(text, field.label);
        return false;
      }
      this.#commit({ field: field.key, operator: this.#pendingOp, value });
      return true;
    }
    if (this.#pendingField !== undefined) {
      const field = this.#field(this.#pendingField);
      const op = fieldOperators(field).find(
        (o) =>
          this.#opLabel(field, o.key).toLowerCase() === text.toLowerCase() || o.symbol === text,
      );
      if (op) this.#choose({ kind: 'operator', operator: op.key });
      return Boolean(op);
    }
    const terms = parsePowerSearchQuery(text, this.fields, this.#parseOptions);
    const bad = terms.find((t) => !t.filter);
    if (bad) {
      this.#flagInvalid(bad.term, '');
      return false;
    }
    const list = terms.flatMap((t) => (t.filter ? [t.filter] : []));
    const [only] = list;
    if (this.#editIndex >= 0 && only && list.length === 1) this.#commit(only);
    else this.#addMany(list);
    return true;
  }

  #flagInvalid(text: string, field: string): void {
    this.#invalid = true;
    this.requestUpdate();
    void announce(
      formatString(strings.get().invalid, { text, field: field || strings.get().filters }),
    );
  }

  #edit(index: number): void {
    const filter = this.filters[index];
    if (!filter || filter.readOnly || this.#locked) return;
    if (this.editMode !== 'inline' && !this.#isFreeText(filter)) {
      void this.#openEditor(index);
      return;
    }
    this.#editIndex = index;
    if (this.#isFreeText(filter)) {
      this.#pendingField = undefined;
      this.#pendingOp = undefined;
      this.inputValue = filter.value;
    } else {
      const field = this.#field(filter.field);
      this.#pendingField = field.key;
      this.#pendingOp = filter.operator;
      this.inputValue = this.#valueLabel(field, filter.value);
    }
    this.requestUpdate();
    void this.updateComplete.then(() => {
      const input = this.#input();
      input?.focus();
      input?.select();
      this.#openIfUseful();
    });
  }

  /** Steps back one stage (Backspace in the empty input). */
  #stepBack(): void {
    if (this.#pendingOp !== undefined && this.#pendingField !== undefined) {
      const ops = fieldOperators(this.#field(this.#pendingField));
      if (ops.length > 1) this.#pendingOp = undefined;
      else this.#pendingField = this.#pendingOp = undefined;
    } else if (this.#pendingField !== undefined) {
      this.#pendingField = undefined;
    } else {
      for (let i = this.filters.length - 1; i >= 0; i -= 1) {
        if (!this.filters[i]?.readOnly) {
          this.#removeAt(i);
          return;
        }
      }
      return;
    }
    if (this.#pendingField === undefined) this.#editIndex = -1;
    this.active = -1;
    this.requestUpdate();
    this.#openIfUseful();
  }

  #openIfUseful(): void {
    if (this.#locked) return;
    this.open = this.#compute().options.length > 0;
  }

  // ----------------------------------------------------------------- events

  #onInput = (event: InputEvent): void => {
    this.inputValue = (event.target as HTMLInputElement).value;
    this.#invalid = false;
    this.active = -1;
    if (!event.isComposing) this.#openIfUseful();
  };

  #onPaste = (event: ClipboardEvent): void => {
    if (this.#pendingField !== undefined) return;
    const text = event.clipboardData?.getData('text') ?? '';
    if (!/\s/.test(text.trim()) || this.inputValue) return;
    const terms = parsePowerSearchQuery(text, this.fields, this.#parseOptions);
    if (terms.some((t) => !t.filter)) return;
    event.preventDefault();
    this.#addMany(terms.flatMap((t) => (t.filter ? [t.filter] : [])));
  };

  #step(count: number, from: number, step: 1 | -1): number {
    if (count === 0) return -1;
    return (((from + step) % count) + count) % count;
  }

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.isComposing || event.keyCode === 229 || this.#locked) return;
    const count = this.#suggestions.length;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!this.open) this.#openIfUseful();
        else this.active = this.#step(count, this.active, 1);
        return;
      case 'ArrowUp':
        event.preventDefault();
        if (!this.open) this.#openIfUseful();
        else this.active = this.#step(count, this.active < 0 ? 0 : this.active, -1);
        return;
      case 'Enter':
        if (this.open && this.active >= 0) {
          event.preventDefault();
          this.#choose(this.#suggestions[this.active]);
        } else if (this.inputValue.trim()) {
          event.preventDefault();
          this.#commitText();
        } else if (this.#pendingField === undefined) {
          this.internals.form?.requestSubmit();
        }
        return;
      case 'Escape':
        if (this.open) {
          event.preventDefault();
          this.open = false;
        } else if (this.#pendingField !== undefined || this.#editIndex >= 0 || this.inputValue) {
          event.preventDefault();
          this.#cancelPending();
        }
        return;
      case 'Backspace':
        if (!this.inputValue) {
          event.preventDefault();
          this.#stepBack();
        }
        return;
      default:
    }
  };

  #onFocusOut = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (next instanceof Node && containsComposed(this, next)) return;
    this.open = false;
  };

  #onFieldClick = (event: MouseEvent): void => {
    if (this.#locked) return;
    const target = event.target;
    if (target instanceof Element && target.closest('button')) return;
    this.#input()?.focus();
    this.#openIfUseful();
  };

  #onPopupMouseDown = (event: MouseEvent): void => {
    event.preventDefault();
  };

  #onPopupPointerMove = (event: PointerEvent): void => {
    const index = indexFromEvent(event);
    if (index !== -1) this.active = index;
  };

  #onPopupClick = (event: MouseEvent): void => {
    const index = indexFromEvent(event);
    if (index === -1) return;
    this.#choose(this.#suggestions[index]);
    this.#input()?.focus();
  };

  // -------------------------------------------------------------- lifecycle

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('open') && this.open && this.#locked) this.open = false;
    if (changed.has('open') && !this.open) this.active = -1;
  }

  protected override updated(changed: PropertyValues): void {
    this.setCustomState('open', this.open);
    if (!isServer) {
      this.internals.setFormValue(this.name && this.filters.length > 0 ? this.value : null);
    }
    if (changed.has('open')) {
      const popup = this.renderRoot.querySelector<HTMLElement>('#popup');
      const field = this.renderRoot.querySelector<HTMLElement>('.field');
      if (this.open && popup && field) {
        popup.style.minInlineSize = `${field.offsetWidth}px`;
        if (!popup.matches(':popover-open')) popup.showPopover();
        void this.#positioner.start();
        this.#layer.activate();
      } else {
        this.#layer.deactivate();
        this.#positioner.stop();
        if (popup?.matches(':popover-open')) popup.hidePopover();
      }
      if (changed.get('open') !== undefined) {
        this.emit<{ open: boolean }>('und-open-change', { open: this.open });
      }
    }
    if (this.open && changed.has('active') && this.active >= 0) {
      this.renderRoot
        .querySelector(`#${optionId(this.active)}`)
        ?.scrollIntoView?.({ block: 'nearest' });
    }
  }

  // ---------------------------------------------------------------- editor

  async #openEditor(index: number): Promise<void> {
    const filter = this.filters[index];
    if (!filter) return;
    this.open = false;
    this.#editor = { index, field: filter.field, operator: filter.operator, value: filter.value };
    await UndPowerSearch.editorLoader?.();
    this.requestUpdate();
    await this.updateComplete;
    const editor = this.renderRoot.querySelector<HTMLElement>('#editor');
    if (!editor || !this.#editor) return;
    if (!editor.matches(':popover-open')) editor.showPopover();
    void this.#editorPositioner.start();
    this.#editorLayer.activate();
    // Focus starts on the value, the part people usually change.
    const value = editor.querySelector<HTMLElement>('.editor-value');
    await (value as (HTMLElement & { updateComplete?: Promise<unknown> }) | null)?.updateComplete;
    (value?.querySelector<HTMLElement>('input') ?? value)?.focus();
  }

  #closeEditor(restoreFocus: boolean): void {
    const index = this.#editor?.index ?? -1;
    if (!this.#editor) return;
    this.#editor = undefined;
    this.#editorLayer.deactivate();
    this.#editorPositioner.stop();
    const editor = this.renderRoot.querySelector<HTMLElement>('#editor');
    if (editor?.matches(':popover-open')) editor.hidePopover();
    this.requestUpdate();
    if (restoreFocus) {
      void this.updateComplete.then(() => {
        const token = this.renderRoot.querySelector<HTMLElement>(
          `.token[data-index="${index}"] .token-edit`,
        );
        (token ?? this.#input())?.focus();
      });
    }
  }

  #editorApply = (): void => {
    const draft = this.#editor;
    if (!draft || draft.value.trim() === '') return;
    const field = this.#field(draft.field);
    const value = normalizeValue(field, draft.value.trim());
    if (value === null) {
      this.#invalid = true;
      this.requestUpdate();
      return;
    }
    this.#editIndex = draft.index;
    this.#closeEditor(true);
    this.#commit({ field: draft.field, operator: draft.operator, value });
  };

  #editorDelete = (): void => {
    const draft = this.#editor;
    if (!draft) return;
    this.#closeEditor(false);
    this.#removeAt(draft.index);
    void this.updateComplete.then(() => this.#input()?.focus());
  };

  #onEditorField = (event: Event): void => {
    const draft = this.#editor;
    const key = (event.currentTarget as HTMLElement & { value: string }).value;
    if (!draft || key === draft.field) return;
    const field = this.#field(key);
    this.#editor = {
      ...draft,
      field: key,
      operator: fieldOperators(field)[0]?.key ?? 'is',
      value: '',
    };
    this.requestUpdate();
  };

  #onEditorOperator = (event: Event): void => {
    if (!this.#editor) return;
    this.#editor = {
      ...this.#editor,
      operator: (event.currentTarget as HTMLElement & { value: string }).value,
    };
    this.requestUpdate();
  };

  #onEditorValue = (event: Event): void => {
    if (!this.#editor) return;
    this.#invalid = false;
    this.#editor = {
      ...this.#editor,
      value: (event.currentTarget as HTMLElement & { value: string }).value,
    };
    this.requestUpdate();
  };

  #onEditorKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Enter' || event.isComposing) return;
    const path = event.composedPath();
    if (
      path.some((node) => node instanceof HTMLElement && node.classList.contains('editor-text'))
    ) {
      event.preventDefault();
      this.#editorApply();
    }
  };

  #renderEditor(): TemplateResult | typeof nothing {
    const draft = this.#editor;
    if (!draft) return nothing;
    const s = strings.get();
    const field = this.#field(draft.field);
    const ops = fieldOperators(field);
    const fields = this.fields.filter((f) => f.key !== this.contentField);
    const valueControl =
      field.type === 'enum'
        ? html`<und-select
            class="editor-value"
            label=${s.editorValue}
            label-hidden
            mode="custom"
            .value=${draft.value}
            @change=${this.#onEditorValue}
            ><select>
              ${draft.value === '' ? html`<option value="" hidden></option>` : nothing}
              ${(field.values ?? []).map(
                (v) =>
                  html`<option value=${v.value} ?selected=${v.value === draft.value}>
                    ${v.label}
                  </option>`,
              )}
            </select></und-select
          >`
        : html`<und-text-field
            class="editor-value editor-text"
            label=${s.editorValue}
            label-hidden
            type=${field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
            .value=${draft.value}
            ?error=${this.#invalid}
            @input=${this.#onEditorValue}
          ></und-text-field>`;
    return html`<div class="editor-row">
        <und-select
          class="editor-field"
          label=${s.editorField}
          label-hidden
          mode="custom"
          .value=${draft.field}
          @change=${this.#onEditorField}
          ><select>
            ${fields.map(
              (f) =>
                html`<option value=${f.key} ?selected=${f.key === draft.field}>${f.label}</option>`,
            )}
          </select></und-select
        >
        ${
          ops.length > 1 || ops[0]?.key !== 'contains'
            ? html`<und-select
                class="editor-operator"
                label=${s.editorOperator}
                label-hidden
                mode="custom"
                .value=${draft.operator}
                @change=${this.#onEditorOperator}
                ><select>
                  ${ops.map(
                    (o) =>
                      html`<option value=${o.key} ?selected=${o.key === draft.operator}>
                        ${this.#opLabel(field, o.key)}
                      </option>`,
                  )}
                </select></und-select
              >`
            : nothing
        }
        ${valueControl}
      </div>
      <div class="editor-footer">
        <und-button variant="ghost" size="sm" @click=${this.#editorDelete}
          >${s.editorDelete}</und-button
        >
        <span class="editor-actions">
          <und-button variant="ghost" size="sm" @click=${() => this.#closeEditor(true)}
            >${s.editorCancel}</und-button
          >
          <und-button
            variant="primary"
            size="sm"
            ?disabled=${draft.value.trim() === ''}
            @click=${this.#editorApply}
            >${s.editorApply}</und-button
          >
        </span>
      </div>`;
  }

  #renderToken(filter: PowerSearchFilter, index: number): TemplateResult {
    const s = strings.get();
    const described = this.#describe(filter);
    const editable = !filter.readOnly && !this.#locked;
    const free = this.#isFreeText(filter);
    const field = this.#field(filter.field);
    const content = free
      ? html`<span class="value">${filter.value}</span>`
      : html`<span class="name">${field.label}</span>
          <span class="op">${this.#opLabel(field, filter.operator)}</span>
          <span class="value">${this.#valueLabel(field, filter.value)}</span>`;
    return html`<li
      part="token"
      class="token"
      data-index=${index}
      ?data-editing=${index === this.#editIndex || index === this.#editor?.index}
      ?data-readonly=${filter.readOnly}
    >
      ${
        editable
          ? html`<button
                type="button"
                part="token-edit"
                class="token-edit"
                aria-label=${formatString(s.edit, { filter: described })}
                @click=${() => this.#edit(index)}
              >
                ${content}
              </button>
              <button
                type="button"
                part="token-remove"
                class="token-remove"
                aria-label=${formatString(s.remove, { filter: described })}
                @click=${() => {
                  this.#removeAt(index);
                  this.#input()?.focus();
                }}
              >
                ${strokeIcon(CLOSE_GLYPH)}
              </button>`
          : html`<span class="token-edit">${content}</span>`
      }
    </li>`;
  }

  protected override render(): TemplateResult {
    const s = strings.get();
    const { options, suggestions } = this.#compute();
    this.#suggestions = suggestions;
    const disabled = this.#isDisabled;
    const label = this.label || s.label;
    const pendingField =
      this.#pendingField === undefined ? undefined : this.#field(this.#pendingField);
    const pendingText = pendingField
      ? [
          pendingField.label,
          this.#pendingOp === undefined ? '' : this.#opLabel(pendingField, this.#pendingOp),
        ]
          .filter(Boolean)
          .join(' ')
      : '';
    const valueStage = pendingField !== undefined && this.#pendingOp !== undefined;
    const placeholder = valueStage
      ? pendingField.type === 'date'
        ? s.datePlaceholder
        : s.valuePlaceholder
      : this.filters.length === 0 && !pendingField
        ? this.placeholder || s.placeholder
        : '';
    const showClear = !this.noClear && !this.#locked && this.filters.some((f) => !f.readOnly);
    const hasPopup = options.length > 0;
    return html`<div
        part="base"
        class="field"
        ?data-disabled=${disabled}
        ?data-invalid=${this.#invalid}
        @click=${this.#onFieldClick}
      >
        <span part="icon" class="icon">${strokeIcon(SEARCH_GLYPH)}</span>
        ${
          this.filters.length > 0
            ? html`<ul part="tokens" class="tokens" role="list" aria-label=${s.filters}>
                ${this.filters.map((f, i) => this.#renderToken(f, i))}
              </ul>`
            : nothing
        }
        ${
          pendingText
            ? html`<span id="pending" part="pending" class="pending">${pendingText}</span>`
            : nothing
        }
        <input
          id="input"
          part="input"
          class="input"
          type="text"
          role="combobox"
          enterkeyhint="search"
          inputmode=${pendingField?.type === 'number' && valueStage ? 'decimal' : nothing}
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          aria-autocomplete="list"
          aria-expanded=${this.open && hasPopup ? 'true' : 'false'}
          aria-controls="listbox"
          aria-activedescendant=${this.open && this.active >= 0 ? optionId(this.active) : nothing}
          aria-label=${label}
          aria-describedby=${pendingText ? 'pending' : nothing}
          aria-invalid=${this.#invalid ? 'true' : nothing}
          placeholder=${placeholder || nothing}
          ?disabled=${disabled}
          ?readonly=${this.readOnly}
          .value=${this.inputValue}
          @input=${this.#onInput}
          @keydown=${this.#onKeydown}
          @paste=${this.#onPaste}
          @focusout=${this.#onFocusOut}
        />
        ${
          showClear
            ? html`<button
                type="button"
                part="clear"
                class="clear"
                aria-label=${s.clear}
                @click=${() => {
                  this.clear();
                  this.#input()?.focus();
                }}
              >
                ${strokeIcon(CLOSE_GLYPH)}
              </button>`
            : nothing
        }${
          this.resultCount === undefined
            ? nothing
            : html`<span part="result-count" class="result-count"
                >${
                  this.resultCount === 1
                    ? s.result
                    : formatString(s.results, { count: String(this.resultCount) })
                }</span
              >`
        }
      </div>
      <div
        id="popup"
        part="popup"
        class="popup"
        popover="manual"
        @mousedown=${this.#onPopupMouseDown}
        @pointermove=${this.#onPopupPointerMove}
        @click=${this.#onPopupClick}
      >
        <div id="listbox" part="listbox" role="listbox" aria-label=${label} ?hidden=${!hasPopup}>
          ${renderOptions(options, { active: this.active, isSelected: () => false })}
        </div>
      </div>
      <div
        id="editor"
        part="editor"
        class="editor"
        popover="manual"
        role="dialog"
        aria-label=${s.editorTitle}
        @keydown=${this.#onEditorKeydown}
      >
        ${this.#renderEditor()}
      </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-power-search': UndPowerSearch;
  }
}
