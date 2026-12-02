// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/section.js';
import type { UndSection as UndSectionElement } from '@und-ui/core';

/** A page section that becomes a named region landmark when labelled. */
@Component({
  selector: 'und-section',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSection {
  readonly #el: UndSectionElement = inject<ElementRef<UndSectionElement>>(ElementRef).nativeElement;

  /** Accessible name of the region. Takes precedence over the heading text. */
  @Input()
  set label(value: UndSectionElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSectionElement['label'] {
    return this.#el.label;
  }

  /** Inner padding, a space token step (`0` to `32`). */
  @Input()
  set padding(value: UndSectionElement['padding']) {
    this.#el.padding = value;
  }
  get padding(): UndSectionElement['padding'] {
    return this.#el.padding;
  }

  /** Background: `default` (none) or `subtle`. */
  @Input()
  set tone(value: UndSectionElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndSectionElement['tone'] {
    return this.#el.tone;
  }
}
