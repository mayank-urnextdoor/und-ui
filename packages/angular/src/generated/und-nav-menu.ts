// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/nav-menu.js';
import type { UndNavMenu as UndNavMenuElement } from '@und-ui/core';

/** A vertical menu of navigation items for a heading popover. */
@Component({
  selector: 'und-nav-menu',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndNavMenu {
  readonly #el: UndNavMenuElement = inject<ElementRef<UndNavMenuElement>>(ElementRef).nativeElement;

  /** Size: `sm` (160px), `md` (200px) or `lg` (240px) minimum width. The items take their padding from it. */
  @Input()
  set size(value: UndNavMenuElement['size']) {
    this.#el.size = value;
  }
  get size(): UndNavMenuElement['size'] {
    return this.#el.size;
  }

  /** Accessible name of the menu, when its heading does not name it through `aria-labelledby`. */
  @Input()
  set label(value: UndNavMenuElement['label']) {
    this.#el.label = value;
  }
  get label(): UndNavMenuElement['label'] {
    return this.#el.label;
  }

  /** A short heading shown above the items. It also names the menu when `label` is not set. Use the `heading` slot for rich content. */
  @Input()
  set heading(value: UndNavMenuElement['heading']) {
    this.#el.heading = value;
  }
  get heading(): UndNavMenuElement['heading'] {
    return this.#el.heading;
  }

  /** An item was chosen or Escape was pressed. */
  @Output() readonly undClose = new EventEmitter<CustomEvent<{ reason: 'select' | 'escape' }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-close', (event) =>
      zone.run(() => this.undClose.emit(event as CustomEvent<{ reason: 'select' | 'escape' }>)),
    );
  }
}
