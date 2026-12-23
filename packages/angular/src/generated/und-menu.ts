// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/menu.js';
import type { UndMenu as UndMenuElement } from '@und-ui/core';

/** A button that opens a menu of actions. */
@Component({
  selector: 'und-menu',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndMenu {
  readonly #el: UndMenuElement = inject<ElementRef<UndMenuElement>>(ElementRef).nativeElement;

  /** Whether the menu is open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndMenuElement['open'] {
    return this.#el.open;
  }

  /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
  @Input()
  set placement(value: UndMenuElement['placement']) {
    this.#el.placement = value;
  }
  get placement(): UndMenuElement['placement'] {
    return this.#el.placement;
  }

  /** Accessible name of the menu. Defaults to the trigger's name. */
  @Input()
  set label(value: UndMenuElement['label']) {
    this.#el.label = value;
  }
  get label(): UndMenuElement['label'] {
    return this.#el.label;
  }

  /** Where the menu opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge, titled with the menu's name) or `adaptive` (a sheet on a narrow screen with a coarse pointer). Submenus always open beside their item. */
  @Input()
  set presentation(value: UndMenuElement['presentation']) {
    this.#el.presentation = value;
  }
  get presentation(): UndMenuElement['presentation'] {
    return this.#el.presentation;
  }

  /** The menu opened or closed. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<{ open: boolean }>>();
  /** An item was chosen (dispatched on the item, bubbles). Cancelable: `preventDefault()` keeps the menu open. */
  @Output() readonly undSelect = new EventEmitter<CustomEvent<{ value: string; checked: boolean }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-open-change', (event) =>
      zone.run(() => this.undOpenChange.emit(event as CustomEvent<{ open: boolean }>)),
    );
    this.#el.addEventListener('und-select', (event) =>
      zone.run(() => this.undSelect.emit(event as CustomEvent<{ value: string; checked: boolean }>)),
    );
  }
}
