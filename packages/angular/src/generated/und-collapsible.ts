// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/collapsible.js';
import type { UndCollapsible as UndCollapsibleElement } from '@und-ui/core';

/** One show/hide section built on details and summary. */
@Component({
  selector: 'und-collapsible',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCollapsible {
  readonly #el: UndCollapsibleElement = inject<ElementRef<UndCollapsibleElement>>(ElementRef).nativeElement;

  /** Whether the content is shown. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndCollapsibleElement['open'] {
    return this.#el.open;
  }

  /** The section opened or closed. */
  @Output() readonly undToggle = new EventEmitter<CustomEvent<{ open: boolean }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-toggle', (event) =>
      zone.run(() => this.undToggle.emit(event as CustomEvent<{ open: boolean }>)),
    );
  }
}
