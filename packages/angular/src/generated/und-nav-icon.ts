// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/nav-icon.js';
import type { UndNavIcon as UndNavIconElement } from '@und-ui/core';

/** A round accent-colored container for a navigation logo icon. */
@Component({
  selector: 'und-nav-icon',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndNavIcon {
  readonly #el: UndNavIconElement = inject<ElementRef<UndNavIconElement>>(ElementRef).nativeElement;

  /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
  @Input()
  set label(value: UndNavIconElement['label']) {
    this.#el.label = value;
  }
  get label(): UndNavIconElement['label'] {
    return this.#el.label;
  }
}
