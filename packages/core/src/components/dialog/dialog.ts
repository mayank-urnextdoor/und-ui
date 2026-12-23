/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, type CSSResultGroup, type PropertyValues, type TemplateResult } from 'lit';
import { installInvokerCommands } from '../../utils/invoker-commands.js';
import { UndElement } from '../../base/UndElement.js';
import { DismissableLayerController } from '../../controllers/dismissable-layer.js';
import { getTabbables } from '../../controllers/focus-scope.js';
import { containsComposed, deepActiveElement, isServer } from '../../utils/ssr-safe.js';
import {
  animationsSettled,
  commandOf,
  defaultTrue,
  lockScroll,
  trackModal,
} from '../../internal/overlay.js';
import { dialogStyles } from './dialog.styles.js';

export type DialogVariant = 'default' | 'alert' | 'fullscreen';
export type DialogPurpose = 'info' | 'form' | 'required';
export type DialogSize = 'sm' | 'md' | 'lg' | 'full';
export type DialogClosedBy = 'any' | 'closerequest' | 'none';
export type DialogPresentation = 'dialog' | 'adaptive' | 'bottom-sheet';

/** Touch-first screens up to lg, where `presentation="adaptive"` becomes a bottom sheet (Astryx). */
const SHEET_QUERY = '(max-width: 1024px) and (pointer: coarse) and (hover: none)';
export type DialogChangeReason =
  'escape' | 'backdrop' | 'outside' | 'close-button' | 'command' | 'form' | 'select' | 'swipe';

export interface DialogOpenChangeDetail {
  open: boolean;
  reason: DialogChangeReason;
}

/** Writes a length attribute (a CSS length, or a number of pixels) to a custom property. */
function syncLength(host: HTMLElement, property: string, value: string | undefined): void {
  const text = String(value ?? '').trim();
  if (!text) host.style.removeProperty(property);
  else host.style.setProperty(property, /^\d+(\.\d+)?$/.test(text) ? `${text}px` : text);
}

const OPEN_COMMANDS = new Set(['--und-open', 'show-modal']);
const CLOSE_COMMANDS = new Set(['--und-close', 'close', 'request-close']);

/** True while the last user input was a key press (drives `:focus-visible` on open). */
let lastInputWasKeyboard = false;
if (!isServer) {
  document.addEventListener('keydown', () => (lastInputWasKeyboard = true), true);
  document.addEventListener('pointerdown', () => (lastInputWasKeyboard = false), true);
}

/**
 * A dialog built on the native `<dialog>` element: `showModal()` puts it in the
 * top layer, makes the rest of the page inert and traps focus natively.
 * `variant="alert"` exposes `role="alertdialog"` for confirmations.
 *
 * Open it with the `open` property, `show()`, or declaratively from any button:
 * `<button commandfor="my-dialog" command="--und-open">`. Invoker commands are
 * polyfilled automatically where unsupported.
 *
 * @summary A modal or non-modal dialog window.
 * @tag und-dialog
 *
 * @slot - The dialog body.
 * @slot label - The title (overrides the `label` attribute).
 * @slot description - A short description under the title, announced with it (overrides the `description` attribute).
 * @slot footer - Actions, aligned to the inline end.
 * @slot header-end - Content at the end of the header, before the close button (a badge, an action).
 *
 * @csspart dialog - The native `<dialog>` element (the panel).
 * @csspart header - Wraps the title and the close button.
 * @csspart title - The title heading.
 * @csspart description - Wraps the description slot.
 * @csspart body - The scrollable body.
 * @csspart footer - Wraps the footer slot.
 * @csspart close-button - The close button.
 * @csspart grab - The handle zone of the bottom sheet presentation.
 * @csspart handle - The handle bar of the bottom sheet presentation.
 *
 * @cssprop [--und-dialog-width] - Preferred inline size (overrides `size`; set by the `width` attribute).
 * @cssprop [--und-dialog-max-height] - Maximum block size (default 75dvh, never taller than the viewport less 2rem; set by the `max-height` attribute).
 * @cssprop [--und-dialog-radius] - Corner radius.
 * @cssprop [--und-dialog-sheet-height] - Block size as a bottom sheet (default: fits the content, at most 92dvh).
 *
 * @cssstate open - The dialog is open.
 * @cssstate sheet - The dialog shows as a bottom sheet (`presentation`).
 *
 * @fires {CustomEvent<{ open: boolean; reason: string }>} und-open-change - The user asked to open or close the dialog (Escape, backdrop, close button, invoker command, `method="dialog"` form). Cancelable: call `preventDefault()` to keep the current state.
 * @fires {CustomEvent<undefined>} und-after-open - The dialog opened and its entry animation finished.
 * @fires {CustomEvent<undefined>} und-after-close - The dialog closed and its exit animation finished.
 */
export class UndDialog extends UndElement {
  static override tagName = 'und-dialog';

  /** Registers the element and the invoker commands fallback where it is needed. */
  static override define(this: typeof UndElement, tagName?: string): void {
    super.define(tagName);
    void installInvokerCommands();
  }
  static override styles: CSSResultGroup = dialogStyles;

  static override properties = {
    open: { type: Boolean, reflect: true },
    modal: { converter: defaultTrue },
    variant: { reflect: true },
    size: { reflect: true },
    closedBy: { attribute: 'closedby' },
    label: {},
    description: {},
    initialFocus: { attribute: 'initial-focus' },
    closeLabel: { attribute: 'close-label' },
    noCloseButton: { type: Boolean, attribute: 'no-close-button' },
    labelHidden: { type: Boolean, reflect: true, attribute: 'label-hidden' },
    purpose: { reflect: true },
    inline: { type: Boolean, reflect: true },
    headerDivider: { type: Boolean, reflect: true, attribute: 'header-divider' },
    width: {},
    maxHeight: { attribute: 'max-height' },
    presentation: { reflect: true },
  };

  /**
   * Whether the dialog is open. Setting it opens or closes the dialog without
   * firing `und-open-change`.
   * @attr open
   */
  declare open: boolean;

  /**
   * Modal (default): the page behind is inert and scrolling is locked. Set
   * `modal="false"` for a non-modal dialog that leaves the page usable.
   * @attr modal
   */
  declare modal: boolean;

  /**
   * `alert` renders an alert dialog (`role="alertdialog"`) for confirmations:
   * no close button, and the backdrop does not dismiss it. `fullscreen` fills
   * the viewport (the same as `size="full"`).
   * @attr variant
   */
  declare variant: DialogVariant;

  /**
   * What the dialog asks of the user, which sets how it can be dismissed:
   * `info` (default: Escape, backdrop and close button), `form` (Escape and
   * the close button; a stray backdrop click does not lose the input) or
   * `required` (no close button, Escape and backdrop do nothing: the user must
   * pick an action). An explicit `closedby` wins.
   * @attr purpose
   */
  declare purpose: DialogPurpose;

  /**
   * Renders the open dialog in the page flow as a static preview (docs,
   * showcases): never modal, no backdrop, no focus move, Escape and outside
   * presses do nothing. Not for production flows.
   * @attr inline
   */
  declare inline: boolean;

  /**
   * Draws a hairline between the header (title and description) and the body.
   * @attr header-divider
   */
  declare headerDivider: boolean;

  /**
   * `dialog` (default) is a centred window. `bottom-sheet` rises from the
   * bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first
   * screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere.
   * As a sheet the close button is left out: Escape and, unless `purpose`
   * blocks it, a press on the scrim close it.
   * @attr presentation
   */
  declare presentation: DialogPresentation;

  #sheetQuery: MediaQueryList | undefined;

  /**
   * Preferred width: a CSS length, or a number of pixels (`width="480"`).
   * Overrides `size`; never wider than the viewport less 2rem.
   * @attr width
   */
  declare width: string | undefined;

  /**
   * Maximum height before the body scrolls: a CSS length or a number of
   * pixels. Defaults to 75dvh.
   * @attr max-height
   */
  declare maxHeight: string | undefined;

  /**
   * Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full`
   * for a full-screen dialog that fades in without moving.
   * @attr size
   */
  declare size: DialogSize;

  /**
   * Which user actions close the dialog, as on the native attribute: `any`
   * (Escape, backdrop click or outside click), `closerequest` (Escape only) or
   * `none`. Defaults to `any`, or `closerequest` for `variant="alert"`.
   * @attr closedby
   */
  declare closedBy: DialogClosedBy | undefined;

  /**
   * The title, rendered as the heading that names the dialog. Use the `label`
   * slot for rich content.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * A short plain-text description shown under the title and announced with
   * it. Use the `description` slot for rich content.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * CSS selector (inside the dialog content) of the element to focus on open.
   * Defaults to an `[autofocus]` element, then the title.
   * @attr initial-focus
   */
  declare initialFocus: string | undefined;

  /**
   * Accessible name of the close button.
   * @attr close-label
   */
  declare closeLabel: string;

  /**
   * Hides the close button. Make sure another way to close remains.
   * @attr no-close-button
   */
  declare noCloseButton: boolean;

  /**
   * Keeps the title as the accessible name but hides it from view, for
   * content that brings its own heading (as Astryx BottomSheet's `label`).
   * Without a close button the header then takes no space.
   * @attr label-hidden
   */
  declare labelHidden: boolean;

  /**
   * The custom property the `width` attribute writes.
   * @internal
   */
  protected widthProperty = '--und-dialog-width';

  /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
  returnValue = '';

  #layer: DismissableLayerController;

  #previousFocus: HTMLElement | null = null;
  /** The button that opened the dialog through an invoker command. */
  #invoker: HTMLElement | null = null;
  #unlockScroll: (() => void) | undefined;
  #pointerDownOnBackdrop = false;
  #hasDescription = false;
  #hasFooter = false;

  constructor() {
    super();
    // eslint-disable-next-line @typescript-eslint/no-this-alias -- read lazily by the getter below
    const host = this;
    this.#layer = new DismissableLayerController(this, {
      onDismiss: (reason) => {
        if (reason === 'escape') {
          if (this.#closedBy !== 'none') this.requestOpen(false, 'escape');
        } else if (this.#closedBy === 'any') {
          this.requestOpen(false, 'outside');
        }
      },
      // Modal dialogs make the page inert; their backdrop click is handled below.
      get dismissOnOutsidePointer() {
        return !host.modal;
      },
    });
    this.open = false;
    this.modal = true;
    this.variant = 'default';
    this.size = 'md';
    this.closeLabel = 'Close';
    this.noCloseButton = false;
    this.labelHidden = false;
    this.purpose = 'info';
    this.inline = false;
    this.headerDivider = false;
    this.presentation = 'dialog';
  }

  /** Whether the dialog shows as a bottom sheet right now. */
  protected get presentsAsSheet(): boolean {
    if (this.presentation === 'bottom-sheet') return true;
    return this.presentation === 'adaptive' && Boolean(this.#sheetQuery?.matches);
  }

  #onSheetQuery = (): void => this.requestUpdate();

  /** Whether the description slot or attribute has content. */
  get #describes(): boolean {
    return this.#hasDescription || Boolean(this.description);
  }

  get #closedBy(): DialogClosedBy {
    if (this.closedBy) return this.closedBy;
    if (this.purpose === 'required') return 'none';
    return this.variant === 'alert' || this.purpose === 'form' ? 'closerequest' : 'any';
  }

  /** The native `<dialog>` in the shadow root. */
  protected get dialog(): HTMLDialogElement | null {
    return this.renderRoot.querySelector('dialog');
  }

  /** Opens the dialog (no `und-open-change`). */
  show(): void {
    this.open = true;
  }

  /** Closes the dialog, optionally setting `returnValue` (no `und-open-change`). */
  close(returnValue?: string): void {
    if (returnValue !== undefined) this.returnValue = returnValue;
    this.open = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.addEventListener('command', this.#onCommand);
    this.addEventListener('submit', this.#onSubmit);
    this.#sheetQuery = globalThis.matchMedia?.(SHEET_QUERY);
    this.#sheetQuery?.addEventListener('change', this.#onSheetQuery);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('command', this.#onCommand);
    this.removeEventListener('submit', this.#onSubmit);
    this.#sheetQuery?.removeEventListener('change', this.#onSheetQuery);
    this.#unlockScroll?.();
    this.#unlockScroll = undefined;
    trackModal(this, false);
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('width')) syncLength(this, this.widthProperty, this.width);
    if (changed.has('maxHeight')) syncLength(this, '--und-dialog-max-height', this.maxHeight);
    if (changed.has('open')) void this.#syncOpen();
  }

  /**
   * Asks to change the open state on behalf of the user.
   * @internal
   */
  protected requestOpen(open: boolean, reason: DialogChangeReason): void {
    if (open === this.open) return;
    const allowed = this.emit<DialogOpenChangeDetail>(
      'und-open-change',
      { open, reason },
      { cancelable: true },
    );
    if (allowed) this.open = open;
  }

  async #syncOpen(): Promise<void> {
    const dialog = this.dialog;
    if (!dialog) return;
    if (this.open && !dialog.open) {
      // Safari does not focus buttons on click: fall back to the invoker.
      const active = deepActiveElement();
      this.#previousFocus =
        active instanceof HTMLElement && active !== document.body ? active : this.#invoker;
      this.#invoker = null;
      if (this.modal && !this.inline && dialog.isConnected) {
        dialog.showModal();
        this.#unlockScroll ??= lockScroll();
        trackModal(this, true);
      } else if (this.inline) {
        // The open attribute, not show(): an inline preview never takes focus.
        dialog.setAttribute('open', '');
      } else {
        dialog.show();
      }
      if (!this.inline) this.#layer.activate();
      this.setCustomState('open', true);
      if (!this.inline) this.#focusInitial(dialog);
      await animationsSettled(dialog);
      if (this.open) this.emit('und-after-open');
    } else if (!this.open && dialog.open) {
      dialog.close(this.returnValue);
      this.#afterClose();
      await animationsSettled(dialog);
      if (!this.open) this.emit('und-after-close');
    }
  }

  #afterClose(): void {
    trackModal(this, false);
    this.#layer.deactivate();
    this.#unlockScroll?.();
    this.#unlockScroll = undefined;
    this.setCustomState('open', false);
    const previous = this.#previousFocus;
    this.#previousFocus = null;
    const active = deepActiveElement();
    const lost = !active || active === document.body || containsComposed(this, active);
    if (previous?.isConnected && lost) previous.focus();
  }

  /**
   * Where focus goes on open without `initial-focus` or `[autofocus]`. A
   * dialog focuses its title (as Astryx does): screen readers start at the
   * name and no field shows a focus ring on open. Subclasses that replace
   * the content (search-like dialogs, lightboxes) focus their first control.
   * @internal
   */
  protected defaultFocusTarget(dialog: HTMLDialogElement): HTMLElement | null {
    const title = this.renderRoot.querySelector<HTMLElement>('[part="title"]');
    return title ?? this.firstTabbable(dialog);
  }

  /**
   * The first tabbable element other than the close button.
   * @internal
   */
  protected firstTabbable(dialog: HTMLDialogElement): HTMLElement | null {
    const close = this.renderRoot.querySelector('.close');
    const tabbables = getTabbables(dialog);
    return tabbables.find((el) => el !== close) ?? tabbables[0] ?? null;
  }

  #focusInitial(dialog: HTMLDialogElement): void {
    const selector = this.initialFocus;
    let target =
      (selector ? this.querySelector<HTMLElement>(selector) : null) ??
      this.querySelector<HTMLElement>('[autofocus]');
    target ??= this.defaultFocusTarget(dialog);
    target ??= this.renderRoot.querySelector<HTMLElement>('#title');
    if (!target) return;
    // A pointer or programmatic open must not draw a focus ring on the
    // element that takes focus; a keyboard open keeps the native ring.
    // showModal() may already have focused the target (WebKit focuses the
    // tabindex="-1" title and marks it :focus-visible); focus() on the
    // active element is a no-op, so release it first to apply the option.
    if (!lastInputWasKeyboard && deepActiveElement() === target) target.blur();
    target.focus({ focusVisible: lastInputWasKeyboard } as FocusOptions);
  }

  #onCommand = (event: Event): void => {
    const command = commandOf(event);
    const source = (event as Event & { source?: Element | null }).source;
    const opening = OPEN_COMMANDS.has(command) || (command === '--und-toggle' && !this.open);
    if (opening && source instanceof HTMLElement) this.#invoker = source;
    if (OPEN_COMMANDS.has(command)) this.requestOpen(true, 'command');
    else if (CLOSE_COMMANDS.has(command)) this.requestOpen(false, 'command');
    else if (command === '--und-toggle') this.requestOpen(!this.open, 'command');
  };

  /** `<form method="dialog">` only reaches a light-DOM `<dialog>` ancestor; emulate it. */
  #onSubmit = (event: SubmitEvent): void => {
    const form = event.target;
    if (event.defaultPrevented) return;
    if (!(form instanceof HTMLFormElement) || form.method !== 'dialog') return;
    if (form.closest(this.localName) !== this) return;
    event.preventDefault();
    const submitter = event.submitter as HTMLButtonElement | null;
    const previous = this.returnValue;
    this.returnValue = submitter?.value ?? '';
    this.requestOpen(false, 'form');
    if (this.open) this.returnValue = previous;
  };

  /**
   * Wraps Tab and Shift+Tab explicitly at the first and last tabbable. Native
   * modal focus handling is not reliable: Firefox skips the shadow close
   * button going forwards and leaves to the browser UI, and WebKit stops on
   * the `<dialog>` itself.
   */
  #onKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey || !this.modal)
      return;
    const dialog = this.dialog;
    if (!dialog) return;
    const tabbables = getTabbables(dialog);
    const first = tabbables[0];
    const last = tabbables.at(-1);
    const current = deepActiveElement();
    if (!first || !last) return;
    if (event.shiftKey ? current === first || current === dialog : current === last) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  };

  #onCancel = (event: Event): void => {
    // Escape is handled by the dismissable layer (which also suppresses this
    // event). Other close requests, such as the Android back gesture, land here.
    event.preventDefault();
    if (this.#layer.isTopLayer && this.#closedBy !== 'none') this.requestOpen(false, 'escape');
  };

  #onClose = (): void => {
    // Closed by something other than this component (for example a light-DOM
    // `<form method="dialog">` inside a slotted native dialog): sync state.
    // The event is dispatched asynchronously: after a quick reopen, a stale
    // close event must not close the dialog again.
    if (this.open && !this.dialog?.open) {
      this.open = false;
      this.#afterClose();
    }
  };

  #isOnBackdrop(event: MouseEvent): boolean {
    const dialog = this.dialog;
    if (!dialog || event.target !== dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }

  #onPointerDown = (event: PointerEvent): void => {
    this.#pointerDownOnBackdrop = this.#isOnBackdrop(event);
  };

  #onClick = (event: MouseEvent): void => {
    const onBackdrop = this.#pointerDownOnBackdrop && this.#isOnBackdrop(event);
    this.#pointerDownOnBackdrop = false;
    if (onBackdrop && this.modal && this.#closedBy === 'any') this.requestOpen(false, 'backdrop');
  };

  #onSlotChange = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    const filled = slot
      .assignedNodes({ flatten: true })
      .some((node) => node.nodeType === Node.ELEMENT_NODE || node.textContent?.trim());
    if (slot.name === 'description') this.#hasDescription = filled;
    else if (slot.name === 'footer') this.#hasFooter = filled;
    this.requestUpdate();
  };

  /** The close button; `variant="alert"` and `no-close-button` omit it. */
  protected renderCloseButton(): TemplateResult | typeof nothing {
    if (
      this.noCloseButton ||
      this.variant === 'alert' ||
      this.purpose === 'required' ||
      this.presentsAsSheet
    )
      return nothing;
    return html`<button
      type="button"
      part="close-button"
      class="close"
      aria-label=${this.closeLabel}
      @click=${() => this.requestOpen(false, 'close-button')}
    >
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M5 5l10 10M15 5L5 15"
          stroke="currentColor"
          stroke-width="1.75"
          stroke-linecap="round"
        />
      </svg>
    </button>`;
  }

  /**
   * The content of the native `<dialog>`. Subclasses (drawer-like and
   * search-like dialogs) replace it; the dialog keeps handling focus, keys and
   * dismissal. Keep an element with `id="title"` for the accessible name.
   * @internal
   */
  protected renderContent(): TemplateResult {
    return html`<div part="header" class="header">
        <h2 id="title" part="title" class="title" tabindex="-1">
          <slot name="label">${this.label}</slot>
        </h2>
        <slot name="header-end" class="header-end"></slot>
        ${this.renderCloseButton()}
      </div>
      <div id="description" part="description" class="description" ?hidden=${!this.#describes}>
        <slot name="description" @slotchange=${this.#onSlotChange}>${this.description}</slot>
      </div>
      <div part="body" class="body"><slot></slot></div>
      <div part="footer" class="footer" ?hidden=${!this.#hasFooter}>
        <slot name="footer" @slotchange=${this.#onSlotChange}></slot>
      </div>`;
  }

  protected override render(): TemplateResult {
    const sheet = this.presentsAsSheet;
    this.setCustomState('sheet', sheet);
    return html`<dialog
      part="dialog"
      class="dialog ${sheet ? 'sheet' : ''}"
      role=${this.variant === 'alert' ? 'alertdialog' : nothing}
      aria-labelledby="title"
      aria-describedby=${this.#describes ? 'description' : nothing}
      @keydown=${this.#onKeydown}
      @cancel=${this.#onCancel}
      @close=${this.#onClose}
      @pointerdown=${this.#onPointerDown}
      @click=${this.#onClick}
    >
      ${
        sheet
          ? html`<div part="grab" class="grab" aria-hidden="true">
              <div part="handle" class="handle"></div>
            </div>`
          : nothing
      }${this.renderContent()}
    </dialog>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-dialog': UndDialog;
  }
}
