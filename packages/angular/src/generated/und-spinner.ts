// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/spinner.js';
import type { UndSpinner as UndSpinnerElement } from '@und-ui/core';

/** Shows that something is loading. */
@Component({
  selector: 'und-spinner',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSpinner {
  readonly #el: UndSpinnerElement = inject<ElementRef<UndSpinnerElement>>(ElementRef).nativeElement;

  /** Size of the spinner. */
  @Input()
  set size(value: UndSpinnerElement['size']) {
    this.#el.size = value;
  }
  get size(): UndSpinnerElement['size'] {
    return this.#el.size;
  }

  /** Colour: `default` (accent), `subtle` (secondary text colour), `on-media` (white, for dark or photo backgrounds) or `inherit` (the current text colour, such as inside a button). */
  @Input()
  set shade(value: UndSpinnerElement['shade']) {
    this.#el.shade = value;
  }
  get shade(): UndSpinnerElement['shade'] {
    return this.#el.shade;
  }

  /** Accessible name. Localize it. */
  @Input()
  set label(value: UndSpinnerElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSpinnerElement['label'] {
    return this.#el.label;
  }

  /** Hides the spinner from assistive technology, for places that already expose the busy state (a loading button, an `aria-busy` region). */
  @Input({ transform: booleanAttribute })
  set decorative(value: boolean) {
    this.#el.decorative = value;
  }
  get decorative(): UndSpinnerElement['decorative'] {
    return this.#el.decorative;
  }

  /** Shows the `label` text under the ring. Rich content (a title and a hint) can be slotted instead; the `label` attribute stays the spoken name. */
  @Input({ transform: booleanAttribute })
  set showLabel(value: boolean) {
    this.#el.showLabel = value;
  }
  get showLabel(): UndSpinnerElement['showLabel'] {
    return this.#el.showLabel;
  }
}
