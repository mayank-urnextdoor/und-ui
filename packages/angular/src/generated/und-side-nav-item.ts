// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/side-nav-item.js';
import type { UndSideNavItem as UndSideNavItemElement } from '@und-ui/core';

/** A navigation link. */
@Component({
  selector: 'und-side-nav-item',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSideNavItem {
  readonly #el: UndSideNavItemElement = inject<ElementRef<UndSideNavItemElement>>(ElementRef).nativeElement;

  /** Link target. Without it the item renders as a button. */
  @Input()
  set href(value: UndSideNavItemElement['href']) {
    this.#el.href = value;
  }
  get href(): UndSideNavItemElement['href'] {
    return this.#el.href;
  }

  /** Marks the item as the current page (`aria-current="page"`). */
  @Input({ transform: booleanAttribute })
  set current(value: boolean) {
    this.#el.current = value;
  }
  get current(): UndSideNavItemElement['current'] {
    return this.#el.current;
  }

  /** Disables the item. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndSideNavItemElement['disabled'] {
    return this.#el.disabled;
  }

  /** Accessible name when it differs from the text content (icon-only items). */
  @Input()
  set label(value: UndSideNavItemElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSideNavItemElement['label'] {
    return this.#el.label;
  }

  /** Where to open the link (`_blank` adds `rel="noopener noreferrer"`). */
  @Input()
  set target(value: UndSideNavItemElement['target']) {
    this.#el.target = value;
  }
  get target(): UndSideNavItemElement['target'] {
    return this.#el.target;
  }

  /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
  @Input({ transform: booleanAttribute })
  set rail(value: boolean) {
    this.#el.rail = value;
  }
  get rail(): UndSideNavItemElement['rail'] {
    return this.#el.rail;
  }
}
