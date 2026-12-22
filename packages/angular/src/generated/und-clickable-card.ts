// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/clickable-card.js';
import type { UndClickableCard as UndClickableCardElement } from '@und-ui/core';

/** A whole-card link or button without nested interactive elements. */
@Component({
  selector: 'und-clickable-card',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndClickableCard {
  readonly #el: UndClickableCardElement = inject<ElementRef<UndClickableCardElement>>(ElementRef).nativeElement;

  /** Disables the card. A button is disabled natively; a link is not rendered. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndClickableCardElement['disabled'] {
    return this.#el.disabled;
  }

  /** Surface style. `default` (and its alias `outlined`) is a surface with a hairline border; `muted` (alias `filled`) is a tinted surface without a border; `transparent` has neither; `elevated` is `default` with a low shadow. */
  @Input()
  set variant(value: UndClickableCardElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndClickableCardElement['variant'] {
    return this.#el.variant;
  }

  /** Inner padding as a space step (`0`, `0.5`, `1` ... `10`), the same scale as `und-stack`. Unset keeps `--und-card-padding`. */
  @Input()
  set padding(value: UndClickableCardElement['padding']) {
    this.#el.padding = value;
  }
  get padding(): UndClickableCardElement['padding'] {
    return this.#el.padding;
  }

  /** Resting shadow depth (`none`, `low`, `med`, `high`). Overrides the shadow of `variant="elevated"`. */
  @Input()
  set elevation(value: UndClickableCardElement['elevation']) {
    this.#el.elevation = value;
  }
  get elevation(): UndClickableCardElement['elevation'] {
    return this.#el.elevation;
  }

  /** Level of the heading (1 to 6), so the card fits the page outline. */
  @Input()
  set headingLevel(value: UndClickableCardElement['headingLevel']) {
    this.#el.headingLevel = value;
  }
  get headingLevel(): UndClickableCardElement['headingLevel'] {
    return this.#el.headingLevel;
  }

  /** Makes the card interactive: the heading becomes a link whose hit area covers the card. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
  @Input()
  set href(value: UndClickableCardElement['href']) {
    this.#el.href = value;
  }
  get href(): UndClickableCardElement['href'] {
    return this.#el.href;
  }

  /** Link target (with `href`). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
  @Input()
  set target(value: UndClickableCardElement['target']) {
    this.#el.target = value;
  }
  get target(): UndClickableCardElement['target'] {
    return this.#el.target;
  }

  /** Link relationship (with `href`). */
  @Input()
  set rel(value: UndClickableCardElement['rel']) {
    this.#el.rel = value;
  }
  get rel(): UndClickableCardElement['rel'] {
    return this.#el.rel;
  }
}
