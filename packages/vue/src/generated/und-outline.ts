// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/outline.js';
import type { UndOutline as UndOutlineElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A table of contents that tracks the section being read. */
export const UndOutline = defineComponent({
  name: 'UndOutline',
  props: {
    ...nativeListenerProps,
    /** Accessible name of the navigation landmark (localise it). */
    label: { type: String as PropType<UndOutlineElement['label']>, default: undefined },
    /** Visible title above the list. Empty hides it (the landmark keeps `label`). */
    heading: { type: String as PropType<UndOutlineElement['heading']>, default: undefined },
    /** CSS selector of the container whose headings are listed, resolved in the tree that holds this element. Ignored when `items` or `targetElement` is set. */
    target: { type: String as PropType<UndOutlineElement['target']>, default: undefined },
    /** Shallowest heading level to list (default 2, so `h1` page titles are skipped). */
    minLevel: { type: Number as PropType<UndOutlineElement['minLevel']>, default: undefined },
    /** Deepest heading level to list. */
    maxLevel: { type: Number as PropType<UndOutlineElement['maxLevel']>, default: undefined },
    /** `id` of the current section. Updated while reading; set it to override. */
    current: { type: String as PropType<UndOutlineElement['current']>, default: undefined },
    /** Entries to show instead of scanning headings. Property only. */
    items: { type: null as unknown as PropType<UndOutlineElement['items']>, default: undefined },
    /** The container to scan, as an element. Property only; wins over `target`. */
    targetElement: { type: null as unknown as PropType<UndOutlineElement['targetElement']>, default: undefined },
    /** Row spacing: `default` or `compact` (half the block padding), as in Astryx. */
    density: { type: String as PropType<UndOutlineElement['density']>, default: undefined },
  },
  emits: {
    'und-current-change': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-outline',
        {
          ...defined,
        onUndCurrentChange: (event: CustomEvent<unknown>) => emit('und-current-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
