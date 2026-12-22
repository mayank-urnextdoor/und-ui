// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/chat-suggestions.js';
import type { UndChatSuggestions as UndChatSuggestionsElement } from '@und-ui/core';

/** Trigger (@ mentions, / commands) and suggestions for the chat composer. */
@Component({
  selector: 'und-chat-suggestions',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChatSuggestions {
  readonly #el: UndChatSuggestionsElement = inject<ElementRef<UndChatSuggestionsElement>>(ElementRef).nativeElement;

  /** The character that opens the suggestions. */
  @Input()
  set trigger(value: UndChatSuggestionsElement['trigger']) {
    this.#el.trigger = value;
  }
  get trigger(): UndChatSuggestionsElement['trigger'] {
    return this.#el.trigger;
  }

  /** Static suggestions (property, or JSON in the `items` attribute). */
  @Input()
  set items(value: UndChatSuggestionsElement['items']) {
    this.#el.items = value;
  }
  get items(): UndChatSuggestionsElement['items'] {
    return this.#el.items;
  }

  /** Chip colour of the inserted tokens. */
  @Input()
  set color(value: UndChatSuggestionsElement['color']) {
    this.#el.color = value;
  }
  get color(): UndChatSuggestionsElement['color'] {
    return this.#el.color;
  }

  /** `token` (default) inserts a chip; `text` inserts the value as plain text. */
  @Input()
  set insert(value: UndChatSuggestionsElement['insert']) {
    this.#el.insert = value;
  }
  get insert(): UndChatSuggestionsElement['insert'] {
    return this.#el.insert;
  }

  /** Prefixes the chip label with the trigger (`/summarize`). */
  @Input({ transform: booleanAttribute })
  set showTrigger(value: boolean) {
    this.#el.showTrigger = value;
  }
  get showTrigger(): UndChatSuggestionsElement['showTrigger'] {
    return this.#el.showTrigger;
  }

  /** The query continues past spaces (names with spaces). It ends at a line break or after 64 characters, and the listbox hides when nothing matches unless `empty-text` is set. */
  @Input({ transform: booleanAttribute })
  set multiWord(value: boolean) {
    this.#el.multiWord = value;
  }
  get multiWord(): UndChatSuggestionsElement['multiWord'] {
    return this.#el.multiWord;
  }

  /** Accessible name of the listbox (default "Suggestions"). */
  @Input()
  set label(value: UndChatSuggestionsElement['label']) {
    this.#el.label = value;
  }
  get label(): UndChatSuggestionsElement['label'] {
    return this.#el.label;
  }

  /** Text shown when nothing matches (default "No results"; empty hides it). */
  @Input()
  set emptyText(value: UndChatSuggestionsElement['emptyText']) {
    this.#el.emptyText = value;
  }
  get emptyText(): UndChatSuggestionsElement['emptyText'] {
    return this.#el.emptyText;
  }

  /** Text shown while an async search runs (default "Searching…"). */
  @Input()
  set loadingText(value: UndChatSuggestionsElement['loadingText']) {
    this.#el.loadingText = value;
  }
  get loadingText(): UndChatSuggestionsElement['loadingText'] {
    return this.#el.loadingText;
  }

  /** Delay in ms before calling an async `source` (default 150). */
  @Input()
  set debounce(value: UndChatSuggestionsElement['debounce']) {
    this.#el.debounce = value;
  }
  get debounce(): UndChatSuggestionsElement['debounce'] {
    return this.#el.debounce;
  }

  /** Turns this trigger off. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndChatSuggestionsElement['disabled'] {
    return this.#el.disabled;
  }

  /** Search function; takes precedence over `items`. */
  @Input()
  set source(value: UndChatSuggestionsElement['source']) {
    this.#el.source = value;
  }
  get source(): UndChatSuggestionsElement['source'] {
    return this.#el.source;
  }

  /** Turns a serialised word back into a token when the composer `value` is set (editing a sent message). Default: matches trigger + item value. */
  @Input()
  set deserialize(value: UndChatSuggestionsElement['deserialize']) {
    this.#el.deserialize = value;
  }
  get deserialize(): UndChatSuggestionsElement['deserialize'] {
    return this.#el.deserialize;
  }
}
