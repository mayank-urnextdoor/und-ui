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
import { getFieldStrings } from '../form-field/field-helpers.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import {
  createHostParts,
  idrefTargets,
  syncHostParts,
  watchTargets,
  type HostFieldParts,
} from '../shared/field-parts.js';
import type { TokenRemoveDetail } from '../token/token.js';
import { multiSelectStyles } from './multi-select.styles.js';

export type { ListboxOption as MultiSelectOption } from '../listbox/listbox.js';
export type MultiSelectSize = 'sm' | 'md' | 'lg';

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
 * @csspart listbox - The listbox popup.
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
  };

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
    getFloating: () => this.renderRoot.querySelector<HTMLElement>('#listbox'),
    placement: 'bottom-start',
    offset: 4,
    getDirection: () => this.#locale.dir,
  });

  readonly #typeahead = new TypeaheadController(this, {
    listen: false,
    getItems: () => [...this.renderRoot.querySelectorAll<HTMLElement>('[role="option"]')],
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
    this.#describedText = [labelsText(describedBy, this), this.description, this.#shownError]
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
    if (changed.has('description') || changed.has('error')) this.#readLight();
    if (changed.has('open')) {
      this.#typeahead.reset();
      if (this.open && this.#isDisabled) this.open = false;
      else if (this.open && this.active < 0) {
        const first = this.#all.findIndex((o) => !o.disabled && this.value.includes(o.value));
        this.active = first >= 0 ? first : edgeEnabled(this.#all, 1);
      }
      if (!this.open) this.active = -1;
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
      const listbox = this.renderRoot.querySelector<HTMLElement>('#listbox');
      const trigger = this.#trigger();
      if (this.open && listbox && trigger) {
        listbox.style.minInlineSize = `${trigger.offsetWidth}px`;
        if (!listbox.matches(':popover-open')) listbox.showPopover();
        void this.#positioner.start();
        this.#layer.activate();
      } else {
        this.#layer.deactivate();
        this.#positioner.stop();
        if (listbox?.matches(':popover-open')) listbox.hidePopover();
      }
      if (changed.get('open') !== undefined) {
        this.emit<MultiSelectOpenChangeDetail>('und-open-change', { open: this.open });
      }
    }
    if (this.open && changed.has('active') && this.active >= 0) {
      this.renderRoot
        .querySelector(`#${optionId(this.active)}`)
        ?.scrollIntoView?.({ block: 'nearest' });
    }
  }

  #syncParts(): void {
    if (!this.#parts && (this.label || this.description || this.error || this.#nativeError)) {
      this.#parts = createHostParts(this);
    }
    if (!this.#parts) return;
    this.id ||= createId('und-multi-select');
    const error = this.error || this.#nativeError;
    syncHostParts(this.#parts, {
      label: this.label,
      description: this.description,
      error: this.label || this.description || this.error ? error : '',
      marker: this.required ? 'required' : undefined,
      forId: this.id,
    });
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
    const options = this.#all;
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
        if (!altKey) next = nextEnabled(options, this.active, 1);
        break;
      case 'ArrowUp':
        if (altKey) {
          event.preventDefault();
          this.open = false;
          return;
        }
        next = nextEnabled(options, this.active, -1);
        break;
      case 'Home':
        next = edgeEnabled(options, 1);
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
        this.#toggle(this.active);
        return;
      case 'Enter':
        event.preventDefault();
        this.#toggle(this.active);
        return;
      case 'Tab':
        this.open = false;
        return;
      default:
        this.#typeahead.handleKeydown(event);
        return;
    }
    event.preventDefault();
    if (next !== undefined && next !== -1) this.active = next;
  };

  #onListboxMouseDown = (event: MouseEvent): void => {
    event.preventDefault();
  };

  #onListboxPointerMove = (event: PointerEvent): void => {
    const index = indexFromEvent(event);
    if (index !== -1 && !this.#all[index]?.disabled) this.active = index;
  };

  #onListboxClick = (event: MouseEvent): void => {
    const index = indexFromEvent(event);
    if (index === -1 || this.#all[index]?.disabled) return;
    this.active = index;
    this.#toggle(index);
    this.#trigger()?.focus();
  };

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
    if (this.tokens || chosen.length > this.summaryMax) {
      return this.selectedMessage.replace('{count}', String(chosen.length));
    }
    return chosen.map((option) => option.label).join(', ');
  }

  protected override render(): TemplateResult {
    const disabled = this.#isDisabled;
    const summary = this.#summary;
    const placeholder = !summary && this.placeholder;
    const name = this.#labelText;
    const chosen = this.#chosen;
    return html`<slot name="label"></slot><slot name="description"></slot>
      <div
        id="trigger"
        part="trigger"
        class="trigger"
        role="combobox"
        tabindex=${disabled ? '-1' : '0'}
        aria-haspopup="listbox"
        aria-expanded=${this.open ? 'true' : 'false'}
        aria-controls="listbox"
        aria-label=${name || nothing}
        aria-describedby=${this.#describedText ? 'description' : nothing}
        aria-invalid=${this.#invalid ? 'true' : nothing}
        aria-activedescendant=${this.open && this.active >= 0 ? optionId(this.active) : nothing}
        aria-disabled=${disabled ? 'true' : nothing}
        aria-required=${this.required ? 'true' : nothing}
        @click=${this.#onTriggerClick}
        @keydown=${this.#onKeydown}
        @focusout=${this.#onFocusOut}
      >
        <span part="value" class="value" ?data-placeholder=${placeholder}
          >${placeholder ? this.placeholder : summary}</span
        ><span class="chevron" aria-hidden="true"></span>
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
      <div
        id="listbox"
        part="listbox"
        class="popup"
        role="listbox"
        popover="manual"
        tabindex="-1"
        aria-multiselectable="true"
        aria-label=${name || nothing}
        @mousedown=${this.#onListboxMouseDown}
        @pointermove=${this.#onListboxPointerMove}
        @click=${this.#onListboxClick}
      >
        ${renderOptions(this.#all, {
          active: this.active,
          isSelected: (option) => this.value.includes(option.value),
        })}
      </div>
      <slot name="error"></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-multi-select': UndMultiSelect;
  }
}
