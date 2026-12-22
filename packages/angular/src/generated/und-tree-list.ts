// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/tree-list.js';
import type { UndTreeList as UndTreeListElement } from '@und-ui/core';

/** A hierarchical list with expandable branches and selection. */
@Component({
  selector: 'und-tree-list',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTreeList {
  readonly #el: UndTreeListElement = inject<ElementRef<UndTreeListElement>>(ElementRef).nativeElement;

  /** `line-guides` (default) draws a hairline under each parent's chevron; `no-guides` leaves the nested items without one. */
  @Input()
  set variant(value: UndTreeListElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndTreeListElement['variant'] {
    return this.#el.variant;
  }

  /** Accessible name of the tree (localise it). */
  @Input()
  set label(value: UndTreeListElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTreeListElement['label'] {
    return this.#el.label;
  }

  /** `single` keeps one selected item, `multiple` allows many, `none` turns selection off (items are only expanded and activated). */
  @Input()
  set selection(value: UndTreeListElement['selection']) {
    this.#el.selection = value;
  }
  get selection(): UndTreeListElement['selection'] {
    return this.#el.selection;
  }

  /** Row height: `compact` (4 px row padding), `balanced` (8 px, default) or `spacious` (12 px). */
  @Input()
  set density(value: UndTreeListElement['density']) {
    this.#el.density = value;
  }
  get density(): UndTreeListElement['density'] {
    return this.#el.density;
  }

  /** The values of the selected items. Setting it selects the items with those values. */
  @Input()
  set value(value: UndTreeListElement['value']) {
    this.#el.value = value;
  }
  get value(): UndTreeListElement['value'] {
    return this.#el.value;
  }

  /** The user selected or deselected an item. */
  @Output() readonly undSelect = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-select', (event) =>
      zone.run(() => this.undSelect.emit(event as CustomEvent<unknown>)),
    );
  }
}
