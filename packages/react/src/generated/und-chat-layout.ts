'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/chat-layout.js';
import type { UndChatLayout as UndChatLayoutElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndChatLayoutProps
  extends Omit<HTMLAttributes<UndChatLayoutElement>, 'label' | 'density' | 'jumpLabel' | 'newLabel' | 'announceMaxLength' | 'noAnnounce' | 'onUndScrollState'> {
  /** Accessible name of the message log. */
  label?: UndChatLayoutElement['label'];
  /** Size of the blur behind the composer: `compact`, `balanced` (default) or `spacious`. */
  density?: UndChatLayoutElement['density'];
  /** Text of the jump button. */
  jumpLabel?: UndChatLayoutElement['jumpLabel'];
  /** Text the jump button widens to when new content arrives below the fold. */
  newLabel?: UndChatLayoutElement['newLabel'];
  /** Longest text announced when a streamed message completes (characters). */
  announceMaxLength?: UndChatLayoutElement['announceMaxLength'];
  /** Turns off the completion announcement (for apps that announce themselves). */
  noAnnounce?: UndChatLayoutElement['noAnnounce'];
  /** The reader scrolled away from or back to the bottom. */
  onUndScrollState?: (event: UndEvent<CustomEvent<{ pinned: boolean }>, UndChatLayoutElement>) => void;
  ref?: Ref<UndChatLayoutElement>;
}

/** Scrolling conversation frame with stick-to-bottom, a jump button and a composer region. */
export function UndChatLayout(props: UndChatLayoutProps): ReactElement {
  const { onUndScrollState, ...rest } = props;
  return createElement('und-chat-layout', {
    ...rest,
    'onund-scroll-state': onUndScrollState,
  });
}
