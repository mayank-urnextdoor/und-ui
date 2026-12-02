// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/collapsible.js';
import type { UndCollapsible as UndCollapsibleElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** One show/hide section built on details and summary. */
export const UndCollapsible = defineComponent({
  name: 'UndCollapsible',
  props: {
    ...nativeListenerProps,
    /** Whether the content is shown. */
    open: { type: Boolean as PropType<UndCollapsibleElement['open']>, default: undefined },
  },
  emits: {
    'und-toggle': (_event: CustomEvent<{ open: boolean }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-collapsible',
        {
          ...defined,
        onUndToggle: (event: CustomEvent<{ open: boolean }>) => emit('und-toggle', event),
        },
        slots.default?.(),
      );
    };
  },
});
