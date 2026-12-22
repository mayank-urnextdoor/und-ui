'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/chat-tool-calls.js';
import type { UndChatToolCalls as UndChatToolCallsElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndChatToolCallsProps
  extends Omit<HTMLAttributes<UndChatToolCallsElement>, 'calls' | 'label' | 'expanded' | 'strings' | 'onUndToggle'> {
  /** The calls, oldest first (property, or JSON in the `calls` attribute). */
  calls?: UndChatToolCallsElement['calls'];
  /** Group header text (default "{count} tool calls"). */
  label?: UndChatToolCallsElement['label'];
  /** The group starts (or is) expanded. */
  expanded?: UndChatToolCallsElement['expanded'];
  /** Overrides for the built-in English strings. */
  strings?: UndChatToolCallsElement['strings'];
  /** The group was expanded or collapsed. */
  onUndToggle?: (event: UndEvent<CustomEvent<{ expanded: boolean }>, UndChatToolCallsElement>) => void;
  ref?: Ref<UndChatToolCallsElement>;
}

/** Collapsible rows of agent tool calls with status, target and stats. */
export function UndChatToolCalls(props: UndChatToolCallsProps): ReactElement {
  const { onUndToggle, ...rest } = props;
  return createElement('und-chat-tool-calls', {
    ...rest,
    'onund-toggle': onUndToggle,
  });
}
