// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/chat-message.js';
import type { UndChatMessage as UndChatMessageElement } from '@und-ui/core';

/** A chat message bubble with author, time, status, tool calls and sources. */
@Component({
  selector: 'und-chat-message',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChatMessage {
  readonly #el: UndChatMessageElement = inject<ElementRef<UndChatMessageElement>>(ElementRef).nativeElement;

  /** Who the message is from. System messages are centred and muted. */
  @Input()
  set variant(value: UndChatMessageElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndChatMessageElement['variant'] {
    return this.#el.variant;
  }

  /** Alias of `variant` (the Astryx name): who the message is from. */
  @Input()
  set sender(value: UndChatMessageElement['sender']) {
    this.#el.sender = value;
  }
  get sender(): UndChatMessageElement['sender'] {
    return this.#el.sender;
  }

  /** Name shown above a composed message. */
  @Input()
  set name(value: UndChatMessageElement['name']) {
    this.#el.name = value;
  }
  get name(): UndChatMessageElement['name'] {
    return this.#el.name;
  }

  /** Spacing preset; inherits the list's when unset. */
  @Input()
  set density(value: UndChatMessageElement['density']) {
    this.#el.density = value;
  }
  get density(): UndChatMessageElement['density'] {
    return this.#el.density;
  }

  /** Display name of the author, shown in the metadata row after the time. */
  @Input()
  set author(value: UndChatMessageElement['author']) {
    this.#el.author = value;
  }
  get author(): UndChatMessageElement['author'] {
    return this.#el.author;
  }

  /** When the message was sent: an ISO 8601 string or epoch milliseconds. Formatted with `Intl.DateTimeFormat` in the page language. */
  @Input()
  set time(value: UndChatMessageElement['time']) {
    this.#el.time = value;
  }
  get time(): UndChatMessageElement['time'] {
    return this.#el.time;
  }

  /** Delivery state, shown with an icon next to the time. */
  @Input()
  set status(value: UndChatMessageElement['status']) {
    this.#el.status = value;
  }
  get status(): UndChatMessageElement['status'] {
    return this.#el.status;
  }

  /** Message text. Use `appendText()` to add streamed chunks. */
  @Input()
  set text(value: UndChatMessageElement['text']) {
    this.#el.text = value;
  }
  get text(): UndChatMessageElement['text'] {
    return this.#el.text;
  }

  /** `markdown` renders safe Markdown, `plain` keeps the text as typed; `auto` (default) is `plain` for user messages and `markdown` for the rest. */
  @Input()
  set format(value: UndChatMessageElement['format']) {
    this.#el.format = value;
  }
  get format(): UndChatMessageElement['format'] {
    return this.#el.format;
  }

  /** `filled` (default) draws the bubble; `ghost` keeps the padding without a background, for long answers that read better as page text. */
  @Input()
  set bubble(value: UndChatMessageElement['bubble']) {
    this.#el.bubble = value;
  }
  get bubble(): UndChatMessageElement['bubble'] {
    return this.#el.bubble;
  }

  /** Position in a run of consecutive messages from the same sender: tightens the sender-side corners so the bubbles read as one group. */
  @Input()
  set group(value: UndChatMessageElement['group']) {
    this.#el.group = value;
  }
  get group(): UndChatMessageElement['group'] {
    return this.#el.group;
  }

  /** System messages only: draws a rule on both sides (a date separator). */
  @Input({ transform: booleanAttribute })
  set divider(value: boolean) {
    this.#el.divider = value;
  }
  get divider(): UndChatMessageElement['divider'] {
    return this.#el.divider;
  }

  /** The message is still arriving: shows a typing indicator, then a cursor. */
  @Input({ transform: booleanAttribute })
  set streaming(value: boolean) {
    this.#el.streaming = value;
  }
  get streaming(): UndChatMessageElement['streaming'] {
    return this.#el.streaming;
  }

  /** Sources listed under the message (links go through the URL allowlist). */
  @Input()
  set citations(value: UndChatMessageElement['citations']) {
    this.#el.citations = value;
  }
  get citations(): UndChatMessageElement['citations'] {
    return this.#el.citations;
  }

  /** Tool calls listed under the message; calls with input or output expand. */
  @Input()
  set toolCalls(value: UndChatMessageElement['toolCalls']) {
    this.#el.toolCalls = value;
  }
  get toolCalls(): UndChatMessageElement['toolCalls'] {
    return this.#el.toolCalls;
  }

  /** Overrides for the built-in English strings. */
  @Input()
  set strings(value: UndChatMessageElement['strings']) {
    this.#el.strings = value;
  }
  get strings(): UndChatMessageElement['strings'] {
    return this.#el.strings;
  }

  /** `streaming` changed. */
  @Output() readonly undMessageStreaming = new EventEmitter<CustomEvent<{ streaming: boolean }>>();
  /** Streaming finished. */
  @Output() readonly undMessageComplete = new EventEmitter<CustomEvent<{ author: string, text: string }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-message-streaming', (event) =>
      zone.run(() => this.undMessageStreaming.emit(event as CustomEvent<{ streaming: boolean }>)),
    );
    this.#el.addEventListener('und-message-complete', (event) =>
      zone.run(() => this.undMessageComplete.emit(event as CustomEvent<{ author: string, text: string }>)),
    );
  }
}
