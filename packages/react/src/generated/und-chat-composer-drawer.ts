'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/chat-composer-drawer.js';
import type { UndChatComposerDrawer as UndChatComposerDrawerElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndChatComposerDrawerProps
  extends Omit<HTMLAttributes<UndChatComposerDrawerElement>, 'count' | 'label' | 'collapsed' | 'onUndToggle'> {
  /** Number of items; makes the drawer collapsible and shows in the summary. */
  count?: UndChatComposerDrawerElement['count'];
  /** What the items are ("Attachments"), for the summary and the handle's name. */
  label?: UndChatComposerDrawerElement['label'];
  /** The drawer is collapsed to its summary. */
  collapsed?: UndChatComposerDrawerElement['collapsed'];
  /** The drawer was collapsed or expanded. */
  onUndToggle?: (event: UndEvent<CustomEvent<{ collapsed: boolean }>, UndChatComposerDrawerElement>) => void;
  ref?: Ref<UndChatComposerDrawerElement>;
}

/** Collapsible panel tucked behind the top of a chat composer. */
export function UndChatComposerDrawer(props: UndChatComposerDrawerProps): ReactElement {
  const { onUndToggle, ...rest } = props;
  return createElement('und-chat-composer-drawer', {
    ...rest,
    'onund-toggle': onUndToggle,
  });
}
