import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { PositionerController } from '../../controllers/positioner.js';
import { TypeaheadController } from '../../controllers/typeahead.js';
import { containsComposed, isServer } from '../../utils/ssr-safe.js';
import {
  edgeEnabled,
  hostLabels,
  indexFromEvent,
  jumpEnabled,
  labelsText,
  nextEnabled,
  optionId,
  readOptions,
  renderOptions,
  valueMissingMessage,
  type ListboxOption,
} from '../listbox/listbox.js';
import { getFieldStrings, type FieldStatusType } from '../form-field/field-helpers.js';
import {
  ensureSheet,
  usesSheet,
  type SelectPresentation,
  fieldExtraProperties,
  renderStatusIcon,
  shownStatus,
  syncLabelParts,
  syncStatusMessage,
  type SelectStatusVariant,
  type SelectVariant,
} from '../listbox/field-extras.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import {
  createHostParts,
  idrefTargets,
  watchTargets,
  type HostFieldParts,
} from '../shared/field-parts.js';
import type { TokenRemoveDetail } from '../token/token.js';
import { multiSelectStyles } from './multi-select.styles.js';

export type { ListboxOption as MultiSelectOption } from '../listbox/listbox.js';
export type MultiSelectSize = 'sm' | 'md' | 'lg';
/** What the trigger shows for the chosen options. */
export type MultiSelectTriggerDisplay = 'auto' | 'count' | 'labels' | 'badges';

/** Active index of the "Select all" row. */
const ALL = -2;

export interface MultiSelectOpenChangeDetail {
  open: boolean;
}

/**
 * A multiple-choice select: an ARIA 1.2 select-only combobox whose popup is a
 * listbox with `aria-multiselectable`. Picking an option toggles it and keeps
 * the list open. The trigger shows the chosen labels, or "N selected" when
 * more than `summary-max` are chosen; with `tokens` the choices also show as
 * removable tokens below the trigger. The form receives one entry per chosen
 * value under `name`.
 *
 * It is a separate element from `und-select` (which stays a single-choice
 * enhancement of a native `<select>`) and shares its listbox internals,
 * trigger styles and typeahead. Options come from `<option>` / `<optgroup>`
 * children (an option with `selected` starts chosen) or the `options`
 * property.
 *
 * @summary Chooses several options from a list.
 * @tag und-multi-select
 *
 * @slot - `<option>` and `<optgroup>` elements.
 * @slot label - The visible label (created from the `label` property).
 * @slot description - The description (created from the `description` property).
 * @slot error - The error message (created from the `error` property).
 *
 * @csspart trigger - The combobox trigger.
 * @csspart value - The summary text in the trigger.
 * @csspart tokens - The list of tokens (with `tokens`).
 * @csspart token - Each `und-token`.
 * @csspart popup - The popup (search field and listbox).
 * @csspart search - The search field (with `search`).
 * @csspart list - The scrolling box that holds the listbox.
 * @csspart listbox - The listbox.
 * @csspart select-all - The "Select all" option (with `select-all`).
 * @csspart badge - Each chosen label in the trigger (`trigger-display="badges"`).
 * @csspart option - Each option.
 * @csspart group - An option group.
 * @csspart group-label - The label of an option group.
 *
 * @cssprop [--und-input-height] - Minimum block size (md).
 * @cssprop [--und-input-padding-inline] - Inline padding (md).
 * @cssprop [--und-input-font-size] - Font size (md).
 * @cssprop [--und-input-min-inline-size] - Minimum inline size.
 * @cssprop [--und-input-border-color] - Border color.
 * @cssprop [--und-input-bg] - Background color.
 * @cssprop [--und-input-radius] - Corner radius.
 * @cssprop [--und-listbox-max-height] - Maximum block size of the popup.
 * @cssprop [--und-listbox-radius] - Corner radius of the popup.
 * @cssprop [--und-focus-ring-color] - Focus ring color.
 *
 * @fires change - The user changed the selection.
 * @fires input - The user changed the selection.
 * @fires {CustomEvent<MultiSelectOpenChangeDetail>} und-open-change - The listbox opened or closed.
 *
 * @cssstate open - The listbox is open.
 */
export class UndMultiSelect extends UndElement {
  static override tagName = 'und-multi-select';
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...UndElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override referenceTarget = 'trigger';
  static override styles = multiSelectStyles;

  static override properties = {
    value: { attribute: false, noAccessor: true },
    options: { attribute: false },
    label: {},
    description: {},
    error: {},
    placeholder: {},
    name: { reflect: true },
    size: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    open: { type: Boolean, reflect: true },
    tokens: { type: Boolean, reflect: true },
    summaryMax: { type: Number, attribute: 'summary-max' },
    selectedMessage: { attribute: 'selected-message' },
    removeLabel: { attribute: 'remove-label' },
    ...fieldExtraProperties,
    selectAll: { type: Boolean, attribute: 'select-all', reflect: true },
    selectAllLabel: { attribute: 'select-all-label' },
    search: { type: Boolean, reflect: true },
    searchLabel: { attribute: 'search-label' },
    searchPlaceholder: { attribute: 'search-placeholder' },
    noResultsText: { attribute: 'no-results-text' },
    triggerDisplay: { attribute: 'trigger-display', reflect: true },
    presentation: { reflect: true },
  };

  /**
   * Where the list opens: `popover` (default), `bottom-sheet` (a sheet from
   * the bottom edge, where the list or the search field owns the keyboard)
   * or `adaptive` (a sheet on a narrow screen with a coarse pointer).
   * @attr presentation
   */
  declare presentation: SelectPresentation;

  #sheet = false;

  #onSheetOpenChange = (event: CustomEvent<{ open: boolean }>): void => {
    event.stopPropagation();
    if (!event.detail.open) this.open = false;
  };

  /**
   * Look of the trigger: `default` (bordered field) or `ghost` (borderless,
   * sized to its text, for toolbars).
   * @attr variant
   */
  declare variant: SelectVariant;

  /**
   * Hides the label (and description) visually; the label stays the
   * accessible name.
   * @attr label-hidden
   */
  declare labelHidden: boolean;

  /**
   * Shows an "optional" marker after the label.
   * @attr optional
   */
  declare optional: boolean;

  /**
   * Non-blocking status: `warning` or `success` (an error is the `error`
   * property). Colours the border, swaps the chevron for a status icon and
   * shows `status-message`.
   * @attr status
   */
  declare status: FieldStatusType | undefined;

  /**
   * Message shown for `status`.
   * @attr status-message
   */
  declare statusMessage: string | undefined;

  /**
   * Where the status or error message sits: `attached` (default), `detached`,
   * or `tooltip` (only the icon; the message is its tooltip and part of the
   * trigger's description).
   * @attr status-variant
   */
  declare statusVariant: SelectStatusVariant;

  /**
   * Adds a "Select all" option at the top of the list. It is checked when
   * every enabled option is chosen and mixed when some are.
   * @attr select-all
   */
  declare selectAll: boolean;

  /**
   * Text of the "Select all" option.
   * @attr select-all-label
   */
  declare selectAllLabel: string;

  /**
   * Adds a search field at the top of the popup that filters the options by
   * label. Focus moves into it when the popup opens.
   * @attr search
   */
  declare search: boolean;

  /**
   * Accessible name of the search field.
   * @attr search-label
   */
  declare searchLabel: string;

  /**
   * Placeholder of the search field.
   * @attr search-placeholder
   */
  declare searchPlaceholder: string;

  /**
   * Text shown when the search matches no option.
   * @attr no-results-text
   */
  declare noResultsText: string;

  /**
   * What the trigger shows: `auto` (labels up to `summary-max`, then a
   * count), `count`, `labels` (every label, truncated) or `badges`.
   * @attr trigger-display
   */
  declare triggerDisplay: MultiSelectTriggerDisplay;

  /**
   * The chosen values. Until it is set, options marked `selected` are the
   * chosen ones.
   */
  get value(): string[] {
    return this.#value;
  }

  set value(next: string[]) {
    this.#valueSet = true;
    this.#setValue(next);
  }

  #value: string[] = [];

  #setValue(next: string[]): void {
    const old = this.#value;
    this.#value = next;
    this.requestUpdate('value', old);
  }

  /** Options as data. When set, light-DOM options are ignored. */
  declare options: ListboxOption[] | undefined;

  /**
   * Visible label text, shown above the trigger and used as its accessible name.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Help text under the label, announced as the trigger's description.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Error message. Marks the control invalid and shows the message with a
   * visually hidden "Error:" prefix.
   * @attr error
   */
  declare error: string | undefined;

  /**
   * Text shown in the trigger while nothing is chosen.
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  /**
   * Form field name; each chosen value is submitted as its own entry.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Size of the control.
   * @attr size
   */
  declare size: MultiSelectSize;

  /**
   * Disables the control.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Requires at least one choice.
   * @attr required
   */
  declare required: boolean;

  /**
   * Whether the listbox is open.
   * @attr open
   */
  declare open: boolean;

  /**
   * Shows the choices as removable tokens below the trigger; the trigger then
   * only shows the count.
   * @attr tokens
   */
  declare tokens: boolean;

  /**
   * Most labels listed in the trigger before it switches to "N selected".
   * @attr summary-max
   */
  declare summaryMax: number;

  /**
   * Trigger text for a count; `{count}` is replaced.
   * @attr selected-message
   */
  declare selectedMessage: string;

  /**
   * Accessible name of each token's remove button; `{label}` is replaced.
   * @attr remove-label
   */
  declare removeLabel: string;

  #active = -1;
  #lightOptions: ListboxOption[] = [];
  #lightSelected: string[] = [];
  #valueSet = false;
  #formDisabled = false;
  #labelText = '';
  #describedText = '';
  #nativeError = '';
  #parts: HostFieldParts | undefined;
  #observer: MutationObserver | undefined;
  #refObserver: MutationObserver | undefined;

  readonly #locale = new LocaleDirController(this);

  readonly #layer = new DismissableLayerController(this, {
    onDismiss: () => {
      this.open = false;
    },
  });

  readonly #positioner = new PositionerController(this, {
    getAnchor: () => this.renderRoot.querySelector<HTMLElement>('#trigger'),
    getFloating: () => this.renderRoot.querySelector<HTMLElement>('#popup'),
    placement: 'bottom-start',
    offset: 4,
    getDirection: () => this.#locale.dir,
  });

  readonly #typeahead = new TypeaheadController(this, {
    listen: false,
    getItems: () => [
      ...this.renderRoot.querySelectorAll<HTMLElement>('[role="option"]:not(#option-all)'),
    ],
    getActiveIndex: () => this.active,
    getLabel: (item) => {
      const option = this.#all[Number(item.dataset['index'])];
      return option && !option.disabled ? option.label : '';
    },
    getLocale: () => this.#locale.lang || undefined,
    onMatch: (index) => {
      if (!this.open) this.open = true;
      this.active = index;
    },
  });

  constructor() {
    super();
    this.size = 'md';
    this.disabled = false;
    this.required = false;
    this.open = false;
    this.tokens = false;
    this.summaryMax = 2;
    this.selectedMessage = '{count} selected';
    this.removeLabel = 'Remove {label}';
    this.variant = 'default';
    this.labelHidden = false;
    this.optional = false;
    this.statusVariant = 'attached';
    this.selectAll = false;
    this.selectAllLabel = 'Select all';
    this.search = false;
    this.searchLabel = 'Search options';
    this.searchPlaceholder = 'Search…';
    this.noResultsText = 'No results found';
    this.triggerDisplay = 'auto';
    this.presentation = 'popover';
  }

  #query = '';

  /**
   * The options as navigated and rendered: with a search query, the ones that
   * do not match are hidden and skipped.
   */
  get #view(): ListboxOption[] {
    const query = this.#query.trim().toLocaleLowerCase();
    if (!query) return this.#all;
    return this.#all.map((option) =>
      option.label.toLocaleLowerCase().includes(query)
        ? option
        : { ...option, disabled: true, hidden: true },
    );
  }

  /** `true`, `false` or `'mixed'`: the state of the "Select all" option. */
  get #allState(): boolean | 'mixed' {
    const enabled = this.#all.filter((option) => !option.disabled);
    const chosen = enabled.filter((option) => this.value.includes(option.value)).length;
    if (chosen === 0) return false;
    return chosen === enabled.length ? true : 'mixed';
  }

  #activeId(): string | undefined {
    if (!this.open) return undefined;
    if (this.active === ALL) return 'option-all';
    return this.active >= 0 ? optionId(this.active) : undefined;
  }

  #searchInput(): HTMLInputElement | null {
    return this.renderRoot.querySelector<HTMLInputElement>('#search');
  }

  /** Index of the highlighted option while open, or -1. */
  protected get active(): number {
    return this.#active;
  }

  protected set active(value: number) {
    const old = this.#active;
    if (old === value) return;
    this.#active = value;
    this.requestUpdate('active', old);
  }

  /** The owning form, if any. */
  get form(): HTMLFormElement | null {
    return isServer ? null : this.internals.form;
  }

  /** Checks validity without reporting it. */
  checkValidity(): boolean {
    return this.internals.checkValidity();
  }

  /** Checks validity and shows the browser's message when invalid. */
  reportValidity(): boolean {
    return this.internals.reportValidity();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.#observer ??= new MutationObserver(() => this.#readLight());
    this.#observer.observe(this, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['value', 'label', 'disabled', 'selected', 'aria-label', 'aria-labelledby'],
      characterData: true,
    });
    this.#refObserver ??= new MutationObserver(() => this.#readLight());
    this.addEventListener('invalid', this.#onInvalid);
    adoptLightStyles(this, fieldStyles);
    this.#readLight();
    queueMicrotask(() => this.#readLight());
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
    this.#refObserver?.disconnect();
    this.removeEventListener('invalid', this.#onInvalid);
  }

  /** @internal */
  formDisabledCallback(disabled: boolean): void {
    this.#formDisabled = disabled;
    this.requestUpdate();
  }

  /** @internal */
  formResetCallback(): void {
    this.#valueSet = false;
    this.#setValue([...this.#lightSelected]);
    this.open = false;
  }

  /** @internal */
  formStateRestoreCallback(state: string | File | FormData | null): void {
    if (state instanceof FormData && this.name) {
      this.value = state.getAll(this.name).filter((v): v is string => typeof v === 'string');
    }
  }

  get #isDisabled(): boolean {
    return this.disabled || this.#formDisabled;
  }

  get #all(): ListboxOption[] {
    return this.options ?? this.#lightOptions;
  }

  #trigger(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>('#trigger');
  }

  #readLight(): void {
    if (isServer) return;
    const nodes = this.querySelectorAll<HTMLOptionElement>(
      ':scope > option, :scope > optgroup > option',
    );
    this.#lightOptions = readOptions(nodes);
    this.#lightSelected = [...nodes].filter((o) => o.defaultSelected).map((o) => o.value);
    if (!this.#valueSet && this.value.join('\u0000') !== this.#lightSelected.join('\u0000')) {
      this.#setValue([...this.#lightSelected]);
    }
    const labelledBy = idrefTargets(this, this.getAttribute('aria-labelledby'));
    const describedBy = idrefTargets(this, this.getAttribute('aria-describedby'));
    this.#labelText =
      labelsText(labelledBy, this) ||
      this.label ||
      labelsText(hostLabels(this), this) ||
      this.getAttribute('aria-label') ||
      '';
    this.#describedText = [
      labelsText(describedBy, this),
      this.description,
      this.#shownError,
      this.status && this.statusMessage
        ? `${this.status === 'warning' ? getFieldStrings().warningPrefix : this.status === 'success' ? getFieldStrings().successPrefix : getFieldStrings().errorPrefix} ${this.statusMessage}`
        : '',
    ]
      .filter(Boolean)
      .join(' ');
    if (this.#refObserver) {
      watchTargets(this.#refObserver, this, [...labelledBy, ...describedBy, ...hostLabels(this)]);
    }
    this.requestUpdate();
  }

  get #shownError(): string {
    const error = this.error || (this.label || this.description ? this.#nativeError : '');
    return error ? `${getFieldStrings().errorPrefix} ${error}` : '';
  }

  get #invalid(): boolean {
    return Boolean(this.error || this.#nativeError || this.getAttribute('aria-invalid') === 'true');
  }

  #onInvalid = (): void => {
    if (this.error) return;
    this.#nativeError = this.internals.validationMessage;
    this.#readLight();
  };

  /** Chosen values that still exist among the options, in option order. */
  get #chosen(): ListboxOption[] {
    return this.#all.filter((option) => this.value.includes(option.value));
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('label')) this.#labelText = this.label || this.#labelText;
    if (this.#nativeError && this.value.length > 0) this.#nativeError = '';
    if (
      changed.has('description') ||
      changed.has('error') ||
      changed.has('status') ||
      changed.has('statusMessage') ||
      changed.has('labelHidden') ||
      changed.has('optional')
    ) {
      this.#readLight();
    }
    if (changed.has('open')) {
      this.#typeahead.reset();
      if (this.open) this.#sheet = usesSheet(this.presentation);
      if (this.open && this.#isDisabled) this.open = false;
      else if (this.open && this.active === -1) {
        const first = this.#all.findIndex((o) => !o.disabled && this.value.includes(o.value));
        this.active = this.search
          ? -3
          : first >= 0
            ? first
            : this.selectAll
              ? ALL
              : edgeEnabled(this.#all, 1);
      }
      if (!this.open) {
        this.active = -1;
        this.#query = '';
      }
    }
  }

  protected override updated(changed: PropertyValues): void {
    this.setCustomState('open', this.open);
    if (!isServer) {
      const name = this.name;
      if (name && this.value.length > 0) {
        const data = new FormData();
        for (const entry of this.value) data.append(name, entry);
        this.internals.setFormValue(data);
      } else {
        this.internals.setFormValue(null);
      }
      if (this.error) {
        this.internals.setValidity({ customError: true }, this.error, this.#trigger() ?? undefined);
      } else if (this.required && this.value.length === 0) {
        this.internals.setValidity(
          { valueMissing: true },
          valueMissingMessage('select'),
          this.#trigger() ?? undefined,
        );
      } else {
        this.internals.setValidity({});
      }
    }
    this.#syncParts();
    if (changed.has('open')) {
      const popup = this.renderRoot.querySelector<HTMLElement>('#popup');
      const trigger = this.#trigger();
      if (this.#sheet) {
        if (this.open) {
          void ensureSheet().then(() => {
            this.requestUpdate();
            return this.updateComplete.then(() =>
              requestAnimationFrame(() => (this.#searchInput() ?? this.#list())?.focus()),
            );
          });
        }
      } else if (this.open && popup && trigger) {
        popup.style.minInlineSize = `${trigger.offsetWidth}px`;
        if (!popup.matches(':popover-open')) popup.showPopover();
        void this.#positioner.start();
        this.#layer.activate();
        this.#searchInput()?.focus();
      } else {
        this.#layer.deactivate();
        this.#positioner.stop();
        if (popup?.matches(':popover-open')) popup.hidePopover();
        if (this.search && (this.renderRoot as ShadowRoot).activeElement?.id === 'search') {
          this.#trigger()?.focus();
        }
      }
      if (changed.get('open') !== undefined) {
        this.emit<MultiSelectOpenChangeDetail>('und-open-change', { open: this.open });
      }
    }
    const activeId = this.#activeId();
    if (this.open && changed.has('active') && activeId) {
      this.renderRoot.querySelector(`#${activeId}`)?.scrollIntoView?.({ block: 'nearest' });
    }
  }

  #syncParts(): void {
    if (
      !this.#parts &&
      (this.label || this.description || this.error || this.#nativeError || this.statusMessage)
    ) {
      this.#parts = createHostParts(this);
    }
    if (!this.#parts) return;
    this.id ||= createId('und-multi-select');
    const error =
      this.label || this.description || this.error ? this.error || this.#nativeError : '';
    syncLabelParts(this.#parts, {
      label: this.labelHidden ? undefined : this.label,
      description: this.labelHidden ? undefined : this.description,
      marker: this.required ? 'required' : this.optional ? 'optional' : undefined,
      forId: this.id,
    });
    syncStatusMessage(
      this.#parts,
      error,
      shownStatus(error, this.status),
      this.statusMessage ?? '',
      this.statusVariant,
    );
  }

  /** Toggles the option at `index` as the user, firing `input` and `change`. */
  #toggle(index: number): void {
    const option = this.#all[index];
    if (!option || option.disabled) return;
    this.#valueSet = true;
    this.value = this.value.includes(option.value)
      ? this.value.filter((v) => v !== option.value)
      : [...this.value, option.value];
    this.#changed();
  }

  /** Chooses every enabled option, or clears them when all are already chosen. */
  #toggleAll(): void {
    const enabled = this.#all.filter((option) => !option.disabled);
    const all = enabled.every((option) => this.value.includes(option.value));
    const locked = this.value.filter((v) => this.#all.find((o) => o.value === v)?.disabled);
    this.#valueSet = true;
    this.value = all ? locked : [...new Set([...locked, ...enabled.map((o) => o.value)])];
    this.#changed();
  }

  #changed(): void {
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  #onTriggerClick = (): void => {
    if (!this.#isDisabled) this.open = !this.open;
  };

  #onKeydown = (event: KeyboardEvent): void => {
    if (this.#isDisabled || event.isComposing || event.metaKey) return;
    const options = this.#view;
    const inSearch = event.target === this.#searchInput();
    if (inSearch && ['Home', 'End', ' '].includes(event.key)) return;
    if (inSearch && event.key.length === 1 && !event.ctrlKey && !event.altKey) return;
    const { key, altKey } = event;
    if (event.ctrlKey) {
      if (key.toLowerCase() === 'a' && this.open) {
        event.preventDefault();
        this.#toggleAll();
      }
      return;
    }
    if (!this.open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
        if (key === ' ' && this.#typeahead.buffer && this.#typeahead.handleKeydown(event)) return;
        event.preventDefault();
        this.open = true;
      } else if (key === 'Home' || key === 'End') {
        event.preventDefault();
        this.open = true;
        this.active = edgeEnabled(options, key === 'Home' ? 1 : -1);
      } else {
        this.#typeahead.handleKeydown(event);
      }
      return;
    }
    let next: number | undefined;
    switch (key) {
      case 'ArrowDown':
        if (altKey) break;
        next =
          this.active < -2
            ? this.selectAll && !this.#query.trim()
              ? ALL
              : edgeEnabled(options, 1)
            : nextEnabled(options, this.active === ALL ? -1 : this.active, 1);
        break;
      case 'ArrowUp':
        if (altKey) {
          event.preventDefault();
          this.open = false;
          return;
        }
        next =
          this.active === ALL
            ? ALL
            : this.active < -2
              ? edgeEnabled(options, -1)
              : nextEnabled(options, this.active, -1);
        if (next === -1 && this.selectAll && !this.#query) next = ALL;
        break;
      case 'Home':
        next = this.selectAll && !this.#query ? ALL : edgeEnabled(options, 1);
        break;
      case 'End':
        next = edgeEnabled(options, -1);
        break;
      case 'PageDown':
        next = jumpEnabled(options, this.active, 10);
        break;
      case 'PageUp':
        next = jumpEnabled(options, this.active, -10);
        break;
      case ' ':
        if (this.#typeahead.buffer && this.#typeahead.handleKeydown(event)) return;
        event.preventDefault();
        this.#toggleActive();
        return;
      case 'Enter':
        event.preventDefault();
        this.#toggleActive();
        return;
      case 'Tab':
        this.open = false;
        return;
      default:
        if (!inSearch) this.#typeahead.handleKeydown(event);
        return;
    }
    event.preventDefault();
    if (next !== undefined && next !== -1) this.active = next;
  };

  #toggleActive(): void {
    if (this.active === ALL) this.#toggleAll();
    else this.#toggle(this.active);
  }

  #onSearchInput = (event: Event): void => {
    this.#query = (event.target as HTMLInputElement).value;
    const view = this.#view;
    this.active = this.#query.trim()
      ? edgeEnabled(view, 1)
      : this.selectAll
        ? ALL
        : edgeEnabled(view, 1);
    this.requestUpdate();
  };

  #onListboxMouseDown = (event: MouseEvent): void => {
    event.preventDefault();
  };

  #onListboxPointerMove = (event: PointerEvent): void => {
    const index = indexFromEvent(event);
    if (index === ALL || (index !== -1 && !this.#all[index]?.disabled)) this.active = index;
  };

  #onListboxClick = (event: MouseEvent): void => {
    const index = indexFromEvent(event);
    if (index === ALL) {
      this.active = ALL;
      this.#toggleAll();
    } else {
      if (index === -1 || this.#all[index]?.disabled) return;
      this.active = index;
      this.#toggle(index);
    }
    (this.#searchInput() ?? (this.#sheet ? this.#list() : this.#trigger()))?.focus();
  };

  #list(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>('#listbox');
  }

  #onFocusOut = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (this.open && !(next instanceof Node && containsComposed(this, next))) this.open = false;
  };

  #onTokenRemove = (event: CustomEvent<TokenRemoveDetail>): void => {
    event.stopPropagation();
    this.#valueSet = true;
    this.value = this.value.filter((v) => v !== event.detail.value);
    this.#changed();
    this.#trigger()?.focus();
  };

  get #summary(): string {
    const chosen = this.#chosen;
    if (chosen.length === 0) return '';
    const display = this.triggerDisplay;
    const count =
      display === 'count' ||
      (display === 'auto' && (this.tokens || chosen.length > this.summaryMax));
    if (count) return this.selectedMessage.replace('{count}', String(chosen.length));
    return chosen.map((option) => option.label).join(', ');
  }

  #renderSummary(summary: string): TemplateResult | string {
    if (this.triggerDisplay !== 'badges') return summary;
    return html`<span class="badges"
      >${this.#chosen.map((option) => html`<span part="badge" class="badge">${option.label}</span>`)}</span
    >`;
  }

  protected override render(): TemplateResult {
    const disabled = this.#isDisabled;
    const summary = this.#summary;
    const placeholder = !summary && this.placeholder;
    const name = this.#labelText;
    const chosen = this.#chosen;
    const error =
      this.label || this.description || this.error ? this.error || this.#nativeError : '';
    const status = shownStatus(error, this.status);
    const view = this.#view;
    const empty = view.every((option) => option.hidden);
    const allState = this.#allState;
    const panel = html`${
        this.search
          ? html`<div class="search">
              <input
                id="search"
                part="search"
                class="search-input"
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="listbox"
                aria-autocomplete="list"
                aria-activedescendant=${this.#activeId() ?? nothing}
                aria-label=${this.searchLabel}
                placeholder=${this.searchPlaceholder}
                autocomplete="off"
                spellcheck="false"
                .value=${this.#query}
                @input=${this.#onSearchInput}
                @keydown=${this.#onKeydown}
              />
            </div>`
          : nothing
      }
      <div part="list" class="list">
        <div
          id="listbox"
          part="listbox"
          class="listbox"
          role="listbox"
          tabindex=${this.#sheet && !this.search ? '0' : '-1'}
          aria-multiselectable="true"
          aria-activedescendant=${(this.#sheet && !this.search && this.#activeId()) || nothing}
          @keydown=${this.#sheet && !this.search ? this.#onKeydown : nothing}
          aria-label=${name || nothing}
          @mousedown=${this.#onListboxMouseDown}
          @pointermove=${this.#onListboxPointerMove}
          @click=${this.#onListboxClick}
        >
          ${
            this.selectAll && !this.#query.trim()
              ? html`<div
                  id="option-all"
                  part="option select-all"
                  class="option select-all"
                  role="option"
                  data-index=${ALL}
                  aria-selected=${allState === true ? 'true' : 'false'}
                  ?data-mixed=${allState === 'mixed'}
                  ?data-active=${this.active === ALL}
                >
                  <span class="check" aria-hidden="true"></span
                  ><span class="label">${this.selectAllLabel}</span>
                </div>`
              : nothing
          }
          ${renderOptions(view, {
            active: this.active,
            isSelected: (option) => this.value.includes(option.value),
          })}
          ${empty ? html`<div class="message" role="presentation">${this.noResultsText}</div>` : nothing}
        </div>
      </div>`;
    return html`<slot name="label"></slot><slot name="description"></slot>
      <div
        id="trigger"
        part="trigger"
        class="trigger"
        data-status=${status ?? nothing}
        role="combobox"
        tabindex=${disabled ? '-1' : '0'}
        aria-haspopup="listbox"
        aria-expanded=${this.open ? 'true' : 'false'}
        aria-controls="listbox"
        aria-label=${name || nothing}
        aria-describedby=${this.#describedText ? 'description' : nothing}
        aria-invalid=${this.#invalid ? 'true' : nothing}
        aria-activedescendant=${(!this.search && this.#activeId()) || nothing}
        aria-disabled=${disabled ? 'true' : nothing}
        aria-required=${this.required ? 'true' : nothing}
        @click=${this.#onTriggerClick}
        @keydown=${this.#onKeydown}
        @focusout=${this.#onFocusOut}
      >
        <span part="value" class="value" ?data-placeholder=${placeholder}
          >${placeholder ? this.placeholder : this.#renderSummary(summary)}</span
        ><span class="end"
          >${renderStatusIcon(
            status,
            this.statusVariant === 'tooltip' ? (this.statusMessage ?? '') : '',
          )}<span class="chevron" aria-hidden="true"></span
        ></span>
      </div>
      ${
        this.tokens && chosen.length > 0
          ? html`<ul part="tokens" class="tokens" role="list" aria-label=${name || nothing}>
              ${chosen.map(
                (option) =>
                  html`<li>
                    <und-token
                      part="token"
                      .value=${option.value}
                      remove-label=${this.removeLabel}
                      removable
                      ?disabled=${disabled || option.disabled}
                      @und-remove=${this.#onTokenRemove}
                      >${option.label}</und-token
                    >
                  </li>`,
              )}
            </ul>`
          : nothing
      }
      <span id="description" hidden>${this.#describedText}</span>
      ${
        this.#sheet
          ? html`<und-bottom-sheet
              class="sheet"
              height="hug"
              no-close-button
              label=${name}
              .open=${this.open}
              @und-open-change=${this.#onSheetOpenChange}
              >${panel}</und-bottom-sheet
            >`
          : html`<div
              id="popup"
              part="popup"
              class="popup"
              popover="manual"
              @focusout=${this.#onFocusOut}
            >
              ${panel}
            </div>`
      }
      <slot name="error"></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-multi-select': UndMultiSelect;
  }
}
