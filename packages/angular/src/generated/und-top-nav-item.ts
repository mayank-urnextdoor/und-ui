// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/top-nav-item.js';
import type { UndTopNavItem as UndTopNavItemElement } from '@und-ui/core';

/** A top-level navigation link. */
@Component({
  selector: 'und-top-nav-item',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTopNavItem {
  readonly #el: UndTopNavItemElement = inject<ElementRef<UndTopNavItemElement>>(ElementRef).nativeElement;

  /** Link target. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`); anything else renders without `href`. */
  @Input()
  set href(value: UndTopNavItemElement['href']) {
    this.#el.href = value;
  }
  get href(): UndTopNavItemElement['href'] {
    return this.#el.href;
  }

  /** Marks this item as the current page. */
  @Input({ transform: booleanAttribute })
  set current(value: boolean) {
    this.#el.current = value;
  }
  get current(): UndTopNavItemElement['current'] {
    return this.#el.current;
  }
}
