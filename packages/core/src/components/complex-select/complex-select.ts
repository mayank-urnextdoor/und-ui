/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { PositionerController, type Placement } from '../../controllers/positioner.js';
import { containsComposed, isServer } from '../../utils/ssr-safe.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import type { FieldStatusType } from '../form-field/field-helpers.js';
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
import { createHostParts, type HostFieldParts } from '../shared/field-parts.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { complexSelectStyles } from './complex-select.styles.js';

export type ComplexSelectSize = 'sm' | 'md' | 'lg';

export interface ComplexSelectOpenChangeDetail {
  open: boolean;
}

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), und-button, und-select, und-text-field, und-transfer-list';

/**
 * A field that looks like a select but opens a popup with your own content:
 * a grid of choices, a tree with search, a date and time editor, a transfer
 * list. The trigger shows `trigger-label`; the content (the element's
 * children) decides the value and calls `close()` when done.
 *
 * The trigger is a combobox with `aria-haspopup="dialog"`; the popup is a
 * non-modal dialog named by the label. Opening moves focus to the first
 * focusable element of the content; Escape, a click outside or Tab out
 * closes it and returns focus to the trigger.
 *
 * @summary A select-style trigger that opens custom content.
 * @tag und-complex-select
 *
 * @slot - The popup content.
 * @slot label - The visible label (created from the `label` property).
 * @slot description - The description (created from the `description` property).
 * @slot error - The error or status message.
 *
 * @csspart trigger - The trigger.
 * @csspart value - The trigger text.
 * @csspart popup - The popup that holds the content.
 * @csspart status-icon - The status icon.
 *
 * @cssprop [--und-complex-select-popup-padding] - Padding of the popup (12px).
 *
 * @fires {CustomEvent<ComplexSelectOpenChangeDetail>} und-open-change - The popup opened or closed.
 *
 * @cssstate open - The popup is open.
 */
export class UndComplexSelect extends UndElement {
  static override tagName = 'und-complex-select';
  static override shadowRootOptions: ShadowRootInit = {
    ...UndElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override styles = complexSelectStyles;

  static override properties = {
    label: {},
    description: {},
    error: {},
    placeholder: {},
    triggerLabel: { attribute: 'trigger-label' },
    size: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    open: { type: Boolean, reflect: true },
    placement: {},
    presentation: { reflect: true },
    ...fieldExtraProperties,
  };

  /**
   * Where the content opens: `popover` (default), `bottom-sheet` (a modal
   * sheet from the bottom edge) or `adaptive` (a sheet on a narrow screen
   * with a coarse pointer).
   * @attr presentation
   */
  declare presentation: SelectPresentation;

  #sheet = false;

  #onSheetOpenChange = (event: CustomEvent<{ open: boolean }>): void => {
    event.stopPropagation();
    if (!event.detail.open) this.#setOpen(false);
  };

  /**
   * Visible label text; also names the trigger and the popup.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Help text under the label.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Error message shown under the trigger.
   * @attr error
   */
  declare error: string | undefined;

  /**
   * Trigger text while `trigger-label` is empty.
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  /**
   * What the trigger shows: the current value in words.
   * @attr trigger-label
   */
  declare triggerLabel: string | undefined;

  /**
   * Size of the trigger.
   * @attr size
   */
  declare size: ComplexSelectSize;

  /**
   * Disables the trigger.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Shows the "required" marker after the label.
   * @attr required
   */
  declare required: boolean;

  /**
   * Whether the popup is open.
   * @attr open
   */
  declare open: boolean;

  /**
   * Where the popup opens relative to the trigger.
   * @attr placement
   */
  declare placement: Placement;

  /**
   * Look of the trigger: `default` or `ghost`.
   * @attr variant
   */
  declare variant: SelectVariant;

  /**
   * Hides the label visually; it stays the accessible name.
   * @attr label-hidden
   */
  declare labelHidden: boolean;

  /**
   * Shows an "optional" marker after the label.
   * @attr optional
   */
  declare optional: boolean;

  /**
   * Non-blocking status: `warning` or `success`.
   * @attr status
   */
  declare status: FieldStatusType | undefined;

  /**
   * Message shown for `status`.
   * @attr status-message
   */
  declare statusMessage: string | undefined;

  /**
   * Where the status or error message sits: `attached`, `detached` or `tooltip`.
   * @attr status-variant
   */
  declare statusVariant: SelectStatusVariant;

  #parts: HostFieldParts | undefined;

  readonly #locale = new LocaleDirController(this);

  readonly #layer = new DismissableLayerController(this, {
    onDismiss: (reason) => {
      this.#setOpen(false);
      if (reason === 'escape') this.#trigger()?.focus();
    },
  });

  readonly #positionerOptions = {
    getAnchor: () => this.#trigger(),
    getFloating: () => this.renderRoot.querySelector<HTMLElement>('#popup'),
    placement: 'bottom-start' as Placement,
    offset: 4,
    getDirection: () => this.#locale.dir,
  };

  readonly #positioner = new PositionerController(this, this.#positionerOptions);

  constructor() {
    super();
    this.size = 'md';
    this.disabled = false;
    this.required = false;
    this.open = false;
    this.placement = 'bottom-start';
    this.presentation = 'popover';
    this.variant = 'default';
    this.labelHidden = false;
    this.optional = false;
    this.statusVariant = 'attached';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    adoptLightStyles(this, fieldStyles);
  }

  /** Opens the popup. */
  show(): void {
    this.#setOpen(true);
  }

  /** Closes the popup and returns focus to the trigger when it was inside. */
  close(): void {
    const inside = containsComposed(this, document.activeElement);
    this.#setOpen(false);
    if (inside) this.#trigger()?.focus();
  }

  #trigger(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>('#trigger');
  }

  #setOpen(open: boolean): void {
    if (open === this.open || (open && this.disabled)) return;
    if (open) this.#sheet = usesSheet(this.presentation);
    this.open = open;
    this.emit<ComplexSelectOpenChangeDetail>('und-open-change', { open });
  }

  get #error(): string {
    return this.error ?? '';
  }

  protected override updated(changed: PropertyValues<this>): void {
    this.setCustomState('open', this.open);
    this.#syncParts();
    if (changed.has('open')) {
      const popup = this.renderRoot.querySelector<HTMLElement>('#popup');
      const trigger = this.#trigger();
      if (this.#sheet) {
        if (this.open) {
          void ensureSheet().then(() => {
            this.requestUpdate();
            return this.updateComplete.then(() =>
              requestAnimationFrame(() => this.#focusContent()),
            );
          });
        }
      } else if (this.open && popup && trigger) {
        popup.style.minInlineSize = `${trigger.offsetWidth}px`;
        if (!popup.matches(':popover-open')) popup.showPopover();
        this.#positionerOptions.placement = this.placement;
        void this.#positioner.start();
        this.#layer.activate();
        this.#focusContent();
      } else {
        this.#layer.deactivate();
        this.#positioner.stop();
        if (popup?.matches(':popover-open')) popup.hidePopover();
      }
    }
  }

  /** Focuses the first focusable element of the content. */
  #focusContent(): void {
    const first = [...this.children].flatMap((child) =>
      child.matches(FOCUSABLE) ? [child] : [...child.querySelectorAll(FOCUSABLE)],
    )[0];
    if (first instanceof HTMLElement) first.focus();
  }

  #syncParts(): void {
    if (isServer) return;
    if (!this.#parts && (this.label || this.description || this.error || this.statusMessage)) {
      this.#parts = createHostParts(this);
    }
    if (!this.#parts) return;
    this.id ||= createId('und-complex-select');
    syncLabelParts(this.#parts, {
      label: this.labelHidden ? undefined : this.label,
      description: this.labelHidden ? undefined : this.description,
      marker: this.required ? 'required' : this.optional ? 'optional' : undefined,
      forId: this.id,
    });
    syncStatusMessage(
      this.#parts,
      this.#error,
      shownStatus(this.#error, this.status),
      this.statusMessage ?? '',
      this.statusVariant,
    );
  }

  #onTriggerClick = (): void => {
    this.#setOpen(!this.open);
  };

  #onTriggerKeydown = (event: KeyboardEvent): void => {
    if (this.disabled || event.isComposing) return;
    if (['Enter', ' ', 'ArrowDown'].includes(event.key)) {
      event.preventDefault();
      this.#setOpen(true);
    }
  };

  #onFocusOut = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (this.open && next instanceof Node && !containsComposed(this, next)) this.#setOpen(false);
  };

  protected override render(): TemplateResult {
    const status = shownStatus(this.#error, this.status);
    const text = this.triggerLabel || this.placeholder || '';
    return html`<slot name="label"></slot><slot name="description"></slot>
      <div
        id="trigger"
        part="trigger"
        class="trigger"
        role="combobox"
        tabindex=${this.disabled ? '-1' : '0'}
        aria-haspopup="dialog"
        aria-expanded=${this.open ? 'true' : 'false'}
        aria-controls="popup"
        aria-label=${this.label ? `${this.label}${this.triggerLabel ? `, ${this.triggerLabel}` : ''}` : nothing}
        aria-disabled=${this.disabled ? 'true' : nothing}
        aria-invalid=${this.error ? 'true' : nothing}
        data-status=${status ?? nothing}
        @click=${this.#onTriggerClick}
        @keydown=${this.#onTriggerKeydown}
        @focusout=${this.#onFocusOut}
      >
        <span part="value" class="value" ?data-placeholder=${!this.triggerLabel}>${text}</span
        ><span class="end"
          >${renderStatusIcon(
            status,
            this.statusVariant === 'tooltip' ? (this.statusMessage ?? '') : '',
          )}<span class="chevron" aria-hidden="true"></span
        ></span>
      </div>
      ${
        this.#sheet
          ? html`<und-bottom-sheet
              class="sheet"
              label=${this.label ?? ''}
              .open=${this.open}
              @und-open-change=${this.#onSheetOpenChange}
              ><slot></slot
            ></und-bottom-sheet>`
          : html`<div
              id="popup"
              part="popup"
              class="popup"
              popover="manual"
              role="dialog"
              aria-label=${this.label || nothing}
              @focusout=${this.#onFocusOut}
            >
              <slot></slot>
            </div>`
      }
      <slot name="error"></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-complex-select': UndComplexSelect;
  }
}
