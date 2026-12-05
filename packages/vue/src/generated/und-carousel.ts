// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/carousel.js';
import type { UndCarousel as UndCarouselElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Slides with previous/next, a slide picker, swipe and optional, pausable rotation. */
export const UndCarousel = defineComponent({
  name: 'UndCarousel',
  props: {
    ...nativeListenerProps,
    /** Zero-based index of the current slide. */
    index: { type: Number as PropType<UndCarouselElement['index']>, default: undefined },
    /** Accessible name of the carousel. */
    label: { type: String as PropType<UndCarouselElement['label']>, default: undefined },
    /** How the reader picks a slide: `tabs` (tab list), `buttons` or `none`. */
    picker: { type: String as PropType<UndCarouselElement['picker']>, default: undefined },
    /** Wrap from the last slide to the first and back. */
    loop: { type: Boolean as PropType<UndCarouselElement['loop']>, default: undefined },
    /** `slide` (default) shows one slide at a time; `scroll` shows a horizontal scroll strip of slides. */
    layout: { type: String as PropType<UndCarouselElement['layout']>, default: undefined },
    /** With `layout="scroll"`: how many slides fill one view. Unset (0) keeps each slide at its own width. */
    slidesPerView: { type: Number as PropType<UndCarouselElement['slidesPerView']>, default: undefined },
    /** With `layout="scroll"` and `slides-per-view`: leave room so part of the next slide shows. */
    peek: { type: Boolean as PropType<UndCarouselElement['peek']>, default: undefined },
    /** With `layout="scroll"`: snap slides to the start edge. */
    snap: { type: Boolean as PropType<UndCarouselElement['snap']>, default: undefined },
    /** Rotate automatically. Off by default; see the class description. */
    autoplay: { type: Boolean as PropType<UndCarouselElement['autoplay']>, default: undefined },
    /** Milliseconds each slide shows while rotating. */
    interval: { type: Number as PropType<UndCarouselElement['interval']>, default: undefined },
    previousLabel: { type: String as PropType<UndCarouselElement['previousLabel']>, default: undefined },
    nextLabel: { type: String as PropType<UndCarouselElement['nextLabel']>, default: undefined },
    pickerLabel: { type: String as PropType<UndCarouselElement['pickerLabel']>, default: undefined },
    /** Name of a picker button; `{n}` is the slide number. */
    pickLabel: { type: String as PropType<UndCarouselElement['pickLabel']>, default: undefined },
    /** Label of each slide; `{n}` is the number and `{total}` the count. */
    slideLabel: { type: String as PropType<UndCarouselElement['slideLabel']>, default: undefined },
    playLabel: { type: String as PropType<UndCarouselElement['playLabel']>, default: undefined },
    pauseLabel: { type: String as PropType<UndCarouselElement['pauseLabel']>, default: undefined },
  },
  emits: {
    'und-slide-change': (_event: CustomEvent<{ index: number, count: number }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-carousel',
        {
          ...defined,
        onUndSlideChange: (event: CustomEvent<{ index: number, count: number }>) => emit('und-slide-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
