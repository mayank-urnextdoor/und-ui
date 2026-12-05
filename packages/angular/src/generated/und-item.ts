// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/item.js';
import type { UndItem as UndItemElement } from '@und-ui/core';

/** A row of marker, start content, label, description and end content. */
@Component({
  selector: 'und-item',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndItem {
  readonly #el: UndItemElement = inject<ElementRef<UndItemElement>>(ElementRef).nativeElement;

  /** Vertical alignment of the start and end slots: `center` on the whole text block, `start` on its top, `first-line` on the label's first line. */
  @Input()
  set align(value: UndItemElement['align']) {
    this.#el.align = value;
  }
  get align(): UndItemElement['align'] {
    return this.#el.align;
  }

  /** Block padding: `compact` (4px), `balanced` (8px) or `spacious` (12px, and 12px inline). */
  @Input()
  set density(value: UndItemElement['density']) {
    this.#el.density = value;
  }
  get density(): UndItemElement['density'] {
    return this.#el.density;
  }

  /** `stacked` puts the description under the label; `inline` keeps both on one line, with the description ellipsizing first. */
  @Input()
  set layout(value: UndItemElement['layout']) {
    this.#el.layout = value;
  }
  get layout(): UndItemElement['layout'] {
    return this.#el.layout;
  }

  /** Lines before the label truncates with an ellipsis. */
  @Input()
  set labelLines(value: UndItemElement['labelLines']) {
    this.#el.labelLines = value;
  }
  get labelLines(): UndItemElement['labelLines'] {
    return this.#el.labelLines;
  }

  /** Lines before the description truncates with an ellipsis. */
  @Input()
  set descriptionLines(value: UndItemElement['descriptionLines']) {
    this.#el.descriptionLines = value;
  }
  get descriptionLines(): UndItemElement['descriptionLines'] {
    return this.#el.descriptionLines;
  }

  /** Makes the whole row one button. Listen for `click` on the element. Ignored with `href`. */
  @Input({ transform: booleanAttribute })
  set interactive(value: boolean) {
    this.#el.interactive = value;
  }
  get interactive(): UndItemElement['interactive'] {
    return this.#el.interactive;
  }

  /** Makes the whole row one link. Only http(s), mailto, tel and relative URLs are linked. */
  @Input()
  set href(value: UndItemElement['href']) {
    this.#el.href = value;
  }
  get href(): UndItemElement['href'] {
    return this.#el.href;
  }

  /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
  @Input()
  set target(value: UndItemElement['target']) {
    this.#el.target = value;
  }
  get target(): UndItemElement['target'] {
    return this.#el.target;
  }

  /** Link relationship. */
  @Input()
  set rel(value: UndItemElement['rel']) {
    this.#el.rel = value;
  }
  get rel(): UndItemElement['rel'] {
    return this.#el.rel;
  }

  /** Draws the hover or keyboard-focus look (for a parent that drives highlight, such as a listbox). */
  @Input({ transform: booleanAttribute })
  set highlighted(value: boolean) {
    this.#el.highlighted = value;
  }
  get highlighted(): UndItemElement['highlighted'] {
    return this.#el.highlighted;
  }

  /** Draws the selected look and exposes the state to assistive technology. */
  @Input({ transform: booleanAttribute })
  set selected(value: boolean) {
    this.#el.selected = value;
  }
  get selected(): UndItemElement['selected'] {
    return this.#el.selected;
  }

  /** Disabled. An interactive row stays focusable but cannot activate. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndItemElement['disabled'] {
    return this.#el.disabled;
  }
}
