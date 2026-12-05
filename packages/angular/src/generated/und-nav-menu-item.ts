// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/nav-menu-item.js';
import type { UndNavMenuItem as UndNavMenuItemElement } from '@und-ui/core';

/** An item of a navigation menu. */
@Component({
  selector: 'und-nav-menu-item',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndNavMenuItem {
  readonly #el: UndNavMenuItemElement = inject<ElementRef<UndNavMenuItemElement>>(ElementRef).nativeElement;

  /** Follows this address when chosen. Only http(s), mailto, tel and relative URLs are followed. */
  @Input()
  set href(value: UndNavMenuItemElement['href']) {
    this.#el.href = value;
  }
  get href(): UndNavMenuItemElement['href'] {
    return this.#el.href;
  }

  /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
  @Input()
  set target(value: UndNavMenuItemElement['target']) {
    this.#el.target = value;
  }
  get target(): UndNavMenuItemElement['target'] {
    return this.#el.target;
  }

  /** Link relationship. */
  @Input()
  set rel(value: UndNavMenuItemElement['rel']) {
    this.#el.rel = value;
  }
  get rel(): UndNavMenuItemElement['rel'] {
    return this.#el.rel;
  }

  /** Disables the item. It takes focus but cannot be chosen. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndNavMenuItemElement['disabled'] {
    return this.#el.disabled;
  }
}
