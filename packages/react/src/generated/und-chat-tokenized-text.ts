'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/chat-tokenized-text.js';
import type { UndChatTokenizedText as UndChatTokenizedTextElement } from '@und-ui/core';

export interface UndChatTokenizedTextProps
  extends Omit<HTMLAttributes<UndChatTokenizedTextElement>, 'tokens'> {
  /** Runs of text to draw as badges (property, or JSON in the `tokens` attribute). */
  tokens?: UndChatTokenizedTextElement['tokens'];
  ref?: Ref<UndChatTokenizedTextElement>;
}

/** Plain text with inline token badges. */
export function UndChatTokenizedText(props: UndChatTokenizedTextProps): ReactElement {
  return createElement('und-chat-tokenized-text', props);
}
