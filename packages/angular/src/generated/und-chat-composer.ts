// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/chat-composer.js';
import type { UndChatComposer as UndChatComposerElement } from '@und-ui/core';

/** Auto-growing message input with send and stop-generation buttons. */
@Component({
  selector: 'und-chat-composer',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChatComposer {
  readonly #el: UndChatComposerElement = inject<ElementRef<UndChatComposerElement>>(ElementRef).nativeElement;

  /** Accessible name of the textarea (it has no visible label). */
  @Input()
  set label(value: UndChatComposerElement['label']) {
    this.#el.label = value;
  }
  get label(): UndChatComposerElement['label'] {
    return this.#el.label;
  }

  /** Placeholder hint. */
  @Input()
  set placeholder(value: UndChatComposerElement['placeholder']) {
    this.#el.placeholder = value;
  }
  get placeholder(): UndChatComposerElement['placeholder'] {
    return this.#el.placeholder;
  }

  /** Field name for form submission. */
  @Input()
  set name(value: UndChatComposerElement['name']) {
    this.#el.name = value;
  }
  get name(): UndChatComposerElement['name'] {
    return this.#el.name;
  }

  /** Disables the textarea and both buttons. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndChatComposerElement['disabled'] {
    return this.#el.disabled;
  }

  /** A send is in flight: the send button shows a spinner, reports `aria-busy` and ignores activation (it stays focusable). */
  @Input({ transform: booleanAttribute })
  set loading(value: boolean) {
    this.#el.loading = value;
  }
  get loading(): UndChatComposerElement['loading'] {
    return this.#el.loading;
  }

  /** A reply is being generated: the stop button replaces the send button and sending is blocked. */
  @Input({ transform: booleanAttribute })
  set generating(value: boolean) {
    this.#el.generating = value;
  }
  get generating(): UndChatComposerElement['generating'] {
    return this.#el.generating;
  }

  /** Which key sends the message. */
  @Input()
  set sendKey(value: UndChatComposerElement['sendKey']) {
    this.#el.sendKey = value;
  }
  get sendKey(): UndChatComposerElement['sendKey'] {
    return this.#el.sendKey;
  }

  /** Accessible name of the send button. */
  @Input()
  set sendLabel(value: UndChatComposerElement['sendLabel']) {
    this.#el.sendLabel = value;
  }
  get sendLabel(): UndChatComposerElement['sendLabel'] {
    return this.#el.sendLabel;
  }

  /** Accessible name of the stop button. */
  @Input()
  set stopLabel(value: UndChatComposerElement['stopLabel']) {
    this.#el.stopLabel = value;
  }
  get stopLabel(): UndChatComposerElement['stopLabel'] {
    return this.#el.stopLabel;
  }

  /** Maximum length of the message (UTF-16 code units, native). */
  @Input()
  set maxLength(value: UndChatComposerElement['maxLength']) {
    this.#el.maxLength = value;
  }
  get maxLength(): UndChatComposerElement['maxLength'] {
    return this.#el.maxLength;
  }

  /** The current text. */
  @Input()
  set value(value: UndChatComposerElement['value']) {
    this.#el.value = value;
  }
  get value(): UndChatComposerElement['value'] {
    return this.#el.value;
  }

  /** The user sent a message (cancelable). */
  @Output() readonly undSend = new EventEmitter<CustomEvent<{ value: string }>>();
  /** The user pressed the stop-generation button. */
  @Output() readonly undStop = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-send', (event) =>
      zone.run(() => this.undSend.emit(event as CustomEvent<{ value: string }>)),
    );
    this.#el.addEventListener('und-stop', (event) =>
      zone.run(() => this.undStop.emit(event as CustomEvent<unknown>)),
    );
  }
}
