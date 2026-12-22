// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/chat-dictation-button.js';
import type { UndChatDictationButton as UndChatDictationButtonElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Microphone toggle that dictates into the chat composer. */
export const UndChatDictationButton = defineComponent({
  name: 'UndChatDictationButton',
  props: {
    ...nativeListenerProps,
    /** `md` (default) or `sm`. */
    size: { type: String as PropType<UndChatDictationButtonElement['size']>, default: undefined },
    /** Recognition language (BCP 47); defaults to the page language. */
    recognitionLang: { type: String as PropType<UndChatDictationButtonElement['recognitionLang']>, default: undefined },
    /** Fixed accessible name (overrides the start and stop labels). */
    label: { type: String as PropType<UndChatDictationButtonElement['label']>, default: undefined },
    startLabel: { type: String as PropType<UndChatDictationButtonElement['startLabel']>, default: undefined },
    stopLabel: { type: String as PropType<UndChatDictationButtonElement['stopLabel']>, default: undefined },
    /** Shows a disabled button where speech recognition is unsupported instead of hiding it. */
    showUnsupported: { type: Boolean as PropType<UndChatDictationButtonElement['showUnsupported']>, default: undefined },
    /** Listening now (read-only in practice; use `start()` and `stop()`). */
    listening: { type: Boolean as PropType<UndChatDictationButtonElement['listening']>, default: undefined },
  },
  emits: {
    'und-dictation-result': (_event: CustomEvent<{ text: string, final: boolean }>) => true,
    'und-dictation': (_event: CustomEvent<{ listening: boolean }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-chat-dictation-button',
        {
          ...defined,
        onUndDictationResult: (event: CustomEvent<{ text: string, final: boolean }>) => emit('und-dictation-result', event),
        onUndDictation: (event: CustomEvent<{ listening: boolean }>) => emit('und-dictation', event),
        },
        slots.default?.(),
      );
    };
  },
});
