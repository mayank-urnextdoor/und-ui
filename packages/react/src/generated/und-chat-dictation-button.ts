'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/chat-dictation-button.js';
import type { UndChatDictationButton as UndChatDictationButtonElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndChatDictationButtonProps
  extends Omit<HTMLAttributes<UndChatDictationButtonElement>, 'size' | 'recognitionLang' | 'label' | 'startLabel' | 'stopLabel' | 'showUnsupported' | 'listening' | 'onUndDictationResult' | 'onUndDictation'> {
  /** `md` (default) or `sm`. */
  size?: UndChatDictationButtonElement['size'];
  /** Recognition language (BCP 47); defaults to the page language. */
  recognitionLang?: UndChatDictationButtonElement['recognitionLang'];
  /** Fixed accessible name (overrides the start and stop labels). */
  label?: UndChatDictationButtonElement['label'];
  startLabel?: UndChatDictationButtonElement['startLabel'];
  stopLabel?: UndChatDictationButtonElement['stopLabel'];
  /** Shows a disabled button where speech recognition is unsupported instead of hiding it. */
  showUnsupported?: UndChatDictationButtonElement['showUnsupported'];
  /** Listening now (read-only in practice; use `start()` and `stop()`). */
  listening?: UndChatDictationButtonElement['listening'];
  /** Speech was recognised. */
  onUndDictationResult?: (event: UndEvent<CustomEvent<{ text: string, final: boolean }>, UndChatDictationButtonElement>) => void;
  /** Listening started or stopped. */
  onUndDictation?: (event: UndEvent<CustomEvent<{ listening: boolean }>, UndChatDictationButtonElement>) => void;
  ref?: Ref<UndChatDictationButtonElement>;
}

/** Microphone toggle that dictates into the chat composer. */
export function UndChatDictationButton(props: UndChatDictationButtonProps): ReactElement {
  const { onUndDictationResult, onUndDictation, ...rest } = props;
  return createElement('und-chat-dictation-button', {
    ...rest,
    'onund-dictation-result': onUndDictationResult,
    'onund-dictation': onUndDictation,
  });
}
