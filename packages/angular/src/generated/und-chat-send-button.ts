// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/chat-send-button.js';
import type { UndChatSendButton as UndChatSendButtonElement } from '@und-ui/core';

/** Round send / stop-generating button for a chat composer. */
@Component({
  selector: 'und-chat-send-button',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChatSendButton {
  readonly #el: UndChatSendButtonElement = inject<ElementRef<UndChatSendButtonElement>>(ElementRef).nativeElement;

  /** Shows the stop-generating button instead of send. */
  @Input({ transform: booleanAttribute })
  set stop(value: boolean) {
    this.#el.stop = value;
  }
  get stop(): UndChatSendButtonElement['stop'] {
    return this.#el.stop;
  }

  /** Disables the send button (the stop button stays usable). */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndChatSendButtonElement['disabled'] {
    return this.#el.disabled;
  }

  /** `md` (default, 32px) or `sm`. */
  @Input()
  set size(value: UndChatSendButtonElement['size']) {
    this.#el.size = value;
  }
  get size(): UndChatSendButtonElement['size'] {
    return this.#el.size;
  }

  /** Accessible name of the send button. */
  @Input()
  set sendLabel(value: UndChatSendButtonElement['sendLabel']) {
    this.#el.sendLabel = value;
  }
  get sendLabel(): UndChatSendButtonElement['sendLabel'] {
    return this.#el.sendLabel;
  }

  /** Accessible name of the stop button. */
  @Input()
  set stopLabel(value: UndChatSendButtonElement['stopLabel']) {
    this.#el.stopLabel = value;
  }
  get stopLabel(): UndChatSendButtonElement['stopLabel'] {
    return this.#el.stopLabel;
  }

  /** The send button was pressed. */
  @Output() readonly undSend = new EventEmitter<CustomEvent<unknown>>();
  /** The stop button was pressed. */
  @Output() readonly undStop = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-send', (event) =>
      zone.run(() => this.undSend.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-stop', (event) =>
      zone.run(() => this.undStop.emit(event as CustomEvent<unknown>)),
    );
  }
}
