// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/tab-panel.js';
import type { UndTabPanel as UndTabPanelElement } from '@und-ui/core';

/** The content of a tab. */
@Component({
  selector: 'und-tab-panel',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTabPanel {
  readonly #el: UndTabPanelElement = inject<ElementRef<UndTabPanelElement>>(ElementRef).nativeElement;

  /** Matches the `value` of the tab that controls this panel. Defaults to the panel's position. */
  @Input()
  set value(value: UndTabPanelElement['value']) {
    this.#el.value = value;
  }
  get value(): UndTabPanelElement['value'] {
    return this.#el.value;
  }
}
