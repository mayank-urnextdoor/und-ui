// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/divider.js';
import type { UndDivider as UndDividerElement } from '@und-ui/core';

/** Separates content, optionally with a label. */
@Component({
  selector: 'und-divider',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndDivider {
  readonly #el: UndDividerElement = inject<ElementRef<UndDividerElement>>(ElementRef).nativeElement;

  /** Direction of the line. */
  @Input()
  set orientation(value: UndDividerElement['orientation']) {
    this.#el.orientation = value;
  }
  get orientation(): UndDividerElement['orientation'] {
    return this.#el.orientation;
  }

  /** Weight of the line: `subtle` (default) or `strong`. */
  @Input()
  set variant(value: UndDividerElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndDividerElement['variant'] {
    return this.#el.variant;
  }

  /** Reaches past the container padding to its edges (`--und-divider-bleed`). */
  @Input({ transform: booleanAttribute })
  set fullBleed(value: boolean) {
    this.#el.fullBleed = value;
  }
  get fullBleed(): UndDividerElement['fullBleed'] {
    return this.#el.fullBleed;
  }

  /** Purely visual: hides the divider from assistive technology. */
  @Input({ transform: booleanAttribute })
  set decorative(value: boolean) {
    this.#el.decorative = value;
  }
  get decorative(): UndDividerElement['decorative'] {
    return this.#el.decorative;
  }
}
