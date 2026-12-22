// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/chat-layout-scroll-button.js';
import type { UndChatLayoutScrollButton as UndChatLayoutScrollButtonElement } from '@und-ui/core';

/** Floating scroll-to-bottom button that widens with a label. */
@Component({
  selector: 'und-chat-layout-scroll-button',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChatLayoutScrollButton {
  readonly #el: UndChatLayoutScrollButtonElement = inject<ElementRef<UndChatLayoutScrollButtonElement>>(ElementRef).nativeElement;

  /** Shows the button (the reader scrolled away from the latest message). */
  @Input({ transform: booleanAttribute })
  set visible(value: boolean) {
    this.#el.visible = value;
  }
  get visible(): UndChatLayoutScrollButtonElement['visible'] {
    return this.#el.visible;
  }

  /** Visible text; widens the button (for example "New messages"). */
  @Input()
  set label(value: UndChatLayoutScrollButtonElement['label']) {
    this.#el.label = value;
  }
  get label(): UndChatLayoutScrollButtonElement['label'] {
    return this.#el.label;
  }

  /** Accessible name without a label. */
  @Input()
  set scrollLabel(value: UndChatLayoutScrollButtonElement['scrollLabel']) {
    this.#el.scrollLabel = value;
  }
  get scrollLabel(): UndChatLayoutScrollButtonElement['scrollLabel'] {
    return this.#el.scrollLabel;
  }

  /** The button was pressed. */
  @Output() readonly undScrollBottom = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-scroll-bottom', (event) =>
      zone.run(() => this.undScrollBottom.emit(event as CustomEvent<unknown>)),
    );
  }
}
