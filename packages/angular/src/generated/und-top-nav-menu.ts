// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/top-nav-menu.js';
import type { UndTopNavMenu as UndTopNavMenuElement } from '@und-ui/core';

/** A navigation item that reveals a panel of links. */
@Component({
  selector: 'und-top-nav-menu',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTopNavMenu {
  readonly #el: UndTopNavMenuElement = inject<ElementRef<UndTopNavMenuElement>>(ElementRef).nativeElement;

  /** Whether the panel is open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndTopNavMenuElement['open'] {
    return this.#el.open;
  }

  /** The button label. Use the `label` slot for rich content. */
  @Input()
  set label(value: UndTopNavMenuElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTopNavMenuElement['label'] {
    return this.#el.label;
  }

  /** `dropdown` is a small panel under the button; `mega` spans the bar with columns and an optional featured card. */
  @Input()
  set variant(value: UndTopNavMenuElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndTopNavMenuElement['variant'] {
    return this.#el.variant;
  }

  /** The panel opened or closed (user action). */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<{ open: boolean }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-open-change', (event) =>
      zone.run(() => this.undOpenChange.emit(event as CustomEvent<{ open: boolean }>)),
    );
  }
}
