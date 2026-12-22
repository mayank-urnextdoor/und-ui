// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/banner.js';
import type { UndBanner as UndBannerElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A full-width, page-level message bar. */
export const UndBanner = defineComponent({
  name: 'UndBanner',
  props: {
    ...nativeListenerProps,
    /** Color intent and default icon. */
    tone: { type: String as PropType<UndBannerElement['tone']>, default: undefined },
    /** Live region behaviour. `off` for a banner that is there on load; `polite` (role `status`) or `assertive` (role `alert`) for one that appears or changes later. A live banner is not also a region. */
    live: { type: String as PropType<UndBannerElement['live']>, default: undefined },
    /** Shows a dismiss button; pressing it fires `und-dismiss` and hides the banner. */
    dismissible: { type: Boolean as PropType<UndBannerElement['dismissible']>, default: undefined },
    /** Keeps the banner at the top of its scroll container while scrolling. */
    sticky: { type: Boolean as PropType<UndBannerElement['sticky']>, default: undefined },
    /** Makes the banner a named region (`role="region"`) so it is listed among the page landmarks. Leave it out for a short-lived banner. */
    label: { type: String as PropType<UndBannerElement['label']>, default: undefined },
    /** Accessible name of the dismiss button (localise it). */
    dismissLabel: { type: String as PropType<UndBannerElement['dismissLabel']>, default: undefined },
    /** A short heading above the message (use the `heading` slot for rich content). With a heading, the message is set smaller, as its description. */
    heading: { type: String as PropType<UndBannerElement['heading']>, default: undefined },
    /** `section` (default): square, for the top of a page or section. `card`: rounded, for a banner inside the page flow. */
    container: { type: String as PropType<UndBannerElement['container']>, default: undefined },
    /** Secondary text under the heading (the default slot adds to it). */
    description: { type: String as PropType<UndBannerElement['description']>, default: undefined },
    /** Adds a chevron button that shows and hides the `content` slot. */
    collapsible: { type: Boolean as PropType<UndBannerElement['collapsible']>, default: undefined },
    /** Whether the `content` slot is shown when `collapsible` (it always shows otherwise). */
    open: { type: Boolean as PropType<UndBannerElement['open']>, default: undefined },
    /** Accessible name of the expand and collapse button (localise it). */
    expandLabel: { type: String as PropType<UndBannerElement['expandLabel']>, default: undefined },
    /** Shadow depth (`none`, `low`, `med`, `high`), for a floating banner. */
    elevation: { type: String as PropType<UndBannerElement['elevation']>, default: undefined },
  },
  emits: {
    'und-open-change': (_event: CustomEvent<{ open: boolean }>) => true,
    'und-dismiss': (_event: CustomEvent<unknown>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-banner',
        {
          ...defined,
        onUndOpenChange: (event: CustomEvent<{ open: boolean }>) => emit('und-open-change', event),
        onUndDismiss: (event: CustomEvent<unknown>) => emit('und-dismiss', event),
        },
        slots.default?.(),
      );
    };
  },
});
