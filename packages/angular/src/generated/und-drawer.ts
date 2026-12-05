// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/drawer.js';
import type { UndDrawer as UndDrawerElement } from '@und-ui/core';

/** A dialog that slides in from an edge of the screen. */
@Component({
  selector: 'und-drawer',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndDrawer {
  readonly #el: UndDrawerElement = inject<ElementRef<UndDrawerElement>>(ElementRef).nativeElement;

  /** The edge the drawer is attached to. `start` and `end` follow the text direction. */
  @Input()
  set placement(value: UndDrawerElement['placement']) {
    this.#el.placement = value;
  }
  get placement(): UndDrawerElement['placement'] {
    return this.#el.placement;
  }

  /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndDrawerElement['open'] {
    return this.#el.open;
  }

  /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
  @Input({ transform: booleanAttribute })
  set modal(value: boolean) {
    this.#el.modal = value;
  }
  get modal(): UndDrawerElement['modal'] {
    return this.#el.modal;
  }

  /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. */
  @Input()
  set variant(value: UndDrawerElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndDrawerElement['variant'] {
    return this.#el.variant;
  }

  /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
  @Input()
  set size(value: UndDrawerElement['size']) {
    this.#el.size = value;
  }
  get size(): UndDrawerElement['size'] {
    return this.#el.size;
  }

  /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
  @Input()
  set closedBy(value: UndDrawerElement['closedBy']) {
    this.#el.closedBy = value;
  }
  get closedBy(): UndDrawerElement['closedBy'] {
    return this.#el.closedBy;
  }

  /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
  @Input()
  set label(value: UndDrawerElement['label']) {
    this.#el.label = value;
  }
  get label(): UndDrawerElement['label'] {
    return this.#el.label;
  }

  /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
  @Input()
  set description(value: UndDrawerElement['description']) {
    this.#el.description = value;
  }
  get description(): UndDrawerElement['description'] {
    return this.#el.description;
  }

  /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the first focusable element. */
  @Input()
  set initialFocus(value: UndDrawerElement['initialFocus']) {
    this.#el.initialFocus = value;
  }
  get initialFocus(): UndDrawerElement['initialFocus'] {
    return this.#el.initialFocus;
  }

  /** Accessible name of the close button. */
  @Input()
  set closeLabel(value: UndDrawerElement['closeLabel']) {
    this.#el.closeLabel = value;
  }
  get closeLabel(): UndDrawerElement['closeLabel'] {
    return this.#el.closeLabel;
  }

  /** Hides the close button. Make sure another way to close remains. */
  @Input({ transform: booleanAttribute })
  set noCloseButton(value: boolean) {
    this.#el.noCloseButton = value;
  }
  get noCloseButton(): UndDrawerElement['noCloseButton'] {
    return this.#el.noCloseButton;
  }

  /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
  @Input()
  set returnValue(value: UndDrawerElement['returnValue']) {
    this.#el.returnValue = value;
  }
  get returnValue(): UndDrawerElement['returnValue'] {
    return this.#el.returnValue;
  }

  /** The user asked to open or close the drawer. Cancelable. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<{ open: boolean; reason: string }>>();
  /** The drawer opened and its entry animation finished. */
  @Output() readonly undAfterOpen = new EventEmitter<CustomEvent<undefined>>();
  /** The drawer closed and its exit animation finished. */
  @Output() readonly undAfterClose = new EventEmitter<CustomEvent<undefined>>();

  constructor() {
    const zone = inject(NgZone);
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
