// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/indicator.js';
import type { UndIndicator as UndIndicatorElement } from '@und-ui/core';

/** A decorative checkbox, radio or check mark for custom controls. */
@Component({
  selector: 'und-indicator',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndIndicator {
  readonly #el: UndIndicatorElement = inject<ElementRef<UndIndicatorElement>>(ElementRef).nativeElement;

  /** The picture: `checkbox` (a box with a check or a bar), `radio` (a circle with a dot) or `check` (a bare check mark, drawn only when checked). */
  @Input()
  set type(value: UndIndicatorElement['type']) {
    this.#el.type = value;
  }
  get type(): UndIndicatorElement['type'] {
    return this.#el.type;
  }

  /** The state to draw. `indeterminate` is a checkbox-only state; the other types treat it as checked. */
  @Input()
  set state(value: UndIndicatorElement['state']) {
    this.#el.state = value;
  }
  get state(): UndIndicatorElement['state'] {
    return this.#el.state;
  }

  /** Size: `sm` (20px) or `md` (24px). */
  @Input()
  set size(value: UndIndicatorElement['size']) {
    this.#el.size = value;
  }
  get size(): UndIndicatorElement['size'] {
    return this.#el.size;
  }

  /** Draws the disabled look. Purely visual: the owning control keeps the real disabled semantics. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndIndicatorElement['disabled'] {
    return this.#el.disabled;
  }
}
