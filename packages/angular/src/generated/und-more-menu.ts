// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/more-menu.js';
import type { UndMoreMenu as UndMoreMenuElement } from '@und-ui/core';

/** An icon button that opens a menu of extra actions. */
@Component({
  selector: 'und-more-menu',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndMoreMenu {
  readonly #el: UndMoreMenuElement = inject<ElementRef<UndMoreMenuElement>>(ElementRef).nativeElement;

  /** Trigger style: `ghost` (default, no fill) or `secondary` (a muted fill, like a secondary button). */
  @Input()
  set variant(value: UndMoreMenuElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndMoreMenuElement['variant'] {
    return this.#el.variant;
  }

  /** Accessible name of the icon button. */
  @Input()
  set triggerLabel(value: UndMoreMenuElement['triggerLabel']) {
    this.#el.triggerLabel = value;
  }
  get triggerLabel(): UndMoreMenuElement['triggerLabel'] {
    return this.#el.triggerLabel;
  }

  /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
  @Input()
  set placement(value: UndMoreMenuElement['placement']) {
    this.#el.placement = value;
  }
  get placement(): UndMoreMenuElement['placement'] {
    return this.#el.placement;
  }

  /** Whether the menu is open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndMoreMenuElement['open'] {
    return this.#el.open;
  }

  /** Accessible name of the menu. Defaults to the trigger's name. */
  @Input()
  set label(value: UndMoreMenuElement['label']) {
    this.#el.label = value;
  }
  get label(): UndMoreMenuElement['label'] {
    return this.#el.label;
  }

  /** Where the menu opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge, titled with the menu's name) or `adaptive` (a sheet on a narrow screen with a coarse pointer). Submenus always open beside their item. */
  @Input()
  set presentation(value: UndMoreMenuElement['presentation']) {
    this.#el.presentation = value;
  }
  get presentation(): UndMoreMenuElement['presentation'] {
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
