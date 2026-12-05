// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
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

  /** Marker shape: `disc`, `circle` or `square` bullets for an unordered list; `decimal`, `lower-alpha` or `lower-roman` counters for an ordered one. Unset: `disc` and `decimal`. */
  @Input()
  set marker(value: UndListElement['marker']) {
    this.#el.marker = value;
  }
  get marker(): UndListElement['marker'] {
    return this.#el.marker;
  }

  /** Row height: `compact`, `balanced` (default) or `spacious`. */
  @Input()
  set density(value: UndListElement['density']) {
    this.#el.density = value;
  }
  get density(): UndListElement['density'] {
    return this.#el.density;
  }

  /** Where the row text sits: `padded` (default) inside the row padding, `flush` on the list's edge, `outset` on the edge with row fills reaching past it. */
  @Input()
  set edge(value: UndListElement['edge']) {
    this.#el.edge = value;
  }
  get edge(): UndListElement['edge'] {
    return this.#el.edge;
  }

  /** Draws a rule between rows. */
  @Input({ transform: booleanAttribute })
  set dividers(value: boolean) {
    this.#el.dividers = value;
  }
  get dividers(): UndListElement['dividers'] {
    return this.#el.dividers;
  }
}
