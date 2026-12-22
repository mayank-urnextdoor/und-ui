// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/chat-message-bubble.js';
import type { UndChatMessageBubble as UndChatMessageBubbleElement } from '@und-ui/core';

/** A chat bubble with an optional name and metadata row. */
@Component({
  selector: 'und-chat-message-bubble',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChatMessageBubble {
  readonly #el: UndChatMessageBubbleElement = inject<ElementRef<UndChatMessageBubbleElement>>(ElementRef).nativeElement;

  /** `filled` (default) or `ghost` (no fill, same alignment padding). */
  @Input()
  set variant(value: UndChatMessageBubbleElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndChatMessageBubbleElement['variant'] {
    return this.#el.variant;
  }

  /** Text of the name row above the bubble (use the `name` slot for rich content). */
  @Input()
  set name(value: UndChatMessageBubbleElement['name']) {
    this.#el.name = value;
  }
  get name(): UndChatMessageBubbleElement['name'] {
    return this.#el.name;
  }

  /** Position in a run of bubbles from one sender. */
  @Input()
  set group(value: UndChatMessageBubbleElement['group']) {
    this.#el.group = value;
  }
  get group(): UndChatMessageBubbleElement['group'] {
    return this.#el.group;
  }

  /** A fixed bubble width (any CSS length, for example `100%`); lifts the width cap. */
  @Input()
  set width(value: UndChatMessageBubbleElement['width']) {
    this.#el.width = value;
  }
  get width(): UndChatMessageBubbleElement['width'] {
    return this.#el.width;
  }

  /** The sender, read from the enclosing `und-chat-message`. */
  @Input()
  set sender(value: UndChatMessageBubbleElement['sender']) {
    this.#el.sender = value;
  }
  get sender(): UndChatMessageBubbleElement['sender'] {
    return this.#el.sender;
  }
}
