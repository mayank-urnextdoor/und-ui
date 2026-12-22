// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/chat-composer.js';
import type { UndChatComposer as UndChatComposerElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Auto-growing message input with send and stop-generation buttons. */
export const UndChatComposer = defineComponent({
  name: 'UndChatComposer',
  props: {
    ...nativeListenerProps,
    /** Accessible name of the textarea (it has no visible label). */
    label: { type: String as PropType<UndChatComposerElement['label']>, default: undefined },
    /** Placeholder hint. */
    placeholder: { type: String as PropType<UndChatComposerElement['placeholder']>, default: undefined },
    /** Field name for form submission. */
    name: { type: String as PropType<UndChatComposerElement['name']>, default: undefined },
    /** Disables the textarea and both buttons. */
    disabled: { type: Boolean as PropType<UndChatComposerElement['disabled']>, default: undefined },
    /** A send is in flight: the send button shows a spinner, reports `aria-busy` and ignores activation (it stays focusable). */
    loading: { type: Boolean as PropType<UndChatComposerElement['loading']>, default: undefined },
    /** A reply is being generated: the stop button replaces the send button and sending is blocked. */
    generating: { type: Boolean as PropType<UndChatComposerElement['generating']>, default: undefined },
    /** Which key sends the message. */
    sendKey: { type: String as PropType<UndChatComposerElement['sendKey']>, default: undefined },
    /** Accessible name of the send button. */
    sendLabel: { type: String as PropType<UndChatComposerElement['sendLabel']>, default: undefined },
    /** Accessible name of the stop button. */
    stopLabel: { type: String as PropType<UndChatComposerElement['stopLabel']>, default: undefined },
    /** Maximum length of the message (UTF-16 code units, native). */
    maxLength: { type: Number as PropType<UndChatComposerElement['maxLength']>, default: undefined },
    /** `low` (default) floats the composer on a soft shadow; `none` flattens it and draws a text-field border. */
    elevation: { type: String as PropType<UndChatComposerElement['elevation']>, default: undefined },
    /** Shows a microphone button that toggles dictation (`und-dictation`). */
    dictation: { type: Boolean as PropType<UndChatComposerElement['dictation']>, default: undefined },
    /** Dictation is on: the microphone button is pressed and pulses. */
    listening: { type: Boolean as PropType<UndChatComposerElement['listening']>, default: undefined },
    /** Accessible name of the dictation button. */
    dictationLabel: { type: String as PropType<UndChatComposerElement['dictationLabel']>, default: undefined },
    /** Initial text of the message box (the `value` attribute). */
    initialValue: { type: String as PropType<UndChatComposerElement['initialValue']>, default: undefined },
    /** Shows a status bar tucked behind the composer: `error` or `warning`. */
    status: { type: String as PropType<UndChatComposerElement['status']>, default: undefined },
    /** Text of the status bar. */
    statusMessage: { type: String as PropType<UndChatComposerElement['statusMessage']>, default: undefined },
    /** Where the status bar sits: `bottom` (default) or `top`. */
    statusPosition: { type: String as PropType<UndChatComposerElement['statusPosition']>, default: undefined },
    /** Turns pastes longer than this many characters into a token chip (token editor). A bare attribute means 200. */
    pasteAsToken: { type: Number as PropType<UndChatComposerElement['pasteAsToken']>, default: undefined },
    /** Texts of the token editor (listbox name, empty and loading rows, announcements). */
    strings: { type: null as unknown as PropType<UndChatComposerElement['strings']>, default: undefined },
    /** The current text; with the token editor, text plus each token's value. */
    value: { type: String as PropType<UndChatComposerElement['value']>, default: undefined },
  },
  emits: {
    'und-send': (_event: CustomEvent<unknown>) => true,
    'und-input': (_event: CustomEvent<unknown>) => true,
    'und-chat-trigger': (_event: CustomEvent<unknown>) => true,
    'und-chat-select': (_event: CustomEvent<unknown>) => true,
    'und-chat-paste': (_event: CustomEvent<unknown>) => true,
    'und-chat-files': (_event: CustomEvent<unknown>) => true,
    'und-stop': (_event: CustomEvent<unknown>) => true,
    'und-dictation': (_event: CustomEvent<{ listening: boolean }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-chat-composer',
        {
          ...defined,
        onUndSend: (event: CustomEvent<unknown>) => emit('und-send', event),
        onUndInput: (event: CustomEvent<unknown>) => emit('und-input', event),
        onUndChatTrigger: (event: CustomEvent<unknown>) => emit('und-chat-trigger', event),
        onUndChatSelect: (event: CustomEvent<unknown>) => emit('und-chat-select', event),
        onUndChatPaste: (event: CustomEvent<unknown>) => emit('und-chat-paste', event),
        onUndChatFiles: (event: CustomEvent<unknown>) => emit('und-chat-files', event),
        onUndStop: (event: CustomEvent<unknown>) => emit('und-stop', event),
        onUndDictation: (event: CustomEvent<{ listening: boolean }>) => emit('und-dictation', event),
        },
        slots.default?.(),
      );
    };
  },
});
