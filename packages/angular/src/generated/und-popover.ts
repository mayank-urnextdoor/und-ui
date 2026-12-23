// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/popover.js';
import type { UndPopover as UndPopoverElement } from '@und-ui/core';

/** A floating panel anchored to a trigger. */
@Component({
  selector: 'und-popover',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndPopover {
  readonly #el: UndPopoverElement = inject<ElementRef<UndPopoverElement>>(ElementRef).nativeElement;

  /** Whether the popover is open. Mirrors the native popover state. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndPopoverElement['open'] {
    return this.#el.open;
  }

  /** Preferred side and alignment relative to the trigger. It flips when there is not enough room. A bare side (`bottom`) lines the popover up with the trigger's start edge, `-end` with its end edge and `-center` centres it; start and end follow the text direction. */
  @Input()
  set placement(value: UndPopoverElement['placement']) {
    this.#el.placement = value;
  }
  get placement(): UndPopoverElement['placement'] {
    return this.#el.placement;
  }

  /** Gap between the trigger and the popover, in pixels. */
  @Input()
  set offset(value: UndPopoverElement['offset']) {
    this.#el.offset = value;
  }
  get offset(): UndPopoverElement['offset'] {
    return this.#el.offset;
  }

  /** Id of the trigger in the same tree. The trigger becomes a native popover invoker (it toggles the popover and exposes `aria-expanded`). Without it, the first `[popovertarget]` or `[commandfor]` pointing at the popover is used. */
  @Input()
  set htmlFor(value: UndPopoverElement['htmlFor']) {
    this.#el.htmlFor = value;
  }
  get htmlFor(): UndPopoverElement['htmlFor'] {
    return this.#el.htmlFor;
  }

  /** `auto` (default): light dismiss (Escape, outside click) and one auto popover open at a time. `manual`: only explicit actions open and close it. */
  @Input()
  set mode(value: UndPopoverElement['mode']) {
    this.#el.mode = value;
  }
  get mode(): UndPopoverElement['mode'] {
    return this.#el.mode;
  }

  /** Accessible name of the popover (it is exposed as a non-modal dialog). */
  @Input()
  set label(value: UndPopoverElement['label']) {
    this.#el.label = value;
  }
  get label(): UndPopoverElement['label'] {
    return this.#el.label;
  }

  /** Inner padding as a spacing-scale step: `0`, `1`, `2`, `3` (default, 0.75rem), `4`, `5`, `6` or `8`. Use `0` for edge-to-edge content. */
  @Input()
  set padding(value: UndPopoverElement['padding']) {
    this.#el.padding = value;
  }
  get padding(): UndPopoverElement['padding'] {
    return this.#el.padding;
  }

  /** Fixed inline size: a CSS length (`18rem`) or a number of pixels. It is still capped to the viewport. Without it the popover fits its content. */
  @Input()
  set width(value: UndPopoverElement['width']) {
    this.#el.width = value;
  }
  get width(): UndPopoverElement['width'] {
    return this.#el.width;
  }

  /** The popover is about to open or close. Cancelable only when opening. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<{ open: boolean; reason: string }>>();
  /** The popover opened and its entry animation finished. */
  @Output() readonly undAfterOpen = new EventEmitter<CustomEvent<undefined>>();
  /** The popover closed and its exit animation finished. */
  @Output() readonly undAfterClose = new EventEmitter<CustomEvent<undefined>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-open-change', (event) =>
      zone.run(() => this.undOpenChange.emit(event as CustomEvent<{ open: boolean; reason: string }>)),
    );
    this.#el.addEventListener('und-after-open', (event) =>
      zone.run(() => this.undAfterOpen.emit(event as CustomEvent<undefined>)),
    );
    this.#el.addEventListener('und-after-close', (event) =>
      zone.run(() => this.undAfterClose.emit(event as CustomEvent<undefined>)),
    );
  }
}
