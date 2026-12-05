// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/item.js';
import type { UndItem as UndItemElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A row of marker, start content, label, description and end content. */
export const UndItem = defineComponent({
  name: 'UndItem',
  props: {
    ...nativeListenerProps,
    /** Vertical alignment of the start and end slots: `center` on the whole text block, `start` on its top, `first-line` on the label's first line. */
    align: { type: String as PropType<UndItemElement['align']>, default: undefined },
    /** Block padding: `compact` (4px), `balanced` (8px) or `spacious` (12px, and 12px inline). */
    density: { type: String as PropType<UndItemElement['density']>, default: undefined },
    /** `stacked` puts the description under the label; `inline` keeps both on one line, with the description ellipsizing first. */
    layout: { type: String as PropType<UndItemElement['layout']>, default: undefined },
    /** Lines before the label truncates with an ellipsis. */
    labelLines: { type: Number as PropType<UndItemElement['labelLines']>, default: undefined },
    /** Lines before the description truncates with an ellipsis. */
    descriptionLines: { type: Number as PropType<UndItemElement['descriptionLines']>, default: undefined },
    /** Makes the whole row one button. Listen for `click` on the element. Ignored with `href`. */
    interactive: { type: Boolean as PropType<UndItemElement['interactive']>, default: undefined },
    /** Makes the whole row one link. Only http(s), mailto, tel and relative URLs are linked. */
    href: { type: String as PropType<UndItemElement['href']>, default: undefined },
    /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
    target: { type: String as PropType<UndItemElement['target']>, default: undefined },
    /** Link relationship. */
    rel: { type: String as PropType<UndItemElement['rel']>, default: undefined },
    /** Draws the hover or keyboard-focus look (for a parent that drives highlight, such as a listbox). */
    highlighted: { type: Boolean as PropType<UndItemElement['highlighted']>, default: undefined },
    /** Draws the selected look and exposes the state to assistive technology. */
    selected: { type: Boolean as PropType<UndItemElement['selected']>, default: undefined },
    /** Disabled. An interactive row stays focusable but cannot activate. */
    disabled: { type: Boolean as PropType<UndItemElement['disabled']>, default: undefined },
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
        'und-item',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
