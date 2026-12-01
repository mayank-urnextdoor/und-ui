// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/card.js';
import type { UndCard as UndCardElement } from '@und-ui/core';

/** Groups related content and actions on a surface. */
@Component({
  selector: 'und-card',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCard {
  readonly #el: UndCardElement = inject<ElementRef<UndCardElement>>(ElementRef).nativeElement;

  /** Surface style. */
  @Input()
  set variant(value: UndCardElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndCardElement['variant'] {
    return this.#el.variant;
  }

  /** Level of the heading (1 to 6), so the card fits the page outline. */
  @Input()
  set headingLevel(value: UndCardElement['headingLevel']) {
    this.#el.headingLevel = value;
  }
  get headingLevel(): UndCardElement['headingLevel'] {
    return this.#el.headingLevel;
  }

  /** Makes the card interactive: the heading becomes a link whose hit area covers the card. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
  @Input()
  set href(value: UndCardElement['href']) {
    this.#el.href = value;
  }
  get href(): UndCardElement['href'] {
    return this.#el.href;
  }

  /** Link target (with `href`). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
  @Input()
  set target(value: UndCardElement['target']) {
    this.#el.target = value;
  }
  get target(): UndCardElement['target'] {
    return this.#el.target;
  }

  /** Link relationship (with `href`). */
  @Input()
  set rel(value: UndCardElement['rel']) {
    this.#el.rel = value;
  }
  get rel(): UndCardElement['rel'] {
    return this.#el.rel;
  }
}
