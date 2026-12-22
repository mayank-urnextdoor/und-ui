// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/richtext custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/richtext/rich-text-editor.js';
import type { UndRichTextEditor as UndRichTextEditorElement } from '@und-ui/richtext';
import { nativeListenerProps } from '../native-listeners.js';

/** A small, security-first rich text editor with Markdown shortcuts. */
export const UndRichTextEditor = defineComponent({
  name: 'UndRichTextEditor',
  props: {
    ...nativeListenerProps,
    /** Accessible name (and visible label) of the editing area. */
    label: { type: String as PropType<UndRichTextEditorElement['label']>, default: undefined },
    /** Help text under the label (read as the editing area's description). */
    description: { type: String as PropType<UndRichTextEditorElement['description']>, default: undefined },
    /** Text shown while the editor is empty. */
    placeholder: { type: String as PropType<UndRichTextEditorElement['placeholder']>, default: undefined },
    /** Form field name for the sanitized HTML. */
    name: { type: String as PropType<UndRichTextEditorElement['name']>, default: undefined },
    /** Form field name for the Markdown version (optional). */
    markdownName: { type: String as PropType<UndRichTextEditorElement['markdownName']>, default: undefined },
    /** Disables editing and the toolbar. A disabled ancestor fieldset also disables it. */
    disabled: { type: Boolean as PropType<UndRichTextEditorElement['disabled']>, default: undefined },
    /** Shows the content without allowing edits. */
    readOnly: { type: Boolean as PropType<UndRichTextEditorElement['readOnly']>, default: undefined },
    /** Requires some text before the form submits. */
    required: { type: Boolean as PropType<UndRichTextEditorElement['required']>, default: undefined },
    /** Hides the toolbar (keyboard shortcuts and Markdown shortcuts still work). */
    noToolbar: { type: Boolean as PropType<UndRichTextEditorElement['noToolbar']>, default: undefined },
    /** The content as sanitized HTML. Setting it sanitizes the input (never trust it), so assigning user or server HTML is safe. */
    value: { type: String as PropType<UndRichTextEditorElement['value']>, default: undefined },
    /** `v-model` value, bound to `value`. */
    modelValue: { type: String as PropType<UndRichTextEditorElement['value']>, default: undefined },
  },
  emits: {
    'input': (_event: Event) => true,
    'change': (_event: CustomEvent<unknown>) => true,
    'update:modelValue': (_value: UndRichTextEditorElement['value']) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([key, value]) => value !== undefined && key !== 'modelValue'),
      );
      if (props.modelValue !== undefined) defined['value'] = props.modelValue;
      return h(
        'und-rich-text-editor',
        {
          ...defined,
        onChange: (event: CustomEvent<unknown>) => emit('change', event),
        onInput: (event: Event) => {
          emit('input', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as UndRichTextEditorElement).value);
        },
        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as UndRichTextEditorElement).value),
        },
        slots.default?.(),
      );
    };
  },
});
