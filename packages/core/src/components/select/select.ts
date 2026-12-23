import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { PositionerController } from '../../controllers/positioner.js';
import { TypeaheadController } from '../../controllers/typeahead.js';
import { containsComposed, isServer, supportsCss } from '../../utils/ssr-safe.js';
import {
  edgeEnabled,
  iconSvg,
  indexFromEvent,
  jumpEnabled,
  hostLabels,
  labelsText,
  nextEnabled,
  optionId,
  readOptions,
  renderOptions,
  valueMissingMessage,
  type ListboxOption,
} from '../listbox/listbox.js';
import { getFieldStrings, idList, type FieldStatusType } from '../form-field/field-helpers.js';
import {
  ensureSheet,
  fieldExtraProperties,
  renderClearButton,
  usesSheet,
  type SelectPresentation,
  renderStatusIcon,
  shownStatus,
  syncLabelParts,
  syncStatusMessage,
  type SelectStatusVariant,
  type SelectVariant,
} from '../listbox/field-extras.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import {
  createHostParts,
  idrefTargets,
  watchTargets,
  type HostFieldParts,
} from '../shared/field-parts.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { selectLightStyles, selectStyles } from './select.styles.js';

export type SelectMode = 'auto' | 'native' | 'custom';
export type SelectSize = 'sm' | 'md' | 'lg';
export type SelectValueLayout = 'label' | 'inline' | 'stacked';
export type {
  SelectPresentation,
  SelectStatusVariant,
  SelectVariant,
} from '../listbox/field-extras.js';

export interface SelectOpenChangeDetail {
  open: boolean;
}

/**
 * A single-choice select, built as progressive enhancement over a native
 * `<select>` in the light DOM. Without JavaScript (or before upgrade) the
 * native select works and submits as usual.
 *
 * - `native` mode keeps the native select as the control. Where customizable
 *   select is supported (`appearance: base-select`) its button, picker and
 *   options are styled; elsewhere it keeps the platform popup.
 * - `custom` mode renders an ARIA 1.2 select-only combobox with a listbox
 *   popup in the shadow root, built from the native options. The native
 *   select stays in the DOM as the value store and is disabled so it does not
 *   submit twice; the host submits through `ElementInternals`.
 * - `auto` (default) picks `native` where `appearance: base-select` is
 *   supported or the pointer is coarse (touch keeps the platform picker), and
 *   `custom` elsewhere.
 *
 * Label it like a native select: `<label for>` pointing at the inner
 * `<select>` id (its text is mirrored onto the custom trigger), the `label`
 * attribute, or `aria-label` on the host.
 *
 * @summary Chooses one option from a list.
 * @tag und-select
 *
 * @slot - A native `<select>` with `<option>` and `<optgroup>` children.
 * @slot label - The visible label (created from the `label` property).
 * @slot description - The description (created from the `description` property).
 * @slot error - The error message (created from the `error` property).
 *
 * @csspart trigger - The custom-mode combobox trigger.
 * @csspart value - The selected option text in the trigger.
 * @csspart listbox - The custom-mode listbox popup.
 * @csspart option - Each option in the listbox.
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
 * @fires {Event} change - The user picked a different option. Fired on the inner `<select>` and bubbles to the host in both modes.
 * @fires {Event} input - The user picked a different option. Fired on the inner `<select>` and bubbles (composed) to the host in both modes.
 * @fires {CustomEvent<SelectOpenChangeDetail>} und-open-change - The custom listbox opened or closed.
 *
 * @cssstate open - The custom listbox is open.
 * @cssstate custom - The element is in custom mode.
 */
export class UndSelect extends UndElement {
  static override tagName = 'und-select';
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...UndElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = selectStyles;

  static override properties = {
    mode: { reflect: true },
    size: { reflect: true },
    label: {},
    description: {},
    error: {},
    placeholder: {},
    name: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    open: { type: Boolean, reflect: true },
    ...fieldExtraProperties,
    clearable: { type: Boolean, reflect: true },
    clearLabel: { attribute: 'clear-label' },
    valueLayout: { attribute: 'value-layout', reflect: true },
    presentation: { reflect: true },
  };

  /**
   * Where the custom listbox opens: `popover` (default), `bottom-sheet` (a
   * sheet from the bottom edge, where the list owns the keyboard) or
   * `adaptive` (a sheet on a narrow screen with a coarse pointer).
   * @attr presentation
   */
  declare presentation: SelectPresentation;

  /**
   * Look of the custom trigger: `default` (bordered field) or `ghost`
   * (borderless, sized to its text, for toolbars).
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
   * Where the status or error message sits: `attached` (default, tucked under
   * the trigger), `detached`, or `tooltip` (only the icon; the status message
   * is its tooltip and part of the trigger's description).
   * @attr status-variant
   */
  declare statusVariant: SelectStatusVariant;

  /**
   * Shows a clear button while a non-empty option is selected (custom mode).
   * Clearing selects the option with an empty value, or none.
   * @attr clearable
   */
  declare clearable: boolean;

  /**
   * Accessible name of the clear button.
   * @attr clear-label
   */
  declare clearLabel: string;

  /**
   * How the custom trigger shows an option with a `data-description`:
   * `label` (default, the label only), `inline` (label and description on one
   * line) or `stacked` (the description on a second line).
   * @attr value-layout
   */
  declare valueLayout: SelectValueLayout;

  /**
   * `auto` chooses per browser; `native` always keeps the native select;
   * `custom` always renders the ARIA listbox.
   * @attr mode
   */
  declare mode: SelectMode;

  /**
   * Size of the control.
   * @attr size
   */
  declare size: SelectSize;

  /**
   * Visible label text, shown above the select as on `und-text-field`. It is
   * also the accessible name; a `<label for>` on the inner select,
   * `aria-labelledby` or `aria-label` works too.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Help text under the label, announced as the select's description.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Error message. Marks the select invalid (`aria-invalid`, a custom
   * validity error) and shows the message, prefixed with a visually hidden
   * "Error:". A native "required" message also shows after a failed submit.
   * @attr error
   */
  declare error: string | undefined;

  /**
   * Text shown in the custom trigger while the value is empty.
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  /**
   * Form field name in custom mode. Defaults to the inner select's `name`.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Disables the control.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Requires a non-empty value (the inner select's `required` also counts).
   * @attr required
   */
  declare required: boolean;

  /**
   * Whether the custom listbox is open.
   * @attr open
   */
  declare open: boolean;

  #active = -1;

  /** Index of the visually focused option while open. */
  protected get active(): number {
    return this.#active;
  }

  protected set active(value: number) {
    const old = this.#active;
    if (old === value) return;
    this.#active = value;
    this.requestUpdate('active', old);
  }

  #select: HTMLSelectElement | null = null;
  #original = { disabled: false, required: false };
  #options: ListboxOption[] = [];
  #selectedIndex = -1;
  #resolved: 'native' | 'custom' = 'native';
  #labelText = '';
  #describedText = '';
  #nativeError = '';
  #pendingValue: string | null = null;
  /** A value was picked or set, so a `placeholder` no longer stands in for "no explicit choice". */
  #touched = false;
  #parts: HostFieldParts | undefined;
  #ownDescribedBy = '';
  #ownInvalid = false;
  #refObserver: MutationObserver | undefined;
  #formDisabled = false;
  #observer: MutationObserver | undefined;
  #syncing = false;

  readonly #locale = new LocaleDirController(this);

  readonly #layer = new DismissableLayerController(this, {
    onDismiss: () => {
      this.open = false;
    },
  });

  // `offset` is rewritten on every open: the popup lies over the trigger with
  // the chosen row on the trigger's text (as Astryx does), or sits below it.
  readonly #positionerOptions = {
    getAnchor: () => this.#trigger(),
    getFloating: () => this.#listbox(),
    placement: 'bottom-start' as const,
    offset: 4,
    getDirection: () => this.#locale.dir,
  };

  readonly #positioner = new PositionerController(this, this.#positionerOptions);

  readonly #typeahead = new TypeaheadController(this, {
    listen: false,
    getItems: () => [...this.renderRoot.querySelectorAll<HTMLElement>('[role="option"]')],
    getActiveIndex: () => (this.open ? this.active : this.#selectedIndex),
    getLabel: (item) => {
      const option = this.#options[Number(item.dataset['index'])];
      return option && !option.disabled ? option.label : '';
    },
    getLocale: () => this.#locale.lang || undefined,
    onMatch: (index) => {
      if (this.open) this.active = index;
      else this.#commit(index);
    },
  });

  constructor() {
    super();
    this.mode = 'auto';
    this.size = 'md';
    this.disabled = false;
    this.required = false;
    this.open = false;
    this.variant = 'default';
    this.labelHidden = false;
    this.optional = false;
    this.statusVariant = 'attached';
    this.clearable = false;
    this.clearLabel = 'Clear';
    this.valueLayout = 'label';
    this.presentation = 'popover';
  }

  /** The current value: the `value` of the selected option. */
  get value(): string {
    return this.#select?.value ?? this.#pendingValue ?? '';
  }

  set value(value: string) {
    // Set before the <select> child exists (a framework writing a form
    // control's initial value): keep it and apply it once the option arrives.
    this.#pendingValue = value;
    this.#touched = true;
    if (this.#select && this.#applyPending()) this.#sync();
  }

  /** Applies a value set before its option existed; `true` when applied. */
  #applyPending(): boolean {
    const select = this.#select;
    const value = this.#pendingValue;
    if (!select || value === null || ![...select.options].some((o) => o.value === value)) {
      return false;
    }
    this.#pendingValue = null;
    select.value = value;
    return true;
  }

  /** Index of the selected option, or -1. */
  get selectedIndex(): number {
    return this.#select?.selectedIndex ?? -1;
  }

  /** The inner native `<select>`. */
  get select(): HTMLSelectElement | null {
    return this.#select;
  }

  /** The owning form, if any. */
  get form(): HTMLFormElement | null {
    return isServer ? null : this.internals.form;
  }

  /** Checks validity without reporting it (native or custom mode). */
  checkValidity(): boolean {
    if (this.#resolved === 'native') return this.#select?.checkValidity() ?? true;
    return this.internals.checkValidity();
  }

  /** Checks validity and shows the browser's message when invalid. */
  reportValidity(): boolean {
    if (this.#resolved === 'native') return this.#select?.reportValidity() ?? true;
    return this.internals.reportValidity();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    adoptLightStyles(this, [selectLightStyles, fieldStyles]);
    this.#refObserver ??= new MutationObserver(() => this.#sync());
    this.addEventListener('invalid', this.#onInvalid, true);
    this.#observer ??= new MutationObserver(() => this.#sync());
    this.#observer.observe(this, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
    });
    this.#sync();
    // Labels that come later in the document are parsed after this element.
    queueMicrotask(() => this.#sync());
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
    this.#refObserver?.disconnect();
    this.removeEventListener('invalid', this.#onInvalid, true);
    this.#restoreSelect();
    this.#select = null;
  }

  /** @internal */
  formDisabledCallback(disabled: boolean): void {
    this.#formDisabled = disabled;
    this.requestUpdate();
  }

  /** @internal */
  formResetCallback(): void {
    // The inner select is reset by the same form reset.
    this.#nativeError = '';
    this.#pendingValue = null;
    this.#touched = false;
    queueMicrotask(() => this.#sync());
  }

  /** @internal */
  formStateRestoreCallback(state: string | File | FormData | null): void {
    if (typeof state === 'string') this.value = state;
  }

  get #isDisabled(): boolean {
    return this.disabled || this.#formDisabled || this.#original.disabled;
  }

  #trigger(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>('#trigger');
  }

  #listbox(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>('#listbox');
  }

  #resolveMode(): 'native' | 'custom' {
    if (this.mode === 'native' || this.mode === 'custom') return this.mode;
    if (supportsCss('appearance: base-select')) return 'native';
    return globalThis.matchMedia?.('(pointer: coarse)').matches ? 'native' : 'custom';
  }

  /** Re-reads the inner select and applies the mode to it. */
  #sync(): void {
    if (isServer || this.#syncing || !this.isConnected) return;
    this.#syncing = true;
    try {
      const select = this.querySelector<HTMLSelectElement>(':scope > select');
      if (select !== this.#select) {
        this.#restoreSelect();
        this.#select = select;
        if (select) this.#original = { disabled: select.disabled, required: select.required };
        else warnOnce('select:no-select', '<und-select> needs a native <select> child.');
      }
      this.#applyPending();
      this.#resolved = this.#resolveMode();
      // A native select shows its first option when none is marked `selected`.
      // With a placeholder that is not a choice the user made (Astryx shows the
      // placeholder), so the custom trigger starts empty.
      if (
        select &&
        this.#resolved === 'custom' &&
        this.placeholder &&
        !this.#touched &&
        select.selectedIndex >= 0 &&
        ![...select.options].some((option) => option.defaultSelected)
      ) {
        select.selectedIndex = -1;
      }
      if (select) {
        const custom = this.#resolved === 'custom';
        const disabled = custom || this.disabled || this.#original.disabled;
        if (select.disabled !== disabled) select.disabled = disabled;
        const required = !custom && (this.required || this.#original.required);
        if (select.required !== required) select.required = required;
        if (!custom && this.label && select.getAttribute('aria-label') !== this.label) {
          select.setAttribute('aria-label', this.label);
        }
        if (custom && !this.name && select.name) this.name = select.name;
        this.#options = readOptions(select.options);
        this.#selectedIndex = select.selectedIndex;
        this.#syncParts(select);
      }
      this.requestUpdate();
    } finally {
      // Mutation records for our own changes arrive asynchronously; skip them.
      queueMicrotask(() => {
        this.#syncing = false;
      });
    }
  }

  /** The error shown: the `error` property, or a native message after a failed submit. */
  get #shownError(): string {
    return this.error || (this.label || this.description ? this.#nativeError : '');
  }

  #onInvalid = (event: Event): void => {
    if (this.error) return;
    const select = this.#select;
    this.#nativeError =
      (event.target === this ? this.internals.validationMessage : select?.validationMessage) ?? '';
    this.#sync();
  };

  /**
   * Label, description and error as light-DOM parts (created on first use)
   * wired to the inner select, plus the text mirrored onto the custom trigger,
   * which cannot reference light-DOM ids from its shadow root.
   */
  #syncParts(select: HTMLSelectElement): void {
    if (this.#nativeError && select.value) this.#nativeError = '';
    if (
      !this.#parts &&
      (this.label || this.description || this.error || this.#nativeError || this.statusMessage)
    ) {
      this.#parts = createHostParts(this);
    }
    const parts = this.#parts;
    const error = this.#shownError;
    if (parts) {
      select.id ||= createId('und-select');
      syncLabelParts(parts, {
        label: this.labelHidden ? undefined : this.label,
        description: this.labelHidden ? undefined : this.description,
        marker:
          this.required || this.#original.required
            ? 'required'
            : this.optional
              ? 'optional'
              : undefined,
        forId: select.id,
      });
      syncStatusMessage(
        parts,
        error,
        shownStatus(error, this.status),
        this.statusMessage ?? '',
        this.statusVariant,
      );
      // Keep the author's and und-form-field's ids; add ours.
      const own = idList(this.description ? parts.description.id : '', error ? parts.error.id : '');
      const others = idList(select.getAttribute('aria-describedby')).split(' ');
      const kept = others.filter((id) => id && !this.#ownDescribedBy.split(' ').includes(id));
      const next = idList(...kept, own);
      this.#ownDescribedBy = own;
      if (next !== (select.getAttribute('aria-describedby') ?? '')) {
        if (next) select.setAttribute('aria-describedby', next);
        else select.removeAttribute('aria-describedby');
      }
      if (error) {
        // Unconditional writes would queue mutation records and re-sync forever.
        if (select.getAttribute('aria-invalid') !== 'true')
          select.setAttribute('aria-invalid', 'true');
        this.#ownInvalid = true;
      } else if (this.#ownInvalid) {
        select.removeAttribute('aria-invalid');
        this.#ownInvalid = false;
      }
    }
    select.setCustomValidity(this.error ?? '');

    const labelledBy = idrefTargets(this, this.getAttribute('aria-labelledby'));
    const describedBy = [
      ...idrefTargets(this, select.getAttribute('aria-describedby')),
      ...idrefTargets(this, this.getAttribute('aria-describedby')),
    ].filter((el, i, all) => all.indexOf(el) === i);
    this.#labelText =
      labelsText(labelledBy, this) ||
      this.label ||
      labelsText([...select.labels, ...hostLabels(this)], this) ||
      this.getAttribute('aria-label') ||
      '';
    this.#describedText = [
      labelsText(describedBy, select),
      this.labelHidden ? this.description : '',
      this.statusVariant === 'tooltip' && this.status && this.statusMessage
        ? `${this.#statusPrefix} ${this.statusMessage}`
        : '',
    ]
      .filter(Boolean)
      .join(' ');
    if (this.#refObserver) {
      watchTargets(this.#refObserver, this, [...labelledBy, ...describedBy, ...hostLabels(this)]);
    }
  }

  get #statusPrefix(): string {
    const strings = getFieldStrings();
    return this.status === 'warning'
      ? strings.warningPrefix
      : this.status === 'success'
        ? strings.successPrefix
        : strings.errorPrefix;
  }

  get #invalid(): boolean {
    return Boolean(
      this.error ||
      this.#nativeError ||
      this.#select?.getAttribute('aria-invalid') === 'true' ||
      this.getAttribute('aria-invalid') === 'true',
    );
  }

  #restoreSelect(): void {
    const select = this.#select;
    if (!select) return;
    select.disabled = this.#original.disabled;
    select.required = this.#original.required;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (
      changed.has('mode') ||
      changed.has('disabled') ||
      changed.has('required') ||
      changed.has('label') ||
      changed.has('description') ||
      changed.has('error') ||
      changed.has('status') ||
      changed.has('statusMessage') ||
      changed.has('statusVariant') ||
      changed.has('labelHidden') ||
      changed.has('optional')
    ) {
      this.#syncing = false;
      this.#sync();
    }
    if (changed.has('open')) this.#typeahead.reset();
    if (changed.has('open') && !this.open) this.active = -1;
    if (changed.has('open') && this.open) {
      this.#sheet = usesSheet(this.presentation);
      if (this.#isDisabled || this.#resolved !== 'custom') this.open = false;
      else if (this.active < 0) {
        this.active =
          this.#selectedIndex >= 0 && !this.#options[this.#selectedIndex]?.disabled
            ? this.#selectedIndex
            : edgeEnabled(this.#options, 1);
      }
    }
  }

  protected override updated(changed: PropertyValues): void {
    const custom = this.#resolved === 'custom';
    const root = this.renderRoot as ShadowRoot & { referenceTarget?: string | null };
    if ('referenceTarget' in root) root.referenceTarget = custom ? 'trigger' : null;
    this.setCustomState('custom', custom);
    this.setCustomState('open', this.open);

    const select = this.#select;
    if (custom && select) {
      const value = select.selectedIndex >= 0 ? select.value : null;
      this.internals.setFormValue(value);
      const missing = (this.required || this.#original.required) && !select.value;
      if (this.error) {
        this.internals.setValidity({ customError: true }, this.error, this.#trigger() ?? undefined);
      } else if (missing) {
        this.internals.setValidity(
          { valueMissing: true },
          valueMissingMessage('select'),
          this.#trigger() ?? undefined,
        );
      } else {
        this.internals.setValidity({});
      }
    } else if (!isServer) {
      this.internals.setFormValue(null);
      this.internals.setValidity({});
    }

    if (changed.has('open')) this.#toggleListbox(changed.get('open') !== undefined);
    if (this.open && changed.has('active')) {
      this.renderRoot
        .querySelector(`#${optionId(this.active)}`)
        ?.scrollIntoView?.({ block: 'nearest' });
    }
  }

  /**
   * Offset (px, negative) that puts the active row over the trigger's text, or
   * `undefined` when the popup cannot fit that way (groups, long lists, near
   * the viewport edge): the popup then opens below the trigger.
   */
  #overlayOffset(trigger: HTMLElement): number | undefined {
    const rows = this.#options.filter((option) => !option.hidden);
    if (rows.length === 0 || rows.some((option) => option.group !== undefined)) return undefined;
    const activeOption = this.#options[this.active] ?? rows[0];
    const row = Math.max(0, activeOption ? rows.indexOf(activeOption) : 0);
    // 32px rows (6 + 20 + 6) in a popup with 4px padding.
    const height = Math.min(rows.length * 32 + 8, 288);
    const box = trigger.getBoundingClientRect();
    const top = box.top - 5.5 - row * 32;
    if (top < 8 || top + height > globalThis.innerHeight - 8) return undefined;
    return top - box.bottom;
  }

  #sheet = false;

  #onSheetOpenChange = (event: CustomEvent<{ open: boolean }>): void => {
    event.stopPropagation();
    if (!event.detail.open) this.open = false;
  };

  #toggleListbox(notify: boolean): void {
    const listbox = this.#listbox();
    const trigger = this.#trigger();
    if (this.#sheet) {
      if (this.open) {
        void ensureSheet().then(() => {
          this.requestUpdate();
          return this.updateComplete.then(() =>
            requestAnimationFrame(() => this.#listbox()?.focus()),
          );
        });
      }
    } else if (this.open && listbox && trigger) {
      listbox.style.minInlineSize = `${trigger.offsetWidth}px`;
      if (!listbox.matches(':popover-open')) listbox.showPopover();
      this.#positionerOptions.offset = this.#overlayOffset(trigger) ?? 4;
      void this.#positioner.start();
      this.#layer.activate();
    } else {
      this.#layer.deactivate();
      this.#positioner.stop();
      if (listbox?.matches(':popover-open')) listbox.hidePopover();
    }
    if (notify) this.emit<SelectOpenChangeDetail>('und-open-change', { open: this.open });
  }

  /** Selects the option at `index` as the user, firing `input` and `change`. */
  #commit(index: number): void {
    const select = this.#select;
    const option = this.#options[index];
    if (!select || !option || option.disabled) return;
    if (select.selectedIndex === index) return;
    select.selectedIndex = index;
    this.#touched = true;
    this.#pendingValue = null;
    this.#sync();
    // Fire on the inner <select> (as native mode does) so both modes reach
    // host listeners identically, with the same target, on every engine.
    select.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }

  #openAt(index: number): void {
    this.open = true;
    this.active = index;
  }

  #onTriggerClick = (): void => {
    if (this.#isDisabled) return;
    this.open = !this.open;
  };

  #onKeydown = (event: KeyboardEvent): void => {
    if (this.#isDisabled || event.isComposing || event.ctrlKey || event.metaKey) return;
    const options = this.#options;
    const { key, altKey } = event;
    const selected = this.#selectedIndex;
    const start =
      selected >= 0 && !options[selected]?.disabled ? selected : edgeEnabled(options, 1);

    if (!this.open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
        if (key === ' ' && this.#typeahead.buffer && this.#typeahead.handleKeydown(event)) return;
        event.preventDefault();
        this.#openAt(start);
      } else if (key === 'Home' || key === 'End') {
        event.preventDefault();
        this.#openAt(edgeEnabled(options, key === 'Home' ? 1 : -1));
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
          this.#commit(this.active);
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
        this.#commit(this.active);
        this.open = false;
        return;
      case 'Enter':
        event.preventDefault();
        this.#commit(this.active);
        this.open = false;
        return;
      case 'Tab':
        this.#commit(this.active);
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
    // Keep focus (and the active descendant) on the trigger.
    event.preventDefault();
  };

  #onListboxPointerMove = (event: PointerEvent): void => {
    const index = indexFromEvent(event);
    if (index !== -1 && !this.#options[index]?.disabled) this.active = index;
  };

  #onListboxClick = (event: MouseEvent): void => {
    const index = indexFromEvent(event);
    if (index === -1 || this.#options[index]?.disabled) return;
    this.#commit(index);
    this.open = false;
    this.#trigger()?.focus();
  };

  #onClear = (event: Event): void => {
    event.stopPropagation();
    const select = this.#select;
    if (!select) return;
    const empty = this.#options.findIndex((option) => option.value === '');
    if (empty >= 0) this.#commit(empty);
    else {
      select.selectedIndex = -1;
      this.#sync();
      select.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    this.open = false;
    this.#trigger()?.focus();
  };

  #renderValue(selected: ListboxOption | undefined): TemplateResult | string {
    if (!selected) return '';
    const layout = this.valueLayout;
    const description = layout === 'label' ? undefined : selected.description;
    if (!selected.icon && !description) return selected.label;
    return html`${selected.icon ? iconSvg(selected.icon) : nothing}<span
        class="value-text"
        ?data-stacked=${layout === 'stacked'}
        ><span class="value-label">${selected.label}</span>${
          description ? html`<span class="value-description">${description}</span>` : nothing
        }</span
      >`;
  }

  #onFocusOut = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (this.open && !(next instanceof Node && containsComposed(this, next))) this.open = false;
  };

  protected override render(): TemplateResult {
    if (this.#resolved !== 'custom') {
      return html`<slot name="label"></slot>
        <slot name="description"></slot>
        <slot></slot>
        <slot name="error"></slot>`;
    }
    const disabled = this.#isDisabled;
    const selected = this.#options[this.#selectedIndex];
    const empty = !selected || selected.value === '';
    const placeholder = empty && this.placeholder;
    const name = this.#labelText;
    const status = shownStatus(this.#shownError, this.status);
    const clear = this.clearable && !empty && !disabled;
    const options = renderOptions(this.#options, {
      active: this.active,
      isSelected: (_option, index) => index === this.#selectedIndex,
    });
    return html`<slot name="label"></slot><slot name="description"></slot>
      <div
        id="trigger"
        part="trigger"
        class="trigger"
        data-status=${status ?? nothing}
        data-end=${clear ? '2' : nothing}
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
        aria-required=${this.required || this.#original.required ? 'true' : nothing}
        @click=${this.#onTriggerClick}
        @keydown=${this.#onKeydown}
        @focusout=${this.#onFocusOut}
      >
        <span part="value" class="value" ?data-placeholder=${placeholder}
          >${placeholder ? this.placeholder : this.#renderValue(selected)}</span
        ><span class="end"
          >${clear ? renderClearButton(this.clearLabel, this.#onClear) : nothing}${renderStatusIcon(
            status,
            this.statusVariant === 'tooltip' ? (this.statusMessage ?? '') : '',
          )}<span class="chevron" aria-hidden="true"></span
        ></span>
      </div>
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
            >
              <div
                id="listbox"
                part="listbox"
                class="sheet-list"
                role="listbox"
                tabindex="0"
                aria-label=${name || nothing}
                aria-activedescendant=${this.open && this.active >= 0 ? optionId(this.active) : nothing}
                @keydown=${this.#onKeydown}
                @pointermove=${this.#onListboxPointerMove}
                @click=${this.#onListboxClick}
              >
                ${options}
              </div>
            </und-bottom-sheet>`
          : html`<div
              id="listbox"
              part="listbox"
              class="popup"
              role="listbox"
              popover="manual"
              tabindex="-1"
              aria-label=${name || nothing}
              @mousedown=${this.#onListboxMouseDown}
              @pointermove=${this.#onListboxPointerMove}
              @click=${this.#onListboxClick}
            >
              ${options}
            </div>`
      }
      <slot name="error"></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-select': UndSelect;
  }
}
