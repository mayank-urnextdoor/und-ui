// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/tooltip.js';
import type { UndTooltip as UndTooltipElement } from '@und-ui/core';

/** A text hint shown on hover and keyboard focus. */
@Component({
  selector: 'und-tooltip',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTooltip {
  readonly #el: UndTooltipElement = inject<ElementRef<UndTooltipElement>>(ElementRef).nativeElement;

  /** Whether the tooltip is visible. Set it to show or hide the tooltip from code. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndTooltipElement['open'] {
    return this.#el.open;
  }

  /** Id of the trigger element, in the same tree as the tooltip. Defaults to the previous sibling element. */
  @Input()
  set htmlFor(value: UndTooltipElement['htmlFor']) {
    this.#el.htmlFor = value;
  }
  get htmlFor(): UndTooltipElement['htmlFor'] {
    return this.#el.htmlFor;
  }

  /** Preferred side; flips when there is not enough room. */
  @Input()
  set placement(value: UndTooltipElement['placement']) {
    this.#el.placement = value;
  }
  get placement(): UndTooltipElement['placement'] {
    return this.#el.placement;
  }

  /** Gap between the trigger and the tooltip, in pixels. */
  @Input()
  set offset(value: UndTooltipElement['offset']) {
    this.#el.offset = value;
  }
  get offset(): UndTooltipElement['offset'] {
    return this.#el.offset;
  }

  /** Hover delay before showing, in ms. Keyboard focus shows it immediately. */
  @Input()
  set openDelay(value: UndTooltipElement['openDelay']) {
    this.#el.openDelay = value;
  }
  get openDelay(): UndTooltipElement['openDelay'] {
    return this.#el.openDelay;
  }

  /** Delay before hiding after the pointer leaves, in ms, so the pointer can reach the tooltip. */
  @Input()
  set closeDelay(value: UndTooltipElement['closeDelay']) {
    this.#el.closeDelay = value;
  }
  get closeDelay(): UndTooltipElement['closeDelay'] {
    return this.#el.closeDelay;
  }

  /** Stops the tooltip from showing. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndTooltipElement['disabled'] {
    return this.#el.disabled;
  }

  /** The tooltip was shown or hidden. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<{ open: boolean; reason: string }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-open-change', (event) =>
      zone.run(() => this.undOpenChange.emit(event as CustomEvent<{ open: boolean; reason: string }>)),
    );
  }
}
