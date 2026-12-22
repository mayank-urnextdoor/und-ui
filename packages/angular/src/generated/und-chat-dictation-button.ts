// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/chat-dictation-button.js';
import type { UndChatDictationButton as UndChatDictationButtonElement } from '@und-ui/core';

/** Microphone toggle that dictates into the chat composer. */
@Component({
  selector: 'und-chat-dictation-button',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChatDictationButton {
  readonly #el: UndChatDictationButtonElement = inject<ElementRef<UndChatDictationButtonElement>>(ElementRef).nativeElement;

  /** `md` (default) or `sm`. */
  @Input()
  set size(value: UndChatDictationButtonElement['size']) {
    this.#el.size = value;
  }
  get size(): UndChatDictationButtonElement['size'] {
    return this.#el.size;
  }

  /** Recognition language (BCP 47); defaults to the page language. */
  @Input()
  set recognitionLang(value: UndChatDictationButtonElement['recognitionLang']) {
    this.#el.recognitionLang = value;
  }
  get recognitionLang(): UndChatDictationButtonElement['recognitionLang'] {
    return this.#el.recognitionLang;
  }

  /** Fixed accessible name (overrides the start and stop labels). */
  @Input()
  set label(value: UndChatDictationButtonElement['label']) {
    this.#el.label = value;
  }
  get label(): UndChatDictationButtonElement['label'] {
    return this.#el.label;
  }

  @Input()
  set startLabel(value: UndChatDictationButtonElement['startLabel']) {
    this.#el.startLabel = value;
  }
  get startLabel(): UndChatDictationButtonElement['startLabel'] {
    return this.#el.startLabel;
  }

  @Input()
  set stopLabel(value: UndChatDictationButtonElement['stopLabel']) {
    this.#el.stopLabel = value;
  }
  get stopLabel(): UndChatDictationButtonElement['stopLabel'] {
    return this.#el.stopLabel;
  }

  /** Shows a disabled button where speech recognition is unsupported instead of hiding it. */
  @Input({ transform: booleanAttribute })
  set showUnsupported(value: boolean) {
    this.#el.showUnsupported = value;
  }
  get showUnsupported(): UndChatDictationButtonElement['showUnsupported'] {
    return this.#el.showUnsupported;
  }

  /** Listening now (read-only in practice; use `start()` and `stop()`). */
  @Input({ transform: booleanAttribute })
  set listening(value: boolean) {
    this.#el.listening = value;
  }
  get listening(): UndChatDictationButtonElement['listening'] {
    return this.#el.listening;
  }

  /** Speech was recognised. */
  @Output() readonly undDictationResult = new EventEmitter<CustomEvent<{ text: string, final: boolean }>>();
  /** Listening started or stopped. */
  @Output() readonly undDictation = new EventEmitter<CustomEvent<{ listening: boolean }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-dictation-result', (event) =>
      zone.run(() => this.undDictationResult.emit(event as CustomEvent<{ text: string, final: boolean }>)),
    );
    this.#el.addEventListener('und-dictation', (event) =>
      zone.run(() => this.undDictation.emit(event as CustomEvent<{ listening: boolean }>)),
    );
  }
}
