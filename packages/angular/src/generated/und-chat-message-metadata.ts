// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/chat-message-metadata.js';
import type { UndChatMessageMetadata as UndChatMessageMetadataElement } from '@und-ui/core';

/** Timestamp, footer and delivery status under a chat bubble. */
@Component({
  selector: 'und-chat-message-metadata',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChatMessageMetadata {
  readonly #el: UndChatMessageMetadataElement = inject<ElementRef<UndChatMessageMetadataElement>>(ElementRef).nativeElement;

  /** Plain-text time (use the `timestamp` slot for `und-timestamp`). */
  @Input()
  set timestamp(value: UndChatMessageMetadataElement['timestamp']) {
    this.#el.timestamp = value;
  }
  get timestamp(): UndChatMessageMetadataElement['timestamp'] {
    return this.#el.timestamp;
  }

  /** Delivery state, shown with an icon. */
  @Input()
  set status(value: UndChatMessageMetadataElement['status']) {
    this.#el.status = value;
  }
  get status(): UndChatMessageMetadataElement['status'] {
    return this.#el.status;
  }

  /** Overrides for the built-in English strings. */
  @Input()
  set strings(value: UndChatMessageMetadataElement['strings']) {
    this.#el.strings = value;
  }
  get strings(): UndChatMessageMetadataElement['strings'] {
    return this.#el.strings;
  }

  /** The sender, read from the enclosing `und-chat-message`. */
  @Input()
  set sender(value: UndChatMessageMetadataElement['sender']) {
    this.#el.sender = value;
  }
  get sender(): UndChatMessageMetadataElement['sender'] {
    return this.#el.sender;
  }
}
