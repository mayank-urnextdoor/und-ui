'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/chat-layout-scroll-button.js';
import type { UndChatLayoutScrollButton as UndChatLayoutScrollButtonElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndChatLayoutScrollButtonProps
  extends Omit<HTMLAttributes<UndChatLayoutScrollButtonElement>, 'visible' | 'label' | 'scrollLabel' | 'onUndScrollBottom'> {
  /** Shows the button (the reader scrolled away from the latest message). */
  visible?: UndChatLayoutScrollButtonElement['visible'];
  /** Visible text; widens the button (for example "New messages"). */
  label?: UndChatLayoutScrollButtonElement['label'];
  /** Accessible name without a label. */
  scrollLabel?: UndChatLayoutScrollButtonElement['scrollLabel'];
  /** The button was pressed. */
  onUndScrollBottom?: (event: UndEvent<CustomEvent<unknown>, UndChatLayoutScrollButtonElement>) => void;
  ref?: Ref<UndChatLayoutScrollButtonElement>;
}

/** Floating scroll-to-bottom button that widens with a label. */
export function UndChatLayoutScrollButton(props: UndChatLayoutScrollButtonProps): ReactElement {
  const { onUndScrollBottom, ...rest } = props;
  return createElement('und-chat-layout-scroll-button', {
    ...rest,
    'onund-scroll-bottom': onUndScrollBottom,
  });
}
