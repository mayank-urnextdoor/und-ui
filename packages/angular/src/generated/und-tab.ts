// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/tab.js';
import type { UndTab as UndTabElement } from '@und-ui/core';

/** A tab in a tab list. */
@Component({
  selector: 'und-tab',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTab {
  readonly #el: UndTabElement = inject<ElementRef<UndTabElement>>(ElementRef).nativeElement;

  /** Identifies the tab and its panel (the `und-tab-panel` with the same value). Defaults to the tab's position. */
  @Input()
  set value(value: UndTabElement['value']) {
    this.#el.value = value;
  }
  get value(): UndTabElement['value'] {
    return this.#el.value;
  }

  /** Disables the tab. Arrow keys skip it and it cannot be selected. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndTabElement['disabled'] {
    return this.#el.disabled;
  }

  /** Whether the tab is selected. Managed by `und-tabs`; set `value` on the parent instead. */
  @Input({ transform: booleanAttribute })
  set selected(value: boolean) {
    this.#el.selected = value;
  }
  get selected(): UndTabElement['selected'] {
    return this.#el.selected;
  }
}
