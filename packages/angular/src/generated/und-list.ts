// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/list.js';
import type { UndList as UndListElement } from '@und-ui/core';

/** An ordered, unordered or plain list. */
@Component({
  selector: 'und-list',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndList {
  readonly #el: UndListElement = inject<ElementRef<UndListElement>>(ElementRef).nativeElement;

  /** Marker kind: bullets, numbers or none. */
  @Input()
  set type(value: UndListElement['type']) {
    this.#el.type = value;
  }
  get type(): UndListElement['type'] {
    return this.#el.type;
  }

  /** Number of the first item when `type` is `ordered`. */
  @Input()
  set start(value: UndListElement['start']) {
    this.#el.start = value;
  }
  get start(): UndListElement['start'] {
    return this.#el.start;
  }
}
