'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/chat-system-message.js';
import type { UndChatSystemMessage as UndChatSystemMessageElement } from '@und-ui/core';

export interface UndChatSystemMessageProps
  extends Omit<HTMLAttributes<UndChatSystemMessageElement>, 'variant'> {
  /** `default` or `divider`. */
  variant?: UndChatSystemMessageElement['variant'];
  ref?: Ref<UndChatSystemMessageElement>;
}

/** A centred system notice or date divider in a chat. */
export function UndChatSystemMessage(props: UndChatSystemMessageProps): ReactElement {
  return createElement('und-chat-system-message', props);
}
