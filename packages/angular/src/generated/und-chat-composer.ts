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

  /** `low` (default) floats the composer on a soft shadow; `none` flattens it and draws a text-field border. */
  @Input()
  set elevation(value: UndChatComposerElement['elevation']) {
    this.#el.elevation = value;
  }
  get elevation(): UndChatComposerElement['elevation'] {
    return this.#el.elevation;
  }

  /** Shows a microphone button that toggles dictation (`und-dictation`). */
  @Input({ transform: booleanAttribute })
  set dictation(value: boolean) {
    this.#el.dictation = value;
  }
  get dictation(): UndChatComposerElement['dictation'] {
    return this.#el.dictation;
  }

  /** Dictation is on: the microphone button is pressed and pulses. */
  @Input({ transform: booleanAttribute })
  set listening(value: boolean) {
    this.#el.listening = value;
  }
  get listening(): UndChatComposerElement['listening'] {
    return this.#el.listening;
  }

  /** Accessible name of the dictation button. */
  @Input()
  set dictationLabel(value: UndChatComposerElement['dictationLabel']) {
    this.#el.dictationLabel = value;
  }
  get dictationLabel(): UndChatComposerElement['dictationLabel'] {
    return this.#el.dictationLabel;
  }

  /** Initial text of the message box (the `value` attribute). */
  @Input()
  set initialValue(value: UndChatComposerElement['initialValue']) {
    this.#el.initialValue = value;
  }
  get initialValue(): UndChatComposerElement['initialValue'] {
    return this.#el.initialValue;
  }

  /** Shows a status bar tucked behind the composer: `error` or `warning`. */
  @Input()
  set status(value: UndChatComposerElement['status']) {
    this.#el.status = value;
  }
  get status(): UndChatComposerElement['status'] {
    return this.#el.status;
  }

  /** Text of the status bar. */
  @Input()
  set statusMessage(value: UndChatComposerElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndChatComposerElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status bar sits: `bottom` (default) or `top`. */
  @Input()
  set statusPosition(value: UndChatComposerElement['statusPosition']) {
    this.#el.statusPosition = value;
  }
  get statusPosition(): UndChatComposerElement['statusPosition'] {
    return this.#el.statusPosition;
  }

  /** Turns pastes longer than this many characters into a token chip (token editor). A bare attribute means 200. */
  @Input()
  set pasteAsToken(value: UndChatComposerElement['pasteAsToken']) {
    this.#el.pasteAsToken = value;
  }
  get pasteAsToken(): UndChatComposerElement['pasteAsToken'] {
    return this.#el.pasteAsToken;
  }

  /** Texts of the token editor (listbox name, empty and loading rows, announcements). */
  @Input()
  set strings(value: UndChatComposerElement['strings']) {
    this.#el.strings = value;
  }
  get strings(): UndChatComposerElement['strings'] {
    return this.#el.strings;
  }

  /** The current text; with the token editor, text plus each token's value. */
  @Input()
  set value(value: UndChatComposerElement['value']) {
    this.#el.value = value;
  }
  get value(): UndChatComposerElement['value'] {
    return this.#el.value;
  }

  /** The user sent a message (cancelable). */
  @Output() readonly undSend = new EventEmitter<CustomEvent<unknown>>();
  /** The user changed the text or tokens. */
  @Output() readonly undInput = new EventEmitter<CustomEvent<unknown>>();
  /** A trigger query changed; call `respond(items | Promise)` synchronously to supply the suggestions. */
  @Output() readonly undChatTrigger = new EventEmitter<CustomEvent<unknown>>();
  /** A suggestion was picked (cancelable; edit `token` or `insert` to change what is inserted). */
  @Output() readonly undChatSelect = new EventEmitter<CustomEvent<unknown>>();
  /** A paste longer than `paste-as-token` becomes a token (cancelable: pastes as text). */
  @Output() readonly undChatPaste = new EventEmitter<CustomEvent<unknown>>();
  /** Files were pasted or dropped on the token editor. */
  @Output() readonly undChatFiles = new EventEmitter<CustomEvent<unknown>>();
  /** The user pressed the stop-generation button. */
  @Output() readonly undStop = new EventEmitter<CustomEvent<unknown>>();
  /** The user toggled dictation; `listening` is the requested state (cancelable). */
  @Output() readonly undDictation = new EventEmitter<CustomEvent<{ listening: boolean }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-send', (event) =>
      zone.run(() => this.undSend.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-input', (event) =>
      zone.run(() => this.undInput.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-chat-trigger', (event) =>
      zone.run(() => this.undChatTrigger.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-chat-select', (event) =>
      zone.run(() => this.undChatSelect.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-chat-paste', (event) =>
      zone.run(() => this.undChatPaste.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-chat-files', (event) =>
      zone.run(() => this.undChatFiles.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-stop', (event) =>
      zone.run(() => this.undStop.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-dictation', (event) =>
      zone.run(() => this.undDictation.emit(event as CustomEvent<{ listening: boolean }>)),
    );
  }
}
