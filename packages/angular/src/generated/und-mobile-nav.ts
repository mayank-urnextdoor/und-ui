// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/mobile-nav.js';
import type { UndMobileNav as UndMobileNavElement } from '@und-ui/core';

/** A menu button with an off-canvas navigation panel. */
@Component({
  selector: 'und-mobile-nav',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndMobileNav {
  readonly #el: UndMobileNavElement = inject<ElementRef<UndMobileNavElement>>(ElementRef).nativeElement;

  /** Whether the panel is open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndMobileNavElement['open'] {
    return this.#el.open;
  }

  /** The panel title. */
  @Input()
  set label(value: UndMobileNavElement['label']) {
    this.#el.label = value;
  }
  get label(): UndMobileNavElement['label'] {
    return this.#el.label;
  }

  /** Accessible name of the toggle button (localise it). */
  @Input()
  set toggleLabel(value: UndMobileNavElement['toggleLabel']) {
    this.#el.toggleLabel = value;
  }
  get toggleLabel(): UndMobileNavElement['toggleLabel'] {
    return this.#el.toggleLabel;
  }

  /** Accessible name of the panel's close button. */
  @Input()
  set closeLabel(value: UndMobileNavElement['closeLabel']) {
    this.#el.closeLabel = value;
  }
  get closeLabel(): UndMobileNavElement['closeLabel'] {
    return this.#el.closeLabel;
  }

  /** The edge the panel slides from; follows the text direction. Defaults to `end` (the side of the toggle in a top bar, as Astryx). */
  @Input()
  set placement(value: UndMobileNavElement['placement']) {
    this.#el.placement = value;
  }
  get placement(): UndMobileNavElement['placement'] {
    return this.#el.placement;
  }

  /** The panel opened or closed. The toggle and navigation fire it from this element (cancelable); Escape and the close button fire it from the inner drawer. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-open-change', (event) =>
      zone.run(() => this.undOpenChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
