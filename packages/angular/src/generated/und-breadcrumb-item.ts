// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/breadcrumb-item.js';
import type { UndBreadcrumbItem as UndBreadcrumbItemElement } from '@und-ui/core';

/** A breadcrumb step. */
@Component({
  selector: 'und-breadcrumb-item',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndBreadcrumbItem {
  readonly #el: UndBreadcrumbItemElement = inject<ElementRef<UndBreadcrumbItemElement>>(ElementRef).nativeElement;

  /** Turns the item into a menu button. Put `und-menu-item` children with `slot="menu"` inside the item; the label is the trigger. */
  @Input({ transform: booleanAttribute })
  set menu(value: boolean) {
    this.#el.menu = value;
  }
  get menu(): UndBreadcrumbItemElement['menu'] {
    return this.#el.menu;
  }

  /** Link target. Without it the item renders as plain text. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`). */
  @Input()
  set href(value: UndBreadcrumbItemElement['href']) {
    this.#el.href = value;
  }
  get href(): UndBreadcrumbItemElement['href'] {
    return this.#el.href;
  }

  /** Marks this item as the current page. By default the last item is current. */
  @Input({ transform: booleanAttribute })
  set current(value: boolean) {
    this.#el.current = value;
  }
  get current(): UndBreadcrumbItemElement['current'] {
    return this.#el.current;
  }
}
