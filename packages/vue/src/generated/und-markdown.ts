// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/markdown.js';
import type { UndMarkdown as UndMarkdownElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Safe Markdown to DOM, built for streaming chat output. */
export const UndMarkdown = defineComponent({
  name: 'UndMarkdown',
  props: {
    ...nativeListenerProps,
    /** The Markdown source. */
    value: { type: String as PropType<UndMarkdownElement['value']>, default: undefined },
    /** `target` for links. `_blank` (default) also adds `noopener noreferrer`. */
    linkTarget: { type: String as PropType<UndMarkdownElement['linkTarget']>, default: undefined },
    /** Added to heading levels so a `#` does not compete with the page's own `h1` (default 2: `#` renders as `h3`; the result is capped at `h6`). */
    headingOffset: { type: Number as PropType<UndMarkdownElement['headingOffset']>, default: undefined },
    /** What sets a heading's size: `markdown` (default) keeps the Markdown level (`#` is always the largest), `tag` follows the rendered tag, so with `heading-offset="2"` a `##` looks like the page's `h4`. */
    headingScale: { type: String as PropType<UndMarkdownElement['headingScale']>, default: undefined },
    /** Longest input rendered, in UTF-16 code units. The rest is dropped. */
    maxLength: { type: Number as PropType<UndMarkdownElement['maxLength']>, default: undefined },
    /** Shows a typing cursor and batches re-renders to one per frame. */
    streaming: { type: Boolean as PropType<UndMarkdownElement['streaming']>, default: undefined },
    /** Sources for citation markers: `[key]` in the text becomes a source pill (`und-citation`) with the title, linked to the URL. Set it as a property. Markers whose key is not listed stay plain text. */
    sources: { type: null as unknown as PropType<UndMarkdownElement['sources']>, default: undefined },
    /** Space between blocks: `default`, or `compact` for chat bubbles and other tight places. */
    density: { type: String as PropType<UndMarkdownElement['density']>, default: undefined },
    /** Accessible name of scrollable code blocks. */
    codeLabel: { type: String as PropType<UndMarkdownElement['codeLabel']>, default: undefined },
    /** Accessible name of scrollable tables. */
    tableLabel: { type: String as PropType<UndMarkdownElement['tableLabel']>, default: undefined },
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
        'und-markdown',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
