// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/top-nav-menu-item.js';
import type { UndTopNavMenuItem as UndTopNavMenuItemElement } from '@und-ui/core';

/** A titled link with icon and description for a navigation panel. */
@Component({
  selector: 'und-top-nav-menu-item',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTopNavMenuItem {
  readonly #el: UndTopNavMenuItemElement = inject<ElementRef<UndTopNavMenuItemElement>>(ElementRef).nativeElement;

  /** Link target. */
  @Input()
  set href(value: UndTopNavMenuItemElement['href']) {
    this.#el.href = value;
  }
  get href(): UndTopNavMenuItemElement['href'] {
    return this.#el.href;
  }

  /** The title (or put text in the default slot). */
  @Input()
  set label(value: UndTopNavMenuItemElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTopNavMenuItemElement['label'] {
    return this.#el.label;
  }

  /** One line under the title. */
  @Input()
  set description(value: UndTopNavMenuItemElement['description']) {
    this.#el.description = value;
  }
  get description(): UndTopNavMenuItemElement['description'] {
    return this.#el.description;
  }

  /** Marks the item as the current page. */
  @Input({ transform: booleanAttribute })
  set current(value: boolean) {
    this.#el.current = value;
  }
  get current(): UndTopNavMenuItemElement['current'] {
    return this.#el.current;
  }
}
