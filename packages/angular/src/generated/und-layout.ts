// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/layout.js';
import type { UndLayout as UndLayoutElement } from '@und-ui/core';

/** Header, start, content, end and footer regions with scroll containment. */
@Component({
  selector: 'und-layout',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndLayout {
  readonly #el: UndLayoutElement = inject<ElementRef<UndLayoutElement>>(ElementRef).nativeElement;

  /** `fill` fits the container and scrolls the content inside; `auto` grows with the content and lets the page scroll. */
  @Input()
  set height(value: UndLayoutElement['height']) {
    this.#el.height = value;
  }
  get height(): UndLayoutElement['height'] {
    return this.#el.height;
  }

  /** Maximum width the header, content and footer children align to, as any CSS length (`60ch`, `960px`). */
  @Input()
  set contentWidth(value: UndLayoutElement['contentWidth']) {
    this.#el.contentWidth = value;
  }
  get contentWidth(): UndLayoutElement['contentWidth'] {
    return this.#el.contentWidth;
  }

  /** Inset of the regions, a space token step (`0` is full bleed). */
  @Input()
  set padding(value: UndLayoutElement['padding']) {
    this.#el.padding = value;
  }
  get padding(): UndLayoutElement['padding'] {
    return this.#el.padding;
  }

  /** Inset of the content region only (a space step). `0` lets children such as `und-section` run edge to edge while the header and footer keep `padding`. */
  @Input()
  set contentPadding(value: UndLayoutElement['contentPadding']) {
    this.#el.contentPadding = value;
  }
  get contentPadding(): UndLayoutElement['contentPadding'] {
    return this.#el.contentPadding;
  }

  /** Draws a divider between the header, the footer and the panels and the rest. */
  @Input({ transform: booleanAttribute })
  set dividers(value: boolean) {
    this.#el.dividers = value;
  }
  get dividers(): UndLayoutElement['dividers'] {
    return this.#el.dividers;
  }

  /** Names the start panel and exposes it as a region. */
  @Input()
  set startLabel(value: UndLayoutElement['startLabel']) {
    this.#el.startLabel = value;
  }
  get startLabel(): UndLayoutElement['startLabel'] {
    return this.#el.startLabel;
  }

  /** Names the end panel and exposes it as a region. */
  @Input()
  set endLabel(value: UndLayoutElement['endLabel']) {
    this.#el.endLabel = value;
  }
  get endLabel(): UndLayoutElement['endLabel'] {
    return this.#el.endLabel;
  }

  /** Adds a draggable, keyboard-operable handle that resizes the start panel. */
  @Input({ transform: booleanAttribute })
  set startResizable(value: boolean) {
    this.#el.startResizable = value;
  }
  get startResizable(): UndLayoutElement['startResizable'] {
    return this.#el.startResizable;
  }

  /** Adds a draggable, keyboard-operable handle that resizes the end panel. */
  @Input({ transform: booleanAttribute })
  set endResizable(value: boolean) {
    this.#el.endResizable = value;
  }
  get endResizable(): UndLayoutElement['endResizable'] {
    return this.#el.endResizable;
  }
}
