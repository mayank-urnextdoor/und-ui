// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/nav-item.js';
import type { UndNavItem as UndNavItemElement } from '@und-ui/core';

/** A navigation link or button row with a current-page state. */
@Component({
  selector: 'und-nav-item',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndNavItem {
  readonly #el: UndNavItemElement = inject<ElementRef<UndNavItemElement>>(ElementRef).nativeElement;

  /** Size: `sm`, `md` or `lg` (minimum height 32, 40 or 48px). */
  @Input()
  set size(value: UndNavItemElement['size']) {
    this.#el.size = value;
  }
  get size(): UndNavItemElement['size'] {
    return this.#el.size;
  }

  /** Marks the current page (`aria-current="page"`). */
  @Input({ transform: booleanAttribute })
  set current(value: boolean) {
    this.#el.current = value;
  }
  get current(): UndNavItemElement['current'] {
    return this.#el.current;
  }

  /** Disables the item. A disabled link has no destination. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndNavItemElement['disabled'] {
    return this.#el.disabled;
  }

  /** Renders a native link. Only http(s), mailto, tel and relative URLs are linked. */
  @Input()
  set href(value: UndNavItemElement['href']) {
    this.#el.href = value;
  }
  get href(): UndNavItemElement['href'] {
    return this.#el.href;
  }

  /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
  @Input()
  set target(value: UndNavItemElement['target']) {
    this.#el.target = value;
  }
  get target(): UndNavItemElement['target'] {
    return this.#el.target;
  }

  /** Link relationship. */
  @Input()
  set rel(value: UndNavItemElement['rel']) {
    this.#el.rel = value;
  }
  get rel(): UndNavItemElement['rel'] {
    return this.#el.rel;
  }

  /** Accessible name for an icon-only item. */
  @Input()
  set label(value: UndNavItemElement['label']) {
    this.#el.label = value;
  }
  get label(): UndNavItemElement['label'] {
    return this.#el.label;
  }
}
