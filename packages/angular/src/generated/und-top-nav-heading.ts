// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/top-nav-heading.js';
import type { UndTopNavHeading as UndTopNavHeadingElement } from '@und-ui/core';

/** A navigation bar heading with an optional logo. */
@Component({
  selector: 'und-top-nav-heading',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTopNavHeading {
  readonly #el: UndTopNavHeadingElement = inject<ElementRef<UndTopNavHeadingElement>>(ElementRef).nativeElement;

  /** Link target of the whole heading. */
  @Input()
  set href(value: UndTopNavHeadingElement['href']) {
    this.#el.href = value;
  }
  get href(): UndTopNavHeadingElement['href'] {
    return this.#el.href;
  }

  /** The heading text (or put text in the default slot). */
  @Input()
  set heading(value: UndTopNavHeadingElement['heading']) {
    this.#el.heading = value;
  }
  get heading(): UndTopNavHeadingElement['heading'] {
    return this.#el.heading;
  }
}
