// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/context-menu.js';
import type { UndContextMenu as UndContextMenuElement } from '@und-ui/core';

/** A menu opened at the pointer by right-click or Shift+F10. */
@Component({
  selector: 'und-context-menu',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndContextMenu {
  readonly #el: UndContextMenuElement = inject<ElementRef<UndContextMenuElement>>(ElementRef).nativeElement;

  /** Id of the element that opens the menu, in the same tree. Defaults to the parent element. */
  @Input()
  set htmlFor(value: UndContextMenuElement['htmlFor']) {
    this.#el.htmlFor = value;
  }
  get htmlFor(): UndContextMenuElement['htmlFor'] {
    return this.#el.htmlFor;
  }

  /** Leaves the browser's own context menu alone. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndContextMenuElement['disabled'] {
    return this.#el.disabled;
  }

  /** Accessible name of the menu. Defaults to the trigger's name. */
  @Input()
  set label(value: UndContextMenuElement['label']) {
    this.#el.label = value;
  }
  get label(): UndContextMenuElement['label'] {
    return this.#el.label;
  }

  /** Whether the menu is open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndContextMenuElement['open'] {
    return this.#el.open;
  }

  /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
  @Input()
  set placement(value: UndContextMenuElement['placement']) {
    this.#el.placement = value;
  }
  get placement(): UndContextMenuElement['placement'] {
    return this.#el.placement;
  }

  /** Where the menu opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge, titled with the menu's name) or `adaptive` (a sheet on a narrow screen with a coarse pointer). Submenus always open beside their item. */
  @Input()
  set presentation(value: UndContextMenuElement['presentation']) {
    this.#el.presentation = value;
  }
  get presentation(): UndContextMenuElement['presentation'] {
    return this.#el.presentation;
  }

  /** The menu opened or closed. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<{ open: boolean }>>();
  /** An item was chosen (dispatched on the item, bubbles). Cancelable. */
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
