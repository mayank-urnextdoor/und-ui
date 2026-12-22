'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/chat-message-list.js';
import type { UndChatMessageList as UndChatMessageListElement } from '@und-ui/core';

export interface UndChatMessageListProps
  extends Omit<HTMLAttributes<UndChatMessageListElement>, 'density' | 'gap' | 'align' | 'streaming' | 'label'> {
  /** Spacing preset for the list and every message in it. */
  density?: UndChatMessageListElement['density'];
  /** Row gap override, a spacing step (`0`, `0.5`, `1` … `10`). */
  gap?: UndChatMessageListElement['gap'];
  /** `bottom` (default) keeps a short conversation next to the composer; `top` starts it at the top. */
  align?: UndChatMessageListElement['align'];
  /** A reply is streaming: the log reports `aria-busy`. */
  streaming?: UndChatMessageListElement['streaming'];
  /** Accessible name of the log. */
  label?: UndChatMessageListElement['label'];
  ref?: Ref<UndChatMessageListElement>;
}

/** A log of chat messages with density presets. */
export function UndChatMessageList(props: UndChatMessageListProps): ReactElement {
  return createElement('und-chat-message-list', props);
}
