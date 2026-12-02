// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/tree-item.js';
import type { UndTreeItem as UndTreeItemElement } from '@und-ui/core';

/** A node in a tree list. */
@Component({
  selector: 'und-tree-item',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTreeItem {
  readonly #el: UndTreeItemElement = inject<ElementRef<UndTreeItemElement>>(ElementRef).nativeElement;

  /** Identifies the item in `und-select` events. Defaults to its label text. */
  @Input()
  set value(value: UndTreeItemElement['value']) {
    this.#el.value = value;
  }
  get value(): UndTreeItemElement['value'] {
    return this.#el.value;
  }

  /** Whether the branch is open. */
  @Input({ transform: booleanAttribute })
  set expanded(value: boolean) {
    this.#el.expanded = value;
  }
  get expanded(): UndTreeItemElement['expanded'] {
    return this.#el.expanded;
  }

  /** Whether the item is selected (see `selection` on the tree). */
  @Input({ transform: booleanAttribute })
  set selected(value: boolean) {
    this.#el.selected = value;
  }
  get selected(): UndTreeItemElement['selected'] {
    return this.#el.selected;
  }

  /** Disables the item: it is skipped by the arrow keys and cannot be selected. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndTreeItemElement['disabled'] {
    return this.#el.disabled;
  }

  /** The item has children that are not in the DOM yet. Opening it fires `und-load-children`. */
  @Input({ transform: booleanAttribute })
  set lazy(value: boolean) {
    this.#el.lazy = value;
  }
  get lazy(): UndTreeItemElement['lazy'] {
    return this.#el.lazy;
  }

  /** Children are loading: shows a spinner and sets `aria-busy`. Set by the element when it asks for children; clear it when they arrive or fail. */
  @Input({ transform: booleanAttribute })
  set loading(value: boolean) {
    this.#el.loading = value;
  }
  get loading(): UndTreeItemElement['loading'] {
    return this.#el.loading;
  }

  /** The user opened or closed the branch. */
  @Output() readonly undExpandChange = new EventEmitter<CustomEvent<unknown>>();
  /** A lazy branch was opened and needs its children. Add the child items, or set `loading` to `false` (and `lazy` to `false` when there are none). */
  @Output() readonly undLoadChildren = new EventEmitter<CustomEvent<{ value: string }>>();
  /** The user pressed Enter on the item. */
  @Output() readonly undActivate = new EventEmitter<CustomEvent<{ value: string }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-expand-change', (event) =>
      zone.run(() => this.undExpandChange.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-load-children', (event) =>
      zone.run(() => this.undLoadChildren.emit(event as CustomEvent<{ value: string }>)),
    );
    this.#el.addEventListener('und-activate', (event) =>
      zone.run(() => this.undActivate.emit(event as CustomEvent<{ value: string }>)),
    );
  }
}
