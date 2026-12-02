// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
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

  @Input()
  set context(value: UndListItemElement['context']) {
    this.#el.context = value;
  }
  get context(): UndListItemElement['context'] {
    return this.#el.context;
  }
}
