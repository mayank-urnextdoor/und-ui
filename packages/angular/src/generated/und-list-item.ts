// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/list-item.js';
import type { UndListItem as UndListItemElement } from '@und-ui/core';

/** An entry of an und-list. */
@Component({
  selector: 'und-list-item',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndListItem {
  readonly #el: UndListItemElement = inject<ElementRef<UndListItemElement>>(ElementRef).nativeElement;

  /** Makes the row a link to this URL (checked against the safe URL schemes). */
  @Input()
  set href(value: UndListItemElement['href']) {
    this.#el.href = value;
  }
  get href(): UndListItemElement['href'] {
    return this.#el.href;
  }

  /** Where to open the link (`_blank` adds `rel="noopener noreferrer"`). */
  @Input()
  set target(value: UndListItemElement['target']) {
    this.#el.target = value;
  }
  get target(): UndListItemElement['target'] {
    return this.#el.target;
  }

  /** Link relationship. */
  @Input()
  set rel(value: UndListItemElement['rel']) {
    this.#el.rel = value;
  }
  get rel(): UndListItemElement['rel'] {
    return this.#el.rel;
  }

  /** Makes the row a button (when it has no `href`); listen for `click`. */
  @Input({ transform: booleanAttribute })
  set interactive(value: boolean) {
    this.#el.interactive = value;
  }
  get interactive(): UndListItemElement['interactive'] {
    return this.#el.interactive;
  }

  /** Highlights the row as the current or chosen one. */
  @Input({ transform: booleanAttribute })
  set selected(value: boolean) {
    this.#el.selected = value;
  }
  get selected(): UndListItemElement['selected'] {
    return this.#el.selected;
  }

  /** Dims the row and turns its link or button off. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndListItemElement['disabled'] {
    return this.#el.disabled;
  }

  @Input()
  set context(value: UndListItemElement['context']) {
    this.#el.context = value;
  }
  get context(): UndListItemElement['context'] {
    return this.#el.context;
  }
}
