// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/side-nav-heading.js';
import type { UndSideNavHeading as UndSideNavHeadingElement } from '@und-ui/core';

/** A group heading. */
@Component({
  selector: 'und-side-nav-heading',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSideNavHeading {
  readonly #el: UndSideNavHeadingElement = inject<ElementRef<UndSideNavHeadingElement>>(ElementRef).nativeElement;

  /** Smaller text under a `title` heading (an account name, a plan). */
  @Input()
  set subheading(value: UndSideNavHeadingElement['subheading']) {
    this.#el.subheading = value;
  }
  get subheading(): UndSideNavHeadingElement['subheading'] {
    return this.#el.subheading;
  }

  /** Accessible name of the chevron button that opens the `menu` slot. */
  @Input()
  set menuLabel(value: UndSideNavHeadingElement['menuLabel']) {
    this.#el.menuLabel = value;
  }
  get menuLabel(): UndSideNavHeadingElement['menuLabel'] {
    return this.#el.menuLabel;
  }

  /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
  @Input({ transform: booleanAttribute })
  set rail(value: boolean) {
    this.#el.rail = value;
  }
  get rail(): UndSideNavHeadingElement['rail'] {
    return this.#el.rail;
  }

  /** `group` (default) is a small group label; `title` is the app heading. */
  @Input()
  set variant(value: UndSideNavHeadingElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndSideNavHeadingElement['variant'] {
    return this.#el.variant;
  }
}
