// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/code-diff.js';
import type { UndCodeDiff as UndCodeDiffElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Unified or split diff of two texts with word-level marks. */
export const UndCodeDiff = defineComponent({
  name: 'UndCodeDiff',
  props: {
    ...nativeListenerProps,
    /** The original text. Leave it out (`null`) for an added file. */
    original: { type: null as unknown as PropType<UndCodeDiffElement['original']>, default: undefined },
    /** The changed text. Leave it out (`null`) for a deleted file. */
    modified: { type: null as unknown as PropType<UndCodeDiffElement['modified']>, default: undefined },
    /** File path shown in the header; its extension picks the highlighter. */
    path: { type: String as PropType<UndCodeDiffElement['path']>, default: undefined },
    /** Path before a rename (shown as `old → new`). */
    oldPath: { type: String as PropType<UndCodeDiffElement['oldPath']>, default: undefined },
    /** Highlighter language, when the path does not tell (`ts`, `json`, `bash`...). */
    language: { type: String as PropType<UndCodeDiffElement['language']>, default: undefined },
    /** `unified` (default) or `split` (old and new side by side). */
    viewMode: { type: String as PropType<UndCodeDiffElement['viewMode']>, default: undefined },
    /** Unchanged lines shown around each change (default 3). */
    contextLines: { type: Number as PropType<UndCodeDiffElement['contextLines']>, default: undefined },
    /** Folds the file to its header. */
    collapsed: { type: Boolean as PropType<UndCodeDiffElement['collapsed']>, default: undefined },
    /** Makes line numbers buttons that fire `und-line-click`. */
    lineActions: { type: Boolean as PropType<UndCodeDiffElement['lineActions']>, default: undefined },
    /** Wraps long lines instead of scrolling sideways. */
    wrap: { type: Boolean as PropType<UndCodeDiffElement['wrap']>, default: undefined },
    /** Accessible name of the fold button when there is no path (localize it). */
    toggleLabel: { type: String as PropType<UndCodeDiffElement['toggleLabel']>, default: undefined },
    /** Built-in labels; set any of them to localize. */
    strings: { type: null as unknown as PropType<UndCodeDiffElement['strings']>, default: undefined },
  },
  emits: {
    'und-toggle': (_event: CustomEvent<{ collapsed: boolean }>) => true,
    'und-line-click': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-code-diff',
        {
          ...defined,
        onUndToggle: (event: CustomEvent<{ collapsed: boolean }>) => emit('und-toggle', event),
        onUndLineClick: (event: CustomEvent<unknown>) => emit('und-line-click', event),
        },
        slots.default?.(),
      );
    };
  },
});
