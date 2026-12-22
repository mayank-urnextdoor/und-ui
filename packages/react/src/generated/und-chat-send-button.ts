'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/chat-send-button.js';
import type { UndChatSendButton as UndChatSendButtonElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndChatSendButtonProps
  extends Omit<HTMLAttributes<UndChatSendButtonElement>, 'stop' | 'disabled' | 'size' | 'sendLabel' | 'stopLabel' | 'onUndSend' | 'onUndStop'> {
  /** Shows the stop-generating button instead of send. */
  stop?: UndChatSendButtonElement['stop'];
  /** Disables the send button (the stop button stays usable). */
  disabled?: UndChatSendButtonElement['disabled'];
  /** `md` (default, 32px) or `sm`. */
  size?: UndChatSendButtonElement['size'];
  /** Accessible name of the send button. */
  sendLabel?: UndChatSendButtonElement['sendLabel'];
  /** Accessible name of the stop button. */
  stopLabel?: UndChatSendButtonElement['stopLabel'];
  /** The send button was pressed. */
  onUndSend?: (event: UndEvent<CustomEvent<unknown>, UndChatSendButtonElement>) => void;
  /** The stop button was pressed. */
  onUndStop?: (event: UndEvent<CustomEvent<unknown>, UndChatSendButtonElement>) => void;
  ref?: Ref<UndChatSendButtonElement>;
}

/** Round send / stop-generating button for a chat composer. */
export function UndChatSendButton(props: UndChatSendButtonProps): ReactElement {
  const { onUndSend, onUndStop, ...rest } = props;
  return createElement('und-chat-send-button', {
    ...rest,
    'onund-send': onUndSend,
    'onund-stop': onUndStop,
  });
}
