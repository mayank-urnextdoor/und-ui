// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/badge.js';
import type { UndBadge as UndBadgeElement } from '@und-ui/core';

/** Static status, count or category label. */
@Component({
  selector: 'und-badge',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndBadge {
  readonly #el: UndBadgeElement = inject<ElementRef<UndBadgeElement>>(ElementRef).nativeElement;

  /** Color intent. */
  @Input()
  set tone(value: UndBadgeElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndBadgeElement['tone'] {
    return this.#el.tone;
  }

  /** Visual style. Unset: status tones (`info`, `success`, `warning`, `danger`) are solid and every other badge is a soft tint (the Astryx look). */
  @Input()
  set variant(value: UndBadgeElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndBadgeElement['variant'] {
    return this.#el.variant;
  }

  /** Size of the badge. */
  @Input()
  set size(value: UndBadgeElement['size']) {
    this.#el.size = value;
  }
  get size(): UndBadgeElement['size'] {
    return this.#el.size;
  }

  /** Shows a status dot before the text (decorative; the text carries the meaning). */
  @Input({ transform: booleanAttribute })
  set dot(value: boolean) {
    this.#el.dot = value;
  }
  get dot(): UndBadgeElement['dot'] {
    return this.#el.dot;
  }

  /** Categorical colour (a tinted fill with dark text); overrides `tone`. */
  @Input()
  set color(value: UndBadgeElement['color']) {
    this.#el.color = value;
  }
  get color(): UndBadgeElement['color'] {
    return this.#el.color;
  }
}
