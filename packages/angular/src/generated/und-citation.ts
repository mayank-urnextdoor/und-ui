// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/citation.js';
import type { UndCitation as UndCitationElement } from '@und-ui/core';

/** Numbered source reference that links out, with an optional preview. */
@Component({
  selector: 'und-citation',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCitation {
  readonly #el: UndCitationElement = inject<ElementRef<UndCitationElement>>(ElementRef).nativeElement;

  /** The citation number (1-based). */
  @Input()
  set index(value: UndCitationElement['index']) {
    this.#el.index = value;
  }
  get index(): UndCitationElement['index'] {
    return this.#el.index;
  }

  /** Link to the source. Only http, https, mailto, tel and relative URLs render as a link. */
  @Input()
  set href(value: UndCitationElement['href']) {
    this.#el.href = value;
  }
  get href(): UndCitationElement['href'] {
    return this.#el.href;
  }

  /** Link target (default `_blank`). */
  @Input()
  set target(value: UndCitationElement['target']) {
    this.#el.target = value;
  }
  get target(): UndCitationElement['target'] {
    return this.#el.target;
  }

  /** Accessible name of the link, with `{n}` for the number (default `Source {n}`). The source title is appended when set. */
  @Input()
  set label(value: UndCitationElement['label']) {
    this.#el.label = value;
  }
  get label(): UndCitationElement['label'] {
    return this.#el.label;
  }

  /** Title of the source, used in the accessible name. */
  @Input()
  set sourceTitle(value: UndCitationElement['sourceTitle']) {
    this.#el.sourceTitle = value;
  }
  get sourceTitle(): UndCitationElement['sourceTitle'] {
    return this.#el.sourceTitle;
  }

  /** `number` (default) shows a small numbered badge; `label` shows a pill with the source title (or the number) and an optional `src` icon. */
  @Input()
  set variant(value: UndCitationElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndCitationElement['variant'] {
    return this.#el.variant;
  }

  /** Image URL of a favicon or logo for the `label` variant. Only safe image URLs are used. */
  @Input()
  set src(value: UndCitationElement['src']) {
    this.#el.src = value;
  }
  get src(): UndCitationElement['src'] {
    return this.#el.src;
  }
}
