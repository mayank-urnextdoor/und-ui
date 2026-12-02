// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/overflow-list.js';
import type { UndOverflowList as UndOverflowListElement } from '@und-ui/core';

/** A row of items with a "+N more" panel for what does not fit. */
@Component({
  selector: 'und-overflow-list',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndOverflowList {
  readonly #el: UndOverflowListElement = inject<ElementRef<UndOverflowListElement>>(ElementRef).nativeElement;

  /** The word after the count on the button ("+3 more"). Localise it; the number is formatted for the page language. */
  @Input()
  set moreLabel(value: UndOverflowListElement['moreLabel']) {
    this.#el.moreLabel = value;
  }
  get moreLabel(): UndOverflowListElement['moreLabel'] {
    return this.#el.moreLabel;
  }

  /** Whether the panel of collapsed items is open. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndOverflowListElement['open'] {
    return this.#el.open;
  }

  /** Number of collapsed items. */
  @Input()
  set count(value: UndOverflowListElement['count']) {
    this.#el.count = value;
  }
  get count(): UndOverflowListElement['count'] {
    return this.#el.count;
  }

  /** The number of collapsed items changed. */
  @Output() readonly undOverflowChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-overflow-change', (event) =>
      zone.run(() => this.undOverflowChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
