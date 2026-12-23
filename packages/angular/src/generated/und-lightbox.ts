// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/lightbox.js';
import type { UndLightbox as UndLightboxElement } from '@und-ui/core';

/** A full-screen viewer for one or more images. */
@Component({
  selector: 'und-lightbox',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndLightbox {
  readonly #el: UndLightboxElement = inject<ElementRef<UndLightboxElement>>(ElementRef).nativeElement;

  /** The images, instead of `<img>` children. */
  @Input()
  set images(value: UndLightboxElement['images']) {
    this.#el.images = value;
  }
  get images(): UndLightboxElement['images'] {
    return this.#el.images;
  }

  /** Index of the shown image. */
  @Input()
  set index(value: UndLightboxElement['index']) {
    this.#el.index = value;
  }
  get index(): UndLightboxElement['index'] {
    return this.#el.index;
  }

  /** Adds the zoom button and click-to-zoom. */
  @Input({ transform: booleanAttribute })
  set zoomable(value: boolean) {
    this.#el.zoomable = value;
  }
  get zoomable(): UndLightboxElement['zoomable'] {
    return this.#el.zoomable;
  }

  /** Whether the image is shown at 200%. */
  @Input({ transform: booleanAttribute })
  set zoomed(value: boolean) {
    this.#el.zoomed = value;
  }
  get zoomed(): UndLightboxElement['zoomed'] {
    return this.#el.zoomed;
  }

  /** Accessible name of the Previous button. */
  @Input()
  set previousLabel(value: UndLightboxElement['previousLabel']) {
    this.#el.previousLabel = value;
  }
  get previousLabel(): UndLightboxElement['previousLabel'] {
    return this.#el.previousLabel;
  }

  /** Accessible name of the Next button. */
  @Input()
  set nextLabel(value: UndLightboxElement['nextLabel']) {
    this.#el.nextLabel = value;
  }
  get nextLabel(): UndLightboxElement['nextLabel'] {
    return this.#el.nextLabel;
  }

  /** Accessible name of the zoom button. */
  @Input()
  set zoomLabel(value: UndLightboxElement['zoomLabel']) {
    this.#el.zoomLabel = value;
  }
  get zoomLabel(): UndLightboxElement['zoomLabel'] {
    return this.#el.zoomLabel;
  }

  /** Text shown when an image cannot be loaded. */
  @Input()
  set errorLabel(value: UndLightboxElement['errorLabel']) {
    this.#el.errorLabel = value;
  }
  get errorLabel(): UndLightboxElement['errorLabel'] {
    return this.#el.errorLabel;
  }

  /** Builds the position text ("2 of 5"), shown and announced on every change. */
  @Input()
  set counterLabel(value: UndLightboxElement['counterLabel']) {
    this.#el.counterLabel = value;
  }
  get counterLabel(): UndLightboxElement['counterLabel'] {
    return this.#el.counterLabel;
  }

  /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
  @Input()
  set size(value: UndLightboxElement['size']) {
    this.#el.size = value;
  }
  get size(): UndLightboxElement['size'] {
    return this.#el.size;
  }

  /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
  @Input()
  set label(value: UndLightboxElement['label']) {
    this.#el.label = value;
  }
  get label(): UndLightboxElement['label'] {
    return this.#el.label;
  }

  /** Hides the close button. Make sure another way to close remains. */
  @Input({ transform: booleanAttribute })
  set noCloseButton(value: boolean) {
    this.#el.noCloseButton = value;
  }
  get noCloseButton(): UndLightboxElement['noCloseButton'] {
    return this.#el.noCloseButton;
  }

  /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndLightboxElement['open'] {
    return this.#el.open;
  }

  /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
  @Input({ transform: booleanAttribute })
  set modal(value: boolean) {
    this.#el.modal = value;
  }
  get modal(): UndLightboxElement['modal'] {
    return this.#el.modal;
  }

  /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
  @Input()
  set variant(value: UndLightboxElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndLightboxElement['variant'] {
    return this.#el.variant;
  }

  /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
  @Input()
  set purpose(value: UndLightboxElement['purpose']) {
    this.#el.purpose = value;
  }
  get purpose(): UndLightboxElement['purpose'] {
    return this.#el.purpose;
  }

  /** Renders the open dialog in the page flow as a static preview (docs, showcases): never modal, no backdrop, no focus move, Escape and outside presses do nothing. Not for production flows. */
  @Input({ transform: booleanAttribute })
  set inline(value: boolean) {
    this.#el.inline = value;
  }
  get inline(): UndLightboxElement['inline'] {
    return this.#el.inline;
  }

  /** Draws a hairline between the header (title and description) and the body. */
  @Input({ transform: booleanAttribute })
  set headerDivider(value: boolean) {
    this.#el.headerDivider = value;
  }
  get headerDivider(): UndLightboxElement['headerDivider'] {
    return this.#el.headerDivider;
  }

  /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
  @Input()
  set presentation(value: UndLightboxElement['presentation']) {
    this.#el.presentation = value;
  }
  get presentation(): UndLightboxElement['presentation'] {
    return this.#el.presentation;
  }

  /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
  @Input()
  set width(value: UndLightboxElement['width']) {
    this.#el.width = value;
  }
  get width(): UndLightboxElement['width'] {
    return this.#el.width;
  }

  /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
  @Input()
  set maxHeight(value: UndLightboxElement['maxHeight']) {
    this.#el.maxHeight = value;
  }
  get maxHeight(): UndLightboxElement['maxHeight'] {
    return this.#el.maxHeight;
  }

  /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
  @Input()
  set closedBy(value: UndLightboxElement['closedBy']) {
    this.#el.closedBy = value;
  }
  get closedBy(): UndLightboxElement['closedBy'] {
    return this.#el.closedBy;
  }

  /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
  @Input()
  set description(value: UndLightboxElement['description']) {
    this.#el.description = value;
  }
  get description(): UndLightboxElement['description'] {
    return this.#el.description;
  }

  /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
  @Input()
  set initialFocus(value: UndLightboxElement['initialFocus']) {
    this.#el.initialFocus = value;
  }
  get initialFocus(): UndLightboxElement['initialFocus'] {
    return this.#el.initialFocus;
  }

  /** Accessible name of the close button. */
  @Input()
  set closeLabel(value: UndLightboxElement['closeLabel']) {
    this.#el.closeLabel = value;
  }
  get closeLabel(): UndLightboxElement['closeLabel'] {
    return this.#el.closeLabel;
  }

  /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndLightboxElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
  @Input()
  set returnValue(value: UndLightboxElement['returnValue']) {
    this.#el.returnValue = value;
  }
  get returnValue(): UndLightboxElement['returnValue'] {
    return this.#el.returnValue;
  }

  /** The shown image changed. */
  @Output() readonly undIndexChange = new EventEmitter<CustomEvent<{ index: number }>>();
  /** The user asked to open or close the lightbox. Cancelable. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<{ open: boolean; reason: string }>>();
  /** The lightbox opened and its entry animation finished. */
  @Output() readonly undAfterOpen = new EventEmitter<CustomEvent<undefined>>();
  /** The lightbox closed and its exit animation finished. */
  @Output() readonly undAfterClose = new EventEmitter<CustomEvent<undefined>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-index-change', (event) =>
      zone.run(() => this.undIndexChange.emit(event as CustomEvent<{ index: number }>)),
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
