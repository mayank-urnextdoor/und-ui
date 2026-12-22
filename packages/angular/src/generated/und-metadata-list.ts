// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/metadata-list.js';
import type { UndMetadataList as UndMetadataListElement } from '@und-ui/core';

/** Label and value pairs as a description list. */
@Component({
  selector: 'und-metadata-list',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndMetadataList {
  readonly #el: UndMetadataListElement = inject<ElementRef<UndMetadataListElement>>(ElementRef).nativeElement;

  /** Label placement: `stacked` puts the label above the value, `inline` puts it beside the value and `horizontal` flows stacked pairs in a wrapping row. */
  @Input()
  set layout(value: UndMetadataListElement['layout']) {
    this.#el.layout = value;
  }
  get layout(): UndMetadataListElement['layout'] {
    return this.#el.layout;
  }

  /** Draws a rule between rows. */
  @Input({ transform: booleanAttribute })
  set divided(value: boolean) {
    this.#el.divided = value;
  }
  get divided(): UndMetadataListElement['divided'] {
    return this.#el.divided;
  }

  /** `multi` fills the width with columns at least `--und-metadata-list-column-min` wide. */
  @Input()
  set columns(value: UndMetadataListElement['columns']) {
    this.#el.columns = value;
  }
  get columns(): UndMetadataListElement['columns'] {
    return this.#el.columns;
  }

  /** Shows only this many rows, plus a button to reveal the rest. 0 shows all. */
  @Input()
  set maxItems(value: UndMetadataListElement['maxItems']) {
    this.#el.maxItems = value;
  }
  get maxItems(): UndMetadataListElement['maxItems'] {
    return this.#el.maxItems;
  }

  /** Text of the button that reveals the hidden rows (localise it). */
  @Input()
  set showMoreLabel(value: UndMetadataListElement['showMoreLabel']) {
    this.#el.showMoreLabel = value;
  }
  get showMoreLabel(): UndMetadataListElement['showMoreLabel'] {
    return this.#el.showMoreLabel;
  }

  /** Text of the button that hides the extra rows again (localise it). */
  @Input()
  set showLessLabel(value: UndMetadataListElement['showLessLabel']) {
    this.#el.showLessLabel = value;
  }
  get showLessLabel(): UndMetadataListElement['showLessLabel'] {
    return this.#el.showLessLabel;
  }

  /** A title above the list (Astryx `title`); it also names the list. */
  @Input()
  set heading(value: UndMetadataListElement['heading']) {
    this.#el.heading = value;
  }
  get heading(): UndMetadataListElement['heading'] {
    return this.#el.heading;
  }
}
