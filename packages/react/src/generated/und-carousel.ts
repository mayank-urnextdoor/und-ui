'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/carousel.js';
import type { UndCarousel as UndCarouselElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndCarouselProps
  extends Omit<HTMLAttributes<UndCarouselElement>, 'index' | 'label' | 'picker' | 'loop' | 'layout' | 'slidesPerView' | 'peek' | 'snap' | 'autoplay' | 'interval' | 'previousLabel' | 'nextLabel' | 'pickerLabel' | 'pickLabel' | 'slideLabel' | 'playLabel' | 'pauseLabel' | 'onUndSlideChange'> {
  /** Zero-based index of the current slide. */
  index?: UndCarouselElement['index'];
  /** Accessible name of the carousel. */
  label?: UndCarouselElement['label'];
  /** How the reader picks a slide: `tabs` (tab list), `buttons` or `none`. */
  picker?: UndCarouselElement['picker'];
  /** Wrap from the last slide to the first and back. */
  loop?: UndCarouselElement['loop'];
  /** `slide` (default) shows one slide at a time; `scroll` shows a horizontal scroll strip of slides. */
  layout?: UndCarouselElement['layout'];
  /** With `layout="scroll"`: how many slides fill one view. Unset (0) keeps each slide at its own width. */
  slidesPerView?: UndCarouselElement['slidesPerView'];
  /** With `layout="scroll"` and `slides-per-view`: leave room so part of the next slide shows. */
  peek?: UndCarouselElement['peek'];
  /** With `layout="scroll"`: snap slides to the start edge. */
  snap?: UndCarouselElement['snap'];
  /** Rotate automatically. Off by default; see the class description. */
  autoplay?: UndCarouselElement['autoplay'];
  /** Milliseconds each slide shows while rotating. */
  interval?: UndCarouselElement['interval'];
  previousLabel?: UndCarouselElement['previousLabel'];
  nextLabel?: UndCarouselElement['nextLabel'];
  pickerLabel?: UndCarouselElement['pickerLabel'];
  /** Name of a picker button; `{n}` is the slide number. */
  pickLabel?: UndCarouselElement['pickLabel'];
  /** Label of each slide; `{n}` is the number and `{total}` the count. */
  slideLabel?: UndCarouselElement['slideLabel'];
  playLabel?: UndCarouselElement['playLabel'];
  pauseLabel?: UndCarouselElement['pauseLabel'];
  /** The current slide changed. */
  onUndSlideChange?: (event: UndEvent<CustomEvent<{ index: number, count: number }>, UndCarouselElement>) => void;
  ref?: Ref<UndCarouselElement>;
}

/** Slides with previous/next, a slide picker, swipe and optional, pausable rotation. */
export function UndCarousel(props: UndCarouselProps): ReactElement {
  const { onUndSlideChange, ...rest } = props;
  return createElement('und-carousel', {
    ...rest,
    'onund-slide-change': onUndSlideChange,
  });
}
