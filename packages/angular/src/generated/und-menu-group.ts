// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/menu-group.js';
import type { UndMenuGroup as UndMenuGroupElement } from '@und-ui/core';

/** A labelled group of menu items. */
@Component({
  selector: 'und-menu-group',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndMenuGroup {
  readonly #el: UndMenuGroupElement = inject<ElementRef<UndMenuGroupElement>>(ElementRef).nativeElement;

  /** The group label, shown above the items and used as the group's name. */
  @Input()
  set label(value: UndMenuGroupElement['label']) {
    this.#el.label = value;
  }
  get label(): UndMenuGroupElement['label'] {
    return this.#el.label;
  }
}
