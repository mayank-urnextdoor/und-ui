// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/resize-handle.js';
import type { UndResizeHandle as UndResizeHandleElement } from '@und-ui/core';

/** A keyboard and pointer splitter that resizes the adjacent pane. */
@Component({
  selector: 'und-resize-handle',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndResizeHandle {
  readonly #el: UndResizeHandleElement = inject<ElementRef<UndResizeHandleElement>>(ElementRef).nativeElement;

  /** `vertical` (default): a vertical bar that resizes width. `horizontal`: a horizontal bar that resizes height. */
  @Input()
  set orientation(value: UndResizeHandleElement['orientation']) {
    this.#el.orientation = value;
  }
  get orientation(): UndResizeHandleElement['orientation'] {
    return this.#el.orientation;
  }

  /** Size of the resized element as a percentage of its container. Unset: measured from the layout. */
  @Input()
  set value(value: UndResizeHandleElement['value']) {
    this.#el.value = value;
  }
  get value(): UndResizeHandleElement['value'] {
    return this.#el.value;
  }

  /** Smallest size, in percent. */
  @Input()
  set min(value: UndResizeHandleElement['min']) {
    this.#el.min = value;
  }
  get min(): UndResizeHandleElement['min'] {
    return this.#el.min;
  }

  /** Largest size, in percent. */
  @Input()
  set max(value: UndResizeHandleElement['max']) {
    this.#el.max = value;
  }
  get max(): UndResizeHandleElement['max'] {
    return this.#el.max;
  }

  /** Percent moved by one arrow key press. */
  @Input()
  set step(value: UndResizeHandleElement['step']) {
    this.#el.step = value;
  }
  get step(): UndResizeHandleElement['step'] {
    return this.#el.step;
  }

  /** Lets Enter collapse the element to nothing and restore it. */
  @Input({ transform: booleanAttribute })
  set collapsible(value: boolean) {
    this.#el.collapsible = value;
  }
  get collapsible(): UndResizeHandleElement['collapsible'] {
    return this.#el.collapsible;
  }

  /** The element is collapsed (size zero). */
  @Input({ transform: booleanAttribute })
  set collapsed(value: boolean) {
    this.#el.collapsed = value;
  }
  get collapsed(): UndResizeHandleElement['collapsed'] {
    return this.#el.collapsed;
  }

  /** Id of the element to resize. Default: the previous sibling (the next one with `reverse`; with `for`, add `reverse` when the named element comes after the handle). */
  @Input()
  set for(value: UndResizeHandleElement['for']) {
    this.#el.for = value;
  }
  get for(): UndResizeHandleElement['for'] {
    return this.#el.for;
  }

  /** The element to resize sits after the handle (an end panel), so dragging toward it shrinks it. */
  @Input({ transform: booleanAttribute })
  set reverse(value: boolean) {
    this.#el.reverse = value;
  }
  get reverse(): UndResizeHandleElement['reverse'] {
    return this.#el.reverse;
  }

  /** Shows the grab pill only on hover, keyboard focus and drag instead of at rest. */
  @Input({ transform: booleanAttribute })
  set hoverPill(value: boolean) {
    this.#el.hoverPill = value;
  }
  get hoverPill(): UndResizeHandleElement['hoverPill'] {
    return this.#el.hoverPill;
  }

  /** Accessible name (English default; override per locale). An `aria-label` or `aria-labelledby` attribute wins. */
  @Input()
  set label(value: UndResizeHandleElement['label']) {
    this.#el.label = value;
  }
  get label(): UndResizeHandleElement['label'] {
    return this.#el.label;
  }

  /** The user changed the size, by keys or by dragging. */
  @Output() readonly undResize = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-resize', (event) =>
      zone.run(() => this.undResize.emit(event as CustomEvent<unknown>)),
    );
  }
}
