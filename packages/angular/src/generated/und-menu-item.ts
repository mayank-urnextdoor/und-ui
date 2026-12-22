// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/menu-item.js';
import type { UndMenuItem as UndMenuItemElement } from '@und-ui/core';

/** An item in a menu. */
@Component({
  selector: 'und-menu-item',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndMenuItem {
  readonly #el: UndMenuItemElement = inject<ElementRef<UndMenuItemElement>>(ElementRef).nativeElement;

  /** `normal` runs a command; `checkbox` toggles; `radio` picks one of the items that share a `name` (or an `und-menu-group`). */
  @Input()
  set type(value: UndMenuItemElement['type']) {
    this.#el.type = value;
  }
  get type(): UndMenuItemElement['type'] {
    return this.#el.type;
  }

  /** Value reported by `und-select`. Defaults to the label text. */
  @Input()
  set value(value: UndMenuItemElement['value']) {
    this.#el.value = value;
  }
  get value(): UndMenuItemElement['value'] {
    return this.#el.value;
  }

  /** Checked state of checkbox and radio items. */
  @Input({ transform: booleanAttribute })
  set checked(value: boolean) {
    this.#el.checked = value;
  }
  get checked(): UndMenuItemElement['checked'] {
    return this.#el.checked;
  }

  /** Disables the item. Arrow keys skip it. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndMenuItemElement['disabled'] {
    return this.#el.disabled;
  }

  /** Radio group name (radio items only). */
  @Input()
  set name(value: UndMenuItemElement['name']) {
    this.#el.name = value;
  }
  get name(): UndMenuItemElement['name'] {
    return this.#el.name;
  }

  /** Keeps the menu open after a normal item is chosen. Checkbox and radio items always keep it open. */
  @Input({ transform: booleanAttribute })
  set keepOpen(value: boolean) {
    this.#el.keepOpen = value;
  }
  get keepOpen(): UndMenuItemElement['keepOpen'] {
    return this.#el.keepOpen;
  }

  /** Secondary text under the label (plain text), announced as the item's description. */
  @Input()
  set description(value: UndMenuItemElement['description']) {
    this.#el.description = value;
  }
  get description(): UndMenuItemElement['description'] {
    return this.#el.description;
  }

  /** `destructive` colours the label, description and icon as a dangerous action. The hover and focus fill stay neutral. */
  @Input()
  set variant(value: UndMenuItemElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndMenuItemElement['variant'] {
    return this.#el.variant;
  }
}
