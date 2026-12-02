// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/top-nav.js';
import type { UndTopNav as UndTopNavElement } from '@und-ui/core';

/** A horizontal site navigation bar with dropdown and mega menus. */
@Component({
  selector: 'und-top-nav',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTopNav {
  readonly #el: UndTopNavElement = inject<ElementRef<UndTopNavElement>>(ElementRef).nativeElement;

  /** Accessible name of the navigation landmark (localise it). */
  @Input()
  set label(value: UndTopNavElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTopNavElement['label'] {
    return this.#el.label;
  }
}
