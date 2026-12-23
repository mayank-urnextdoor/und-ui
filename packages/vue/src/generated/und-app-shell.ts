// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/app-shell.js';
import type { UndAppShell as UndAppShellElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** An app frame with header, side panel, main and footer landmarks. */
export const UndAppShell = defineComponent({
  name: 'UndAppShell',
  props: {
    ...nativeListenerProps,
    /** Whether the side panel is open on a narrow layout. Wide layouts always show it. */
    open: { type: Boolean as PropType<UndAppShellElement['open']>, default: undefined },
    /** Surface treatment: unset keeps the divided panel; `elevated` puts the panel on the page wash and raises the main area as a surface (rounded at its leading corner under a header bar on wide layouts). */
    variant: { type: String as PropType<UndAppShellElement['variant']>, default: undefined },
    /** Role of the side panel: `navigation` (default) or `complementary`. */
    panelRole: { type: String as PropType<UndAppShellElement['panelRole']>, default: undefined },
    /** Accessible name of the side panel landmark. */
    panelLabel: { type: String as PropType<UndAppShellElement['panelLabel']>, default: undefined },
    /** Text of the skip link. */
    skipLabel: { type: String as PropType<UndAppShellElement['skipLabel']>, default: undefined },
    /** Text of the button that opens the panel on narrow layouts. */
    toggleLabel: { type: String as PropType<UndAppShellElement['toggleLabel']>, default: undefined },
    /** Narrow-layout presentation of the panel: `drawer` (default, as Astryx) opens it in a modal drawer from a hamburger in the top bar; `inline` keeps the earlier text toggle that shows it above the content. */
    mobileNav: { type: String as PropType<UndAppShellElement['mobileNav']>, default: undefined },
  },
  emits: {
    'und-panel-toggle': (_event: CustomEvent<{open: boolean}>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-app-shell',
        {
          ...defined,
        onUndPanelToggle: (event: CustomEvent<{open: boolean}>) => emit('und-panel-toggle', event),
        },
        slots.default?.(),
      );
    };
  },
});
