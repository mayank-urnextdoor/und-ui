// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/hover-card.js';
import type { UndHoverCard as UndHoverCardElement } from '@und-ui/core';

/** A preview card shown on hover and keyboard focus. */
@Component({
  selector: 'und-hover-card',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndHoverCard {
  readonly #el: UndHoverCardElement = inject<ElementRef<UndHoverCardElement>>(ElementRef).nativeElement;

  /** Whether the card is visible. Set it to show or hide the card from code. */
  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    this.#el.open = value;
  }
  get open(): UndHoverCardElement['open'] {
    return this.#el.open;
  }

  /** Id of the trigger element, in the same tree. Defaults to the previous sibling element. */
  @Input()
  set htmlFor(value: UndHoverCardElement['htmlFor']) {
    this.#el.htmlFor = value;
  }
  get htmlFor(): UndHoverCardElement['htmlFor'] {
    return this.#el.htmlFor;
  }

  /** Preferred side; flips when there is not enough room. */
  @Input()
  set placement(value: UndHoverCardElement['placement']) {
    this.#el.placement = value;
  }
  get placement(): UndHoverCardElement['placement'] {
    return this.#el.placement;
  }

  /** Gap between the trigger and the card, in pixels. */
  @Input()
  set offset(value: UndHoverCardElement['offset']) {
    this.#el.offset = value;
  }
  get offset(): UndHoverCardElement['offset'] {
    return this.#el.offset;
  }

  /** Hover delay before showing, in ms. Keyboard focus shows it after the same delay. */
  @Input()
  set openDelay(value: UndHoverCardElement['openDelay']) {
    this.#el.openDelay = value;
  }
  get openDelay(): UndHoverCardElement['openDelay'] {
    return this.#el.openDelay;
  }

  /** Delay before hiding after the pointer or focus leaves, in ms. */
  @Input()
  set closeDelay(value: UndHoverCardElement['closeDelay']) {
    this.#el.closeDelay = value;
  }
  get closeDelay(): UndHoverCardElement['closeDelay'] {
    return this.#el.closeDelay;
  }

  /** Stops the card from showing. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndHoverCardElement['disabled'] {
    return this.#el.disabled;
  }

  /** Accessible name of the card (for example "Asha Rao, profile preview"). */
  @Input()
  set label(value: UndHoverCardElement['label']) {
    this.#el.label = value;
  }
  get label(): UndHoverCardElement['label'] {
    return this.#el.label;
  }

  /** Dashed underline on a plain text trigger, hinting that it opens a card. `auto` (default) marks a trigger that holds only text and is not a link or control; `on` always marks it; `off` never does. A trigger that sets its own `text-decoration` is left alone. */
  @Input()
  set indication(value: UndHoverCardElement['indication']) {
    this.#el.indication = value;
  }
  get indication(): UndHoverCardElement['indication'] {
    return this.#el.indication;
  }

  /** The card was shown or hidden. */
  @Output() readonly undOpenChange = new EventEmitter<CustomEvent<{ open: boolean; reason: string }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-open-change', (event) =>
      zone.run(() => this.undOpenChange.emit(event as CustomEvent<{ open: boolean; reason: string }>)),
    );
  }
}
