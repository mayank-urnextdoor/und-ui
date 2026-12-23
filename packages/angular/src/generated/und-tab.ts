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

  /** Makes the tab a menu button: `und-menu-item` children with `slot="menu"` become its options. The tab is selected while the tabs' `value` is one of the item values, and then shows that item's label. */
  @Input({ transform: booleanAttribute })
  set menu(value: boolean) {
    this.#el.menu = value;
  }
  get menu(): UndTabElement['menu'] {
    return this.#el.menu;
  }

  /** Label of a `menu` tab while none of its items is selected. */
  @Input()
  set label(value: UndTabElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTabElement['label'] {
    return this.#el.label;
  }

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

  @Input()
  set selectedLabel(value: UndTabElement['selectedLabel']) {
    this.#el.selectedLabel = value;
  }
  get selectedLabel(): UndTabElement['selectedLabel'] {
    return this.#el.selectedLabel;
  }

  @Input()
  set pattern(value: UndTabElement['pattern']) {
    this.#el.pattern = value;
  }
  get pattern(): UndTabElement['pattern'] {
    return this.#el.pattern;
  }

  @Input()
  set boldText(value: UndTabElement['boldText']) {
    this.#el.boldText = value;
  }
  get boldText(): UndTabElement['boldText'] {
    return this.#el.boldText;
  }
}
