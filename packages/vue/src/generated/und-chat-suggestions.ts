// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/chat-suggestions.js';
import type { UndChatSuggestions as UndChatSuggestionsElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Trigger (@ mentions, / commands) and suggestions for the chat composer. */
export const UndChatSuggestions = defineComponent({
  name: 'UndChatSuggestions',
  props: {
    ...nativeListenerProps,
    /** The character that opens the suggestions. */
    trigger: { type: String as PropType<UndChatSuggestionsElement['trigger']>, default: undefined },
    /** Static suggestions (property, or JSON in the `items` attribute). */
    items: { type: null as unknown as PropType<UndChatSuggestionsElement['items']>, default: undefined },
    /** Chip colour of the inserted tokens. */
    color: { type: String as PropType<UndChatSuggestionsElement['color']>, default: undefined },
    /** `token` (default) inserts a chip; `text` inserts the value as plain text. */
    insert: { type: String as PropType<UndChatSuggestionsElement['insert']>, default: undefined },
    /** Prefixes the chip label with the trigger (`/summarize`). */
    showTrigger: { type: Boolean as PropType<UndChatSuggestionsElement['showTrigger']>, default: undefined },
    /** The query continues past spaces (names with spaces). It ends at a line break or after 64 characters, and the listbox hides when nothing matches unless `empty-text` is set. */
    multiWord: { type: Boolean as PropType<UndChatSuggestionsElement['multiWord']>, default: undefined },
    /** Accessible name of the listbox (default "Suggestions"). */
    label: { type: String as PropType<UndChatSuggestionsElement['label']>, default: undefined },
    /** Text shown when nothing matches (default "No results"; empty hides it). */
    emptyText: { type: String as PropType<UndChatSuggestionsElement['emptyText']>, default: undefined },
    /** Text shown while an async search runs (default "Searching…"). */
    loadingText: { type: String as PropType<UndChatSuggestionsElement['loadingText']>, default: undefined },
    /** Delay in ms before calling an async `source` (default 150). */
    debounce: { type: Number as PropType<UndChatSuggestionsElement['debounce']>, default: undefined },
    /** Turns this trigger off. */
    disabled: { type: Boolean as PropType<UndChatSuggestionsElement['disabled']>, default: undefined },
    /** Search function; takes precedence over `items`. */
    source: { type: null as unknown as PropType<UndChatSuggestionsElement['source']>, default: undefined },
    /** Turns a serialised word back into a token when the composer `value` is set (editing a sent message). Default: matches trigger + item value. */
    deserialize: { type: null as unknown as PropType<UndChatSuggestionsElement['deserialize']>, default: undefined },
  },
  emits: {
  },
  setup(props, { slots }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-chat-suggestions',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
