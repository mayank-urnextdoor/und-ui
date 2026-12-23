// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/command-palette.js';
import type { UndCommandPalette as UndCommandPaletteElement } from '@und-ui/core';

/** A searchable list of commands in a modal dialog. */
@Component({
  selector: 'und-command-palette',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCommandPalette {
  readonly #el: UndCommandPaletteElement = inject<ElementRef<UndCommandPaletteElement>>(ElementRef).nativeElement;

  /** Inline: starts with the first command active, so Enter runs it straight away (a modal palette always does). */
  @Input({ transform: booleanAttribute })
  set highlightFirst(value: boolean) {
    this.#el.highlightFirst = value;
  }
  get highlightFirst(): UndCommandPaletteElement['highlightFirst'] {
    return this.#el.highlightFirst;
  }

  /** Renders the palette in the page flow, always open, instead of as a modal dialog. Choosing a command fires `und-select` and keeps it open. */
  @Input({ transform: booleanAttribute })
  set inline(value: boolean) {
    this.#el.inline = value;
  }
  get inline(): UndCommandPaletteElement['inline'] {
    return this.#el.inline;
  }

  /** The current choice in picker mode: the command with this value shows a check mark and is active when the palette opens. */
  @Input()
  set value(value: UndCommandPaletteElement['value']) {
    this.#el.value = value;
  }
  get value(): UndCommandPaletteElement['value'] {
    return this.#el.value;
  }

  /** The commands, instead of `<option>` children. */
  @Input()
  set commands(value: UndCommandPaletteElement['commands']) {
    this.#el.commands = value;
  }
  get commands(): UndCommandPaletteElement['commands'] {
    return this.#el.commands;
  }

  /** Decides which commands match the typed text. Defaults to defaultPaletteFilter. */
  @Input()
  set filter(value: UndCommandPaletteElement['filter']) {
    this.#el.filter = value;
  }
  get filter(): UndCommandPaletteElement['filter'] {
    return this.#el.filter;
  }

  /** Texts of the footer hints. */
  @Input()
  set hints(value: UndCommandPaletteElement['hints']) {
    this.#el.hints = value;
  }
  get hints(): UndCommandPaletteElement['hints'] {
    return this.#el.hints;
  }

  /** Replaces the footer hints with your own key caps and labels, such as `[{ keys: ['↵'], label: 'Ask' }]`. */
  @Input()
  set hintItems(value: UndCommandPaletteElement['hintItems']) {
    this.#el.hintItems = value;
  }
  get hintItems(): UndCommandPaletteElement['hintItems'] {
    return this.#el.hintItems;
  }

  /** Builds the spoken result count ("3 results"), announced as the search text changes. */
  @Input()
  set resultCountLabel(value: UndCommandPaletteElement['resultCountLabel']) {
    this.#el.resultCountLabel = value;
  }
  get resultCountLabel(): UndCommandPaletteElement['resultCountLabel'] {
    return this.#el.resultCountLabel;
  }

  /** Placeholder of the search field. */
  @Input()
  set placeholder(value: UndCommandPaletteElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndCommandPaletteElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Accessible name of the search field. */
  @Input()
  set searchLabel(value: UndCommandPaletteElement['searchLabel']) {
    this.#el.searchLabel = value;
  }
  get searchLabel(): UndCommandPaletteElement['searchLabel'] {
    return this.#el.searchLabel;
  }

  /** Text shown (and announced) when nothing matches. */
  @Input()
  set emptyLabel(value: UndCommandPaletteElement['emptyLabel']) {
    this.#el.emptyLabel = value;
  }
  get emptyLabel(): UndCommandPaletteElement['emptyLabel'] {
    return this.#el.emptyLabel;
  }

  /** Opens and closes the palette with a keyboard shortcut anywhere on the page. Off unless set. */
  @Input({ transform: booleanAttribute })
  set hotkey(value: boolean) {
    this.#el.hotkey = value;
  }
  get hotkey(): UndCommandPaletteElement['hotkey'] {
    return this.#el.hotkey;
  }

  /** The shortcut used when `hotkey` is set. `mod` is Ctrl or Cmd. */
  @Input()
  set hotkeyCombo(value: UndCommandPaletteElement['hotkeyCombo']) {
    this.#el.hotkeyCombo = value;
  }
  get hotkeyCombo(): UndCommandPaletteElement['hotkeyCombo'] {
    return this.#el.hotkeyCombo;
  }

  /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
  @Input()
  set label(value: UndCommandPaletteElement['label']) {
    this.#el.label = value;
  }
  get label(): UndCommandPaletteElement['label'] {
    return this.#el.label;
  }

  /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndCommandPaletteElement['open'] {
    return this.#el.open;
  }

  /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
  @Input({ transform: booleanAttribute })
  set modal(value: boolean) {
    this.#el.modal = value;
  }
  get modal(): UndCommandPaletteElement['modal'] {
    return this.#el.modal;
  }

  /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
  @Input()
  set variant(value: UndCommandPaletteElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndCommandPaletteElement['variant'] {
    return this.#el.variant;
  }

  /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
  @Input()
  set purpose(value: UndCommandPaletteElement['purpose']) {
    this.#el.purpose = value;
  }
  get purpose(): UndCommandPaletteElement['purpose'] {
    return this.#el.purpose;
  }

  /** Draws a hairline between the header (title and description) and the body. */
  @Input({ transform: booleanAttribute })
  set headerDivider(value: boolean) {
    this.#el.headerDivider = value;
  }
  get headerDivider(): UndCommandPaletteElement['headerDivider'] {
    return this.#el.headerDivider;
  }

  /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
  @Input()
  set presentation(value: UndCommandPaletteElement['presentation']) {
    this.#el.presentation = value;
  }
  get presentation(): UndCommandPaletteElement['presentation'] {
    return this.#el.presentation;
  }

  /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
  @Input()
  set width(value: UndCommandPaletteElement['width']) {
    this.#el.width = value;
  }
  get width(): UndCommandPaletteElement['width'] {
    return this.#el.width;
  }

  /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
  @Input()
  set maxHeight(value: UndCommandPaletteElement['maxHeight']) {
    this.#el.maxHeight = value;
  }
  get maxHeight(): UndCommandPaletteElement['maxHeight'] {
    return this.#el.maxHeight;
  }

  /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
  @Input()
  set size(value: UndCommandPaletteElement['size']) {
    this.#el.size = value;
  }
  get size(): UndCommandPaletteElement['size'] {
    return this.#el.size;
  }

  /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
  @Input()
  set closedBy(value: UndCommandPaletteElement['closedBy']) {
    this.#el.closedBy = value;
  }
  get closedBy(): UndCommandPaletteElement['closedBy'] {
    return this.#el.closedBy;
  }

  /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
  @Input()
  set description(value: UndCommandPaletteElement['description']) {
    this.#el.description = value;
  }
  get description(): UndCommandPaletteElement['description'] {
    return this.#el.description;
  }

  /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
  @Input()
  set initialFocus(value: UndCommandPaletteElement['initialFocus']) {
    this.#el.initialFocus = value;
  }
  get initialFocus(): UndCommandPaletteElement['initialFocus'] {
    return this.#el.initialFocus;
  }

  /** Accessible name of the close button. */
  @Input()
  set closeLabel(value: UndCommandPaletteElement['closeLabel']) {
    this.#el.closeLabel = value;
  }
  get closeLabel(): UndCommandPaletteElement['closeLabel'] {
    return this.#el.closeLabel;
  }

  /** Hides the close button. Make sure another way to close remains. */
  @Input({ transform: booleanAttribute })
  set noCloseButton(value: boolean) {
    this.#el.noCloseButton = value;
  }
  get noCloseButton(): UndCommandPaletteElement['noCloseButton'] {
    return this.#el.noCloseButton;
  }

  /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndCommandPaletteElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
  @Input()
  set returnValue(value: UndCommandPaletteElement['returnValue']) {
    this.#el.returnValue = value;
  }
  get returnValue(): UndCommandPaletteElement['returnValue'] {
    return this.#el.returnValue;
  }

  /** A command was chosen. Cancelable: `preventDefault()` keeps the palette open. */
  @Output() readonly undSelect = new EventEmitter<CustomEvent<{ value: string; label: string }>>();
  /** The search text changed. */
  @Output() readonly undQueryChange = new EventEmitter<CustomEvent<{ query: string }>>();
  /** The user asked to open or close the palette. Cancelable. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<{ open: boolean; reason: string }>>();
  /** The dialog opened and its entry animation finished. */
  @Output() readonly undAfterOpen = new EventEmitter<CustomEvent<undefined>>();
  /** The dialog closed and its exit animation finished. */
  @Output() readonly undAfterClose = new EventEmitter<CustomEvent<undefined>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-select', (event) =>
      zone.run(() => this.undSelect.emit(event as CustomEvent<{ value: string; label: string }>)),
    );
    this.#el.addEventListener('und-query-change', (event) =>
      zone.run(() => this.undQueryChange.emit(event as CustomEvent<{ query: string }>)),
    );
    this.#el.addEventListener('und-open-change', (event) =>
      zone.run(() => this.undOpenChange.emit(event as CustomEvent<{ open: boolean; reason: string }>)),
    );
    this.#el.addEventListener('und-after-open', (event) =>
      zone.run(() => this.undAfterOpen.emit(event as CustomEvent<undefined>)),
    );
    this.#el.addEventListener('und-after-close', (event) =>
      zone.run(() => this.undAfterClose.emit(event as CustomEvent<undefined>)),
    );
  }
}
