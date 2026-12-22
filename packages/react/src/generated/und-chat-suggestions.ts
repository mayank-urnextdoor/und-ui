'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/chat-suggestions.js';
import type { UndChatSuggestions as UndChatSuggestionsElement } from '@und-ui/core';

export interface UndChatSuggestionsProps
  extends Omit<HTMLAttributes<UndChatSuggestionsElement>, 'trigger' | 'items' | 'color' | 'insert' | 'showTrigger' | 'multiWord' | 'label' | 'emptyText' | 'loadingText' | 'debounce' | 'disabled' | 'source' | 'deserialize'> {
  /** The character that opens the suggestions. */
  trigger?: UndChatSuggestionsElement['trigger'];
  /** Static suggestions (property, or JSON in the `items` attribute). */
  items?: UndChatSuggestionsElement['items'];
  /** Chip colour of the inserted tokens. */
  color?: UndChatSuggestionsElement['color'];
  /** `token` (default) inserts a chip; `text` inserts the value as plain text. */
  insert?: UndChatSuggestionsElement['insert'];
  /** Prefixes the chip label with the trigger (`/summarize`). */
  showTrigger?: UndChatSuggestionsElement['showTrigger'];
  /** The query continues past spaces (names with spaces). It ends at a line break or after 64 characters, and the listbox hides when nothing matches unless `empty-text` is set. */
  multiWord?: UndChatSuggestionsElement['multiWord'];
  /** Accessible name of the listbox (default "Suggestions"). */
  label?: UndChatSuggestionsElement['label'];
  /** Text shown when nothing matches (default "No results"; empty hides it). */
  emptyText?: UndChatSuggestionsElement['emptyText'];
  /** Text shown while an async search runs (default "Searching…"). */
  loadingText?: UndChatSuggestionsElement['loadingText'];
  /** Delay in ms before calling an async `source` (default 150). */
  debounce?: UndChatSuggestionsElement['debounce'];
  /** Turns this trigger off. */
  disabled?: UndChatSuggestionsElement['disabled'];
  /** Search function; takes precedence over `items`. */
  source?: UndChatSuggestionsElement['source'];
  /** Turns a serialised word back into a token when the composer `value` is set (editing a sent message). Default: matches trigger + item value. */
  deserialize?: UndChatSuggestionsElement['deserialize'];
  ref?: Ref<UndChatSuggestionsElement>;
}

/** Trigger (@ mentions, / commands) and suggestions for the chat composer. */
export function UndChatSuggestions(props: UndChatSuggestionsProps): ReactElement {
  return createElement('und-chat-suggestions', props);
}
