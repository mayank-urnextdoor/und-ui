// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/code-block.js';
import type { UndCodeBlock as UndCodeBlockElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A block of code with line numbers, wrapping and a copy button. */
export const UndCodeBlock = defineComponent({
  name: 'UndCodeBlock',
  props: {
    ...nativeListenerProps,
    /** The code as a string. Wins over the element's text. */
    code: { type: String as PropType<UndCodeBlockElement['code']>, default: undefined },
    /** Language name (`ts`, `json`, `bash`...). Reflected, shown in the toolbar and used by the built-in highlighter (unknown languages stay plain text). */
    language: { type: String as PropType<UndCodeBlockElement['language']>, default: undefined },
    /** Hides the language name in the header (the code is still highlighted). */
    hideLanguage: { type: Boolean as PropType<UndCodeBlockElement['hideLanguage']>, default: undefined },
    /** Title shown in the header (a file name, "Example"), before the language (which is not added again when the title already ends with it). */
    heading: { type: String as PropType<UndCodeBlockElement['heading']>, default: undefined },
    /** Code size: `md` (default, 14 px) or `sm` (12 px). */
    size: { type: String as PropType<UndCodeBlockElement['size']>, default: undefined },
    /** `card` (default) draws a border and a muted background; `section` blends into the surface around it. */
    container: { type: String as PropType<UndCodeBlockElement['container']>, default: undefined },
    /** Lines to highlight, by number as shown: "3", "2, 4-6". */
    highlightLines: { type: String as PropType<UndCodeBlockElement['highlightLines']>, default: undefined },
    /** Treats the code as a unified diff: lines starting with `+` and `-` are tinted, hunk headers are muted. The text is unchanged. */
    diff: { type: Boolean as PropType<UndCodeBlockElement['diff']>, default: undefined },
    /** Shows line numbers (not part of the copied text). */
    lineNumbers: { type: Boolean as PropType<UndCodeBlockElement['lineNumbers']>, default: undefined },
    /** Number of the first line with `line-numbers`. */
    startLine: { type: Number as PropType<UndCodeBlockElement['startLine']>, default: undefined },
    /** Wraps long lines instead of scrolling sideways. */
    wrap: { type: Boolean as PropType<UndCodeBlockElement['wrap']>, default: undefined },
    /** Shows a button that toggles `wrap`. */
    wrapToggle: { type: Boolean as PropType<UndCodeBlockElement['wrapToggle']>, default: undefined },
    /** Shows a copy button. */
    copyable: { type: Boolean as PropType<UndCodeBlockElement['copyable']>, default: undefined },
    /** Accessible name of the scrolling code area (localise it). */
    label: { type: String as PropType<UndCodeBlockElement['label']>, default: undefined },
    /** Text of the copy button (localise it). */
    copyLabel: { type: String as PropType<UndCodeBlockElement['copyLabel']>, default: undefined },
    /** Text shown and announced after a successful copy (localise it). */
    copiedLabel: { type: String as PropType<UndCodeBlockElement['copiedLabel']>, default: undefined },
    /** Message announced when the clipboard refuses the text (localise it). */
    copyFailedLabel: { type: String as PropType<UndCodeBlockElement['copyFailedLabel']>, default: undefined },
    /** Text of the wrap toggle (localise it). */
    wrapLabel: { type: String as PropType<UndCodeBlockElement['wrapLabel']>, default: undefined },
  },
  emits: {
    'und-copy': (_event: CustomEvent<unknown>) => true,
    'und-wrap-change': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-code-block',
        {
          ...defined,
        onUndCopy: (event: CustomEvent<unknown>) => emit('und-copy', event),
        onUndWrapChange: (event: CustomEvent<unknown>) => emit('und-wrap-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
