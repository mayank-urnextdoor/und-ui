// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/bottom-sheet.js';
import type { UndBottomSheet as UndBottomSheetElement } from '@und-ui/core';

/** A dialog that rises from the bottom edge, with drag snap points. */
@Component({
  selector: 'und-bottom-sheet',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndBottomSheet {
  readonly #el: UndBottomSheetElement = inject<ElementRef<UndBottomSheetElement>>(ElementRef).nativeElement;

  /** Heights the sheet snaps to, as fractions of the viewport height (`0.4,0.9`), lowest first. Without snap points the sheet has one height (`--und-drawer-size`) and can only be dismissed by swiping. */
  @Input()
  set snapPoints(value: UndBottomSheetElement['snapPoints']) {
    this.#el.snapPoints = value;
  }
  get snapPoints(): UndBottomSheetElement['snapPoints'] {
    return this.#el.snapPoints;
  }

  /** Index into `snap-points` of the current height. */
  @Input()
  set snap(value: UndBottomSheetElement['snap']) {
    this.#el.snap = value;
  }
  get snap(): UndBottomSheetElement['snap'] {
    return this.#el.snap;
  }

  /** Height budget without snap points: `hug` (fits the content, at most 92% of the viewport), `capped` (62%), `tall` (92%) or any CSS length. Unset is `capped` (`--und-drawer-size` overrides it). */
  @Input()
  set height(value: UndBottomSheetElement['height']) {
    this.#el.height = value;
  }
  get height(): UndBottomSheetElement['height'] {
    return this.#el.height;
  }

  /** Accessible name of the resize handle (shown only with several snap points). */
  @Input()
  set handleLabel(value: UndBottomSheetElement['handleLabel']) {
    this.#el.handleLabel = value;
  }
  get handleLabel(): UndBottomSheetElement['handleLabel'] {
    return this.#el.handleLabel;
  }

  /** The edge the drawer is attached to. `start` and `end` follow the text direction. */
  @Input()
  set placement(value: UndBottomSheetElement['placement']) {
    this.#el.placement = value;
  }
  get placement(): UndBottomSheetElement['placement'] {
    return this.#el.placement;
  }

  /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndBottomSheetElement['open'] {
    return this.#el.open;
  }

  /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
  @Input({ transform: booleanAttribute })
  set modal(value: boolean) {
    this.#el.modal = value;
  }
  get modal(): UndBottomSheetElement['modal'] {
    return this.#el.modal;
  }

  /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
  @Input()
  set variant(value: UndBottomSheetElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndBottomSheetElement['variant'] {
    return this.#el.variant;
  }

  /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
  @Input()
  set purpose(value: UndBottomSheetElement['purpose']) {
    this.#el.purpose = value;
  }
  get purpose(): UndBottomSheetElement['purpose'] {
    return this.#el.purpose;
  }

  /** Renders the open dialog in the page flow as a static preview (docs, showcases): never modal, no backdrop, no focus move, Escape and outside presses do nothing. Not for production flows. */
  @Input({ transform: booleanAttribute })
  set inline(value: boolean) {
    this.#el.inline = value;
  }
  get inline(): UndBottomSheetElement['inline'] {
    return this.#el.inline;
  }

  /** Draws a hairline between the header (title and description) and the body. */
  @Input({ transform: booleanAttribute })
  set headerDivider(value: boolean) {
    this.#el.headerDivider = value;
  }
  get headerDivider(): UndBottomSheetElement['headerDivider'] {
    return this.#el.headerDivider;
  }

  /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
  @Input()
  set presentation(value: UndBottomSheetElement['presentation']) {
    this.#el.presentation = value;
  }
  get presentation(): UndBottomSheetElement['presentation'] {
    return this.#el.presentation;
  }

  /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
  @Input()
  set width(value: UndBottomSheetElement['width']) {
    this.#el.width = value;
  }
  get width(): UndBottomSheetElement['width'] {
    return this.#el.width;
  }

  /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
  @Input()
  set maxHeight(value: UndBottomSheetElement['maxHeight']) {
    this.#el.maxHeight = value;
  }
  get maxHeight(): UndBottomSheetElement['maxHeight'] {
    return this.#el.maxHeight;
  }

  /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
  @Input()
  set size(value: UndBottomSheetElement['size']) {
    this.#el.size = value;
  }
  get size(): UndBottomSheetElement['size'] {
    return this.#el.size;
  }

  /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
  @Input()
  set closedBy(value: UndBottomSheetElement['closedBy']) {
    this.#el.closedBy = value;
  }
  get closedBy(): UndBottomSheetElement['closedBy'] {
    return this.#el.closedBy;
  }

  /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
  @Input()
  set label(value: UndBottomSheetElement['label']) {
    this.#el.label = value;
  }
  get label(): UndBottomSheetElement['label'] {
    return this.#el.label;
  }

  /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
  @Input()
  set description(value: UndBottomSheetElement['description']) {
    this.#el.description = value;
  }
  get description(): UndBottomSheetElement['description'] {
    return this.#el.description;
  }

  /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
  @Input()
  set initialFocus(value: UndBottomSheetElement['initialFocus']) {
    this.#el.initialFocus = value;
  }
  get initialFocus(): UndBottomSheetElement['initialFocus'] {
    return this.#el.initialFocus;
  }

  /** Accessible name of the close button. */
  @Input()
  set closeLabel(value: UndBottomSheetElement['closeLabel']) {
    this.#el.closeLabel = value;
  }
  get closeLabel(): UndBottomSheetElement['closeLabel'] {
    return this.#el.closeLabel;
  }

  /** Hides the close button. Make sure another way to close remains. */
  @Input({ transform: booleanAttribute })
  set noCloseButton(value: boolean) {
    this.#el.noCloseButton = value;
  }
  get noCloseButton(): UndBottomSheetElement['noCloseButton'] {
    return this.#el.noCloseButton;
  }

  /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndBottomSheetElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
  @Input()
  set returnValue(value: UndBottomSheetElement['returnValue']) {
    this.#el.returnValue = value;
  }
  get returnValue(): UndBottomSheetElement['returnValue'] {
    return this.#el.returnValue;
  }

  /** The sheet settled on another snap point. */
  @Output() readonly undSnapChange = new EventEmitter<CustomEvent<{ index: number; fraction: number }>>();
  /** The user asked to open or close the sheet (`reason` is `swipe` for a swipe down). Cancelable. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<{ open: boolean; reason: string }>>();
  /** The sheet opened and its entry animation finished. */
  @Output() readonly undAfterOpen = new EventEmitter<CustomEvent<undefined>>();
  /** The sheet closed and its exit animation finished. */
  @Output() readonly undAfterClose = new EventEmitter<CustomEvent<undefined>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-snap-change', (event) =>
      zone.run(() => this.undSnapChange.emit(event as CustomEvent<{ index: number; fraction: number }>)),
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
