'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/chat-composer.js';
import type { UndChatComposer as UndChatComposerElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndChatComposerProps
  extends Omit<HTMLAttributes<UndChatComposerElement>, 'label' | 'placeholder' | 'name' | 'disabled' | 'loading' | 'generating' | 'sendKey' | 'sendLabel' | 'stopLabel' | 'maxLength' | 'elevation' | 'dictation' | 'listening' | 'dictationLabel' | 'initialValue' | 'status' | 'statusMessage' | 'statusPosition' | 'pasteAsToken' | 'strings' | 'value' | 'onUndSend' | 'onUndInput' | 'onUndChatTrigger' | 'onUndChatSelect' | 'onUndChatPaste' | 'onUndChatFiles' | 'onUndStop' | 'onUndDictation'> {
  /** Accessible name of the textarea (it has no visible label). */
  label?: UndChatComposerElement['label'];
  /** Placeholder hint. */
  placeholder?: UndChatComposerElement['placeholder'];
  /** Field name for form submission. */
  name?: UndChatComposerElement['name'];
  /** Disables the textarea and both buttons. */
  disabled?: UndChatComposerElement['disabled'];
  /** A send is in flight: the send button shows a spinner, reports `aria-busy` and ignores activation (it stays focusable). */
  loading?: UndChatComposerElement['loading'];
  /** A reply is being generated: the stop button replaces the send button and sending is blocked. */
  generating?: UndChatComposerElement['generating'];
  /** Which key sends the message. */
  sendKey?: UndChatComposerElement['sendKey'];
  /** Accessible name of the send button. */
  sendLabel?: UndChatComposerElement['sendLabel'];
  /** Accessible name of the stop button. */
  stopLabel?: UndChatComposerElement['stopLabel'];
  /** Maximum length of the message (UTF-16 code units, native). */
  maxLength?: UndChatComposerElement['maxLength'];
  /** `low` (default) floats the composer on a soft shadow; `none` flattens it and draws a text-field border. */
  elevation?: UndChatComposerElement['elevation'];
  /** Shows a microphone button that toggles dictation (`und-dictation`). */
  dictation?: UndChatComposerElement['dictation'];
  /** Dictation is on: the microphone button is pressed and pulses. */
  listening?: UndChatComposerElement['listening'];
  /** Accessible name of the dictation button. */
  dictationLabel?: UndChatComposerElement['dictationLabel'];
  /** Initial text of the message box (the `value` attribute). */
  initialValue?: UndChatComposerElement['initialValue'];
  /** Shows a status bar tucked behind the composer: `error` or `warning`. */
  status?: UndChatComposerElement['status'];
  /** Text of the status bar. */
  statusMessage?: UndChatComposerElement['statusMessage'];
  /** Where the status bar sits: `bottom` (default) or `top`. */
  statusPosition?: UndChatComposerElement['statusPosition'];
  /** Turns pastes longer than this many characters into a token chip (token editor). A bare attribute means 200. */
  pasteAsToken?: UndChatComposerElement['pasteAsToken'];
  /** Texts of the token editor (listbox name, empty and loading rows, announcements). */
  strings?: UndChatComposerElement['strings'];
  /** The current text; with the token editor, text plus each token's value. */
  value?: UndChatComposerElement['value'];
  /** The user sent a message (cancelable). */
  onUndSend?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
  /** The user changed the text or tokens. */
  onUndInput?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
  /** A trigger query changed; call `respond(items | Promise)` synchronously to supply the suggestions. */
  onUndChatTrigger?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
  /** A suggestion was picked (cancelable; edit `token` or `insert` to change what is inserted). */
  onUndChatSelect?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
  /** A paste longer than `paste-as-token` becomes a token (cancelable: pastes as text). */
  onUndChatPaste?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
  /** Files were pasted or dropped on the token editor. */
  onUndChatFiles?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
  /** The user pressed the stop-generation button. */
  onUndStop?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
  /** The user toggled dictation; `listening` is the requested state (cancelable). */
  onUndDictation?: (event: UndEvent<CustomEvent<{ listening: boolean }>, UndChatComposerElement>) => void;
  ref?: Ref<UndChatComposerElement>;
}

/** Auto-growing message input with send and stop-generation buttons. */
export function UndChatComposer(props: UndChatComposerProps): ReactElement {
  const { onUndSend, onUndInput, onUndChatTrigger, onUndChatSelect, onUndChatPaste, onUndChatFiles, onUndStop, onUndDictation, ...rest } = props;
  return createElement('und-chat-composer', {
    ...rest,
    'onund-send': onUndSend,
    'onund-input': onUndInput,
    'onund-chat-trigger': onUndChatTrigger,
    'onund-chat-select': onUndChatSelect,
    'onund-chat-paste': onUndChatPaste,
    'onund-chat-files': onUndChatFiles,
    'onund-stop': onUndStop,
    'onund-dictation': onUndDictation,
  });
}
