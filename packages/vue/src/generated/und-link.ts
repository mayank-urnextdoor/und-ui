// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/link.js';
import type { UndLink as UndLinkElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Navigates to another page or resource. */
export const UndLink = defineComponent({
  name: 'UndLink',
  props: {
    ...nativeListenerProps,
    /** Destination URL. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
    href: { type: String as PropType<UndLinkElement['href']>, default: undefined },
    /** Browsing context. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`; `_blank` also adds an icon and a "(opens in new tab)" note for assistive technology. */
    target: { type: String as PropType<UndLinkElement['target']>, default: undefined },
    /** Link relationship tokens. */
    rel: { type: String as PropType<UndLinkElement['rel']>, default: undefined },
    /** Downloads the resource, optionally under this file name. */
    download: { type: String as PropType<UndLinkElement['download']>, default: undefined },
    /** `inline` sits in running text and is always underlined; `standalone` is a link on its own line (underline on hover); `subtle` takes the surrounding text color. */
    variant: { type: String as PropType<UndLinkElement['variant']>, default: undefined },
    /** Overrides the variant's underline. Inline links in body text should stay underlined (WCAG 1.4.1). */
    underline: { type: String as PropType<UndLinkElement['underline']>, default: undefined },
    /** Text appended for assistive technology when `target="_blank"`. Localize it. */
    newTabLabel: { type: String as PropType<UndLinkElement['newTabLabel']>, default: undefined },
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
        'und-link',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
